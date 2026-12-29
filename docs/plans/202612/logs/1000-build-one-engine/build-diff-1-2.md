diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 7c27efefb..0f17c53be 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -57,11 +57,10 @@ description: "Build Feature — Autonomous implementation (Antigravity)"
   - Route — first match wins:
     - **If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
-    - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 8.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
-    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
+    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `holisticAttempt` as `HOLISTIC_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
     2. Set `PAUSE_POINT`: `UNSETTLED` → `build.challenge`, `UNPROVEN` → `build.verify`, else `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5.
@@ -76,7 +75,7 @@ description: "Build Feature — Autonomous implementation (Antigravity)"
        - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
        - **Else** → set `PAUSE_SHOW` empty → **Decision Pause** step 3.
   - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
-    1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers the loop question `Try again` and grants no allowance. An interruption before step 6's `steps finish` leaves the pause `OPEN`, so the next resume re-runs the gate.
+    1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers `Try again` without an allowance. After an interruption before `steps finish`, `status resume` restores the gate rerun from pre-answer counts when only the rerun answer exists and no `build-decision` row names the pause.
     2. Run step 6's `steps finish --step=build-decision` block, then its jump.
 - **Owner decisions:** A subagent learns the owner's answers by running `bkit decisions answers --file=<decision file>` on each decision file in its `Read`, plus that file's `Owner:` lines, and a `Fix now` direction from its task block. NEVER restate, summarise or paraphrase an owner's answer in a subagent's `Context`.
 - **Plan:** `docs/plans/{YYYYMM}/{FID}-plan.md`, in task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests per group (`bkit.workflows.tasks`). One group runs per Steps 7-9 pass. Only verify steps and **Decision Pause** tick tasks `[x]` (including accepted challenge tasks, owner or assumed).
@@ -96,7 +95,8 @@ description: "Build Feature — Autonomous implementation (Antigravity)"
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit decisions route`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit loops next` reads `build.verify`, `build.holistic` and `build.tests` allowances. `bkit counters max` reads the challenge allowance. Verify counts rounds per group, holistic counts fix rounds over the run, and tests counts test rounds. Exhausted fix-loop allowances enter **Decision Pause**. With `ask` = false or headless, `bkit decisions apply --by=headless` takes recommendations there.
+  Hard blockers go to **Failure Path** headless. An owner answer grants only its loop another allowance without resetting counts.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -105,6 +105,15 @@ description: "Build Feature — Autonomous implementation (Antigravity)"
 
 ---
 
+## Loop output
+
+- For routing checks, fixes and remediation resume reads, hold `gateVerdict` as `GATE_VERDICT`, `loosened` as `VERIFY_LOOSENED`, `scope` as `SCOPE`, `repeatLine` as `REPEAT_LINE` and `gateCommand` as `GATE_COMMAND`.
+- For routing checks and fixes, also hold `next` as `LOOP_NEXT`. Resume-only reads do not route.
+
+For a routed loop pause, before numbering pause questions, hold the routing output's `pauseQuestion` as `PAUSE_QUESTION`, `pauseLoop` as `PAUSE_LOOP`, `pauseStep` as `PAUSE_STEP`, `pausePoint` as `PAUSE_POINT`, `pauseMax` as `PAUSE_MAX` and `pauseAttempt` as `PAUSE_ATTEMPT`.
+
+**If** `pauseLoop` = null **or** `LOOP_NEXT` = continue → clear `PAUSE_LOOP`.
+
 ## Helper fallback accounting
 
 **If** the host provides a fallback budget:
@@ -126,9 +135,9 @@ Steps 7-14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug
 Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`.
 Drop `--next-step` when `NEXT_STEP` is not held.
 
-1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
+1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
-   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
+   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
    - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager.
@@ -224,7 +233,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item naming the finding's id, location and command, with options `Run check`, `Skip check` and `Stop`.
    - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH` / `CRITICAL` finding titled `Task {N} {id} [{location}]`, listing its checks, results and unknowns, with options `Try again` and `Stop` and no `Accept`.
 
-   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
+   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` when the base check ran. A loop pause adds `--file="{STATUS}" --loop={PAUSE_LOOP} --attempt={PAUSE_ATTEMPT} --max={PAUSE_MAX}`, plus `--group={GROUP}` for verify. Otherwise it is empty.
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
@@ -348,9 +357,9 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    "{BKIT}" steps finish --workflow=build --step=build-decision --file="{STATUS}" --attempt-of=build-decision:next --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-<attempt>.md" --field=route={DECISION_ROUTE} --number={PAUSE_STEP} --post --title="Decision Pause" --comment-body --message="chore({FID}): decision <attempt>"
    ```
 
-   Go to Step `ROUTE_NUMBER` at sub-step `ROUTE_SUB_STEP`. Only a gate re-run keeps its earlier verdict:
-   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 7.
-   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 4.
+   Clear `PAUSE_LOOP` before following the printed route:
+   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then Step 8 sub-step 7.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
 7. **If** `PAUSE_ASK` = true → record the wait (step 4 `owner-pause` block). **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
@@ -725,7 +734,6 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **If** exit 3 → the repo declares no `bkit:test:file` script; test-first is not enforced → step 7.
    - **If** exit 1 **and** `WRITE_RETRIED` is not held for `GROUP` → a planned test passes, is absent from its report, fails lint or is missing: `WRITE_RETRIED` = `GROUP`, `RED_REPORT` = `docs/plans/{YYYYMM}/logs/{FID}/build-tests-red-{GROUP}-{RED_ATTEMPT}.md` → step 3.
    - **If** exit 1 → the gaps stand and the run goes on; `tests green` lists each as `unproven`, and the owner answers them once, at Step 15 → step 7.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 7. **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-build-plan-tasks.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):
    Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls). Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
@@ -777,9 +785,8 @@ Run § Pending takeovers first.
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --group={GROUP} --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
    ```
    Route — first match wins:
-   - **If** exit 81 → end turn, re-run this block.
-   - **If** exit >= 2 → **Failure Path**.
-   - **Else** → continue.
+   - **If** exit 0 **or** 1 → continue.
+   - **Else** → **Failure Path**.
 3. Cut the group's own diff, from the commit it started at:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
@@ -806,8 +813,8 @@ Run § Pending takeovers first.
      - **If** `CONVERT_RETRY` is not held **and** exit 1 with `matrix` or `supersession` problems → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
      - **If** exit non-zero → **Failure Path**.
      - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 7.
-     - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
-   - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
+     - **Else** → sub-step 9.
+   - **Else** → sub-step 9.
 7. Test group files changed since the latest passing gate or fix run, falling back to `GROUP_BASE`. **If** `GROUP_BASE` is not held → derive it:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
@@ -818,7 +825,6 @@ Run § Pending takeovers first.
    ```
    Route:
    - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 8.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 8. Finish:
    ```bash
@@ -826,22 +832,16 @@ Run § Pending takeovers first.
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-group-gate-{GROUP}:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-group-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify:current --group={GROUP} "$@" --number=8 --post --title="Group Gate" --message="chore({FID}): group-gate group {GROUP} attempt <attempt>"
    ```
-9. **If** `VERIFY_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 7 without asking, which briefs the next group or goes to Step 10 when none is open.
-10. **If** `VERIFY_VERDICT` = CONCERNS **or** `VERIFY_VERDICT` = FAIL **or** `GATE_VERDICT` = FAIL → route on the group's verify rounds:
-    ```bash
-    "{BKIT}" counters route --name=VERIFY_ATTEMPT --of=build-plan-verify:current --file="{STATUS}" --workflow=build --group={GROUP} --point=build.verify --continue=within-limit --exceeded=failure-path
-    ```
-    Hold `value` as `VERIFY_ROUNDS` and `max` as `PAUSE_MAX`.
-    Set `PAUSE_STEP` = 8 and `PAUSE_POINT` = `build.verify`.
-    **If** either exit 1 **or** `VERIFY_ROUNDS` = `PAUSE_MAX` → `PAUSE_LOOP` = `verify`, so the pause also asks whether to try another round.
-    Route — first match wins:
-    - **If** exit 1 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.verify.maxAttempts` is used up.
-    - **If** exit 0 **and** `VERIFY_VERDICT` = FAIL **and** either `VERIFY_FIXABLE` = false **or** `VERIFY_ROUNDS` = `PAUSE_MAX` → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause**.
-    - **If** exit 0 **and** `VERIFY_VERDICT` = FAIL → Step 9, for a round that fixes only the fixable gaps.
-    - **If** exit 0 **and** `VERIFY_ROUNDS` < `PAUSE_MAX` → Step 9. Fixable gaps and group-gate failures are always fixed, never asked.
-    - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left.
-    - **Else** → **Failure Path**.
-11. **Else** → **Failure Path**.
+9. Route the recorded round:
+   ```bash
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=verify --group={GROUP} --outbox="{OUTBOX}" --bkit="{BKIT}"
+   ```
+   Hold the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 7 without asking.
+   - **If** `LOOP_NEXT` = fix → set `LOOP` = verify → Step 9.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
+   - **Else** → **Failure Path**.
 
 ### 🔒 Gate 8 — Plan Verify
 
@@ -859,29 +859,18 @@ Run § Pending takeovers first.
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-**Run only if** Step 8 sub-step 10 **or** the **Decision Pause** routed here.
+**Run only if** Step 8 sub-step 9 or Step 10 sub-step 6 **or** the **Decision Pause** routed here.
 
-1. Read status.jsonl for repeated failing tests:
+1. Restore the remediation inputs:
+   - Restore unheld `LOOP` from `status resume`'s `step`: holistic for `build-plan-gaps-remediate-holistic`, otherwise verify.
+   - For verify, `{GROUP_FLAG}` = `--group={GROUP}`. For holistic, it is empty.
    ```bash
-   "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-gaps-remediate --group={GROUP}
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop={LOOP} {GROUP_FLAG} --outbox="{OUTBOX}" --bkit="{BKIT}"
    ```
-   Hold `repeatTests` as `REPEAT_TESTS`.
-   - **If** `VERIFY_VERDICT` is not held (resumed into this step) → read group `{GROUP}`'s last verify round back, one block at a time:
-     ```bash
-     "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-plan-verify --group={GROUP} --position=current
-     ```
-     Hold `value` as `VERIFY_ATTEMPT`.
-     ```bash
-     "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-verify --group={GROUP} --require=verdict
-     ```
-     Hold `verdict` as `VERIFY_VERDICT`. Read the `Loosened:` line of `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`'s header and hold its value as `VERIFY_LOOSENED`.
-     - **If** `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` does not exist → `GATE_VERDICT` = SKIPPED.
-     - **Else** → read the group gate's verdict:
-       ```bash
-       "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-group-gate --group={GROUP} --require=verdict
-       ```
-       Hold `verdict` as `GATE_VERDICT`.
-2. **If** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
+   - For verify, hold `attempt` as `VERIFY_ATTEMPT`.
+   - For holistic, hold `attempt` as `HOLISTIC_ATTEMPT`.
+   - Hold the remediation fields per § Loop output without routing this resume-only read.
+2. **If** `LOOP` = verify **and** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
    1. **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-build-plan-tests.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):
       Context: You are a subagent in the Build phase. Restore these tests of group `{GROUP}`, which verify logged `test-loosened`: `{VERIFY_LOOSENED}`. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls). Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
       Read: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
@@ -901,39 +890,39 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
       ```
    4. Route — first match wins:
       - **If** exit 0, 1 or 3 → re-run Step 8: the next verify round judges the restored diff, and a test the restore left unproven waits for Step 15 like any other.
-      - **If** exit 81 → end turn, re-run this block.
       - **Else** → **Failure Path**.
-3. **If** `GROUP_BASE` is not held (a Decision Pause re-run or a resume) → re-derive it first:
-   ```bash
-   "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
-   ```
-   Hold `parentSha` as `GROUP_BASE`. **If** `GROUP_BASE` = null → **Failure Path**.
-   **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):
-   Context: Build phase. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Group gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP}-fix --attempt={VERIFY_ATTEMPT}`. **If** `VERIFY_VERDICT` = FAIL → add `Scope`: `fixable only`. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls).
-   Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
+3. **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):
+   Context: Build phase. For verify, Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. For holistic, `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. Include nonempty `{REPEAT_LINE}` and `Scope`: `{SCOPE}`. With `GATE_VERDICT` = FAIL, supply `{GATE_COMMAND}` as `Group gate` for verify or `Holistic gate` for holistic. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls).
+   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
+   For verify:
+   Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`.
+   For holistic:
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`.
    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
    Update: Source files.
+   For verify:
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`.
-4. Finish:
+   For holistic:
+   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
+4. Finish for verify:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate --file="{STATUS}" --attempt-of=build-plan-verify:current --group={GROUP} --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-<attempt>-log.md" --number=9 --post --title="Plan Gaps Remediate" --message="chore({FID}): plan-gaps-remediate group {GROUP} attempt <attempt>"
    ```
+   For holistic:
+   ```bash
+   "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=9 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
+   ```
    **If** exit 11 → invoke `.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md` (via `send_message` / `@name` to continue the active subagent, or a fresh `invoke_subagent` / `swarm` spawn per **Subagent spawns**) again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-   Hold `fields.Fixed` as `VERIFY_FIXED`. `verdict` goes only on the row; Step 8 judges the fixes. A later PASS verify of this group resolves a gaps-fix FAIL in the summary; separate warnings stay concerns.
-5. Check that the attempt changed source files or the plan:
+   The verdict stays on the row. The next verification judges the fixes; a later PASS resolves a gaps-fix FAIL while separate warnings stay concerns.
+5. Route the completed fix:
    ```bash
-   cd "{WORKTREE_PATH}" || exit 2
-   R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null || R=$?
-   if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop={LOOP} {GROUP_FLAG} --outbox="{OUTBOX}" --bkit="{BKIT}"
    ```
-   Exit 1 means neither changed.
-   Route — first match wins:
-   - **If** exit >= 2 → **Failure Path**.
-   - **If** exit 1 **or** `VERIFY_FIXED` = 0:
-     - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`.
-     - Go to **Decision Pause**.
-   - **Else** → re-run Step 8.
+   Hold the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 8 for verify, Step 7 for holistic.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
+   - **Else** → **Failure Path**.
 
 ### 🔒 Gate 9 — Plan Gaps Remediate
 
@@ -968,17 +957,12 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" steps finish --workflow=build --step=build-plan-verify-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:next --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-<attempt>.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --number=10 --post --title="Plan Verify Holistic" --message="chore({FID}): plan-verify-holistic attempt <attempt>"
    ```
    Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`.
-4. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
-   ```bash
-   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-plan-verify-holistic --position=current
-   ```
-   Hold `value` as `HOLISTIC_ATTEMPT`. The gate writes the trimmed log to the artifact:
+4. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base:
    ```bash
    "{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log" --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md" --fid={FID} --file="{STATUS}" --workflow=build --step=build-holistic-gate --attempt={HOLISTIC_ATTEMPT}
    ```
    Route:
    - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 5.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 5. Finish:
    ```bash
@@ -986,63 +970,16 @@ This step checks the whole feature against the plan after the last group, and ag
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-holistic-gate:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-holistic-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify-holistic:current "$@" --number=10 --post --title="Holistic Gate" --message="chore({FID}): holistic-gate attempt <attempt>"
    ```
-6. Route — first match wins:
-   - **If** `GATE_VERDICT` = FAIL → sub-step 7, for a round that fixes the gate.
-   - **If** `HOLISTIC_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 11.
-   - **If** `HOLISTIC_VERDICT` = CONCERNS **and** `HOLISTIC_FAILURES` = 0 **and** `GATE_VERDICT` != FAIL → Step 11. No gap is open: the report's concern is a group count, which the summary lists.
-   - **If** `HOLISTIC_VERDICT` = CONCERNS **or** `HOLISTIC_VERDICT` = FAIL → sub-step 7.
-   - **Else** → **Failure Path**.
-7. Route on the holistic fix rounds of this run:
+6. Route the recorded round:
    ```bash
-   "{BKIT}" counters route --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --file="{STATUS}" --workflow=build --point=build.holistic --continue=within-limit --exceeded=failure-path
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=holistic --outbox="{OUTBOX}" --bkit="{BKIT}"
    ```
-   Hold `value` as `HOLISTIC_ROUNDS` and `max` as `PAUSE_MAX`.
-   Set `PAUSE_STEP` = 10 and `PAUSE_POINT` = `build.holistic`.
-   **If** exit 1 → `PAUSE_LOOP` = `holistic`, so the pause also asks whether to try another round.
-   Route — first match wins:
-   - **If** exit 1 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.holistic.maxAttempts` is used up.
-   - **If** exit 0 **and** `GATE_VERDICT` != FAIL **and** `HOLISTIC_FIXABLE` = false → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause**.
-   - **If** exit 0 → sub-step 8, for a round that fixes the fixable gaps and the gate. Gate failures are always fixed, never asked.
+   Hold the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 11.
+   - **If** `LOOP_NEXT` = fix → set `LOOP` = holistic → Step 9.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
    - **Else** → **Failure Path**.
-8. **Run only if** sub-step 7 **or** the **Decision Pause** routed here. Read status.jsonl for repeated failing tests:
-   ```bash
-   "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-gaps-remediate-holistic
-   ```
-   Hold `repeatTests` as `REPEAT_TESTS`.
-   - **If** `HOLISTIC_ATTEMPT` is not held (resumed into this sub-step) → read the last holistic round's attempt back with sub-step 4's `counters derive` block.
-   - **If** `GATE_VERDICT` is not held (resumed into this sub-step) → read the holistic gate's verdict back:
-     - **If** `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` does not exist → `GATE_VERDICT` = SKIPPED.
-     - **Else** → read the holistic gate's verdict:
-       ```bash
-       "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-holistic-gate --require=verdict
-       ```
-       Hold `verdict` as `GATE_VERDICT`.
-9. **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):
-   Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls).
-   With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
-   Update: Source files.
-   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
-10. Finish:
-    ```bash
-    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
-    ```
-    **If** exit 11 → invoke `.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md` (via `send_message` / `@name` to continue the active subagent, or a fresh `invoke_subagent` / `swarm` spawn per **Subagent spawns**) again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-    Hold `fields.Fixed` as `HOLISTIC_FIXED`. `verdict` goes only on the row; sub-step 1 judges the fixes. A later PASS holistic verify resolves a gaps-fix FAIL in the summary.
-11. Check that the attempt changed source files or the plan:
-    ```bash
-    cd "{WORKTREE_PATH}" || exit 2
-    R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null || R=$?
-    if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
-    ```
-    Exit 1 means neither changed.
-    Route — first match wins:
-    - **If** exit >= 2 → **Failure Path**.
-    - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
-      - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`.
-      - Go to **Decision Pause**.
-    - **Else** → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
 
 ### 🔒 Gate 10 — Plan Verify Holistic
 
@@ -1051,8 +988,7 @@ This step checks the whole feature against the plan after the last group, and ag
 - [ ] Holistic gate run and recorded on every round
 - [ ] Step 11 reached only with no red holistic gate
 - [ ] Holistic gaps and gate failures routed: fixed in a holistic round, or asked at the **Decision Pause**
-- [ ] Holistic fix invoked (`@bkit-build-plan-gaps-remediate`, holistic, no inline work), or no round run
-- [ ] No-progress holistic round routed
+- [ ] Holistic remediation routed to shared Step 9
 
 ---
 
@@ -1126,7 +1062,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
        "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-challenge --position=current
        ```
      - For each `CHALLENGE_VALIDATE` item, writing no files:
-       - **If** the check risks harm → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
+       - **If** the check risks harm → clear `PAUSE_LOOP` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
        - **If** `CHECK_HARM` was answered `Skip check` → record `unsettled` with `--basis=read`.
        - **Else** → run `bkit:test:file` or a timed read-only command.
        - **If** the check is locked, times out or is refused → record `unsettled` with `--basis=read`.
@@ -1136,7 +1072,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
          ```
      - Set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` and loop to sub-step 5.
    - **If** `MERGE_ROUTE` = `none` → Step 12.
-   - **If** `MERGE_ROUTE` = `pause` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE` → **Decision Pause**.
+   - **If** `MERGE_ROUTE` = `pause` → clear `PAUSE_LOOP` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE` → **Decision Pause**.
    - **If** `MERGE_ROUTE` = `fix`:
      - **If** `CHALLENGE_ROUND` = `CHALLENGE_MAX` already → `CHALLENGE_DONE` = true.
      - **Else** → `CHALLENGE_ROUND` = `CHALLENGE_ROUND` + 1.
@@ -1171,29 +1107,20 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Decide `TEST_VERDICT`:
    - **If** exit 0 → `TEST_VERDICT` = PASS.
    - **If** exit 1 → `TEST_VERDICT` = FAIL.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 3. Finish — `{FAILURES_FLAG}` = `--failures={TEST_FAILURES}`, empty when `TEST_FAILURES` = null (count unknown):
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-run-tests --file="{STATUS}" --verdict={TEST_VERDICT} {FAILURES_FLAG} --scope="{TEST_SCOPE}" --attempt=next --derived-artifact="docs/plans/{YYYYMM}/logs/{FID}/run-tests-<attempt>.md" --clamp-log="build-run-tests:<attempt>" --number=12 --post --title="Run Tests" --message="chore({FID}): run-tests attempt <attempt>"
    ```
-4. Route:
-   - **If** `TEST_VERDICT` = PASS → Step 15.
-   - **If** `TEST_VERDICT` = FAIL → route on the test rounds:
-     ```bash
-     "{BKIT}" counters route --name=TEST_ATTEMPT --of=build-run-tests:current --file="{STATUS}" --workflow=build --point=build.tests --continue=progress-check --exceeded=failure-path
-     ```
-     Hold `value` as `TEST_ROUNDS` and `max` as `PAUSE_MAX`.
-     Route:
-     - **If** either exit 1 **or** `TEST_ROUNDS` = `PAUSE_MAX` → `PAUSE_STEP` = 12, `PAUSE_POINT` = `build.tests`, `PAUSE_QUESTION` = `TESTS_LOOP` → **Decision Pause** — `build.tests.maxAttempts` is used up.
-     - **If** exit 0 → read the loop's progress.
-       ```bash
-       "{BKIT}" counters progress --file="{STATUS}" --workflow=build --check=build-run-tests --fix=build-failure-remediate
-       ```
-       **If** exit non-zero → **Failure Path**. Hold `trend` as `TEST_TREND`.
-       - **If** `TEST_TREND` = `stuck` **or** `worse` → `PAUSE_STEP` = 12, `PAUSE_POINT` = `build.tests`, `PAUSE_QUESTION` = `TESTS_LOOP` → **Decision Pause**.
-       - **Else** → Step 13; a failed test round whose trend is not `stuck` or `worse` (`closing`, `unknown`) is always fixed, never asked.
-     - **Else** → **Failure Path**.
+4. Route the recorded round:
+   ```bash
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=tests
+   ```
+   Hold `attempt` as `TEST_ATTEMPT` and the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 15.
+   - **If** `LOOP_NEXT` = fix → Step 13.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
    - **Else** → **Failure Path**.
 
 ### 🔒 Gate 12 — Run Tests
@@ -1211,17 +1138,13 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** Step 12 tests FAIL.
 
-1. Read status.jsonl for repeated failing tests:
+1. Restore the test round:
    ```bash
-   "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-failure-diagnose
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=tests
    ```
-   Hold `repeatTests` as `REPEAT_TESTS`. **If** `TEST_ATTEMPT` is not held (resumed into this step) → read the test round back:
-   ```bash
-   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=current
-   ```
-   Hold `value` as `TEST_ATTEMPT`.
+   Hold `attempt` as `TEST_ATTEMPT` and `repeatLine` as `REPEAT_LINE`. This resume-only read does not route.
 2. **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):
-   Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls).
+   Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. Include nonempty `{REPEAT_LINE}`. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls).
    Read: `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-{TEST_ATTEMPT}.md`.
 3. Finish:
@@ -1242,11 +1165,11 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** Step 12 tests FAIL.
 
-1. **If** `TEST_ATTEMPT` is not held (resumed into this step) → read the test round back:
+1. Restore the test round:
    ```bash
-   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=current
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=tests
    ```
-   Hold `value` as `TEST_ATTEMPT`.
+   Hold `attempt` as `TEST_ATTEMPT`. This resume-only read does not route.
 2. Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
 3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` entries when `Breaking Changes confirmed` is ticked and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
 4. **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):
@@ -1276,18 +1199,17 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
    Route — first match wins:
-   - **If** exit 81 → end turn, re-run this block.
-   - **If** exit >= 2 → **Failure Path**.
-   - **Else** → continue.
+   - **If** exit 0 **or** 1 → continue.
+   - **Else** → **Failure Path**.
      Hold `unproven` as `UNPROVEN_TESTS`.
      Route:
-   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
+   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → clear `PAUSE_LOOP` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
    - **Else** → check unsettled `HIGH` / `CRITICAL` challenge findings:
      ```bash
      "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md"
      ```
      **If** exit non-zero → **Failure Path**. Hold `unsettledHigh` as `UNSETTLED_HIGH`.
-     - **If** `UNSETTLED_HIGH` is not empty **and** no open `Question: UNSETTLED` pause or one after the latest `build-challenge` row exists → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED` → **Decision Pause**.
+     - **If** `UNSETTLED_HIGH` is not empty **and** no open `Question: UNSETTLED` pause or one after the latest `build-challenge` row exists → clear `PAUSE_LOOP` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED` → **Decision Pause**.
      - **Else** → sub-step 2.
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
    ```bash
@@ -1315,7 +1237,6 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" branches push --mode=feature --set-upstream
    ```
 5. Route:
-   - **If** exit 81 → end turn, re-run this block.
    - **If** `SUMMARY_VERDICT` = PASS **or** CONCERNS → Step 16.
    - **Else** → **Failure Path**.
 
@@ -1418,7 +1339,6 @@ Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    ```
 
    Route:
-   - **If** exit 81 → end turn, re-run this block.
    - **If** exit 0 → continue with the next instruction.
    - **Else** → **Failure Path**.
 
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 4aa98e21e..c9efc5746 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -58,11 +58,10 @@ description: "Build Feature — Autonomous implementation (Codex)"
   - Route — first match wins:
     - **If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
-    - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 8.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
-    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
+    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `holisticAttempt` as `HOLISTIC_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
     2. Set `PAUSE_POINT`: `UNSETTLED` → `build.challenge`, `UNPROVEN` → `build.verify`, else `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5.
@@ -77,7 +76,7 @@ description: "Build Feature — Autonomous implementation (Codex)"
        - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
        - **Else** → set `PAUSE_SHOW` empty → **Decision Pause** step 3.
   - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
-    1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers the loop question `Try again` and grants no allowance. An interruption before step 6's `steps finish` leaves the pause `OPEN`, so the next resume re-runs the gate.
+    1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers `Try again` without an allowance. After an interruption before `steps finish`, `status resume` restores the gate rerun from pre-answer counts when only the rerun answer exists and no `build-decision` row names the pause.
     2. Run step 6's `steps finish --step=build-decision` block, then its jump.
 - **Owner decisions:** A subagent learns the owner's answers by running `bkit decisions answers --file=<decision file>` on each decision file in its `Read`, plus that file's `Owner:` lines, and a `Fix now` direction from its task block. NEVER restate, summarise or paraphrase an owner's answer in a subagent's `Context`.
 - **Plan:** `docs/plans/{YYYYMM}/{FID}-plan.md`, in task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests per group (`bkit.workflows.tasks`). One group runs per Steps 7-9 pass. Only verify steps and **Decision Pause** tick tasks `[x]` (including accepted challenge tasks, owner or assumed).
@@ -97,7 +96,8 @@ description: "Build Feature — Autonomous implementation (Codex)"
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit decisions route`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit loops next` reads `build.verify`, `build.holistic` and `build.tests` allowances. `bkit counters max` reads the challenge allowance. Verify counts rounds per group, holistic counts fix rounds over the run, and tests counts test rounds. Exhausted fix-loop allowances enter **Decision Pause**. With `ask` = false or headless, `bkit decisions apply --by=headless` takes recommendations there.
+  Hard blockers go to **Failure Path** headless. An owner answer grants only its loop another allowance without resetting counts.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -106,6 +106,15 @@ description: "Build Feature — Autonomous implementation (Codex)"
 
 ---
 
+## Loop output
+
+- For routing checks, fixes and remediation resume reads, hold `gateVerdict` as `GATE_VERDICT`, `loosened` as `VERIFY_LOOSENED`, `scope` as `SCOPE`, `repeatLine` as `REPEAT_LINE` and `gateCommand` as `GATE_COMMAND`.
+- For routing checks and fixes, also hold `next` as `LOOP_NEXT`. Resume-only reads do not route.
+
+For a routed loop pause, before numbering pause questions, hold the routing output's `pauseQuestion` as `PAUSE_QUESTION`, `pauseLoop` as `PAUSE_LOOP`, `pauseStep` as `PAUSE_STEP`, `pausePoint` as `PAUSE_POINT`, `pauseMax` as `PAUSE_MAX` and `pauseAttempt` as `PAUSE_ATTEMPT`.
+
+**If** `pauseLoop` = null **or** `LOOP_NEXT` = continue → clear `PAUSE_LOOP`.
+
 ## Helper fallback accounting
 
 **If** the host provides a fallback budget:
@@ -127,9 +136,9 @@ Steps 7-14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug
 Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`.
 Drop `--next-step` when `NEXT_STEP` is not held.
 
-1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
+1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
-   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
+   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
    - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager.
@@ -225,7 +234,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item naming the finding's id, location and command, with options `Run check`, `Skip check` and `Stop`.
    - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH` / `CRITICAL` finding titled `Task {N} {id} [{location}]`, listing its checks, results and unknowns, with options `Try again` and `Stop` and no `Accept`.
 
-   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
+   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` when the base check ran. A loop pause adds `--file="{STATUS}" --loop={PAUSE_LOOP} --attempt={PAUSE_ATTEMPT} --max={PAUSE_MAX}`, plus `--group={GROUP}` for verify. Otherwise it is empty.
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
@@ -349,9 +358,9 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    "{BKIT}" steps finish --workflow=build --step=build-decision --file="{STATUS}" --attempt-of=build-decision:next --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-<attempt>.md" --field=route={DECISION_ROUTE} --number={PAUSE_STEP} --post --title="Decision Pause" --comment-body --message="chore({FID}): decision <attempt>"
    ```
 
-   Go to Step `ROUTE_NUMBER` at sub-step `ROUTE_SUB_STEP`. Only a gate re-run keeps its earlier verdict:
-   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 7.
-   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 4.
+   Clear `PAUSE_LOOP` before following the printed route:
+   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then Step 8 sub-step 7.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
 7. **If** `PAUSE_ASK` = true → record the wait (step 4 `owner-pause` block). **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
@@ -726,7 +735,6 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **If** exit 3 → the repo declares no `bkit:test:file` script; test-first is not enforced → step 7.
    - **If** exit 1 **and** `WRITE_RETRIED` is not held for `GROUP` → a planned test passes, is absent from its report, fails lint or is missing: `WRITE_RETRIED` = `GROUP`, `RED_REPORT` = `docs/plans/{YYYYMM}/logs/{FID}/build-tests-red-{GROUP}-{RED_ATTEMPT}.md` → step 3.
    - **If** exit 1 → the gaps stand and the run goes on; `tests green` lists each as `unproven`, and the owner answers them once, at Step 15 → step 7.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 7. **Subagent:** Invoke `@bkit-build-plan-tasks` using `spawn_agent` tool (`fork_turns: "none"`):
    Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
@@ -778,9 +786,8 @@ Run § Pending takeovers first.
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --group={GROUP} --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
    ```
    Route — first match wins:
-   - **If** exit 81 → end turn, re-run this block.
-   - **If** exit >= 2 → **Failure Path**.
-   - **Else** → continue.
+   - **If** exit 0 **or** 1 → continue.
+   - **Else** → **Failure Path**.
 3. Cut the group's own diff, from the commit it started at:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
@@ -807,8 +814,8 @@ Run § Pending takeovers first.
      - **If** `CONVERT_RETRY` is not held **and** exit 1 with `matrix` or `supersession` problems → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
      - **If** exit non-zero → **Failure Path**.
      - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 7.
-     - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
-   - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
+     - **Else** → sub-step 9.
+   - **Else** → sub-step 9.
 7. Test group files changed since the latest passing gate or fix run, falling back to `GROUP_BASE`. **If** `GROUP_BASE` is not held → derive it:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
@@ -819,7 +826,6 @@ Run § Pending takeovers first.
    ```
    Route:
    - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 8.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 8. Finish:
    ```bash
@@ -827,22 +833,16 @@ Run § Pending takeovers first.
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-group-gate-{GROUP}:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-group-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify:current --group={GROUP} "$@" --number=8 --post --title="Group Gate" --message="chore({FID}): group-gate group {GROUP} attempt <attempt>"
    ```
-9. **If** `VERIFY_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 7 without asking, which briefs the next group or goes to Step 10 when none is open.
-10. **If** `VERIFY_VERDICT` = CONCERNS **or** `VERIFY_VERDICT` = FAIL **or** `GATE_VERDICT` = FAIL → route on the group's verify rounds:
-    ```bash
-    "{BKIT}" counters route --name=VERIFY_ATTEMPT --of=build-plan-verify:current --file="{STATUS}" --workflow=build --group={GROUP} --point=build.verify --continue=within-limit --exceeded=failure-path
-    ```
-    Hold `value` as `VERIFY_ROUNDS` and `max` as `PAUSE_MAX`.
-    Set `PAUSE_STEP` = 8 and `PAUSE_POINT` = `build.verify`.
-    **If** either exit 1 **or** `VERIFY_ROUNDS` = `PAUSE_MAX` → `PAUSE_LOOP` = `verify`, so the pause also asks whether to try another round.
-    Route — first match wins:
-    - **If** exit 1 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.verify.maxAttempts` is used up.
-    - **If** exit 0 **and** `VERIFY_VERDICT` = FAIL **and** either `VERIFY_FIXABLE` = false **or** `VERIFY_ROUNDS` = `PAUSE_MAX` → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause**.
-    - **If** exit 0 **and** `VERIFY_VERDICT` = FAIL → Step 9, for a round that fixes only the fixable gaps.
-    - **If** exit 0 **and** `VERIFY_ROUNDS` < `PAUSE_MAX` → Step 9. Fixable gaps and group-gate failures are always fixed, never asked.
-    - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left.
-    - **Else** → **Failure Path**.
-11. **Else** → **Failure Path**.
+9. Route the recorded round:
+   ```bash
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=verify --group={GROUP} --outbox="{OUTBOX}" --bkit="{BKIT}"
+   ```
+   Hold the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 7 without asking.
+   - **If** `LOOP_NEXT` = fix → set `LOOP` = verify → Step 9.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
+   - **Else** → **Failure Path**.
 
 ### 🔒 Gate 8 — Plan Verify
 
@@ -860,29 +860,18 @@ Run § Pending takeovers first.
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-**Run only if** Step 8 sub-step 10 **or** the **Decision Pause** routed here.
+**Run only if** Step 8 sub-step 9 or Step 10 sub-step 6 **or** the **Decision Pause** routed here.
 
-1. Read status.jsonl for repeated failing tests:
+1. Restore the remediation inputs:
+   - Restore unheld `LOOP` from `status resume`'s `step`: holistic for `build-plan-gaps-remediate-holistic`, otherwise verify.
+   - For verify, `{GROUP_FLAG}` = `--group={GROUP}`. For holistic, it is empty.
    ```bash
-   "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-gaps-remediate --group={GROUP}
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop={LOOP} {GROUP_FLAG} --outbox="{OUTBOX}" --bkit="{BKIT}"
    ```
-   Hold `repeatTests` as `REPEAT_TESTS`.
-   - **If** `VERIFY_VERDICT` is not held (resumed into this step) → read group `{GROUP}`'s last verify round back, one block at a time:
-     ```bash
-     "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-plan-verify --group={GROUP} --position=current
-     ```
-     Hold `value` as `VERIFY_ATTEMPT`.
-     ```bash
-     "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-verify --group={GROUP} --require=verdict
-     ```
-     Hold `verdict` as `VERIFY_VERDICT`. Read the `Loosened:` line of `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`'s header and hold its value as `VERIFY_LOOSENED`.
-     - **If** `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` does not exist → `GATE_VERDICT` = SKIPPED.
-     - **Else** → read the group gate's verdict:
-       ```bash
-       "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-group-gate --group={GROUP} --require=verdict
-       ```
-       Hold `verdict` as `GATE_VERDICT`.
-2. **If** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
+   - For verify, hold `attempt` as `VERIFY_ATTEMPT`.
+   - For holistic, hold `attempt` as `HOLISTIC_ATTEMPT`.
+   - Hold the remediation fields per § Loop output without routing this resume-only read.
+2. **If** `LOOP` = verify **and** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
    1. **Subagent:** Invoke `@bkit-build-plan-tests` using `spawn_agent` tool (`fork_turns: "none"`):
       Context: You are a subagent in the Build phase. Restore these tests of group `{GROUP}`, which verify logged `test-loosened`: `{VERIFY_LOOSENED}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
       Read: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
@@ -902,39 +891,39 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
       ```
    4. Route — first match wins:
       - **If** exit 0, 1 or 3 → re-run Step 8: the next verify round judges the restored diff, and a test the restore left unproven waits for Step 15 like any other.
-      - **If** exit 81 → end turn, re-run this block.
       - **Else** → **Failure Path**.
-3. **If** `GROUP_BASE` is not held (a Decision Pause re-run or a resume) → re-derive it first:
-   ```bash
-   "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
-   ```
-   Hold `parentSha` as `GROUP_BASE`. **If** `GROUP_BASE` = null → **Failure Path**.
-   **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `spawn_agent` tool (`fork_turns: "none"`):
-   Context: Build phase. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Group gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP}-fix --attempt={VERIFY_ATTEMPT}`. **If** `VERIFY_VERDICT` = FAIL → add `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-   Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
+3. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `spawn_agent` tool (`fork_turns: "none"`):
+   Context: Build phase. For verify, Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. For holistic, `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. Include nonempty `{REPEAT_LINE}` and `Scope`: `{SCOPE}`. With `GATE_VERDICT` = FAIL, supply `{GATE_COMMAND}` as `Group gate` for verify or `Holistic gate` for holistic. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
+   For verify:
+   Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`.
+   For holistic:
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`.
    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
    Update: Source files.
+   For verify:
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`.
-4. Finish:
+   For holistic:
+   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
+4. Finish for verify:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate --file="{STATUS}" --attempt-of=build-plan-verify:current --group={GROUP} --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-<attempt>-log.md" --number=9 --post --title="Plan Gaps Remediate" --message="chore({FID}): plan-gaps-remediate group {GROUP} attempt <attempt>"
    ```
+   For holistic:
+   ```bash
+   "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=9 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
+   ```
    **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-   Hold `fields.Fixed` as `VERIFY_FIXED`. `verdict` goes only on the row; Step 8 judges the fixes. A later PASS verify of this group resolves a gaps-fix FAIL in the summary; separate warnings stay concerns.
-5. Check that the attempt changed source files or the plan:
+   The verdict stays on the row. The next verification judges the fixes; a later PASS resolves a gaps-fix FAIL while separate warnings stay concerns.
+5. Route the completed fix:
    ```bash
-   cd "{WORKTREE_PATH}" || exit 2
-   R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null || R=$?
-   if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop={LOOP} {GROUP_FLAG} --outbox="{OUTBOX}" --bkit="{BKIT}"
    ```
-   Exit 1 means neither changed.
-   Route — first match wins:
-   - **If** exit >= 2 → **Failure Path**.
-   - **If** exit 1 **or** `VERIFY_FIXED` = 0:
-     - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`.
-     - Go to **Decision Pause**.
-   - **Else** → re-run Step 8.
+   Hold the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 8 for verify, Step 7 for holistic.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
+   - **Else** → **Failure Path**.
 
 ### 🔒 Gate 9 — Plan Gaps Remediate
 
@@ -969,17 +958,12 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" steps finish --workflow=build --step=build-plan-verify-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:next --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-<attempt>.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --number=10 --post --title="Plan Verify Holistic" --message="chore({FID}): plan-verify-holistic attempt <attempt>"
    ```
    Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`.
-4. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
-   ```bash
-   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-plan-verify-holistic --position=current
-   ```
-   Hold `value` as `HOLISTIC_ATTEMPT`. The gate writes the trimmed log to the artifact:
+4. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base:
    ```bash
    "{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log" --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md" --fid={FID} --file="{STATUS}" --workflow=build --step=build-holistic-gate --attempt={HOLISTIC_ATTEMPT}
    ```
    Route:
    - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 5.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 5. Finish:
    ```bash
@@ -987,63 +971,16 @@ This step checks the whole feature against the plan after the last group, and ag
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-holistic-gate:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-holistic-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify-holistic:current "$@" --number=10 --post --title="Holistic Gate" --message="chore({FID}): holistic-gate attempt <attempt>"
    ```
-6. Route — first match wins:
-   - **If** `GATE_VERDICT` = FAIL → sub-step 7, for a round that fixes the gate.
-   - **If** `HOLISTIC_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 11.
-   - **If** `HOLISTIC_VERDICT` = CONCERNS **and** `HOLISTIC_FAILURES` = 0 **and** `GATE_VERDICT` != FAIL → Step 11. No gap is open: the report's concern is a group count, which the summary lists.
-   - **If** `HOLISTIC_VERDICT` = CONCERNS **or** `HOLISTIC_VERDICT` = FAIL → sub-step 7.
-   - **Else** → **Failure Path**.
-7. Route on the holistic fix rounds of this run:
+6. Route the recorded round:
    ```bash
-   "{BKIT}" counters route --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --file="{STATUS}" --workflow=build --point=build.holistic --continue=within-limit --exceeded=failure-path
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=holistic --outbox="{OUTBOX}" --bkit="{BKIT}"
    ```
-   Hold `value` as `HOLISTIC_ROUNDS` and `max` as `PAUSE_MAX`.
-   Set `PAUSE_STEP` = 10 and `PAUSE_POINT` = `build.holistic`.
-   **If** exit 1 → `PAUSE_LOOP` = `holistic`, so the pause also asks whether to try another round.
-   Route — first match wins:
-   - **If** exit 1 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.holistic.maxAttempts` is used up.
-   - **If** exit 0 **and** `GATE_VERDICT` != FAIL **and** `HOLISTIC_FIXABLE` = false → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause**.
-   - **If** exit 0 → sub-step 8, for a round that fixes the fixable gaps and the gate. Gate failures are always fixed, never asked.
+   Hold the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 11.
+   - **If** `LOOP_NEXT` = fix → set `LOOP` = holistic → Step 9.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
    - **Else** → **Failure Path**.
-8. **Run only if** sub-step 7 **or** the **Decision Pause** routed here. Read status.jsonl for repeated failing tests:
-   ```bash
-   "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-gaps-remediate-holistic
-   ```
-   Hold `repeatTests` as `REPEAT_TESTS`.
-   - **If** `HOLISTIC_ATTEMPT` is not held (resumed into this sub-step) → read the last holistic round's attempt back with sub-step 4's `counters derive` block.
-   - **If** `GATE_VERDICT` is not held (resumed into this sub-step) → read the holistic gate's verdict back:
-     - **If** `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` does not exist → `GATE_VERDICT` = SKIPPED.
-     - **Else** → read the holistic gate's verdict:
-       ```bash
-       "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-holistic-gate --require=verdict
-       ```
-       Hold `verdict` as `GATE_VERDICT`.
-9. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `spawn_agent` tool (`fork_turns: "none"`):
-   Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-   With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
-   Update: Source files.
-   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
-10. Finish:
-    ```bash
-    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
-    ```
-    **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-    Hold `fields.Fixed` as `HOLISTIC_FIXED`. `verdict` goes only on the row; sub-step 1 judges the fixes. A later PASS holistic verify resolves a gaps-fix FAIL in the summary.
-11. Check that the attempt changed source files or the plan:
-    ```bash
-    cd "{WORKTREE_PATH}" || exit 2
-    R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null || R=$?
-    if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
-    ```
-    Exit 1 means neither changed.
-    Route — first match wins:
-    - **If** exit >= 2 → **Failure Path**.
-    - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
-      - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`.
-      - Go to **Decision Pause**.
-    - **Else** → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
 
 ### 🔒 Gate 10 — Plan Verify Holistic
 
@@ -1052,8 +989,7 @@ This step checks the whole feature against the plan after the last group, and ag
 - [ ] Holistic gate run and recorded on every round
 - [ ] Step 11 reached only with no red holistic gate
 - [ ] Holistic gaps and gate failures routed: fixed in a holistic round, or asked at the **Decision Pause**
-- [ ] Holistic fix invoked (`@bkit-build-plan-gaps-remediate`, holistic, no inline work), or no round run
-- [ ] No-progress holistic round routed
+- [ ] Holistic remediation routed to shared Step 9
 
 ---
 
@@ -1127,7 +1063,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
        "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-challenge --position=current
        ```
      - For each `CHALLENGE_VALIDATE` item, writing no files:
-       - **If** the check risks harm → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
+       - **If** the check risks harm → clear `PAUSE_LOOP` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
        - **If** `CHECK_HARM` was answered `Skip check` → record `unsettled` with `--basis=read`.
        - **Else** → run `bkit:test:file` or a timed read-only command.
        - **If** the check is locked, times out or is refused → record `unsettled` with `--basis=read`.
@@ -1137,7 +1073,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
          ```
      - Set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` and loop to sub-step 5.
    - **If** `MERGE_ROUTE` = `none` → Step 12.
-   - **If** `MERGE_ROUTE` = `pause` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE` → **Decision Pause**.
+   - **If** `MERGE_ROUTE` = `pause` → clear `PAUSE_LOOP` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE` → **Decision Pause**.
    - **If** `MERGE_ROUTE` = `fix`:
      - **If** `CHALLENGE_ROUND` = `CHALLENGE_MAX` already → `CHALLENGE_DONE` = true.
      - **Else** → `CHALLENGE_ROUND` = `CHALLENGE_ROUND` + 1.
@@ -1172,29 +1108,20 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Decide `TEST_VERDICT`:
    - **If** exit 0 → `TEST_VERDICT` = PASS.
    - **If** exit 1 → `TEST_VERDICT` = FAIL.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 3. Finish — `{FAILURES_FLAG}` = `--failures={TEST_FAILURES}`, empty when `TEST_FAILURES` = null (count unknown):
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-run-tests --file="{STATUS}" --verdict={TEST_VERDICT} {FAILURES_FLAG} --scope="{TEST_SCOPE}" --attempt=next --derived-artifact="docs/plans/{YYYYMM}/logs/{FID}/run-tests-<attempt>.md" --clamp-log="build-run-tests:<attempt>" --number=12 --post --title="Run Tests" --message="chore({FID}): run-tests attempt <attempt>"
    ```
-4. Route:
-   - **If** `TEST_VERDICT` = PASS → Step 15.
-   - **If** `TEST_VERDICT` = FAIL → route on the test rounds:
-     ```bash
-     "{BKIT}" counters route --name=TEST_ATTEMPT --of=build-run-tests:current --file="{STATUS}" --workflow=build --point=build.tests --continue=progress-check --exceeded=failure-path
-     ```
-     Hold `value` as `TEST_ROUNDS` and `max` as `PAUSE_MAX`.
-     Route:
-     - **If** either exit 1 **or** `TEST_ROUNDS` = `PAUSE_MAX` → `PAUSE_STEP` = 12, `PAUSE_POINT` = `build.tests`, `PAUSE_QUESTION` = `TESTS_LOOP` → **Decision Pause** — `build.tests.maxAttempts` is used up.
-     - **If** exit 0 → read the loop's progress.
-       ```bash
-       "{BKIT}" counters progress --file="{STATUS}" --workflow=build --check=build-run-tests --fix=build-failure-remediate
-       ```
-       **If** exit non-zero → **Failure Path**. Hold `trend` as `TEST_TREND`.
-       - **If** `TEST_TREND` = `stuck` **or** `worse` → `PAUSE_STEP` = 12, `PAUSE_POINT` = `build.tests`, `PAUSE_QUESTION` = `TESTS_LOOP` → **Decision Pause**.
-       - **Else** → Step 13; a failed test round whose trend is not `stuck` or `worse` (`closing`, `unknown`) is always fixed, never asked.
-     - **Else** → **Failure Path**.
+4. Route the recorded round:
+   ```bash
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=tests
+   ```
+   Hold `attempt` as `TEST_ATTEMPT` and the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 15.
+   - **If** `LOOP_NEXT` = fix → Step 13.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
    - **Else** → **Failure Path**.
 
 ### 🔒 Gate 12 — Run Tests
@@ -1212,17 +1139,13 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** Step 12 tests FAIL.
 
-1. Read status.jsonl for repeated failing tests:
+1. Restore the test round:
    ```bash
-   "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-failure-diagnose
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=tests
    ```
-   Hold `repeatTests` as `REPEAT_TESTS`. **If** `TEST_ATTEMPT` is not held (resumed into this step) → read the test round back:
-   ```bash
-   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=current
-   ```
-   Hold `value` as `TEST_ATTEMPT`.
+   Hold `attempt` as `TEST_ATTEMPT` and `repeatLine` as `REPEAT_LINE`. This resume-only read does not route.
 2. **Subagent:** Invoke `@bkit-debug-failure-diagnose` using `spawn_agent` tool (`fork_turns: "none"`):
-   Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+   Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. Include nonempty `{REPEAT_LINE}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-{TEST_ATTEMPT}.md`.
 3. Finish:
@@ -1243,11 +1166,11 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** Step 12 tests FAIL.
 
-1. **If** `TEST_ATTEMPT` is not held (resumed into this step) → read the test round back:
+1. Restore the test round:
    ```bash
-   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=current
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=tests
    ```
-   Hold `value` as `TEST_ATTEMPT`.
+   Hold `attempt` as `TEST_ATTEMPT`. This resume-only read does not route.
 2. Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
 3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` entries when `Breaking Changes confirmed` is ticked and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
 4. **Subagent:** Invoke `@bkit-debug-failure-remediate` using `spawn_agent` tool (`fork_turns: "none"`):
@@ -1277,18 +1200,17 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
    Route — first match wins:
-   - **If** exit 81 → end turn, re-run this block.
-   - **If** exit >= 2 → **Failure Path**.
-   - **Else** → continue.
+   - **If** exit 0 **or** 1 → continue.
+   - **Else** → **Failure Path**.
      Hold `unproven` as `UNPROVEN_TESTS`.
      Route:
-   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
+   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → clear `PAUSE_LOOP` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
    - **Else** → check unsettled `HIGH` / `CRITICAL` challenge findings:
      ```bash
      "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md"
      ```
      **If** exit non-zero → **Failure Path**. Hold `unsettledHigh` as `UNSETTLED_HIGH`.
-     - **If** `UNSETTLED_HIGH` is not empty **and** no open `Question: UNSETTLED` pause or one after the latest `build-challenge` row exists → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED` → **Decision Pause**.
+     - **If** `UNSETTLED_HIGH` is not empty **and** no open `Question: UNSETTLED` pause or one after the latest `build-challenge` row exists → clear `PAUSE_LOOP` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED` → **Decision Pause**.
      - **Else** → sub-step 2.
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
    ```bash
@@ -1316,7 +1238,6 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" branches push --mode=feature --set-upstream
    ```
 5. Route:
-   - **If** exit 81 → end turn, re-run this block.
    - **If** `SUMMARY_VERDICT` = PASS **or** CONCERNS → Step 16.
    - **Else** → **Failure Path**.
 
@@ -1419,7 +1340,6 @@ Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    ```
 
    Route:
-   - **If** exit 81 → end turn, re-run this block.
    - **If** exit 0 → continue with the next instruction.
    - **Else** → **Failure Path**.
 
diff --git a/.bkit/cli.md b/.bkit/cli.md
index 0a5524923..1bb68863a 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -256,6 +256,15 @@ Acquire and release the per-feature workflow lock.
 | `acquire` | workflow | **`--kind`** **`--workflow`** **`--fid`** `--month` | Take the workflow lock, reclaiming a dead holder's; a live holder exits 8 and prints heldBy. |
 | `release` | workflow | **`--kind`** **`--workflow`** **`--fid`** `--month` `--token` | Remove a lock this caller owns (and the feature's shared-checkout record); another owner's lock is left in place. |
 
+### `loops`
+
+Route the next build fix-loop round.
+
+<!-- prettier-ignore -->
+| Verb | Use | Flags | What it does |
+| --- | --- | --- | --- |
+| `next` | workflow | **`--file`** `--workflow` **`--loop`** `--group` `--outbox` `--bkit` | Read persisted check and gate results and select the next action. |
+
 ### `plans`
 
 Parse the organised design's suggested plans and workstreams and build the advisory comment.
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 51c534a0c..c79760415 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -256,6 +256,15 @@ Acquire and release the per-feature workflow lock.
 | `acquire` | workflow | **`--kind`** **`--workflow`** **`--fid`** `--month` | Take the workflow lock, reclaiming a dead holder's; a live holder exits 8 and prints heldBy. |
 | `release` | workflow | **`--kind`** **`--workflow`** **`--fid`** `--month` `--token` | Remove a lock this caller owns (and the feature's shared-checkout record); another owner's lock is left in place. |
 
+### `loops`
+
+Route the next build fix-loop round.
+
+<!-- prettier-ignore -->
+| Verb | Use | Flags | What it does |
+| --- | --- | --- | --- |
+| `next` | workflow | **`--file`** `--workflow` **`--loop`** `--group` `--outbox` `--bkit` | Read persisted check and gate results and select the next action. |
+
 ### `plans`
 
 Parse the organised design's suggested plans and workstreams and build the advisory comment.
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index b7b15ab8f..dea619ae7 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -110,7 +110,7 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 **Rationale for the workflow files** (kept here, not in them, per `.bkit/authoring.md` § Prompts and Workflows):
 
 - **Recovery precedes failure routing:** All six workflows allow one permitted host-approved retry for a sandbox denial, or one corrected retry for an agent-authored, read-only inspection helper's logic error. Helper recovery requires both operations to read existing inputs and print to stdout, with the same inputs and intended read on retry. Verified exit status and complete output resume the interrupted sub-step without failure bookkeeping. Rewriting a helper or changing tools does not reset its retry limit. Writes, other side effects, uncertain effects, repository code, bkit commands, tests and gates keep their explicit recovery or failure routes. Pending sandbox approval pauses the operation; denied or unavailable approval retains its failure route.
-- **Tests-lock wait:** `bkit tests run`, `bkit tests red`, `bkit tests green` and `bkit branches push` exit 81 when the machine-wide tests lock stays held or the machine's 1-minute load stays at or above its limit past the host's wait budget (`--lock-wait-s` for `tests run`; `BKIT_LOCK_WAIT_S` for every command). Design, plan, build, debug and ship end the turn and re-run every test (`tests run`, `tests red`, `tests green`) or push block on 81, and a subagent handed a group gate command runs the same command again. A holder that keeps the lock too long is stopped by the lock script at its hold limit (§ Tests lock).
+- **Tests-lock wait:** `bkit tests run`, `bkit tests red`, `bkit tests green` and `bkit branches push` exit 81 when the machine-wide tests lock stays held or the machine's 1-minute load stays at or above its limit past the host's wait budget (`--lock-wait-s` for `tests run`; `BKIT_LOCK_WAIT_S` for every command). Each workflow's Commands contract governs re-entry. A holder that keeps the lock too long is stopped by the lock script at its hold limit (§ Tests lock).
 
 - **`bkit branches push` leases a personal branch:** Step 2's rebase onto `origin/dev` rewrites SHAs, so a plain push is non-fast-forward. `--mode=feature` / `--mode=abort` push with `--force-with-lease`. `dev` / `main` push plain and are never forced. Each call makes exactly one `git push`. This mirrors `rules.md` § Force push.
 - **`BKIT_VER` reads `pinnedVersion`, not `version`:** the fallback is `[ -z … ] &&`, not a piped one. A pipeline's status is the last command's, so a `| tr … || echo` fallback never fires when the grep fails.
@@ -994,13 +994,13 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 5 — Plan Current | `@bkit-build-plan-current` (skipped when the mechanical trigger clears) | Orchestrator trigger `bkit branches anchor-read --field=baseSha --against-dev-base` reads the plan's `bkit:anchor` (§ Anchor Block) and exits 12 — skipping the judgement, no agent, no artifact, its own comment naming the skip — on any of: no plan, no anchor, `baseSha` unreachable in this clone, nothing landed since it on the `dev` the branch is based on (local `dev` while it is a fast-forward of `origin/dev`, so landings not yet pushed count; else `origin/dev`). Else it prints `value` (= `BASE_SHA`) and `against` (the ref it compared with), and the agent derives its own changed-path list from it, intersects that against the paths the plan's tasks depend on, and reads per-path diffs for the intersection only. `Executable` tasks are not findings; `Reword` / `Broken` are. Judges the plan against the codebase — the design doc is not an input, and `designPath` / `designBaseSha` have no consumer here. The step's `verdict` is advisory on every value — PASS / CONCERNS / FAIL all → Step 6; CONCERNS / FAIL are recorded, comment-posted with `Affected`, and echoed as a console advisory, never blocking. Findings carry into Step 7 as a Read for `@bkit-build-plan-tasks`; build never revises the plan, a re-run of `/bkit-plan` does. |
 | 6 — Install Skills | `@bkit-build-install-skills` (skip if input contains `[skills=false]`) | If new skills installed → commit `chore({FID}): install-skills`. |
 | 7 — Plan Execute | `@bkit-build-plan-tests`, then `@bkit-build-plan-tasks` | `bkit context brief --next` writes `build-brief-{GROUP}-{n}.md` — the group's open task blocks, the earlier tasks they depend on as context, and the plan's `Reuse Inventory` rows and `Architecture & Component Changes` entries naming the open tasks' `CREATE` / `UPDATE` / `DELETE` files (rows and entries past the 8 KB work cap are left out and counted; execute then reads the plan section) — and prints `group` (null → Step 10), `workBytes` and `workCap`. When the session prompt carries run instructions beyond naming the issue, the orchestrator writes them once to `{SESSION_DIR}/brief-note.md` and passes `--note-file`, so each brief ends with a `Deviations` section the agents apply to the tasks it names. A `build-group-start` row records the commit the group starts from, once per group. The orchestrator passes paths only; each agent reads its brief, not the plan and not `build-input-{RUN}.md`. Tests half (§ Test-first): `bkit context brief --group --tests-only --file` writes `build-brief-tests-{GROUP}-{n}.md`, the open task blocks with a planned test left, the `Derived Test Matrix` rows naming their test files, no `Reuse Inventory` or `Architecture` entries; `tests` = 0 → nothing written, the tests half is skipped. `@bkit-build-plan-tests` writes the group's planned tests and nothing else (`steps finish --step=build-plan-tests --plan` refuses a diff touching a file no `TEST FIRST` line of the group names: exit 15, `source`, one re-ask), log `build-plan-tests-{GROUP}-log.md` (`WROTE` / `PASSES` / `BLOCKED` / `SOURCE` lines). Then the orchestrator runs `bkit tests red --group` once for the group: exit 0 or 3 → code half; exit 1 → the tests agent is re-invoked once with the red report, the second red's gaps stand and reach `tests green` as `unproven`, answered once at Step 15. Code half: `@bkit-build-plan-tasks`, per group `build-plan-tasks-{GROUP}-log.md`, attempt-numbered rows (`--attempt-of=build-plan-tasks:next`), one log appended across attempts. Writes stub-first then incremental `DONE — TASK {N}` / `BLOCKED — TASK {N}` log entries via `Bash echo >>`; writes source and never a planned test case (`steps finish` exit 11, `tests` naming each recorded planned test whose own lines changed since its baseline and `contradicts` naming its takeover task, one re-ask; other tests in the same file are free). Does not modify the plan — ticking is verify's job (per-task `Edit`-tick phase after impl is done is a known timeout vector; verify absorbs recovery). `bkit tasks open --plan= --group= --log=` names each task with an unticked box and neither a `DONE` nor a `BLOCKED` line (a ticked task counts as done) and prints `handover`; `handover` = true (such a task is left — the agent stopped at its turn cap) → Step 7 re-runs once for that group as a handover, not a failed attempt, its briefs leaving out the `DONE` tasks and the tests already proved red; the tracker comment shows `HANDOVER`; after that the verify→remediate loop (Step 8 → Step 9, bounded by `build.verify.maxAttempts`) absorbs the recovery. Else → Step 8. |
-| 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `steps finish --step=build-plan-verify --plan= --green=` writes the `[x]` before the verify commit — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report --no-packing` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question, recommendation taken when `ask` is false or headless). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
-| 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` (only if Step 8 CONCERNS, group gate FAIL, or the fixable-only attempt) | The verify header's `Loosened` line (`VERIFY_LOOSENED`) not `none` → no fixer this round: `@bkit-build-plan-tests` restores each named test (removed or loosened expectations back as at `base`, additions kept, a `WROTE` log line), `steps finish --step=build-plan-tests` commits it, `tests red --group` records it again, Step 8 re-runs. Else attempt-numbered: `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; reads the group's briefs for its task blocks. Group gate FAIL → Context hands the agent the group gate command (`tests run`, log `{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log`): it re-runs it after each fix until exit 0, treats each newly exposed failure as a gap of the same round, sweeps for other tests built on the same failing assumption, and logs `DONE — Group gate: exit 0` (or `BLOCKED — Group gate`); `PASS` needs that line. Prompt-enforced only: Step 8's re-run is the check. Stub-first artifact + flat append-only log (`DONE —` per gap fixed; `BLOCKED —` per blocked gap, appended via `Bash echo >>`); reads glob of own prior attempts to skip already-fixed gaps. Header `Fixed` = gaps with `DONE` this attempt. Resumed into this step (a `retry` decision) → the group's last verify round is read back first: `VERIFY_ATTEMPT` (`counters derive --position=current`), `VERIFY_VERDICT` and the group gate's verdict (`status route`), the gate counted SKIPPED when that round wrote no gate log. No progress — `bkit branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1 (neither source files nor the run's plan file changed), or `Fixed` = 0 → § Decision Pause; verify never re-runs on unchanged code and plan. Else re-run Step 8 (its next row is the next `VERIFY_ATTEMPT`). No progress after a red gate → the loop question with the base-check verdict, not a bare stop. Over `build.verify.maxAttempts` → Failure Path. |
-| 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers on the header's `Tasks` line and `steps finish --step=build-plan-verify-holistic --plan=` ticks them across groups before the verify commit; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`), recommendation taken when `ask` is false or headless; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, `Repeat tests` from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). |
+| 8 — Plan Verify | `@bkit-build-plan-verify` | Audits the group's planned tests with `tests green`, reviews its diff from the group start, and ticks satisfied tasks through `steps finish --plan --green`. PASS checks the plan and runs the group gate when a later group exists. `loops next --loop=verify` then routes `continue` to Step 7, `fix` to shared Step 9, `pause` to Decision Pause and `failure` to Failure Path. The engine owns allowances, skipped-gate state and progress. |
+| 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` | Serves verify and holistic loops. `loops next` restores attempt, gate verdict, loosened tests, scope, repeatLine and gateCommand without routing the resume read. Verify restores loosened tests through the tests writer first. The fixer reads the relevant report and prior logs, including owner sensitive-file decisions, and receives the engine's gate command on a red gate. Verify writes `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; holistic writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`. Both finish at Step 9. The post-fix engine route sends progress to Step 8 for verify or Step 7 for holistic, and no progress to Decision Pause. |
+| 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode) | Reviews the full feature and cross-group integration without running tests. Writes `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`; `steps finish --plan` ticks satisfied tasks. The holistic gate runs every round from the latest passing gate or fix snapshot, falling back to the feature base. `loops next --loop=holistic` routes clean completion to Step 11, fixes to shared Step 9, pauses to Decision Pause and unexpected verdicts to Failure Path. A completed holistic fix resumes at Step 7 to execute any takeover group before verification. |
 | 11 — Build Challenge | `@bkit-build-challenge-2`, plus `@bkit-build-challenge-1` on a large change (parallel) | At most `build.challenge.maxAttempts` rounds (`CHALLENGE_MAX`, `counters max --point=build.challenge`, plus any owner `Try again` allowance granted at Step 15; `challenge merge --round` refuses a round over it, exit 2 → Failure Path): `CHALLENGE_DONE` (`bkit status resume` `challengeDone`, the last round already merged) → Step 12 without reviewing again. `bkit challenge gate` fetches `origin dev` (offline → the last fetch, logged), then sizes the diff from the feature's start commit, on every pass (`docs/plans/**` excluded): under 300 lines and 10 files is small → the security reviewer (`-2`) runs alone and the finish and merge drop challenge-1's artifact and report; else both run. On round 1, `context diff` writes the run's diff to `tmp/bkit-diff-{FID}.md`; on round 2+, `bkit review open --step=build-challenge --round={CHALLENGE_ROUND} --artifact=tmp/bkit-diff-{FID}.md` writes the feature's own changes since round 1 (each file the branch's own commits or a hand-resolved merge changed since round 1, diffed against the feature's start commit, so nothing a `dev` merge brought in), open findings and stale-evidence widened files (falling back to the whole-run diff when the base commit is unresolved). Reviewers read the plan and the diff only and write every finding as one task block under `Findings Log` (`build-challenge-1.md`, `build-challenge-2.md`) with `Severity`, `Class`, `Fixable`, `Location`, `Goal`, `Confidence` (`proven\|likely\|possible`), `Evidence`, round-2 `Prior`, `DONE WHEN` and `TEST FIRST` (never a status). `bkit challenge merge --plan={FID}-plan.md` assigns stable finding ids, omits `rejected` findings, drops findings accepted by `key` (with legacy location fallback), appends in-goal `CRITICAL\|HIGH\|MEDIUM` findings as task blocks stamped `**Round:** N` (reopening still-open tasks at the same location and severity), writes `LOW` and out-of-goal deferrals, and prints the route: `validate` (unchecked `possible` `HIGH` / `CRITICAL` findings exist) → the orchestrator checks each highest-severity-first up to budget with `bkit:test:file` else a read-only command, opens a `CHECK_HARM` Decision Pause (`Run check` / `Skip check` / `Stop`) before any harmful check, records each result with `bkit review check`, and loops back to sub-step 5 (a second `validate` in one round → Failure Path); `none` → Step 12; `fix` → Step 7; `pause` (a `**Fixable:** false` task, `stuck` / `worse` trend, or overflow) → § Decision Pause (`Task {N} {id} [{loc}]` for tasks, `{id} [{loc}]` for overflow). Exit 22 or 23 re-runs reviewers once with the printed reason. |
-| 12 — Run Tests | — | `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration`, `static-unit` (§ Local gate scripts) — and saves the full output to `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log`; `--artifact` writes a copy clamped with `debug-evidence` to `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, which rides the step's commit (row `artifacts` + `clamped`), so the log survives the worktree. `.md`, not `.log`: `*.log` is gitignored. Exit 3 (no gate declared) / 4 (gate could not run, 126 / 127) → Failure Path, never a FAIL verdict. Pre-PR: no E2E (CI covers it on the resulting PR). Build does not run the live tier — the @live boundary needs a deployed URL, so it is validated post-merge by the push-only `bkit-tests-live` CI canary and reproduced on demand via `/bkit-debug`; build gates on local tiers only and records no `testsLiveSkipped` (out of build's scope by design, not skipped). A repo gating unit branch-coverage puts `test:coverage:unit` in `bkit:lane:unit`, so this gate and the CI unit lane run the same `package.json` script (one source for the threshold) and a coverage regression fails in the worktree here instead of only on the PR. `TEST_VERDICT` = PASS → Step 15. FAIL with a round left under `build.tests.maxAttempts` → `counters progress --check=build-run-tests --fix=build-failure-remediate`: `trend` `stuck` or `worse` → § Decision Pause (`TESTS_LOOP`: Stop / Try again), else Step 13 without asking; none left → § Decision Pause (`TESTS_LOOP`), recommendation taken when `ask` is false or headless. |
-| 13 — Failure Diagnose | `@bkit-debug-failure-diagnose` (only if Step 12 FAIL) | When any test failed in an earlier round too, gets `Repeat tests` (`status route` `repeatTests`), as Steps 9 and 10's fix rounds do. Reads the committed Step 12 test log `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md` and prior build diagnose / remediate logs. Writes `build-failure-diagnose-{TEST_ATTEMPT}.md`. Resumed into Steps 13-14 → `TEST_ATTEMPT` is read back (`counters derive --step=build-run-tests --position=current`). |
-| 14 — Failure Remediate | `@bkit-debug-failure-remediate` (only if Step 12 FAIL) | Gets `Invocation` and `Approved sensitive files` (the plan's `Sensitive-file changes` plus owner `Fix now` `Sensitive files` entries from this run's `build-decision-{RUN}-*.md`) in its Context. Writes `build-failure-remediate-{TEST_ATTEMPT}-log.md`. Stub-first artifact + flat append-only log (`DONE —` per fix step; `BLOCKED —` per blocked step, appended via `Bash echo >>`). No skip-done — each attempt is diagnosis-driven. Re-run Step 12 (its next row is the next `TEST_ATTEMPT`). |
+| 12 — Run Tests | — | `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration`, `static-unit` (§ Local gate scripts) — and saves the full output to `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log`; `--artifact` writes a copy clamped with `debug-evidence` to `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, which rides the step's commit (row `artifacts` + `clamped`), so the log survives the worktree. `.md`, not `.log`: `*.log` is gitignored. Exit 3 (no gate declared) / 4 (gate could not run, 126 / 127) → Failure Path, never a FAIL verdict. Pre-PR: no E2E (CI covers it on the resulting PR). Build does not run the live tier — the @live boundary needs a deployed URL, so it is validated post-merge by the push-only `bkit-tests-live` CI canary and reproduced on demand via `/bkit-debug`; build gates on local tiers only and records no `testsLiveSkipped` (out of build's scope by design, not skipped). A repo gating unit branch-coverage puts `test:coverage:unit` in `bkit:lane:unit`, so this gate and the CI unit lane run the same `package.json` script (one source for the threshold) and a coverage regression fails in the worktree here instead of only on the PR. After `steps finish`, `bkit loops next --loop=tests` routes `continue` to Step 15, `fix` to Step 13 and `pause` to § Decision Pause; `failure` enters Failure Path. The engine derives round allowances and progress from persisted rows. |
+| 13 — Failure Diagnose | `@bkit-debug-failure-diagnose` (only if Step 12 FAIL) | Restores `TEST_ATTEMPT` and `REPEAT_LINE` through a resume-only `loops next --loop=tests` read. Reads the committed `run-tests-{TEST_ATTEMPT}.md` and prior diagnose/remediate logs. Writes `build-failure-diagnose-{TEST_ATTEMPT}.md`. |
+| 14 — Failure Remediate | `@bkit-debug-failure-remediate` (only if Step 12 FAIL) | Restores `TEST_ATTEMPT` through a resume-only `loops next --loop=tests` read. Gets `Invocation` and `Approved sensitive files` (the plan's `Sensitive-file changes` plus owner `Fix now` `Sensitive files` entries from this run's `build-decision-{RUN}-*.md`) in its Context. Writes `build-failure-remediate-{TEST_ATTEMPT}-log.md`. Stub-first artifact + flat append-only log (`DONE —` per fix step; `BLOCKED —` per blocked step, appended via `Bash echo >>`). No skip-done — each attempt is diagnosis-driven. Re-run Step 12 (its next row is the next `TEST_ATTEMPT`). |
 | 15 — Summary | `bkit workflows summary` | Checks unproven planned tests once (`UNPROVEN`), then calls `bkit review open --step=build-challenge --file="{STATUS}"` and opens a hard-blocker `UNSETTLED` Decision Pause (`From: summary`, `Try again` / `Stop`, no `Accept`, no headless assumption) when any unsettled `HIGH` / `CRITICAL` challenge finding remains without a settled post-latest-challenge `UNSETTLED` pause; owner `Try again` grants a challenge round allowance and returns to Step 11. A holistic or verify FAIL settled by an all-Accept Decision Pause (`route` = `continue`) is a Resolved Finding, with no re-run row. Unticked plan tasks, or no plan file (`No plan file`) → FAIL. A group's execute or gaps-fix FAIL is resolved by that group's later passing verify, or by a later passing holistic verify, with no failures; a later CONCERNS verify alone leaves the FAIL. A challenge finding is resolved by its verified fix tasks, and one accepted at a Decision Pause stays a CONCERNS reason; `reviewVerdict` floors the build-challenge verdict so an unchecked or unsettled `HIGH` / `CRITICAL` finding never reads as PASS. A group's verify FAIL is resolved by a later passing holistic verify, and a group-gate or holistic-gate FAIL by a later passing Step 12 run, because a Decision Pause `Fix now` can move the fix into a new group so the failed group is never checked again. A gaps-fix FAIL is also resolved when its own gate's last run passes after a later pause that the gate re-run (`decisions apply --by=rerun`) closed for that loop and group, with `Source changed` = `false`. Commit `chore({FID}): summary` → open-PR probe → push (`-u origin {BRANCH}`). PR already open (resumed build) → push would fire CI + cloud auto-router on a branch build is still writing → probe stops run first (same probe as Step 16). `bkit-cloud.yml` backstop: no-op while build runs (`.bkit/cloud.md` § Branch-aware routing). |
 | 16 — Close Workflow & Create PR | — | `bkit:auto` re-read before close-workflow commit; open-PR probe; `bkit branches scan-diff --base=origin/dev --paths='(^\|/)(migrations\|migrate)/'` (case-insensitive, any depth — covers Supabase, Prisma, Drizzle, Rails) → `FORCE_BUILD`. `bkit prs open` (base pinned `dev`; the title is read from `{SESSION_DIR}/pr-title.txt` (`--title-file`), written with the file-write tool so it never passes through a shell command; body = the `bkit:issue` / `bkit:fid` marker + plan path; retries the create once; reads the base back → exit 6 when it is not `dev`, guarding repos whose default base is `main`); exit 80 → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`. `FORCE_BUILD` → `bkit branches force-build --open-pr=<n>` after the PR opens: ` bkit [force build]` into the PR title (`gh pr edit`; exit 80 → `update_pull_request`, re-run `--title-set`), then an empty `chore({FID}): force build bkit [force build]` commit (auto-route suffix from `--label`) pushed — its `synchronize` event starts the run that reads the new title. Never amends; an `engine-action` row skips the commit on a re-run. Then CI-Dispatch Gate (`bkit runs dispatch`). After the push, the labels are re-read once more; an absent `bkit:auto` stops nothing and only adds a `Label bkit:auto removed during this run` line to the final message. Set state `In Review`; phase label `Build` persists. Worktree persists for follow-up `/bkit-debug` or `/bkit-ship`. Final return displays `build-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. |
 
@@ -1011,7 +1011,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 One mechanism for every build question: verify gaps logged `Fixable: false`, a no-progress Step 9 attempt, challenge tasks no agent can fix (`**Fixable:** false`) or more findings than one merge takes, a failed test round after a round that made no progress, a used-up verify or tests limit, and the planned tests still unproven at Step 15. A used-up limit asks (a recommended Stop hands over resumably when `ask` is false or headless), and a go-on answer grants that loop one more allowance (§ Ask points). Every item applies `Decide or ask`: its `Recommended:` line reads `Recommended: A) {option} — step {n}: {why}` (`step 6 (goal: {goal}): {why}` when a goal decided; `Recommended: none — no step decides: {why}` for a hard blocker). `bkit decisions counts` refuses a new pause file whose recommendation names no step 1 to 6 (exit 6, nothing written) and writes `provenance: 1` on its `decision-counts` row; `decisions check` applies the same rule to a pause with that row, and a pause registered without it is read as written. `apply` copies each item's `step` and `goal` into its `decision-answer` row, and `bkit decisions record` takes `--step={n}` and, at step 6, `--goal={goal}`; `record --from-grill` reads each assumed grill line as `- Q{n} {title}: {answer} — step {n}: {why}` and keeps that why as the row's `reason` (the earlier line without a step keeps the engine's fixed reason).
 
 - **Base check:** at a pause after a red group gate (Step 8) or a red final run (Step 12), `bkit tests base --log= --out=` re-runs the failing tests on the base commit (a passing push-event CI run at that exact sha settles `none`; the last CI run on `dev` never settles anything) and prints a verdict `all|some|none|unknown` (`unknown` names its reason; `some` with unchecked cases names them too). `decisions counts --base-check=` words the engine's loop question from it: `all` recommends `Stop` and tells the owner to fix `dev` first (adopt mode: also merge `dev` into the branch before resuming); `some` at a used-up limit recommends `Decide` (`Stop` with no items), because the failures red on base keep any further round from a green gate; `Try again` stays offered in every case. The header carries `Gate: FAIL`, and the round counts include the gate's failing tests, so a red gate never shows `0 → 0`. Gate and suite failures are never items.
-- **Resume into a red-gate pause:** `openDecision.gate` = `FAIL`, `openDecision` `status` = `OPEN` and the loop question is the pause's only undecided question → the resume skips the question and re-runs the gate first (`decisions route --rerun`, which grants no allowance); any other `Gate: FAIL` pause (a `DECIDED` / `ASSUMED` file, which keeps the owner's route, a file with no loop question, or undecided item questions) resumes at **Decision Pause** step 3. Green → the build continues without asking; still red → the pause is asked again with fresh numbers. `questions` = 0 when the pause has no readable question. A readable pause from a run started before `decisionLayout` can have questions with `counted` = false and resumes normally. An ordinary pause takes both `rerunFrom` and the owner's `show` lines from its latest valid `decisions counts`, including after a repair retry. A resumed pause that needs repair or has a valid counts row and needs an answer takes both from its successful `decisions check`. Each pause replaces both values, including an empty display or a null route. A readable uncounted legacy pause shows its in-file questions. On resume, only a pause that needs repair and has no counts row runs `decisions counts`. A checked file that holds items against a `Stop` loop question, or no item against a `Decide` one, therefore makes check exit 6 after the one fix, and the run ends in the **Failure Path**. That state arises only when the run stops inside **Decision Pause** step 2 between `decisions counts` and its re-run (step 2 itself recovers, since it re-runs both commands), for example after an en-dash `**Q2 – …:**` item that counts did not see and the rewrite writes correctly, or when the file is edited by hand after the check. A counted pause is never skipped as unwritten, so no resume rebuilds the row. After the Failure Path the next `/bkit-build` starts a new run, which never reads this run's pause file. Within the same run, moving the pause file away makes the resume follow the step rows, and the step that raised the pause writes it again under the same number, with a new `decision-counts` row that wins. Re-running `decisions counts` by hand needs the pause's own count flags: the last row wins, so a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`). An uncounted `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause with no readable questions first gets a bare `decisions counts`, since it takes no count flag. For other uncounted pauses without readable questions, `openDecision` skips the file and the build summary omits it: the step rows route the resume as if the file was never written, to the gate's step (Step 8, 10 or 12) or, after a fix step, to the step that fix step resumes at (Step 7 after a holistic fix, Step 8 after a plan-gaps fix). A pause the resume reaches again rebuilds the counts and base check and writes the file under the same number, since that number counts `build-decision` rows and the pause wrote none.
+- **Resume into a red-gate pause:** `openDecision.gate` = `FAIL`, `openDecision` `status` = `OPEN` and the loop question is the pause's only undecided question → the resume skips the question and re-runs the gate first (`decisions route --rerun`, which grants no allowance); any other `Gate: FAIL` pause (a `DECIDED` / `ASSUMED` file, which keeps the owner's route, a file with no loop question, or undecided item questions) resumes at **Decision Pause** step 3. A lone rerun answer after the latest counts, before any naming `build-decision` row, also restores the gate rerun from pre-answer counts. Green → the build continues without asking; still red → the pause is asked again with fresh numbers. `questions` = 0 when the pause has no readable question. A readable pause from a run started before `decisionLayout` can have questions with `counted` = false and resumes normally. An ordinary pause takes both `rerunFrom` and the owner's `show` lines from its latest valid `decisions counts`, including after a repair retry. A resumed pause that needs repair or has a valid counts row and needs an answer takes both from its successful `decisions check`. Each pause replaces both values, including an empty display or a null route. A readable uncounted legacy pause shows its in-file questions. On resume, only a pause that needs repair and has no counts row runs `decisions counts`. A checked file that holds items against a `Stop` loop question, or no item against a `Decide` one, therefore makes check exit 6 after the one fix, and the run ends in the **Failure Path**. That state arises only when the run stops inside **Decision Pause** step 2 between `decisions counts` and its re-run (step 2 itself recovers, since it re-runs both commands), for example after an en-dash `**Q2 – …:**` item that counts did not see and the rewrite writes correctly, or when the file is edited by hand after the check. A counted pause is never skipped as unwritten, so no resume rebuilds the row. After the Failure Path the next `/bkit-build` starts a new run, which never reads this run's pause file. Within the same run, moving the pause file away makes the resume follow the step rows, and the step that raised the pause writes it again under the same number, with a new `decision-counts` row that wins. Re-running `decisions counts` by hand needs the pause's own count flags: the last row wins, so a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`). An uncounted `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause with no readable questions first gets a bare `decisions counts`, since it takes no count flag. For other uncounted pauses without readable questions, `openDecision` skips the file and the build summary omits it: the step rows route the resume as if the file was never written, to the gate's step (Step 8, 10 or 12) or, after a fix step, to the step that fix step resumes at (Step 7 after a holistic fix, Step 8 after a plan-gaps fix). A pause the resume reaches again rebuilds the counts and base check and writes the file under the same number, since that number counts `build-decision` rows and the pause wrote none.
 - **Resume after the answers:** a run stopped after step 6 wrote the answers (`Status: DECIDED` or `ASSUMED`) but before `steps finish --step=build-decision` has a decision file no `build-decision` row names; `openDecision` returns it, so the resume goes back to step 3 and step 5 reuses the task each `fixTask` names. An item `bkit decisions answers` already lists as answered writes nothing again: no second `docs/decisions.jsonl` row, no second title suffix, no second `TEST EXCEPTION`. A decided file a `build-decision` row names is not reopened, and `decisions counts` is unchanged.
 - **Record:** the orchestrator writes `build-decision-{RUN}-{K}.md` with the file tool, and `bkit decisions check` refuses a file without lettered options with effects, a Recommended and a Default if unanswered line per question, or a file no `decision-counts` row names, or one numbered from `Q2` whose row holds no loop question, or one whose row's loop question was built for a different question count (exit 6, the `problem` printed); `decisions apply` (`--by=headless`, `owner` or `rerun`) writes no row for a file `decisions check` refuses and exits 6 (owner and rerun pass an old file). `bkit decisions counts` runs for every pause and records the engine's numbers as a `decision-counts` row (a bare row when no count applies). Only an old file keeps its own answer lines: a `Status` header, no `decision-counts` row, in a run whose `workflow-started` row has no `decisionLayout` field (started before this engine). Any other file's `Status:` and `Decision:` lines are never answers, and no answer row settles it while `decisions check` refuses it, nor one written before its first `decision-counts` row. Every answer is a `decision-answer` row in `status.jsonl`, never a line in the orchestrator's file; a pause is open while the `Status` the rows give is `OPEN`. The file holds the header (`Question` (`VERIFY_GAPS|CHALLENGE|TESTS_LOOP|CHANGED_TESTS|UNPROVEN`), `From` (`verify` / `holistic` / `challenge` / `tests` / `summary`), `Pause step`, `Group` (verify), `Verify attempt` or `Test attempt`, `Plan`), then one item per question in the question layout (§ Ask points). A loop pause's `{workflow} {point}: attempt {n} of {max}` line (`{n}` the rounds run, never above `{max}`: an `--attempt` above `--max` is the round the limit refused), `## Progress` block and loop question `Q1` (`--loop`) are never in the file: they are the counts row's `loop` and the `show` lines `decisions counts` prints; a `VERIFY_GAPS` item, verify or holistic, is titled `Task {N}` when its gap names a task, so the `tasks tick --decision` tick finds it; an item answered `Fix now` also gets a `fixTask` on its `decision-answer` row, naming the task that carries its fix, which the summary checks. Status ends `DECIDED`, or `ASSUMED` while an assumed accept is in it. The owner's own words go in `Owner:` lines at the end of the file.
 - **Who asks:**
diff --git a/.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts b/.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts
index bd2145043..db8463e07 100644
--- a/.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts
+++ b/.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts
@@ -45,6 +45,19 @@ import { ASK_POINTS, SETTLE_POINTS } from "../../shared/settings";
 
 const REPO_ROOT = path.resolve(__dirname, "../../../../..");
 
+it("bkit-build routes verify, holistic, and tests via loops next with zero counters route calls while keeping ask points, exhausted-limit pauses, and attempt counters live", () => {
+  const text = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/workflows/bkit-build.md"), "utf8");
+  expect(text).not.toContain("counters route");
+  for (const loop of ["verify", "holistic", "tests"]) {
+    expect(text).toMatch(new RegExp(`loops next[^\\n]*--loop=${loop}`));
+    expect(text).toContain(`build.${loop}`);
+  }
+  for (const counter of ["VERIFY_ATTEMPT", "HOLISTIC_ATTEMPT", "TEST_ATTEMPT"])
+    expect(text).toContain(counter);
+  expect(text).not.toMatch(/(?:limit|allowance)[^\n]*(?:used up|exhausted)[^\n]*Failure Path/i);
+  expect(text).toContain("Decision Pause");
+});
+
 /**
  * Strip all fenced code blocks (``` ... ``` or wider). The backreference
  * requires the SAME backtick count on open and close, so a 4-backtick outer
diff --git a/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts b/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts
index 0c399c3b7..493280319 100644
--- a/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts
+++ b/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts
@@ -13,6 +13,7 @@ import * as path from "node:path";
 import { describe, expect, it } from "vitest";
 
 import { debugStart } from "../../commands/workflow/status.js";
+import { loopFixture } from "../../../../../tests/fixtures/loop-router.js";
 import {
   BKIT_BUILD_GATES,
   BKIT_DEBUG_GATES,
@@ -25,6 +26,43 @@ const REPO_ROOT = path.resolve(__dirname, "../../../../..");
 const PROMPTS_DIR = getPromptsRoot();
 const WORKFLOWS_DIR = getWorkflowsRoot();
 
+it("bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its nine test or push exit lists", () => {
+  const text = fs.readFileSync(path.join(WORKFLOWS_DIR, "bkit-build.md"), "utf8");
+  expect(text.match(/exit 81[^\n]*end turn[^\n]*re-run/g)).toHaveLength(1);
+  const start = text.search(/^### .*Step 1 —/m);
+  expect(start).toBeGreaterThan(0);
+  expect(text.slice(0, start)).toMatch(/exit 81[^\n]*end turn[^\n]*re-run/);
+  expect(text.slice(start)).not.toMatch(/exit 81[^\n]*end turn[^\n]*re-run/);
+  const greenRoutes = [...text.matchAll(/tests green[^\n]*\n\s*```([\s\S]*?)(?=\n\d+\.|\n###)/g)];
+  expect(greenRoutes).toHaveLength(2);
+  for (const route of greenRoutes) expect(route[1]).not.toMatch(/exit >= 2/);
+  const catalog = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/.bkit/workflows.md"), "utf8");
+  expect(catalog).not.toMatch(/exit 81[^\n]*end turn[^\n]*re-run/);
+  expect(catalog).toContain("1-minute");
+  expect(catalog).toContain("tests red");
+  expect(catalog).toContain("tests green");
+});
+
+it("loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate", async () => {
+  for (const loop of ["verify", "holistic"]) {
+    const f = loopFixture();
+    try {
+      f.check(loop, "FAIL");
+      f.gate(loop, "FAIL");
+      const result = await f.next(loop);
+      expect(result.code, result.err).toBe(0);
+      expect(String(result.json.gateCommand)).toContain("/opt/test/bkit");
+      expect(String(result.json.gateCommand)).toContain("tests run");
+      const names: Record<string, string> = { verify: "Group gate", holistic: "Holistic gate" };
+      expect(String(result.json.gateCommand)).toContain(names[loop]);
+      const text = fs.readFileSync(path.join(WORKFLOWS_DIR, "bkit-build.md"), "utf8");
+      expect(text).toMatch(/Invoke `@bkit-build-plan-gaps-remediate`[\s\S]*?\{GATE_COMMAND\}/);
+    } finally {
+      f.cleanup();
+    }
+  }
+});
+
 // The canonical authoring surfaces. Host renders under .claude/ .cursor/
 // .opencode/ are generated from these by `bkit install` and are not inspected.
 function canonicalFiles(): Array<{ rel: string; body: string }> {
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index d762fd23a..6ca4e309c 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -26,6 +26,55 @@ const ALL = ["auto", ...PHASES] as const;
 const workflow = (name: string) =>
   fs.readFileSync(path.join(REPO_ROOT, ".bkit", "core", "workflows", `bkit-${name}.md`), "utf-8");
 
+it("Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values", () => {
+  const text = workflow("build");
+  for (const number of [8, 9, 10, 12]) {
+    const body = stepBody(text, new RegExp(`Step ${number} —`));
+    expect(body).toMatch(/loops next/);
+    expect(body).not.toMatch(
+      /counters route|status route[^\n]*--require=(?:verdict|repeat-tests|loosened|scope)/,
+    );
+    expect(body).not.toMatch(
+      /\*\*If\*\*[^\n]*(?:VERIFY_VERDICT|HOLISTIC_VERDICT|GATE_VERDICT|LIMIT_EXCEEDED|REPEAT_TESTS)/,
+    );
+  }
+  const fixes = stepBody(text, /Step 9 —/);
+  expect(fixes).toContain("--step=build-plan-gaps-remediate ");
+  expect(fixes).toContain("--step=build-plan-gaps-remediate-holistic ");
+  expect(fixes).toContain("--number=9");
+  expect(fixes).toContain('--who="{HELPER_WHO}"');
+  expect(fixes).toContain("Code failure: NEXT_STEP");
+  expect(fixes).toContain("APPROVED_SENSITIVE");
+  expect(fixes).toMatch(
+    /Invoke `@bkit-build-plan-gaps-remediate`[^\n]*(?:\n[^\n]*){0,4}Read:[^\n]*sensitive-file/,
+  );
+});
+
+it("Steps 8, 9 and 10 each have fewer condition occurrences (26, 19, 27) and condition lines (26, 14, 24) than at 138a8e9e1", () => {
+  for (const [number, occurrences, lines] of [
+    [8, 26, 26],
+    [9, 19, 14],
+    [10, 27, 24],
+  ]) {
+    const body = stepBody(workflow("build"), new RegExp(`Step ${number} —`));
+    expect([...body.matchAll(/\*\*(?:If|Else if|Else)\*\*/g)].length).toBeLessThan(occurrences!);
+    expect(
+      body.split("\n").filter((line) => /\*\*(?:If|Else if|Else)\*\*/.test(line)).length,
+    ).toBeLessThan(lines!);
+  }
+});
+
+it("Step 10 deletes sub-steps 8-11, HOLISTIC_ATTEMPT resume checks, GATE_VERDICT resume read-backs, and dead Gate rerun overrides", () => {
+  const text = workflow("build");
+  const body = stepBody(text, /Step 10 —/);
+  expect(body).not.toMatch(/^(?:8|9|10|11)\. /m);
+  expect(body).not.toMatch(
+    /HOLISTIC_ATTEMPT[^\n]*(?:unset|not held)|(?:unset|not held)[^\n]*HOLISTIC_ATTEMPT/,
+  );
+  expect(body).not.toMatch(/status route[^\n]*--require=gate|GATE_VERDICT[^\n]*(?:unset|not held)/);
+  expect(text).not.toMatch(/VERIFY_VERDICT = PASS|HOLISTIC_VERDICT = PASS/);
+});
+
 describe("workflow queue handoffs", () => {
   it("close issues labels lines pass the lifecycle --next value", () => {
     for (const tracker of ["github", "linear", "jira"] as const) {
diff --git a/.bkit/core/engine/commands/conventions.test.ts b/.bkit/core/engine/commands/conventions.test.ts
index 8682d7d27..124d8afa8 100644
--- a/.bkit/core/engine/commands/conventions.test.ts
+++ b/.bkit/core/engine/commands/conventions.test.ts
@@ -179,7 +179,7 @@ const HELPER_SOURCES = new Set([
   // The commit a feature's work starts after and its diff range, read by `context diff`, `challenge`, `branches` and `status`.
   path.join("commands", "workflow", "feature-base.ts"),
   // The build fix loops and each one's test step, read by `decisions`, `status` and `counters`.
-  path.join("commands", "workflow", "loops.ts"),
+  path.join("commands", "workflow", "loop-defs.ts"),
   // The decision-file readers and the skip and gate re-run rules, read by `decisions`, `status`, `steps` and `tasks`.
   path.join("commands", "workflow", "open-decision.ts"),
   // The `tests changed` verb, registered on `bkit tests` in tests.ts.
@@ -202,6 +202,20 @@ const HELPER_SOURCES = new Set([
   path.join("commands", "ci", "push-gate.ts"),
 ]);
 
+it("registered commands include bkit loops next with workflow conventions", async () => {
+  const command = COMMANDS.find((candidate) => candidate.noun === "loops")!;
+  expect(command).toBeDefined();
+  expect(command.verbs.next).toBeDefined();
+  expect(conventionProblems(command, await ownCodesReturned("commands/workflow/loops.ts"))).toEqual(
+    [],
+  );
+  expect(HELPER_SOURCES.has(path.join("commands", "workflow", "loops.ts"))).toBe(false);
+  expect(HELPER_SOURCES.has(path.join("commands", "workflow", "loop-defs.ts"))).toBe(true);
+  expect(command.verbs.next!.flags.map((flag) => flag.name)).toEqual(
+    expect.arrayContaining(["file", "workflow", "loop", "group", "outbox", "bkit"]),
+  );
+});
+
 /** Every way a command source breaks "exports a command, and each is in COMMANDS"; empty = conforms. */
 async function exportProblems(rel: string): Promise<string[]> {
   const cmds = await exportedCommands(rel);
diff --git a/.bkit/core/engine/commands/registry.ts b/.bkit/core/engine/commands/registry.ts
index 5688ef61e..c21bca437 100644
--- a/.bkit/core/engine/commands/registry.ts
+++ b/.bkit/core/engine/commands/registry.ts
@@ -20,6 +20,7 @@ import { guardCommand } from "./workflow/guard.js";
 import { issuesCommand } from "./workflow/issues.js";
 import { ledgersCommand } from "./workflow/ledgers.js";
 import { locksCommand } from "./workflow/locks.js";
+import { loopsCommand } from "./workflow/loops.js";
 import { plansCommand } from "./workflow/plans.js";
 import { prsCommand } from "./workflow/prs.js";
 import { repoCommand } from "./workflow/repo.js";
@@ -38,6 +39,7 @@ import { worktreesCommand } from "./workflow/worktrees.js";
 export const COMMANDS: CommandSpec[] = [
   statusCommand,
   countersCommand,
+  loopsCommand,
   stepsCommand,
   tasksCommand,
   runtimeCommand,
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index 4571349b1..1435da2cc 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -37,7 +37,7 @@ import {
   type EscalateWorkflow,
 } from "../../shared/settings.js";
 import { oneLine } from "../../shared/text.js";
-import { LOOPS } from "./loops.js";
+import { LOOPS } from "./loop-defs.js";
 import {
   checkoutOf,
   decisionHeader,
@@ -887,7 +887,7 @@ function pointLimit(
   });
 }
 
-function limitOf(o: {
+export function limitOf(o: {
   cwd: string;
   point: AskPoint;
   run: { file: string; workflow: string } | undefined;
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index b5556e1b2..1d6676475 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -1690,7 +1690,14 @@ describe("bkit decisions counts", () => {
       const { root, logs } = checkout();
       const out = orchestratorPause(logs, [], 2, false);
       fs.writeFileSync(out, fs.readFileSync(out, "utf-8").replace("From: verify", `From: ${from}`));
-      const status = statusOf(logs, [0]);
+      const status = roundsAt(root, logs, [0]);
+      if (from === "holistic")
+        fs.writeFileSync(
+          status,
+          fs
+            .readFileSync(status, "utf8")
+            .replaceAll('"step":"build-plan-verify"', '"step":"build-plan-verify-holistic"'),
+        );
       const r = await run(
         [
           "decisions",
@@ -5182,6 +5189,52 @@ describe("bkit decisions route", () => {
     ["Task 3 gap", "Accept (assumed) — headless"],
   ];
 
+  it("decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps", async () => {
+    const retry = fixture({ pause: pauseText({ from: "holistic", loop: "Try again — progress" }) });
+    const result = await retry.route();
+    expect(result.code, result.err).toBe(0);
+    expect(result.json).toMatchObject({
+      route: "retry",
+      step: "build-plan-gaps-remediate-holistic",
+      number: 9,
+      subStep: 1,
+    });
+    for (const [from, number, subStep] of [
+      ["verify", 8, 7],
+      ["holistic", 10, 4],
+    ] as const) {
+      const f = fixture({
+        pause: pauseText({
+          from,
+          headers: ["Source changed: false", "Gate: FAIL"],
+          loop: "Try again — progress",
+        }),
+      });
+      expect((await f.route("--rerun")).json).toMatchObject({ number, subStep });
+    }
+  });
+
+  it("decisions route recovers missing verification commits without an allowance or tick", async () => {
+    for (const from of ["verify", "holistic"]) {
+      for (const headers of [[], ["Source changed: false"]]) {
+        const f = fixture({
+          pause: pauseText({ from, headers, items: [["Task 1 gap", "Accept — minor"]] }),
+          verified: () => [
+            rowOf("build-plan-verify", 1, "f".repeat(40), { group: 1 }),
+            rowOf("build-plan-verify-holistic", 2, "f".repeat(40)),
+          ],
+        });
+        const before = fs.readFileSync(f.plan, "utf8");
+        const result = await f.route();
+        expect(result.code, result.err).toBe(0);
+        expect(result.json.recovery).toBe(true);
+        expect(f.allowances()).toEqual([]);
+        expect(ticks(f.plan)).toEqual([]);
+        expect(fs.readFileSync(f.plan, "utf8")).toBe(before);
+      }
+    }
+  });
+
   it("decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once", async () => {
     const cases: Array<{
       name: string;
@@ -5260,7 +5313,7 @@ describe("bkit decisions route", () => {
         pause: pauseText({ from: "holistic", loop: "A", items: ACCEPT }),
         route: "retry",
         step: "build-plan-gaps-remediate-holistic",
-        number: 10,
+        number: 9,
         ticked: [],
       },
       {
@@ -5497,8 +5550,8 @@ describe("bkit decisions route", () => {
         name: "mixed holistic",
         pause: pauseText({ from: "holistic", headers: gateFail, loop: "A", items: ACCEPT }),
         step: "build-plan-gaps-remediate-holistic",
-        number: 10,
-        shape: { subStep: 8 },
+        number: 9,
+        shape: { subStep: 1 },
         gateRerun: false,
       },
     ];
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 281b187d5..5455c4bf4 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -53,7 +53,7 @@ import {
   loopProgress,
 } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
-import { type FixLoop, LOOPS, loopGateStep } from "./loops.js";
+import { type FixLoop, LOOPS, loopGateStep } from "./loop-defs.js";
 import {
   checkProblem,
   checkoutOf,
@@ -2004,7 +2004,7 @@ export const decisionsCommand: CommandSpec = {
           target = resolveDecisionTarget("build", rerun.rerunFrom, undefined, { openTakeover });
           if (target !== "build-plan-tasks")
             subStep = rerun.rerunFrom === "verify" ? 7 : rerun.rerunFrom === "holistic" ? 4 : 1;
-        } else if (target === "build-plan-gaps-remediate-holistic") subStep = 8;
+        }
         if (target === undefined)
           return refuse(`no step follows route ${route} from a ${from || "headerless"} pause`);
 
diff --git a/.bkit/core/engine/commands/workflow/loop-defs.test.ts b/.bkit/core/engine/commands/workflow/loop-defs.test.ts
new file mode 100644
index 000000000..47745142a
--- /dev/null
+++ b/.bkit/core/engine/commands/workflow/loop-defs.test.ts
@@ -0,0 +1,27 @@
+import * as fs from "node:fs";
+import { describe, expect, it } from "vitest";
+import { LOOPS, buildLoops, fixTestStep, gatedCheckStep, loopGateStep } from "./loop-defs.js";
+
+describe("loop definitions", () => {
+  it("loop-defs exports all five LOOPS entries and helpers with zero command-module imports", () => {
+    expect(Object.keys(LOOPS).sort()).toEqual(["fix", "holistic", "soak", "tests", "verify"]);
+    expect(buildLoops()).toEqual([LOOPS.verify, LOOPS.holistic, LOOPS.tests]);
+    expect(LOOPS.fix!.workflow).toBe("debug");
+    expect(LOOPS.soak!.workflow).toBe("debug");
+    expect(loopGateStep(LOOPS.verify!, 2)).toBe("build-group-gate-2");
+    expect(loopGateStep(LOOPS.verify!)).toBeUndefined();
+    expect(loopGateStep(LOOPS.holistic!)).toBe("build-holistic-gate");
+    expect(loopGateStep(LOOPS.tests!)).toBeUndefined();
+    expect(fixTestStep("build-plan-gaps-remediate", 2)).toBe("build-group-gate-2");
+    expect(fixTestStep("build-plan-gaps-remediate-holistic")).toBe("build-holistic-gate");
+    expect(fixTestStep("build-failure-diagnose")).toBe("build-run-tests");
+    expect(fixTestStep("debug-failure-diagnose")).toBe("debug-run-tests");
+    expect(fixTestStep("unknown")).toBeUndefined();
+    expect(gatedCheckStep("build-plan-gaps-remediate")).toBe("build-plan-verify");
+    expect(gatedCheckStep("build-plan-gaps-remediate-holistic")).toBe("build-plan-verify-holistic");
+    expect(gatedCheckStep("build-failure-diagnose")).toBeUndefined();
+    const source = fs.readFileSync(new URL("./loop-defs.ts", import.meta.url), "utf8");
+    expect(source).not.toMatch(/(?:import|export)\s[^;]*\bfrom\s*["'][.]/);
+    expect(source).not.toMatch(/import\s*\(/);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/loop-defs.ts b/.bkit/core/engine/commands/workflow/loop-defs.ts
new file mode 100644
index 000000000..eb14d193c
--- /dev/null
+++ b/.bkit/core/engine/commands/workflow/loop-defs.ts
@@ -0,0 +1,108 @@
+// The build fix loops, and the step whose test-run rows judge each fix round.
+
+export interface FixLoop {
+  /** The workflow whose decision or loop question the loop belongs to. */
+  workflow: "build" | "debug";
+  /** The loop question's title in a decision file. */
+  title: string;
+  /** The step that counts the loop's problems. */
+  check: string;
+  /** The step that fixes them. */
+  fix: string;
+  /** The `build {point}: attempt` line's name. */
+  point: string;
+  /** Only the rounds after the check's last clean round count: the loop reopens. */
+  sinceClean?: true;
+  /** The gate's test-run step (prefix for a grouped loop): its failing tests join each round's count. */
+  gate?: string;
+  /** The gate's name in the decision file's progress lines. */
+  gateTitle?: string;
+  /** The gate runs per task group: its test-run step is `{gate}-{group}`. */
+  grouped?: true;
+}
+
+export const LOOPS: Readonly<Record<string, FixLoop>> = {
+  verify: {
+    workflow: "build",
+    title: "Verify",
+    check: "build-plan-verify",
+    fix: "build-plan-gaps-remediate",
+    point: "verify",
+    gate: "build-group-gate",
+    gateTitle: "Group gate",
+    grouped: true,
+  },
+  // The whole-feature check reopens after each clean round, so its loop starts there. Its allowance is `build.holistic`.
+  holistic: {
+    workflow: "build",
+    title: "Holistic verify",
+    check: "build-plan-verify-holistic",
+    fix: "build-plan-gaps-remediate-holistic",
+    point: "holistic",
+    sinceClean: true,
+    gate: "build-holistic-gate",
+    gateTitle: "Holistic gate",
+  },
+  tests: {
+    workflow: "build",
+    title: "Tests",
+    check: "build-run-tests",
+    fix: "build-failure-diagnose",
+    point: "tests",
+  },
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
+};
+
+export const buildLoops = () => Object.values(LOOPS).filter((l) => l.workflow === "build");
+
+/** Fix steps outside the build loops, and the test step each one's rounds are judged by. */
+export const OTHER_FIX_TESTS: Readonly<Record<string, string>> = {
+  "debug-failure-diagnose": "debug-run-tests",
+};
+
+/**
+ * The test-run step a loop's gate writes: the gate, with `-{group}` appended for a grouped
+ * loop. Undefined for a loop with no gate, or a grouped loop given no group.
+ */
+export function loopGateStep(loop: FixLoop, group?: number): string | undefined {
+  if (loop.gate === undefined) return undefined;
+  if (loop.grouped !== true) return loop.gate;
+  return group === undefined ? undefined : `${loop.gate}-${group}`;
+}
+
+/**
+ * The step whose test-run rows show what a fix step's rounds left failing: the loop's gate
+ * (with the group for a grouped loop), else its check; `debug-failure-diagnose` gives
+ * `debug-run-tests`. Undefined for any other step, or a grouped loop given no group.
+ */
+export function fixTestStep(fix: string, group?: number): string | undefined {
+  const other = OTHER_FIX_TESTS[fix];
+  if (other !== undefined) return other;
+  const loop = buildLoops().find((l) => l.fix === fix);
+  if (loop === undefined) return undefined;
+  return loop.gate === undefined ? loop.check : loopGateStep(loop, group);
+}
+
+/**
+ * The check step whose current attempt a fix step's round follows, for a loop whose gate
+ * does not run on every round: the gate's newest row can belong to an older attempt.
+ * Undefined for a loop with no gate, whose test step is the check itself.
+ */
+export function gatedCheckStep(fix: string): string | undefined {
+  const loop = buildLoops().find((l) => l.fix === fix);
+  return loop?.gate === undefined ? undefined : loop.check;
+}
diff --git a/.bkit/core/engine/commands/workflow/loops.test.ts b/.bkit/core/engine/commands/workflow/loops.test.ts
index 20d6bea0a..197c98545 100644
--- a/.bkit/core/engine/commands/workflow/loops.test.ts
+++ b/.bkit/core/engine/commands/workflow/loops.test.ts
@@ -1,7 +1,370 @@
-import { describe, expect, it } from "vitest";
+import { afterEach, describe, expect, it } from "vitest";
+import * as fs from "node:fs";
+import * as path from "node:path";
+import { loopFixture } from "../../../../../tests/fixtures/loop-router.js";
+import { WORKFLOW_STEPS } from "./step-table.js";
+import { CommandError, parseFlags } from "../lib.js";
+import { COMMANDS } from "../registry.js";
 
 import { LOOPS, fixTestStep, gatedCheckStep, loopGateStep } from "./loops.js";
 
+const fixtures: ReturnType<typeof loopFixture>[] = [];
+const fixture = (ask = true, max = 2) => {
+  const f = loopFixture(ask, max);
+  fixtures.push(f);
+  return f;
+};
+const rebaseGroupStart = (f: ReturnType<typeof fixture>) => {
+  f.rows.find((row) => row.step === "build-group-start")!.parentSha = "e".repeat(40);
+  f.save();
+  f.git("add", ".");
+  f.git(
+    "-c",
+    "user.name=test",
+    "-c",
+    "user.email=test@example.invalid",
+    "commit",
+    "-qm",
+    "rebased group-start",
+  );
+};
+const fixMode: Record<string, { step: string; group: Record<string, number> }> = {
+  verify: { step: "build-plan-gaps-remediate", group: { group: 1 } },
+  holistic: { step: "build-plan-gaps-remediate-holistic", group: {} },
+};
+const fixedHeader: Record<string, string> = { "0": "Fixed: 0\n", "1": "Fixed: 1\n", absent: "" };
+const postFixNext = (changed: string, fixed: string) =>
+  changed !== "none" && fixed !== "0" ? "continue" : "pause";
+afterEach(() => {
+  for (const f of fixtures.splice(0)) f.cleanup();
+});
+
+const decisionResume = (f: ReturnType<typeof fixture>, loop: string, route: string) => {
+  const file = f.report(
+    "build-decision-1-1.md",
+    `Question: CHALLENGE\nFrom: ${loop}\nGroup: 1\nSource changed: false\nGate: FAIL\n\n**Q1 — Verify loop:** another round?\nA) Try again — retry\nB) Decide — decide\nRecommended: A) Try again — step 3: progress\n`,
+  );
+  f.row("decision-counts", {
+    file,
+    sourceChanged: false,
+    gate: "FAIL",
+    loop: {
+      title: "Verify",
+      options: ["Try again", "Decide"],
+      recommended: "Try again",
+      reason: "progress",
+    },
+  });
+  f.row("decision-answer", { file, q: 1, by: "owner", answer: "Try again — progress" });
+  f.step("build-decision", { route, artifacts: [file] });
+};
+
+it("loops next emits executable gate flags and workflow pause discriminators", async () => {
+  const f = fixture(true, 1);
+  f.check("verify", "FAIL");
+  const result = await f.next("verify");
+  expect(result.json.pauseQuestion).toBe("VERIFY_GAPS");
+  expect(result.json.gateCommand).toContain("--gate=bkit:gate:static-unit");
+  expect(result.json.gateCommand).toContain("--workflow=build");
+  expect(result.json.gateCommand).toContain("--log=");
+  expect(result.json.gateCommand).not.toMatch(/--(?:name|outbox|group-base)=/);
+  const args = String(result.json.gateCommand)
+    .match(/(?:'[^']*'|[^\s'])+/g)!
+    .slice(3)
+    .map((arg) => arg.replaceAll("'", ""));
+  const flags = parseFlags(
+    args,
+    COMMANDS.find((command) => command.noun === "tests")!.verbs.run!.flags,
+  );
+  expect(flags).toMatchObject({
+    gate: ["bkit:gate:static-unit"],
+    workflow: "build",
+    step: "build-group-gate-1-fix",
+  });
+  expect(flags.log).toBeTypeOf("string");
+});
+
+it("loops next identifies completed fix pause steps and holistic fix counts", async () => {
+  for (const [loop, pauseStep] of [
+    ["verify", 9],
+    ["holistic", 10],
+  ] as const) {
+    const f = fixture();
+    f.check(loop, "FAIL");
+    f.step(fixMode[loop]!.step, {
+      attempt: 1,
+      ...fixMode[loop]!.group,
+      artifacts: [f.report("fix.md", "Verdict: PASS\nFixed: 0\n")],
+    });
+    expect((await f.next(loop)).json).toMatchObject({
+      next: "pause",
+      pauseQuestion: "VERIFY_GAPS",
+      pauseLoop: null,
+      pauseStep,
+      pauseAttempt: 1,
+    });
+  }
+});
+
+it("loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume", async () => {
+  for (const state of ["SKIPPED", "PASS", "FAIL"]) {
+    const f = fixture();
+    f.check("verify", "FAIL");
+    const gates: Record<string, () => void> = {
+      SKIPPED: () => {},
+      PASS: () => f.gate("verify", "PASS"),
+      FAIL: () => f.gate("verify", "FAIL"),
+    };
+    gates[state]!();
+    decisionResume(f, "verify", "retry");
+    const result = await f.next("verify");
+    expect(result.json).toMatchObject({ next: "fix", attempt: 1, gateVerdict: state });
+    expect(result.json).toHaveProperty("loosened");
+    expect(result.json).toHaveProperty("repeatLine");
+    expect(String(result.json.gateCommand)).toContain("/opt/test/bkit");
+  }
+});
+
+it("loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume", async () => {
+  for (const state of ["SKIPPED", "PASS", "FAIL"]) {
+    const f = fixture();
+    f.check("holistic", "FAIL");
+    const gates: Record<string, () => void> = {
+      SKIPPED: () => {},
+      PASS: () => f.gate("holistic", "PASS"),
+      FAIL: () => f.gate("holistic", "FAIL"),
+    };
+    gates[state]!();
+    decisionResume(f, "holistic", "retry");
+    const result = await f.next("holistic");
+    expect(result.json).toMatchObject({ next: "fix", attempt: 1, gateVerdict: state });
+    expect(result.json).toHaveProperty("repeatLine");
+    expect(String(result.json.gateCommand)).toContain("/opt/test/bkit");
+  }
+});
+
+it("loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance", async () => {
+  for (const loop of ["verify", "holistic"]) {
+    for (const by of ["rerun", "owner"]) {
+      for (const [verdict, max, next] of [
+        ["PASS", 1, "continue"],
+        ["FAIL", 2, "fix"],
+        ["FAIL", 1, "pause"],
+      ] as const) {
+        const f = fixture(true, max);
+        f.check(loop, "FAIL");
+        f.gate(loop, "FAIL");
+        const file = f.report(
+          "build-decision-1-1.md",
+          `Question: CHALLENGE\nFrom: ${loop}\nGroup: 1\nSource changed: false\nGate: FAIL\n\n**Q1 — Verify loop:** another round?\nA) Try again — retry\nB) Decide — decide\nRecommended: A) Try again — step 3: progress\n`,
+        );
+        f.row("decision-counts", {
+          file,
+          sourceChanged: false,
+          gate: "FAIL",
+          loop: {
+            title: "Verify",
+            options: ["Try again", "Decide"],
+            recommended: "Try again",
+            reason: "progress",
+          },
+        });
+        f.row("decision-answer", { file, q: 1, by, answer: "Try again — progress" });
+        const routes: Record<string, string> = { rerun: loop, owner: "retry" };
+        f.step("build-decision", { route: routes[by], artifacts: [file] });
+        f.gate(loop, verdict);
+        expect((await f.next(loop)).json.next, `${loop} ${by} ${verdict} ${max}`).toBe(next);
+      }
+    }
+  }
+});
+
+it("loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes", async () => {
+  for (const state of ["retry", "fix", "diagnose", "remediate"]) {
+    const f = fixture();
+    f.check("tests", "FAIL");
+    const resumes: Record<string, () => void> = {
+      retry: () => decisionResume(f, "tests", "retry"),
+      fix: () => decisionResume(f, "tests", "fix"),
+      diagnose: () => f.step("build-failure-diagnose", { attempt: 1 }),
+      remediate: () => f.step("build-failure-remediate", { attempt: 1 }),
+    };
+    resumes[state]!();
+    expect((await f.next("tests")).json).toMatchObject({
+      next: "fix",
+      attempt: 1,
+      gateVerdict: "FAIL",
+      repeatLine: expect.any(String),
+    });
+  }
+});
+
+it("loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs", async () => {
+  for (const legacy of [
+    {},
+    { strategy: "FINAL", nextStrategy: "PIVOT", lastStrategy: "STANDARD", finalSpent: true },
+  ]) {
+    for (const loop of ["verify", "holistic", "tests"]) {
+      const f = fixture();
+      f.check(loop, "FAIL", 1, legacy);
+      const result = await f.next(loop);
+      expect(result.code).toBe(0);
+      for (const key of ["strategy", "nextStrategy", "lastStrategy", "finalSpent"])
+        expect(result.json).not.toHaveProperty(key);
+    }
+  }
+});
+
+it("loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine", async () => {
+  for (const ask of [true, false]) {
+    for (const [verdict, failures, wanted] of [
+      ["PASS", 0, "continue"],
+      ["FAIL", 1, "fix"],
+      ["UNKNOWN", 1, "failure"],
+    ] as const) {
+      const f = fixture(ask);
+      rebaseGroupStart(f);
+      f.check("verify", verdict, failures);
+      const result = await f.next("verify");
+      expect(result.code, result.err).toBe(0);
+      expect(result.json.next).toBe(wanted);
+      expect(result.json).toMatchObject({ attempt: 1, gateVerdict: "SKIPPED" });
+      expect(result.json).toHaveProperty("loosened");
+      expect(result.json).toHaveProperty("scope");
+      expect(result.json).toHaveProperty("repeatLine");
+      expect(String(result.json.gateCommand)).toContain("/opt/test/bkit");
+      expect(String(result.json.gateCommand)).toContain(f.sha);
+    }
+    const exhausted = fixture(ask, 1);
+    exhausted.check("verify", "FAIL");
+    expect((await exhausted.next("verify")).json).toMatchObject({
+      next: "pause",
+      pauseStep: WORKFLOW_STEPS.build.find((s) => s.step === "build-plan-verify")!.number,
+    });
+    const unfixable = fixture(ask);
+    const artifact = unfixable.report("verify.md", "Verdict: FAIL\nFixable: false\n");
+    unfixable.check("verify", "FAIL", 1, { artifacts: [artifact] });
+    expect((await unfixable.next("verify")).json.next).toBe("pause");
+  }
+});
+
+it("loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits", async () => {
+  for (const ask of [true, false]) {
+    for (const [verdict, count, next] of [
+      ["PASS", 0, "continue"],
+      ["CONCERNS", 0, "continue"],
+      ["FAIL", 1, "fix"],
+      ["UNKNOWN", 1, "failure"],
+    ] as const) {
+      const f = fixture(ask);
+      f.check("holistic", verdict, count);
+      expect((await f.next("holistic")).json.next).toBe(next);
+    }
+    const f = fixture(ask, 1);
+    f.check("holistic", "FAIL");
+    f.step("build-plan-gaps-remediate-holistic", { attempt: 1 });
+    f.check("holistic", "FAIL", 1, { attempt: 2 });
+    expect((await f.next("holistic")).json).toMatchObject({
+      next: "pause",
+      pauseStep: WORKFLOW_STEPS.build.find((s) => s.step === "build-plan-verify-holistic")!.number,
+    });
+    const red = fixture(ask);
+    red.check("holistic", "PASS", 0, {
+      artifacts: [red.report("holistic.md", "Verdict: PASS\nFixable: false\n")],
+    });
+    red.gate("holistic", "FAIL");
+    expect((await red.next("holistic")).json.next).toBe("fix");
+  }
+});
+
+it("loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict", async () => {
+  for (const ask of [true, false]) {
+    for (const [verdict, count, next] of [
+      ["PASS", 0, "continue"],
+      ["FAIL", 1, "fix"],
+      ["UNKNOWN", 1, "failure"],
+    ] as const) {
+      const f = fixture(ask);
+      f.check("tests", verdict, count);
+      expect((await f.next("tests")).json.next).toBe(next);
+    }
+    for (const failures of [1, 2]) {
+      const f = fixture(ask);
+      f.check("tests", "FAIL");
+      f.step("build-failure-remediate");
+      f.check("tests", "FAIL", failures, { attempt: 2, parentSha: "b".repeat(40) });
+      expect((await f.next("tests")).json.next).toBe("pause");
+    }
+    const f = fixture(ask, 1);
+    f.check("tests", "FAIL");
+    expect((await f.next("tests")).json.next).toBe("pause");
+  }
+});
+
+it("loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff", async () => {
+  for (const loop of ["verify", "holistic"]) {
+    for (const changed of ["source", "plan", "none"]) {
+      for (const fixed of ["1", "0", "absent"]) {
+        const f = fixture();
+        f.check(loop, "FAIL");
+        f.step(fixMode[loop]!.step, {
+          attempt: 1,
+          ...fixMode[loop]!.group,
+          artifacts: [f.report("fix.md", `Verdict: PASS\n${fixedHeader[fixed]}`)],
+        });
+        fs.mkdirSync(path.join(f.root, "src"), { recursive: true });
+        const targets = {
+          source: path.join(f.root, "src/a.ts"),
+          plan: f.plan,
+          none: path.join(f.root, "notes.md"),
+        };
+        fs.writeFileSync(targets[changed], "changed\n");
+        f.git("add", ".");
+        f.git(
+          "-c",
+          "user.name=test",
+          "-c",
+          "user.email=test@example.invalid",
+          "commit",
+          "-qm",
+          "fix",
+        );
+        const result = await f.next(loop);
+        const wanted = postFixNext(changed, fixed);
+        expect(result.json.next, `${loop} ${changed} ${fixed}`).toBe(wanted);
+        expect(result.json).toHaveProperty("attempt", 1);
+      }
+    }
+  }
+});
+
+it("loops next rejects invalid workflow, debug loop names, bad group flags, missing outbox, and missing status or check rows", async () => {
+  const f = fixture();
+  f.check("verify", "FAIL");
+  f.gate("verify", "FAIL");
+  const base = ["loops", "next", `--file=${f.file}`];
+  for (const flags of [
+    ["--workflow=unknown", "--loop=verify", "--group=1"],
+    ["--loop=fix"],
+    ["--loop=soak"],
+    ["--loop=unknown"],
+    ["--loop=verify"],
+    ["--loop=holistic", "--group=1"],
+    ["--loop=tests", "--group=1"],
+    ["--loop=verify", "--group=1"],
+  ]) {
+    expect((await f.command([...base, ...flags])).code, flags.join(" ")).toBe(2);
+  }
+  const empty = fixture();
+  expect((await empty.next("verify")).code).toBe(4);
+  fs.rmSync(empty.file);
+  expect((await empty.next("verify")).code).toBe(3);
+  const broken = fixture();
+  broken.check("verify", "FAIL");
+  broken.step("build-plan-gaps-remediate", { group: 1, attempt: 1, parentSha: "f".repeat(40) });
+  await expect(broken.next("verify")).rejects.toBeInstanceOf(CommandError);
+});
+
 describe("build fix loops", () => {
   it("loopGateStep names the gate's test-run step, per group for a grouped loop", () => {
     expect(loopGateStep(LOOPS.verify!, 2)).toBe("build-group-gate-2");
diff --git a/.bkit/core/engine/commands/workflow/loops.ts b/.bkit/core/engine/commands/workflow/loops.ts
index 5e65dd3a3..66594d0c7 100644
--- a/.bkit/core/engine/commands/workflow/loops.ts
+++ b/.bkit/core/engine/commands/workflow/loops.ts
@@ -1,109 +1,277 @@
-// The build fix loops, and the step whose test-run rows judge each fix round.
-// Kept apart from decisions.ts and status.ts so both can import it without an import cycle.
+import * as fs from "node:fs";
+import * as path from "node:path";
+import { CommandError, EXIT, runGit, type CommandSpec } from "../lib.js";
+import { repeatTests } from "../../ledgers/status.js";
+import { limitOf, loopProgress } from "./counters.js";
+import { LOOPS, loopGateStep } from "./loop-defs.js";
+import {
+  checkoutOf,
+  decisionHeader,
+  gateRerunAtCounts,
+  resolveGroupStartSha,
+  runPlanPath,
+  SOURCE_PATHS,
+} from "./open-decision.js";
+import { resolveBkitBinary } from "./repo.js";
+import { stepBase } from "./step-base.js";
+import { WORKFLOW_STEPS } from "./step-table.js";
+import { FILE_FLAG, GROUP_FLAG, readStatusRows, positiveInt } from "./status.js";
 
-export interface FixLoop {
-  /** The workflow whose decision or loop question the loop belongs to. */
-  workflow: "build" | "debug";
-  /** The loop question's title in a decision file. */
-  title: string;
-  /** The step that counts the loop's problems. */
-  check: string;
-  /** The step that fixes them. */
-  fix: string;
-  /** The `build {point}: attempt` line's name. */
-  point: string;
-  /** Only the rounds after the check's last clean round count: the loop reopens. */
-  sinceClean?: true;
-  /** The gate's test-run step (prefix for a grouped loop): its failing tests join each round's count. */
-  gate?: string;
-  /** The gate's name in the decision file's progress lines. */
-  gateTitle?: string;
-  /** The gate runs per task group: its test-run step is `{gate}-{group}`. */
-  grouped?: true;
-}
+export {
+  LOOPS,
+  buildLoops,
+  OTHER_FIX_TESTS,
+  loopGateStep,
+  fixTestStep,
+  gatedCheckStep,
+  type FixLoop,
+} from "./loop-defs.js";
 
-export const LOOPS: Readonly<Record<string, FixLoop>> = {
-  verify: {
-    workflow: "build",
-    title: "Verify",
-    check: "build-plan-verify",
-    fix: "build-plan-gaps-remediate",
-    point: "verify",
-    gate: "build-group-gate",
-    gateTitle: "Group gate",
-    grouped: true,
-  },
-  // The whole-feature check reopens after each clean round, so its loop starts there. Its allowance is `build.holistic`.
-  holistic: {
-    workflow: "build",
-    title: "Holistic verify",
-    check: "build-plan-verify-holistic",
-    fix: "build-plan-gaps-remediate-holistic",
-    point: "holistic",
-    sinceClean: true,
-    gate: "build-holistic-gate",
-    gateTitle: "Holistic gate",
-  },
-  tests: {
-    workflow: "build",
-    title: "Tests",
-    check: "build-run-tests",
-    fix: "build-failure-diagnose",
-    point: "tests",
-  },
-  // The debug loop questions have no decision file: `decisions counts --loop=fix|soak` composes them.
-  fix: {
-    workflow: "debug",
-    title: "Fix",
-    check: "debug-run-tests",
-    fix: "debug-failure-remediate",
-    point: "fix",
-  },
-  soak: {
-    workflow: "debug",
-    title: "Soak",
-    check: "debug-run-tests",
-    fix: "debug-failure-soak",
-    point: "soak",
-  },
-};
+const quote = (value: string) => "'" + value.replaceAll("'", "'\\''") + "'";
 
-const buildLoops = () => Object.values(LOOPS).filter((l) => l.workflow === "build");
-
-/** Fix steps outside the build loops, and the test step each one's rounds are judged by. */
-const OTHER_FIX_TESTS: Readonly<Record<string, string>> = {
-  "debug-failure-diagnose": "debug-run-tests",
+export const loopsCommand: CommandSpec = {
+  noun: "loops",
+  summary: "Route the next build fix-loop round.",
+  verbs: {
+    next: {
+      summary: "Read persisted check and gate results and select the next action.",
+      use: "workflow",
+      flags: [
+        FILE_FLAG,
+        { name: "workflow", type: "string", help: "workflow name (build)" },
+        { name: "loop", type: "string", required: true, help: "verify, holistic, or tests" },
+        GROUP_FLAG,
+        { name: "outbox", type: "string", help: "private gate log directory" },
+        { name: "bkit", type: "string", help: "bkit executable for gate commands" },
+      ],
+      output: {
+        next: "continue, fix, pause, or failure",
+        attempt: "current check attempt",
+        gateVerdict: "PASS, FAIL, or SKIPPED",
+        loosened: "loosened-test evidence",
+        scope: "test scope",
+        repeatTests: "tests failing across rounds",
+        repeatLine: "repeated-test context",
+        gateCommand: "resolved gate command",
+        pauseQuestion: "pause question or null",
+        pauseLoop: "pause loop or null",
+        pauseStep: "pause origin step number",
+        pausePoint: "allowance point",
+        pauseMax: "allowance limit",
+        pauseAttempt: "current attempt",
+      },
+      exitCodes: { 3: "Status file is missing.", 4: "No check row exists." },
+      run: (ctx) => {
+        const workflow = String(ctx.flags.workflow ?? "build");
+        const name = String(ctx.flags.loop);
+        const loop = LOOPS[name];
+        if (workflow !== "build" || loop === undefined || loop.workflow !== "build")
+          throw new CommandError(EXIT.USAGE, "expected a build loop: verify, holistic, or tests");
+        const group = positiveInt(ctx.flags.group, "group");
+        if ((loop.grouped === true) !== (group !== undefined))
+          throw new CommandError(EXIT.USAGE, "only verify requires --group");
+        const file = path.resolve(ctx.cwd, String(ctx.flags.file));
+        const all = readStatusRows(file);
+        let start = -1;
+        all.forEach((r, index) => {
+          if (r.type === "workflow-started" && r.workflow === workflow) start = index;
+        });
+        const rows = all.slice(start + 1).filter((r) => r.workflow === workflow);
+        const checks = rows.filter(
+          (r) =>
+            r.type === "step-done" &&
+            r.step === loop.check &&
+            (group === undefined || r.group === group),
+        );
+        const check = checks.at(-1);
+        if (check === undefined) throw new CommandError(4, "no check row for this loop");
+        const attempt = typeof check.attempt === "number" ? check.attempt : checks.length;
+        const root = checkoutOf(file, ctx.cwd);
+        const header: Record<string, string> = {};
+        for (const artifact of Array.isArray(check.artifacts) ? check.artifacts : []) {
+          if (typeof artifact !== "string") continue;
+          const target = path.resolve(root, artifact);
+          if (fs.existsSync(target))
+            Object.assign(header, decisionHeader(fs.readFileSync(target, "utf8")));
+        }
+        const gateStep = loopGateStep(loop, group);
+        const gate =
+          gateStep === undefined
+            ? undefined
+            : rows
+                .filter(
+                  (r) => r.type === "test-run" && r.step === gateStep && r.attempt === attempt,
+                )
+                .at(-1);
+        const gateVerdict = gate?.verdict ?? (name === "tests" ? check.verdict : "SKIPPED");
+        const repeats = repeatTests(all, workflow, gateStep ?? loop.check, attempt);
+        const repeatLine =
+          repeats.length === 0 ? "" : "Repeated failing tests: " + repeats.join(", ");
+        const scope =
+          name === "holistic" || (name === "verify" && check.verdict === "FAIL")
+            ? "fixable only"
+            : (check.scope ?? "all");
+        const limit = limitOf({
+          cwd: root,
+          point:
+            name === "verify"
+              ? "build.verify"
+              : name === "holistic"
+                ? "build.holistic"
+                : "build.tests",
+          run: { file, workflow },
+          group,
+          allRuns: false,
+        });
+        let gateCommand = "";
+        if (gateStep !== undefined) {
+          if (ctx.flags.outbox === undefined && gateVerdict === "FAIL")
+            throw new CommandError(EXIT.USAGE, "red gates require --outbox");
+          const binary = String(ctx.flags.bkit ?? resolveBkitBinary(root));
+          const baseRow = rows
+            .filter(
+              (r) => r.type === "step-done" && r.step === "build-group-start" && r.group === group,
+            )
+            .at(-1);
+          const base =
+            baseRow !== undefined && typeof baseRow.parentSha === "string"
+              ? resolveGroupStartSha(file, baseRow, baseRow.parentSha)
+              : "";
+          gateCommand =
+            quote(binary) +
+            " tests run --gate=bkit:gate:static-unit --workflow=build" +
+            " --step=" +
+            gateStep +
+            "-fix" +
+            " --attempt=" +
+            attempt +
+            " --file=" +
+            quote(file) +
+            " --log=" +
+            quote(path.join(String(ctx.flags.outbox ?? ""), `${gateStep}-${attempt}-fix.log`)) +
+            " --changed-since=" +
+            quote(name === "holistic" || base === "" ? "feature-base" : base) +
+            " --since-pass-of=" +
+            quote(`${gateStep},${gateStep}-fix`);
+        }
+        let next: "continue" | "fix" | "pause" | "failure";
+        const checkIndex = rows.indexOf(check);
+        const last = rows.filter((r) => r.type === "step-done").at(-1);
+        const postFix =
+          name !== "tests" && last?.step === loop.fix && rows.indexOf(last) > checkIndex;
+        const gateRerun =
+          gate !== undefined &&
+          rows.slice(checkIndex + 1, rows.indexOf(gate)).some(
+            (r) =>
+              r.type === "step-done" &&
+              r.step === "build-decision" &&
+              (r.route === name || r.route === "retry") &&
+              Array.isArray(r.artifacts) &&
+              r.artifacts.some((artifact) => {
+                if (typeof artifact !== "string") return false;
+                const read = (rel: string) => {
+                  const target = path.resolve(root, rel);
+                  return fs.existsSync(target) ? fs.readFileSync(target, "utf8") : null;
+                };
+                const text = read(artifact);
+                if (text === null || decisionHeader(text).From !== name) return false;
+                return (
+                  gateRerunAtCounts(read, artifact).gateRerun ||
+                  rows
+                    .slice(checkIndex + 1, rows.indexOf(r))
+                    .some(
+                      (event) =>
+                        event.type === "decision-answer" &&
+                        event.file === artifact &&
+                        event.by === "rerun" &&
+                        event.q === 1,
+                    )
+                );
+              }),
+          );
+        const known = ["PASS", "CONCERNS", "FAIL"].includes(String(check.verdict));
+        const clean =
+          (check.verdict === "PASS" || (check.verdict === "CONCERNS" && check.failures === 0)) &&
+          gateVerdict !== "FAIL";
+        const progress = loopProgress(
+          file,
+          root,
+          workflow,
+          loop.check,
+          loop.fix,
+          group,
+          loop.sinceClean === true,
+          loop.gate,
+        );
+        const used =
+          name === "holistic"
+            ? rows.filter(
+                (r) =>
+                  r.type === "step-done" && r.step === loop.fix && rows.indexOf(r) < checkIndex,
+              ).length + 1
+            : attempt;
+        const exhausted = name === "holistic" ? used > limit.max : used >= limit.max;
+        if (!known) next = "failure";
+        else if (gateRerun && gateVerdict === "PASS") next = "continue";
+        else if (gateRerun) next = exhausted ? "pause" : "fix";
+        else if (postFix) {
+          const base =
+            typeof last.parentSha === "string"
+              ? last.parentSha
+              : stepBase({ cwd: root, file, step: loop.fix });
+          if (base === null) throw new CommandError(EXIT.USAGE, "cannot resolve fix baseline");
+          const source = runGit(root, ["diff", "--name-only", base, "--", ...SOURCE_PATHS]);
+          const plan = runGit(root, ["diff", "--name-only", base, "--", runPlanPath(file)]);
+          if (!source.ok || !plan.ok)
+            throw new CommandError(EXIT.USAGE, "post-fix git diff failed");
+          let fixed: string | undefined;
+          for (const artifact of Array.isArray(last.artifacts) ? last.artifacts : []) {
+            if (typeof artifact !== "string") continue;
+            const target = path.resolve(root, artifact);
+            if (fs.existsSync(target))
+              fixed = decisionHeader(fs.readFileSync(target, "utf8")).Fixed;
+          }
+          next =
+            fixed !== "0" && (source.stdout.trim() !== "" || plan.stdout.trim() !== "")
+              ? "continue"
+              : "pause";
+        } else if (clean) next = "continue";
+        else if (
+          exhausted ||
+          (header.Fixable === "false" && gateVerdict !== "FAIL") ||
+          progress.recommend === "stop"
+        )
+          next = "pause";
+        else next = "fix";
+        ctx.emit({
+          next,
+          attempt,
+          gateVerdict,
+          loosened: header.Loosened ?? "none",
+          scope,
+          repeatTests: repeats,
+          repeatLine,
+          gateCommand,
+          pauseQuestion:
+            next === "pause" ? (name === "tests" ? "TESTS_LOOP" : "VERIFY_GAPS") : null,
+          pauseLoop:
+            next === "pause" &&
+            (gateVerdict === "FAIL" || (!postFix && (exhausted || name === "tests")))
+              ? name
+              : null,
+          pauseStep:
+            WORKFLOW_STEPS.build.find(
+              (s) => s.step === (postFix && name === "verify" ? loop.fix : loop.check),
+            )?.number ?? null,
+          pausePoint: limit.point,
+          pauseMax: limit.max,
+          pauseAttempt:
+            name === "holistic"
+              ? rows.filter((r) => r.type === "step-done" && r.step === loop.fix).length
+              : attempt,
+        });
+        return EXIT.OK;
+      },
+    },
+  },
 };
-
-/**
- * The test-run step a loop's gate writes: the gate, with `-{group}` appended for a grouped
- * loop. Undefined for a loop with no gate, or a grouped loop given no group.
- */
-export function loopGateStep(loop: FixLoop, group?: number): string | undefined {
-  if (loop.gate === undefined) return undefined;
-  if (loop.grouped !== true) return loop.gate;
-  return group === undefined ? undefined : `${loop.gate}-${group}`;
-}
-
-/**
- * The step whose test-run rows show what a fix step's rounds left failing: the loop's gate
- * (with the group for a grouped loop), else its check; `debug-failure-diagnose` gives
- * `debug-run-tests`. Undefined for any other step, or a grouped loop given no group.
- */
-export function fixTestStep(fix: string, group?: number): string | undefined {
-  const other = OTHER_FIX_TESTS[fix];
-  if (other !== undefined) return other;
-  const loop = buildLoops().find((l) => l.fix === fix);
-  if (loop === undefined) return undefined;
-  return loop.gate === undefined ? loop.check : loopGateStep(loop, group);
-}
-
-/**
- * The check step whose current attempt a fix step's round follows, for a loop whose gate
- * does not run on every round: the gate's newest row can belong to an older attempt.
- * Undefined for a loop with no gate, whose test step is the check itself.
- */
-export function gatedCheckStep(fix: string): string | undefined {
-  const loop = buildLoops().find((l) => l.fix === fix);
-  return loop?.gate === undefined ? undefined : loop.check;
-}
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index 5170ec012..b29bfeac4 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -25,6 +25,52 @@ import {
 } from "./open-decision.js";
 
 const tmpDirs: string[] = [];
+function countedTestPause(text: string) {
+  const f = pauseDir(text.replace("Status: OPEN", "Question: CHALLENGE"));
+  fs.writeFileSync(
+    path.join(f.logDir, "status.jsonl"),
+    `${JSON.stringify({ type: "decision-counts", workflow: "build", file: f.rel, at: "2026-11-01T00:00:00Z" })}\n`,
+  );
+  return f;
+}
+it("openDecision parses Holistic attempt from a holistic pause header for gateRerun resume", () => {
+  const f = countedTestPause(
+    `Status: OPEN\nFrom: holistic\nHolistic attempt: 3\n\n**Q1 — Gap:** accept?\nA) Accept — accept\nB) Fix now — repair\nRecommended: A) Accept — minor\n`,
+  );
+  expect(openDecision(f.logDir, f.tree, "build", 1)).toMatchObject({
+    from: "holistic",
+    holisticAttempt: 3,
+  });
+});
+
+it("openDecision preserves same-attempt holistic pauses and same-second headerless pauses", () => {
+  for (const attempt of [1, 2]) {
+    const f = countedTestPause(
+      `Status: OPEN\nFrom: holistic\nHolistic attempt: 2\n\n**Q1 — Gap:** accept?\nA) Accept — accept\nB) Fix now — repair\nRecommended: A) Accept — minor\n`,
+    );
+    fs.appendFileSync(
+      path.join(f.logDir, "status.jsonl"),
+      `${JSON.stringify({ type: "step-done", workflow: "build", step: "build-plan-verify-holistic", status: "DONE", at: "2026-11-01T00:01:00Z", parentSha: "a".repeat(40), artifacts: [], attempt })}\n`,
+    );
+    expect(openDecision(f.logDir, f.tree, "build", 1)).not.toBeNull();
+    fs.appendFileSync(
+      path.join(f.logDir, "status.jsonl"),
+      `${JSON.stringify({ type: "step-done", workflow: "build", step: "build-plan-verify-holistic", status: "DONE", at: "2026-11-01T00:02:00Z", parentSha: "a".repeat(40), artifacts: [], attempt: 3 })}\n`,
+    );
+    expect(openDecision(f.logDir, f.tree, "build", 1)).toBeNull();
+  }
+  const f = countedTestPause(
+    `Status: OPEN\nFrom: verify\nGroup: 1\n\n**Q1 — Gap:** accept?\nA) Accept — accept\nB) Fix now — repair\nRecommended: A) Accept — minor\n`,
+  );
+  const second = Math.floor(
+    fs.statSync(path.join(f.logDir, "build-decision-1-1.md")).mtimeMs / 1000,
+  );
+  fs.writeFileSync(
+    path.join(f.logDir, "status.jsonl"),
+    `${JSON.stringify({ type: "decision-counts", workflow: "build", file: f.rel, at: new Date(second * 1000).toISOString() })}\n${JSON.stringify({ type: "step-done", workflow: "build", step: "build-plan-verify", status: "DONE", at: new Date(second * 1000).toISOString(), parentSha: "a".repeat(40), artifacts: [], group: 1 })}\n`,
+  );
+  expect(openDecision(f.logDir, f.tree, "build", 1)).not.toBeNull();
+});
 afterEach(() => {
   for (const d of tmpDirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
 });
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 7cde54b63..a62489043 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -1168,6 +1168,7 @@ export interface OpenDecision {
   pauseStep: number | null;
   group: number | null;
   verifyAttempt: number | null;
+  holisticAttempt: number | null;
   testAttempt: number | null;
   plan: string | null;
   gate: string | null;
@@ -1303,8 +1304,9 @@ function supersededPause(
   const madeMs = counts === undefined ? fs.statSync(abs).mtimeMs : Date.parse(String(counts.at));
   if (!Number.isFinite(madeMs)) return false;
   const made = Math.floor(madeMs / 1000) * 1000;
-  const pausedAttempt = /^[0-9]+$/.test(header["Verify attempt"] ?? "")
-    ? Number(header["Verify attempt"])
+  const attemptHeader = from === "verify" ? "Verify attempt" : "Holistic attempt";
+  const pausedAttempt = /^[0-9]+$/.test(header[attemptHeader] ?? "")
+    ? Number(header[attemptHeader])
     : null;
   const step = from === "verify" ? "build-plan-verify" : "build-plan-verify-holistic";
   return statusRowsBeside(read, rel).some(
@@ -1314,8 +1316,9 @@ function supersededPause(
       r.step === step &&
       r.status === "DONE" &&
       (from === "holistic" || String(r.group) === header.Group) &&
-      Date.parse(String(r.at)) >= made &&
-      (pausedAttempt === null || Number(r.attempt) > pausedAttempt),
+      (pausedAttempt === null
+        ? Date.parse(String(r.at)) > made
+        : Date.parse(String(r.at)) >= made && Number(r.attempt) > pausedAttempt),
   );
 }
 
@@ -1396,6 +1399,7 @@ export function openDecision(
       pauseStep: num("Pause step"),
       group: num("Group"),
       verifyAttempt: num("Verify attempt"),
+      holisticAttempt: num("Holistic attempt"),
       testAttempt: num("Test attempt"),
       plan: header.Plan ?? null,
       gate: header.Gate ?? null,
diff --git a/.bkit/core/engine/commands/workflow/status.test.ts b/.bkit/core/engine/commands/workflow/status.test.ts
index 01d291a16..16563d645 100644
--- a/.bkit/core/engine/commands/workflow/status.test.ts
+++ b/.bkit/core/engine/commands/workflow/status.test.ts
@@ -9,6 +9,107 @@ import { CommandError, resolveInvocation, runCommand } from "../lib";
 import { COMMANDS } from "../registry";
 import { runStatusRows, stepsBlock } from "./run-facts";
 import { readRuns, readStatusEvents, readStatusRows } from "./status";
+import { loopFixture } from "../../../../../tests/fixtures/loop-router.js";
+
+const recoveryPause = (from: string) => `Question: CHALLENGE\nFrom: ${from}\nGroup: 1\n`;
+const recoveryCounts = (f: ReturnType<typeof loopFixture>, file: string) =>
+  f.row("decision-counts", {
+    file,
+    sourceChanged: false,
+    gate: "FAIL",
+    loop: {
+      title: "Verify",
+      options: ["Try again", "Stop"],
+      recommended: "Try again",
+      reason: "step 3: progress",
+    },
+  });
+
+it("status resume suppresses gate rerun during verification recovery", async () => {
+  for (const from of ["verify", "holistic"]) {
+    const f = loopFixture();
+    dirs.push(f.root);
+    f.check(from, "PASS", 0, { parentSha: "f".repeat(40) });
+    recoveryCounts(f, f.report("build-decision-1-1.md", recoveryPause(from)));
+    const result = await f.command(["status", "resume", "--workflow=build", `--file=${f.file}`]);
+    expect(result.code, result.err).toBe(0);
+    expect(result.json.verificationRecovery).not.toBeNull();
+    expect(result.json).toMatchObject({ gateRerun: false, rerunFrom: null });
+    const ordinary = loopFixture();
+    dirs.push(ordinary.root);
+    ordinary.check(from, "PASS", 0);
+    recoveryCounts(ordinary, ordinary.report("build-decision-1-1.md", recoveryPause(from)));
+    ordinary.git("add", ".");
+    ordinary.git(
+      "-c",
+      "user.name=test",
+      "-c",
+      "user.email=test@example.invalid",
+      "commit",
+      "-qm",
+      "verify",
+    );
+    const resumed = await ordinary.command([
+      "status",
+      "resume",
+      "--workflow=build",
+      `--file=${ordinary.file}`,
+    ]);
+    expect(resumed.json).toMatchObject({
+      verificationRecovery: null,
+      gateRerun: true,
+      rerunFrom: from,
+    });
+  }
+});
+
+it("status resume reruns the gate after a lone rerun answer before build-decision finish", async () => {
+  for (const from of ["verify", "holistic"]) {
+    const f = loopFixture();
+    dirs.push(f.root);
+    f.check(from, "PASS", 0);
+    f.gate(from, "FAIL");
+    const decision = f.report("build-decision-1-1.md", recoveryPause(from));
+    f.row("decision-counts", {
+      file: decision,
+      sourceChanged: false,
+      gate: "FAIL",
+      loop: {
+        title: "Verify",
+        options: ["Try again", "Stop"],
+        recommended: "Try again",
+        reason: "step 3: progress",
+      },
+    });
+    f.git("add", ".");
+    f.git(
+      "-c",
+      "user.name=test",
+      "-c",
+      "user.email=test@example.invalid",
+      "commit",
+      "-qm",
+      "verify",
+    );
+    const routed = await f.command([
+      "decisions",
+      "route",
+      `--file=${path.join(f.root, decision)}`,
+      "--rerun",
+    ]);
+    expect(routed.code, routed.err).toBe(0);
+    const persisted = fs.readFileSync(f.file, "utf8");
+    expect(persisted).toContain('"by":"rerun"');
+    expect(persisted).not.toContain('"step":"build-decision"');
+    const result = await f.command(["status", "resume", "--workflow=build", `--file=${f.file}`]);
+    expect(result.code, result.err).toBe(0);
+    expect(result.json).toMatchObject({
+      gateRerun: true,
+      rerunFrom: from,
+      verificationRecovery: null,
+    });
+  }
+});
 
 const dirs: string[] = [];
 afterEach(() => {
@@ -1011,6 +1112,25 @@ describe("bkit status resume gate re-run", () => {
     const root = tmp();
     spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: root });
     fs.writeFileSync(path.join(root, "package.json"), "{}");
+    spawnSync("git", ["add", "package.json"], { cwd: root });
+    const committed = spawnSync(
+      "git",
+      [
+        "-c",
+        "user.name=test",
+        "-c",
+        "user.email=test@example.invalid",
+        "commit",
+        "-qm",
+        "baseline",
+      ],
+      { cwd: root },
+    );
+    expect(committed.status).toBe(0);
+    const baseline = spawnSync("git", ["rev-parse", "HEAD"], {
+      cwd: root,
+      encoding: "utf8",
+    }).stdout.trim();
     const logs = path.join(root, "logs");
     fs.mkdirSync(logs);
     const orchestrator = [
@@ -1029,7 +1149,11 @@ describe("bkit status resume gate re-run", () => {
     const decision = "logs/build-decision-1-1.md";
     const rows = [
       started("build", "2026-11-01T00:00:00Z"),
-      done("build", "build-plan-verify", "2026-11-01T00:10:00Z", { group: 1, verdict: "PASS" }),
+      done("build", "build-plan-verify", "2026-11-01T00:10:00Z", {
+        group: 1,
+        verdict: "PASS",
+        parentSha: baseline,
+      }),
       {
         type: "decision-counts",
         workflow: "build",
@@ -1056,6 +1180,22 @@ describe("bkit status resume gate re-run", () => {
     ];
     const status = path.join(logs, "status.jsonl");
     fs.writeFileSync(status, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
+    spawnSync("git", ["add", "."], { cwd: root });
+    expect(
+      spawnSync(
+        "git",
+        [
+          "-c",
+          "user.name=test",
+          "-c",
+          "user.email=test@example.invalid",
+          "commit",
+          "-qm",
+          "verification",
+        ],
+        { cwd: root },
+      ).status,
+    ).toBe(0);
     expect(fs.existsSync(path.join(logs, "build-decision-1-1-engine.md"))).toBe(false);
     const r = await run(["status", "resume", "--workflow=build", `--file=${status}`], root);
     expect(r.code).toBe(0);
diff --git a/.bkit/core/engine/commands/workflow/status.ts b/.bkit/core/engine/commands/workflow/status.ts
index 8ffa673ac..d980aa39d 100644
--- a/.bkit/core/engine/commands/workflow/status.ts
+++ b/.bkit/core/engine/commands/workflow/status.ts
@@ -53,9 +53,10 @@ import {
   type FlagValue,
   type RunContext,
 } from "../lib.js";
-import { fixTestStep, gatedCheckStep } from "./loops.js";
+import { fixTestStep, gatedCheckStep } from "./loop-defs.js";
 import {
   gateRerun,
+  gateRerunAtCounts,
   groupHandoverClosed,
   hasOpenTakeover,
   type OpenDecision,
@@ -1147,7 +1148,7 @@ export const statusCommand: CommandSpec = {
                   .filter((s) => s.step === `${workflow}-decision`)
                   .flatMap((s) => s.artifacts),
               );
-        const rerun = gateRerun(
+        let rerun = gateRerun(
           open,
           open === null
             ? ""
@@ -1166,6 +1167,38 @@ export const statusCommand: CommandSpec = {
           workflow === "build" && resumed.active
             ? verificationRecovery(runs, resumed, open, file, root)
             : null;
+        if (recovery !== null) rerun = { gateRerun: false, rerunFrom: null };
+        else if (workflow === "build" && resumed.active && !rerun.gateRerun) {
+          const rows = readStatusRows(file);
+          const start = rows
+            .map((r) => r.type === "workflow-started" && r.workflow === "build")
+            .lastIndexOf(true);
+          const active = rows.slice(start + 1);
+          const answer = active
+            .filter((r) => r.type === "decision-answer" && r.by === "rerun" && r.q === 1)
+            .at(-1);
+          if (answer !== undefined && typeof answer.file === "string") {
+            const after = active.slice(active.indexOf(answer) + 1);
+            const named = after.some(
+              (r) =>
+                r.type === "step-done" &&
+                r.step === "build-decision" &&
+                Array.isArray(r.artifacts) &&
+                r.artifacts.includes(answer.file),
+            );
+            const counts = active
+              .filter((r) => r.type === "decision-counts" && r.file === answer.file)
+              .at(-1);
+            const answers = active
+              .slice(counts === undefined ? 0 : active.indexOf(counts) + 1)
+              .filter((r) => r.file === answer.file && r.type === "decision-answer");
+            if (!named && counts !== undefined && answers.length === 1)
+              rerun = gateRerunAtCounts((rel) => {
+                const abs = path.resolve(root, rel);
+                return fs.existsSync(abs) ? fs.readFileSync(abs, "utf8") : null;
+              }, answer.file);
+          }
+        }
         let point = resumed;
         if (recovery !== null)
           point = at(openTakeover ? "build-plan-tasks" : recovery.target, {
diff --git a/.bkit/core/engine/commands/workflow/step-table.test.ts b/.bkit/core/engine/commands/workflow/step-table.test.ts
index f51d213d6..534ba1ff3 100644
--- a/.bkit/core/engine/commands/workflow/step-table.test.ts
+++ b/.bkit/core/engine/commands/workflow/step-table.test.ts
@@ -17,6 +17,32 @@ import {
 } from "./step-table";
 
 const dirs: string[] = [];
+it("resumePoint places holistic retry decisions at Step 9 Plan Gaps Remediate and runProgress keeps holistic fixes ungrouped after all groups", async () => {
+  const file = log([
+    ...setUp("build"),
+    done("build", "build-plan-verify-holistic", { verdict: "FAIL" }),
+    done("build", "build-decision", { route: "retry" }),
+  ]);
+  expect((await resume("build", file)).json).toMatchObject({
+    step: "build-plan-gaps-remediate-holistic",
+    number: 9,
+    title: "Plan Gaps Remediate",
+    group: null,
+  });
+  const progress = runProgress({
+    workflow: "build",
+    step: "build-plan-gaps-remediate-holistic",
+    number: 9,
+    groups: [1, 2, 3],
+    group: 1,
+  });
+  expect(progress.progressLine).toContain("Step 9/16 Plan Gaps Remediate");
+  expect(progress.progressLine).not.toContain("Group 1 of");
+  expect(progress.percent).toBeGreaterThan(
+    runProgress({ workflow: "build", step: "build-plan-verify", groups: [1, 2, 3], group: 3 })
+      .percent,
+  );
+});
 afterEach(() => {
   for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
 });
@@ -448,7 +474,7 @@ describe("bkit status resume", () => {
     ]);
     expect((await resume("build", file)).json).toMatchObject({
       step,
-      number: 10,
+      number: step === "build-plan-gaps-remediate-holistic" ? 9 : 10,
       after: "build-decision",
     });
   });
@@ -493,7 +519,7 @@ describe("bkit status resume", () => {
     ]);
     expect((await resume("build", file)).json).toMatchObject({
       step: "build-plan-gaps-remediate-holistic",
-      number: 10,
+      number: 9,
       after: "build-decision",
     });
   });
diff --git a/.bkit/core/engine/commands/workflow/step-table.ts b/.bkit/core/engine/commands/workflow/step-table.ts
index 2eefef6be..7e5821bad 100644
--- a/.bkit/core/engine/commands/workflow/step-table.ts
+++ b/.bkit/core/engine/commands/workflow/step-table.ts
@@ -112,8 +112,8 @@ export const WORKFLOW_STEPS: Readonly<Record<ResumableWorkflow, readonly Workflo
     // Step 10 when no group is open.
     {
       step: "build-plan-gaps-remediate-holistic",
-      number: 10,
-      title: "Plan Verify Holistic",
+      number: 9,
+      title: "Plan Gaps Remediate",
       resumeAt: "build-plan-tasks",
     },
     // The reports are written: Step 11 continues at `bkit challenge merge`.
@@ -319,21 +319,23 @@ export function runProgress(input: {
   max?: number;
 }): { percent: number; progressLine: string } {
   const table = WORKFLOW_STEPS[input.workflow];
-  const entry = table.find((s) =>
-    input.number === undefined ? s.step === input.step : s.number === input.number,
-  );
+  const entry =
+    table.find((s) => input.step !== undefined && s.step === input.step) ??
+    table.find((s) => s.number === input.number);
   if (entry === undefined) throw new Error("unknown workflow progress position");
   const steps = new Set(table.map((s) => s.number)).size;
   const groups = input.groups?.length ? input.groups : [1];
   const ordinal = Math.max(1, groups.indexOf(input.group ?? groups[0]!) + 1);
-  const grouped = input.workflow === "build" && entry.number >= 7 && entry.number <= 9;
+  const holisticFix = entry.step === "build-plan-gaps-remediate-holistic";
+  const grouped =
+    input.workflow === "build" && entry.number >= 7 && entry.number <= 9 && !holisticFix;
   const total = input.workflow === "build" ? 13 + 3 * groups.length : steps;
   const position =
     input.workflow !== "build" || entry.number < 7
       ? entry.number
       : grouped
         ? 6 + 3 * (ordinal - 1) + entry.number - 6
-        : 6 + 3 * groups.length + entry.number - 9;
+        : 6 + 3 * groups.length + (holisticFix ? 10 : entry.number) - 9;
   const percent = entry.number === steps ? 100 : Math.min(99, Math.round((100 * position) / total));
   const filled = Math.min(10, Math.max(0, Math.round(percent / 10)));
   let progressLine = `Progress: ${"█".repeat(filled)}${"░".repeat(10 - filled)} ${percent}% · Step ${entry.number}/${steps} ${entry.title}`;
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 9c1d5192e..fc8aa4845 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -703,6 +703,7 @@ describe("bkit workflows start — resume facts", () => {
       pauseStep: 7,
       group: 2,
       verifyAttempt: 3,
+      holisticAttempt: null,
       testAttempt: null,
       gate: null,
       sourceChanged: null,
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 4a01bfb3a..18f84cb94 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -3139,7 +3139,7 @@ export const workflowsCommand: CommandSpec = {
         run: "which run of the workflow this is (1-based)",
         lastDoneStep: "the current run's last DONE step: resume after it (null on a new run)",
         openDecision:
-          "{file, decision, question, from, pauseStep, group, verifyAttempt, testAttempt, plan, gate, sourceChanged, status, questions, counted} of the current run's highest {workflow}-decision-{run}-{N}.md holding Status: OPEN, or DECIDED / ASSUMED when no {workflow}-decision row names it, else null; a file with questions 0 that no decision-counts row names is skipped unless its Question is CHALLENGE, CHANGED_TESTS, UNPROVEN, UNSETTLED or CHECK_HARM, so the gate's step writes it again",
+          "{file, decision, question, from, pauseStep, group, verifyAttempt, holisticAttempt, testAttempt, plan, gate, sourceChanged, status, questions, counted} of the current run's highest {workflow}-decision-{run}-{N}.md holding Status: OPEN, or DECIDED / ASSUMED when no {workflow}-decision row names it, else null; a file with questions 0 that no decision-counts row names is skipped unless its Question is CHALLENGE, CHANGED_TESTS, UNPROVEN, UNSETTLED or CHECK_HARM, so the gate's step writes it again",
       },
       textOmit: ["row"],
       exitCodes: {
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 89198f2d5..d645dd90b 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -53,11 +53,10 @@ description: "Build Feature — Autonomous implementation"
   - Route — first match wins:
     - **If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
-    - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 8.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
-    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
+    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `holisticAttempt` as `HOLISTIC_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
     2. Set `PAUSE_POINT`: `UNSETTLED` → `build.challenge`, `UNPROVEN` → `build.verify`, else `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5.
@@ -72,7 +71,7 @@ description: "Build Feature — Autonomous implementation"
        - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
        - **Else** → set `PAUSE_SHOW` empty → **Decision Pause** step 3.
   - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
-    1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers the loop question `Try again` and grants no allowance. An interruption before step 6's `steps finish` leaves the pause `OPEN`, so the next resume re-runs the gate.
+    1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers `Try again` without an allowance. After an interruption before `steps finish`, `status resume` restores the gate rerun from pre-answer counts when only the rerun answer exists and no `build-decision` row names the pause.
     2. Run step 6's `steps finish --step=build-decision` block, then its jump.
 - **Owner decisions:** A subagent learns the owner's answers by running `bkit decisions answers --file=<decision file>` on each decision file in its `Read`, plus that file's `Owner:` lines, and a `Fix now` direction from its task block. NEVER restate, summarise or paraphrase an owner's answer in a subagent's `Context`.
 - **Plan:** `docs/plans/{YYYYMM}/{FID}-plan.md`, in task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests per group (`bkit.workflows.tasks`). One group runs per Steps 7-9 pass. Only verify steps and **Decision Pause** tick tasks `[x]` (including accepted challenge tasks, owner or assumed).
@@ -84,7 +83,8 @@ description: "Build Feature — Autonomous implementation"
 
 _No tracker connected, skip step._
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit decisions route`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit loops next` reads `build.verify`, `build.holistic` and `build.tests` allowances. `bkit counters max` reads the challenge allowance. Verify counts rounds per group, holistic counts fix rounds over the run, and tests counts test rounds. Exhausted fix-loop allowances enter **Decision Pause**. With `ask` = false or headless, `bkit decisions apply --by=headless` takes recommendations there.
+  Hard blockers go to **Failure Path** headless. An owner answer grants only its loop another allowance without resetting counts.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -93,6 +93,15 @@ _No tracker connected, skip step._
 
 ---
 
+## Loop output
+
+- For routing checks, fixes and remediation resume reads, hold `gateVerdict` as `GATE_VERDICT`, `loosened` as `VERIFY_LOOSENED`, `scope` as `SCOPE`, `repeatLine` as `REPEAT_LINE` and `gateCommand` as `GATE_COMMAND`.
+- For routing checks and fixes, also hold `next` as `LOOP_NEXT`. Resume-only reads do not route.
+
+For a routed loop pause, before numbering pause questions, hold the routing output's `pauseQuestion` as `PAUSE_QUESTION`, `pauseLoop` as `PAUSE_LOOP`, `pauseStep` as `PAUSE_STEP`, `pausePoint` as `PAUSE_POINT`, `pauseMax` as `PAUSE_MAX` and `pauseAttempt` as `PAUSE_ATTEMPT`.
+
+**If** `pauseLoop` = null **or** `LOOP_NEXT` = continue → clear `PAUSE_LOOP`.
+
 ## Helper fallback accounting
 
 **If** the host provides a fallback budget:
@@ -114,9 +123,9 @@ Steps 7-14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug
 Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`.
 Drop `--next-step` when `NEXT_STEP` is not held.
 
-1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
+1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
-   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
+   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
    - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager.
@@ -212,7 +221,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item naming the finding's id, location and command, with options `Run check`, `Skip check` and `Stop`.
    - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH` / `CRITICAL` finding titled `Task {N} {id} [{location}]`, listing its checks, results and unknowns, with options `Try again` and `Stop` and no `Accept`.
 
-   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
+   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` when the base check ran. A loop pause adds `--file="{STATUS}" --loop={PAUSE_LOOP} --attempt={PAUSE_ATTEMPT} --max={PAUSE_MAX}`, plus `--group={GROUP}` for verify. Otherwise it is empty.
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
@@ -336,9 +345,9 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    "{BKIT}" steps finish --workflow=build --step=build-decision --file="{STATUS}" --attempt-of=build-decision:next --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-<attempt>.md" --field=route={DECISION_ROUTE} --number={PAUSE_STEP} --post --title="Decision Pause" --comment-body --message="chore({FID}): decision <attempt>"
    ```
 
-   Go to Step `ROUTE_NUMBER` at sub-step `ROUTE_SUB_STEP`. Only a gate re-run keeps its earlier verdict:
-   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 7.
-   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 4.
+   Clear `PAUSE_LOOP` before following the printed route:
+   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then Step 8 sub-step 7.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
 7. **If** `PAUSE_ASK` = true → record the wait (step 4 `owner-pause` block). **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
@@ -673,7 +682,6 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **If** exit 3 → the repo declares no `bkit:test:file` script; test-first is not enforced → step 7.
    - **If** exit 1 **and** `WRITE_RETRIED` is not held for `GROUP` → a planned test passes, is absent from its report, fails lint or is missing: `WRITE_RETRIED` = `GROUP`, `RED_REPORT` = `docs/plans/{YYYYMM}/logs/{FID}/build-tests-red-{GROUP}-{RED_ATTEMPT}.md` → step 3.
    - **If** exit 1 → the gaps stand and the run goes on; `tests green` lists each as `unproven`, and the owner answers them once, at Step 15 → step 7.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 7. **Subagent:** Invoke `@bkit-build-plan-tasks` using `Agent` tool:
    Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
@@ -725,9 +733,8 @@ Run § Pending takeovers first.
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --group={GROUP} --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
    ```
    Route — first match wins:
-   - **If** exit 81 → end turn, re-run this block.
-   - **If** exit >= 2 → **Failure Path**.
-   - **Else** → continue.
+   - **If** exit 0 **or** 1 → continue.
+   - **Else** → **Failure Path**.
 3. Cut the group's own diff, from the commit it started at:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
@@ -754,8 +761,8 @@ Run § Pending takeovers first.
      - **If** `CONVERT_RETRY` is not held **and** exit 1 with `matrix` or `supersession` problems → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
      - **If** exit non-zero → **Failure Path**.
      - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 7.
-     - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
-   - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
+     - **Else** → sub-step 9.
+   - **Else** → sub-step 9.
 7. Test group files changed since the latest passing gate or fix run, falling back to `GROUP_BASE`. **If** `GROUP_BASE` is not held → derive it:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
@@ -766,7 +773,6 @@ Run § Pending takeovers first.
    ```
    Route:
    - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 8.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 8. Finish:
    ```bash
@@ -774,22 +780,16 @@ Run § Pending takeovers first.
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-group-gate-{GROUP}:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-group-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify:current --group={GROUP} "$@" --number=8 --post --title="Group Gate" --message="chore({FID}): group-gate group {GROUP} attempt <attempt>"
    ```
-9. **If** `VERIFY_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 7 without asking, which briefs the next group or goes to Step 10 when none is open.
-10. **If** `VERIFY_VERDICT` = CONCERNS **or** `VERIFY_VERDICT` = FAIL **or** `GATE_VERDICT` = FAIL → route on the group's verify rounds:
-    ```bash
-    "{BKIT}" counters route --name=VERIFY_ATTEMPT --of=build-plan-verify:current --file="{STATUS}" --workflow=build --group={GROUP} --point=build.verify --continue=within-limit --exceeded=failure-path
-    ```
-    Hold `value` as `VERIFY_ROUNDS` and `max` as `PAUSE_MAX`.
-    Set `PAUSE_STEP` = 8 and `PAUSE_POINT` = `build.verify`.
-    **If** either exit 1 **or** `VERIFY_ROUNDS` = `PAUSE_MAX` → `PAUSE_LOOP` = `verify`, so the pause also asks whether to try another round.
-    Route — first match wins:
-    - **If** exit 1 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.verify.maxAttempts` is used up.
-    - **If** exit 0 **and** `VERIFY_VERDICT` = FAIL **and** either `VERIFY_FIXABLE` = false **or** `VERIFY_ROUNDS` = `PAUSE_MAX` → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause**.
-    - **If** exit 0 **and** `VERIFY_VERDICT` = FAIL → Step 9, for a round that fixes only the fixable gaps.
-    - **If** exit 0 **and** `VERIFY_ROUNDS` < `PAUSE_MAX` → Step 9. Fixable gaps and group-gate failures are always fixed, never asked.
-    - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left.
-    - **Else** → **Failure Path**.
-11. **Else** → **Failure Path**.
+9. Route the recorded round:
+   ```bash
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=verify --group={GROUP} --outbox="{OUTBOX}" --bkit="{BKIT}"
+   ```
+   Hold the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 7 without asking.
+   - **If** `LOOP_NEXT` = fix → set `LOOP` = verify → Step 9.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
+   - **Else** → **Failure Path**.
 
 ### 🔒 Gate 8 — Plan Verify
 
@@ -807,29 +807,18 @@ Run § Pending takeovers first.
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-**Run only if** Step 8 sub-step 10 **or** the **Decision Pause** routed here.
+**Run only if** Step 8 sub-step 9 or Step 10 sub-step 6 **or** the **Decision Pause** routed here.
 
-1. Read status.jsonl for repeated failing tests:
+1. Restore the remediation inputs:
+   - Restore unheld `LOOP` from `status resume`'s `step`: holistic for `build-plan-gaps-remediate-holistic`, otherwise verify.
+   - For verify, `{GROUP_FLAG}` = `--group={GROUP}`. For holistic, it is empty.
    ```bash
-   "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-gaps-remediate --group={GROUP}
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop={LOOP} {GROUP_FLAG} --outbox="{OUTBOX}" --bkit="{BKIT}"
    ```
-   Hold `repeatTests` as `REPEAT_TESTS`.
-   - **If** `VERIFY_VERDICT` is not held (resumed into this step) → read group `{GROUP}`'s last verify round back, one block at a time:
-     ```bash
-     "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-plan-verify --group={GROUP} --position=current
-     ```
-     Hold `value` as `VERIFY_ATTEMPT`.
-     ```bash
-     "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-verify --group={GROUP} --require=verdict
-     ```
-     Hold `verdict` as `VERIFY_VERDICT`. Read the `Loosened:` line of `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`'s header and hold its value as `VERIFY_LOOSENED`.
-     - **If** `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` does not exist → `GATE_VERDICT` = SKIPPED.
-     - **Else** → read the group gate's verdict:
-       ```bash
-       "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-group-gate --group={GROUP} --require=verdict
-       ```
-       Hold `verdict` as `GATE_VERDICT`.
-2. **If** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
+   - For verify, hold `attempt` as `VERIFY_ATTEMPT`.
+   - For holistic, hold `attempt` as `HOLISTIC_ATTEMPT`.
+   - Hold the remediation fields per § Loop output without routing this resume-only read.
+2. **If** `LOOP` = verify **and** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
    1. **Subagent:** Invoke `@bkit-build-plan-tests` using `Agent` tool:
       Context: You are a subagent in the Build phase. Restore these tests of group `{GROUP}`, which verify logged `test-loosened`: `{VERIFY_LOOSENED}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
       Read: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
@@ -849,39 +838,39 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
       ```
    4. Route — first match wins:
       - **If** exit 0, 1 or 3 → re-run Step 8: the next verify round judges the restored diff, and a test the restore left unproven waits for Step 15 like any other.
-      - **If** exit 81 → end turn, re-run this block.
       - **Else** → **Failure Path**.
-3. **If** `GROUP_BASE` is not held (a Decision Pause re-run or a resume) → re-derive it first:
-   ```bash
-   "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
-   ```
-   Hold `parentSha` as `GROUP_BASE`. **If** `GROUP_BASE` = null → **Failure Path**.
-   **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
-   Context: Build phase. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Group gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP}-fix --attempt={VERIFY_ATTEMPT}`. **If** `VERIFY_VERDICT` = FAIL → add `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-   Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
+3. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
+   Context: Build phase. For verify, Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. For holistic, `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. Include nonempty `{REPEAT_LINE}` and `Scope`: `{SCOPE}`. With `GATE_VERDICT` = FAIL, supply `{GATE_COMMAND}` as `Group gate` for verify or `Holistic gate` for holistic. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
+   For verify:
+   Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`.
+   For holistic:
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`.
    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
    Update: Source files.
+   For verify:
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`.
-4. Finish:
+   For holistic:
+   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
+4. Finish for verify:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate --file="{STATUS}" --attempt-of=build-plan-verify:current --group={GROUP} --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-<attempt>-log.md" --number=9 --post --title="Plan Gaps Remediate" --message="chore({FID}): plan-gaps-remediate group {GROUP} attempt <attempt>"
    ```
+   For holistic:
+   ```bash
+   "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=9 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
+   ```
    **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-   Hold `fields.Fixed` as `VERIFY_FIXED`. `verdict` goes only on the row; Step 8 judges the fixes. A later PASS verify of this group resolves a gaps-fix FAIL in the summary; separate warnings stay concerns.
-5. Check that the attempt changed source files or the plan:
+   The verdict stays on the row. The next verification judges the fixes; a later PASS resolves a gaps-fix FAIL while separate warnings stay concerns.
+5. Route the completed fix:
    ```bash
-   cd "{WORKTREE_PATH}" || exit 2
-   R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null || R=$?
-   if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop={LOOP} {GROUP_FLAG} --outbox="{OUTBOX}" --bkit="{BKIT}"
    ```
-   Exit 1 means neither changed.
-   Route — first match wins:
-   - **If** exit >= 2 → **Failure Path**.
-   - **If** exit 1 **or** `VERIFY_FIXED` = 0:
-     - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`.
-     - Go to **Decision Pause**.
-   - **Else** → re-run Step 8.
+   Hold the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 8 for verify, Step 7 for holistic.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
+   - **Else** → **Failure Path**.
 
 ### 🔒 Gate 9 — Plan Gaps Remediate
 
@@ -916,17 +905,12 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" steps finish --workflow=build --step=build-plan-verify-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:next --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-<attempt>.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --number=10 --post --title="Plan Verify Holistic" --message="chore({FID}): plan-verify-holistic attempt <attempt>"
    ```
    Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`.
-4. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
-   ```bash
-   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-plan-verify-holistic --position=current
-   ```
-   Hold `value` as `HOLISTIC_ATTEMPT`. The gate writes the trimmed log to the artifact:
+4. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base:
    ```bash
    "{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log" --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md" --fid={FID} --file="{STATUS}" --workflow=build --step=build-holistic-gate --attempt={HOLISTIC_ATTEMPT}
    ```
    Route:
    - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 5.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 5. Finish:
    ```bash
@@ -934,63 +918,16 @@ This step checks the whole feature against the plan after the last group, and ag
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-holistic-gate:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-holistic-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify-holistic:current "$@" --number=10 --post --title="Holistic Gate" --message="chore({FID}): holistic-gate attempt <attempt>"
    ```
-6. Route — first match wins:
-   - **If** `GATE_VERDICT` = FAIL → sub-step 7, for a round that fixes the gate.
-   - **If** `HOLISTIC_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 11.
-   - **If** `HOLISTIC_VERDICT` = CONCERNS **and** `HOLISTIC_FAILURES` = 0 **and** `GATE_VERDICT` != FAIL → Step 11. No gap is open: the report's concern is a group count, which the summary lists.
-   - **If** `HOLISTIC_VERDICT` = CONCERNS **or** `HOLISTIC_VERDICT` = FAIL → sub-step 7.
-   - **Else** → **Failure Path**.
-7. Route on the holistic fix rounds of this run:
+6. Route the recorded round:
    ```bash
-   "{BKIT}" counters route --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --file="{STATUS}" --workflow=build --point=build.holistic --continue=within-limit --exceeded=failure-path
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=holistic --outbox="{OUTBOX}" --bkit="{BKIT}"
    ```
-   Hold `value` as `HOLISTIC_ROUNDS` and `max` as `PAUSE_MAX`.
-   Set `PAUSE_STEP` = 10 and `PAUSE_POINT` = `build.holistic`.
-   **If** exit 1 → `PAUSE_LOOP` = `holistic`, so the pause also asks whether to try another round.
-   Route — first match wins:
-   - **If** exit 1 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.holistic.maxAttempts` is used up.
-   - **If** exit 0 **and** `GATE_VERDICT` != FAIL **and** `HOLISTIC_FIXABLE` = false → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause**.
-   - **If** exit 0 → sub-step 8, for a round that fixes the fixable gaps and the gate. Gate failures are always fixed, never asked.
+   Hold the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 11.
+   - **If** `LOOP_NEXT` = fix → set `LOOP` = holistic → Step 9.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
    - **Else** → **Failure Path**.
-8. **Run only if** sub-step 7 **or** the **Decision Pause** routed here. Read status.jsonl for repeated failing tests:
-   ```bash
-   "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-gaps-remediate-holistic
-   ```
-   Hold `repeatTests` as `REPEAT_TESTS`.
-   - **If** `HOLISTIC_ATTEMPT` is not held (resumed into this sub-step) → read the last holistic round's attempt back with sub-step 4's `counters derive` block.
-   - **If** `GATE_VERDICT` is not held (resumed into this sub-step) → read the holistic gate's verdict back:
-     - **If** `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` does not exist → `GATE_VERDICT` = SKIPPED.
-     - **Else** → read the holistic gate's verdict:
-       ```bash
-       "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-holistic-gate --require=verdict
-       ```
-       Hold `verdict` as `GATE_VERDICT`.
-9. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
-   Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-   With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
-   Update: Source files.
-   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
-10. Finish:
-    ```bash
-    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
-    ```
-    **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-    Hold `fields.Fixed` as `HOLISTIC_FIXED`. `verdict` goes only on the row; sub-step 1 judges the fixes. A later PASS holistic verify resolves a gaps-fix FAIL in the summary.
-11. Check that the attempt changed source files or the plan:
-    ```bash
-    cd "{WORKTREE_PATH}" || exit 2
-    R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null || R=$?
-    if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
-    ```
-    Exit 1 means neither changed.
-    Route — first match wins:
-    - **If** exit >= 2 → **Failure Path**.
-    - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
-      - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`.
-      - Go to **Decision Pause**.
-    - **Else** → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
 
 ### 🔒 Gate 10 — Plan Verify Holistic
 
@@ -999,8 +936,7 @@ This step checks the whole feature against the plan after the last group, and ag
 - [ ] Holistic gate run and recorded on every round
 - [ ] Step 11 reached only with no red holistic gate
 - [ ] Holistic gaps and gate failures routed: fixed in a holistic round, or asked at the **Decision Pause**
-- [ ] Holistic fix invoked (`@bkit-build-plan-gaps-remediate`, holistic, no inline work), or no round run
-- [ ] No-progress holistic round routed
+- [ ] Holistic remediation routed to shared Step 9
 
 ---
 
@@ -1074,7 +1010,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
        "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-challenge --position=current
        ```
      - For each `CHALLENGE_VALIDATE` item, writing no files:
-       - **If** the check risks harm → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
+       - **If** the check risks harm → clear `PAUSE_LOOP` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
        - **If** `CHECK_HARM` was answered `Skip check` → record `unsettled` with `--basis=read`.
        - **Else** → run `bkit:test:file` or a timed read-only command.
        - **If** the check is locked, times out or is refused → record `unsettled` with `--basis=read`.
@@ -1084,7 +1020,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
          ```
      - Set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` and loop to sub-step 5.
    - **If** `MERGE_ROUTE` = `none` → Step 12.
-   - **If** `MERGE_ROUTE` = `pause` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE` → **Decision Pause**.
+   - **If** `MERGE_ROUTE` = `pause` → clear `PAUSE_LOOP` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE` → **Decision Pause**.
    - **If** `MERGE_ROUTE` = `fix`:
      - **If** `CHALLENGE_ROUND` = `CHALLENGE_MAX` already → `CHALLENGE_DONE` = true.
      - **Else** → `CHALLENGE_ROUND` = `CHALLENGE_ROUND` + 1.
@@ -1119,29 +1055,20 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Decide `TEST_VERDICT`:
    - **If** exit 0 → `TEST_VERDICT` = PASS.
    - **If** exit 1 → `TEST_VERDICT` = FAIL.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 3. Finish — `{FAILURES_FLAG}` = `--failures={TEST_FAILURES}`, empty when `TEST_FAILURES` = null (count unknown):
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-run-tests --file="{STATUS}" --verdict={TEST_VERDICT} {FAILURES_FLAG} --scope="{TEST_SCOPE}" --attempt=next --derived-artifact="docs/plans/{YYYYMM}/logs/{FID}/run-tests-<attempt>.md" --clamp-log="build-run-tests:<attempt>" --number=12 --post --title="Run Tests" --message="chore({FID}): run-tests attempt <attempt>"
    ```
-4. Route:
-   - **If** `TEST_VERDICT` = PASS → Step 15.
-   - **If** `TEST_VERDICT` = FAIL → route on the test rounds:
-     ```bash
-     "{BKIT}" counters route --name=TEST_ATTEMPT --of=build-run-tests:current --file="{STATUS}" --workflow=build --point=build.tests --continue=progress-check --exceeded=failure-path
-     ```
-     Hold `value` as `TEST_ROUNDS` and `max` as `PAUSE_MAX`.
-     Route:
-     - **If** either exit 1 **or** `TEST_ROUNDS` = `PAUSE_MAX` → `PAUSE_STEP` = 12, `PAUSE_POINT` = `build.tests`, `PAUSE_QUESTION` = `TESTS_LOOP` → **Decision Pause** — `build.tests.maxAttempts` is used up.
-     - **If** exit 0 → read the loop's progress.
-       ```bash
-       "{BKIT}" counters progress --file="{STATUS}" --workflow=build --check=build-run-tests --fix=build-failure-remediate
-       ```
-       **If** exit non-zero → **Failure Path**. Hold `trend` as `TEST_TREND`.
-       - **If** `TEST_TREND` = `stuck` **or** `worse` → `PAUSE_STEP` = 12, `PAUSE_POINT` = `build.tests`, `PAUSE_QUESTION` = `TESTS_LOOP` → **Decision Pause**.
-       - **Else** → Step 13; a failed test round whose trend is not `stuck` or `worse` (`closing`, `unknown`) is always fixed, never asked.
-     - **Else** → **Failure Path**.
+4. Route the recorded round:
+   ```bash
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=tests
+   ```
+   Hold `attempt` as `TEST_ATTEMPT` and the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 15.
+   - **If** `LOOP_NEXT` = fix → Step 13.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
    - **Else** → **Failure Path**.
 
 ### 🔒 Gate 12 — Run Tests
@@ -1159,17 +1086,13 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** Step 12 tests FAIL.
 
-1. Read status.jsonl for repeated failing tests:
+1. Restore the test round:
    ```bash
-   "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-failure-diagnose
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=tests
    ```
-   Hold `repeatTests` as `REPEAT_TESTS`. **If** `TEST_ATTEMPT` is not held (resumed into this step) → read the test round back:
-   ```bash
-   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=current
-   ```
-   Hold `value` as `TEST_ATTEMPT`.
+   Hold `attempt` as `TEST_ATTEMPT` and `repeatLine` as `REPEAT_LINE`. This resume-only read does not route.
 2. **Subagent:** Invoke `@bkit-debug-failure-diagnose` using `Agent` tool:
-   Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+   Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. Include nonempty `{REPEAT_LINE}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-{TEST_ATTEMPT}.md`.
 3. Finish:
@@ -1190,11 +1113,11 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** Step 12 tests FAIL.
 
-1. **If** `TEST_ATTEMPT` is not held (resumed into this step) → read the test round back:
+1. Restore the test round:
    ```bash
-   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=current
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=tests
    ```
-   Hold `value` as `TEST_ATTEMPT`.
+   Hold `attempt` as `TEST_ATTEMPT`. This resume-only read does not route.
 2. Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
 3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` entries when `Breaking Changes confirmed` is ticked and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
 4. **Subagent:** Invoke `@bkit-debug-failure-remediate` using `Agent` tool:
@@ -1224,18 +1147,17 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
    Route — first match wins:
-   - **If** exit 81 → end turn, re-run this block.
-   - **If** exit >= 2 → **Failure Path**.
-   - **Else** → continue.
+   - **If** exit 0 **or** 1 → continue.
+   - **Else** → **Failure Path**.
      Hold `unproven` as `UNPROVEN_TESTS`.
      Route:
-   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
+   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → clear `PAUSE_LOOP` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
    - **Else** → check unsettled `HIGH` / `CRITICAL` challenge findings:
      ```bash
      "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md"
      ```
      **If** exit non-zero → **Failure Path**. Hold `unsettledHigh` as `UNSETTLED_HIGH`.
-     - **If** `UNSETTLED_HIGH` is not empty **and** no open `Question: UNSETTLED` pause or one after the latest `build-challenge` row exists → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED` → **Decision Pause**.
+     - **If** `UNSETTLED_HIGH` is not empty **and** no open `Question: UNSETTLED` pause or one after the latest `build-challenge` row exists → clear `PAUSE_LOOP` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED` → **Decision Pause**.
      - **Else** → sub-step 2.
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
    ```bash
@@ -1263,7 +1185,6 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" branches push --mode=feature --set-upstream
    ```
 5. Route:
-   - **If** exit 81 → end turn, re-run this block.
    - **If** `SUMMARY_VERDICT` = PASS **or** CONCERNS → Step 16.
    - **Else** → **Failure Path**.
 
@@ -1339,7 +1260,6 @@ This block closes the run in the worktree only and releases the lock. It pushes
    ```
 
    Route:
-   - **If** exit 81 → end turn, re-run this block.
    - **If** exit 0 → continue with the next instruction.
    - **Else** → **Failure Path**.
 
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index cf390c5aa..b12c8126e 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -53,11 +53,10 @@ description: "Build Feature — Autonomous implementation"
   - Route — first match wins:
     - **If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
-    - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 8.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
-    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
+    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `holisticAttempt` as `HOLISTIC_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
     2. Set `PAUSE_POINT`: `UNSETTLED` → `build.challenge`, `UNPROVEN` → `build.verify`, else `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5.
@@ -72,7 +71,7 @@ description: "Build Feature — Autonomous implementation"
        - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
        - **Else** → set `PAUSE_SHOW` empty → **Decision Pause** step 3.
   - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
-    1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers the loop question `Try again` and grants no allowance. An interruption before step 6's `steps finish` leaves the pause `OPEN`, so the next resume re-runs the gate.
+    1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers `Try again` without an allowance. After an interruption before `steps finish`, `status resume` restores the gate rerun from pre-answer counts when only the rerun answer exists and no `build-decision` row names the pause.
     2. Run step 6's `steps finish --step=build-decision` block, then its jump.
 - **Owner decisions:** A subagent learns the owner's answers by running `bkit decisions answers --file=<decision file>` on each decision file in its `Read`, plus that file's `Owner:` lines, and a `Fix now` direction from its task block. NEVER restate, summarise or paraphrase an owner's answer in a subagent's `Context`.
 - **Plan:** `docs/plans/{YYYYMM}/{FID}-plan.md`, in task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests per group (`bkit.workflows.tasks`). One group runs per Steps 7-9 pass. Only verify steps and **Decision Pause** tick tasks `[x]` (including accepted challenge tasks, owner or assumed).
@@ -110,7 +109,8 @@ description: "Build Feature — Autonomous implementation"
 
 <!-- bkit:tracker true end -->
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit decisions route`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit loops next` reads `build.verify`, `build.holistic` and `build.tests` allowances. `bkit counters max` reads the challenge allowance. Verify counts rounds per group, holistic counts fix rounds over the run, and tests counts test rounds. Exhausted fix-loop allowances enter **Decision Pause**. With `ask` = false or headless, `bkit decisions apply --by=headless` takes recommendations there.
+  Hard blockers go to **Failure Path** headless. An owner answer grants only its loop another allowance without resetting counts.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -119,6 +119,15 @@ description: "Build Feature — Autonomous implementation"
 
 ---
 
+## Loop output
+
+- For routing checks, fixes and remediation resume reads, hold `gateVerdict` as `GATE_VERDICT`, `loosened` as `VERIFY_LOOSENED`, `scope` as `SCOPE`, `repeatLine` as `REPEAT_LINE` and `gateCommand` as `GATE_COMMAND`.
+- For routing checks and fixes, also hold `next` as `LOOP_NEXT`. Resume-only reads do not route.
+
+For a routed loop pause, before numbering pause questions, hold the routing output's `pauseQuestion` as `PAUSE_QUESTION`, `pauseLoop` as `PAUSE_LOOP`, `pauseStep` as `PAUSE_STEP`, `pausePoint` as `PAUSE_POINT`, `pauseMax` as `PAUSE_MAX` and `pauseAttempt` as `PAUSE_ATTEMPT`.
+
+**If** `pauseLoop` = null **or** `LOOP_NEXT` = continue → clear `PAUSE_LOOP`.
+
 ## Helper fallback accounting
 
 **If** the host provides a fallback budget:
@@ -140,9 +149,9 @@ Steps 7-14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug
 Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`.
 Drop `--next-step` when `NEXT_STEP` is not held.
 
-1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
+1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
-   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
+   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
    - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager.
@@ -240,7 +249,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item naming the finding's id, location and command, with options `Run check`, `Skip check` and `Stop`.
    - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH` / `CRITICAL` finding titled `Task {N} {id} [{location}]`, listing its checks, results and unknowns, with options `Try again` and `Stop` and no `Accept`.
 
-   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
+   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` when the base check ran. A loop pause adds `--file="{STATUS}" --loop={PAUSE_LOOP} --attempt={PAUSE_ATTEMPT} --max={PAUSE_MAX}`, plus `--group={GROUP}` for verify. Otherwise it is empty.
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
@@ -364,9 +373,9 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    "{BKIT}" steps finish --workflow=build --step=build-decision --file="{STATUS}" --attempt-of=build-decision:next --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-<attempt>.md" --field=route={DECISION_ROUTE} --number={PAUSE_STEP} --post --title="Decision Pause" --comment-body --message="chore({FID}): decision <attempt>"
    ```
 
-   Go to Step `ROUTE_NUMBER` at sub-step `ROUTE_SUB_STEP`. Only a gate re-run keeps its earlier verdict:
-   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 7.
-   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 4.
+   Clear `PAUSE_LOOP` before following the printed route:
+   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then Step 8 sub-step 7.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
 7. **If** `PAUSE_ASK` = true → record the wait (step 4 `owner-pause` block). **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
@@ -766,7 +775,6 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **If** exit 3 → the repo declares no `bkit:test:file` script; test-first is not enforced → step 7.
    - **If** exit 1 **and** `WRITE_RETRIED` is not held for `GROUP` → a planned test passes, is absent from its report, fails lint or is missing: `WRITE_RETRIED` = `GROUP`, `RED_REPORT` = `docs/plans/{YYYYMM}/logs/{FID}/build-tests-red-{GROUP}-{RED_ATTEMPT}.md` → step 3.
    - **If** exit 1 → the gaps stand and the run goes on; `tests green` lists each as `unproven`, and the owner answers them once, at Step 15 → step 7.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 7. **Subagent:** Invoke `@bkit-build-plan-tasks` using `Agent` tool:
    Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
@@ -818,9 +826,8 @@ Run § Pending takeovers first.
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --group={GROUP} --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
    ```
    Route — first match wins:
-   - **If** exit 81 → end turn, re-run this block.
-   - **If** exit >= 2 → **Failure Path**.
-   - **Else** → continue.
+   - **If** exit 0 **or** 1 → continue.
+   - **Else** → **Failure Path**.
 3. Cut the group's own diff, from the commit it started at:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
@@ -847,8 +854,8 @@ Run § Pending takeovers first.
      - **If** `CONVERT_RETRY` is not held **and** exit 1 with `matrix` or `supersession` problems → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
      - **If** exit non-zero → **Failure Path**.
      - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 7.
-     - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
-   - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
+     - **Else** → sub-step 9.
+   - **Else** → sub-step 9.
 7. Test group files changed since the latest passing gate or fix run, falling back to `GROUP_BASE`. **If** `GROUP_BASE` is not held → derive it:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
@@ -859,7 +866,6 @@ Run § Pending takeovers first.
    ```
    Route:
    - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 8.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 8. Finish:
    ```bash
@@ -867,22 +873,16 @@ Run § Pending takeovers first.
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-group-gate-{GROUP}:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-group-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify:current --group={GROUP} "$@" --number=8 --post --title="Group Gate" --message="chore({FID}): group-gate group {GROUP} attempt <attempt>"
    ```
-9. **If** `VERIFY_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 7 without asking, which briefs the next group or goes to Step 10 when none is open.
-10. **If** `VERIFY_VERDICT` = CONCERNS **or** `VERIFY_VERDICT` = FAIL **or** `GATE_VERDICT` = FAIL → route on the group's verify rounds:
-    ```bash
-    "{BKIT}" counters route --name=VERIFY_ATTEMPT --of=build-plan-verify:current --file="{STATUS}" --workflow=build --group={GROUP} --point=build.verify --continue=within-limit --exceeded=failure-path
-    ```
-    Hold `value` as `VERIFY_ROUNDS` and `max` as `PAUSE_MAX`.
-    Set `PAUSE_STEP` = 8 and `PAUSE_POINT` = `build.verify`.
-    **If** either exit 1 **or** `VERIFY_ROUNDS` = `PAUSE_MAX` → `PAUSE_LOOP` = `verify`, so the pause also asks whether to try another round.
-    Route — first match wins:
-    - **If** exit 1 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.verify.maxAttempts` is used up.
-    - **If** exit 0 **and** `VERIFY_VERDICT` = FAIL **and** either `VERIFY_FIXABLE` = false **or** `VERIFY_ROUNDS` = `PAUSE_MAX` → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause**.
-    - **If** exit 0 **and** `VERIFY_VERDICT` = FAIL → Step 9, for a round that fixes only the fixable gaps.
-    - **If** exit 0 **and** `VERIFY_ROUNDS` < `PAUSE_MAX` → Step 9. Fixable gaps and group-gate failures are always fixed, never asked.
-    - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left.
-    - **Else** → **Failure Path**.
-11. **Else** → **Failure Path**.
+9. Route the recorded round:
+   ```bash
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=verify --group={GROUP} --outbox="{OUTBOX}" --bkit="{BKIT}"
+   ```
+   Hold the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 7 without asking.
+   - **If** `LOOP_NEXT` = fix → set `LOOP` = verify → Step 9.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
+   - **Else** → **Failure Path**.
 
 ### 🔒 Gate 8 — Plan Verify
 
@@ -900,29 +900,18 @@ Run § Pending takeovers first.
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-**Run only if** Step 8 sub-step 10 **or** the **Decision Pause** routed here.
+**Run only if** Step 8 sub-step 9 or Step 10 sub-step 6 **or** the **Decision Pause** routed here.
 
-1. Read status.jsonl for repeated failing tests:
+1. Restore the remediation inputs:
+   - Restore unheld `LOOP` from `status resume`'s `step`: holistic for `build-plan-gaps-remediate-holistic`, otherwise verify.
+   - For verify, `{GROUP_FLAG}` = `--group={GROUP}`. For holistic, it is empty.
    ```bash
-   "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-gaps-remediate --group={GROUP}
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop={LOOP} {GROUP_FLAG} --outbox="{OUTBOX}" --bkit="{BKIT}"
    ```
-   Hold `repeatTests` as `REPEAT_TESTS`.
-   - **If** `VERIFY_VERDICT` is not held (resumed into this step) → read group `{GROUP}`'s last verify round back, one block at a time:
-     ```bash
-     "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-plan-verify --group={GROUP} --position=current
-     ```
-     Hold `value` as `VERIFY_ATTEMPT`.
-     ```bash
-     "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-verify --group={GROUP} --require=verdict
-     ```
-     Hold `verdict` as `VERIFY_VERDICT`. Read the `Loosened:` line of `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`'s header and hold its value as `VERIFY_LOOSENED`.
-     - **If** `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` does not exist → `GATE_VERDICT` = SKIPPED.
-     - **Else** → read the group gate's verdict:
-       ```bash
-       "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-group-gate --group={GROUP} --require=verdict
-       ```
-       Hold `verdict` as `GATE_VERDICT`.
-2. **If** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
+   - For verify, hold `attempt` as `VERIFY_ATTEMPT`.
+   - For holistic, hold `attempt` as `HOLISTIC_ATTEMPT`.
+   - Hold the remediation fields per § Loop output without routing this resume-only read.
+2. **If** `LOOP` = verify **and** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
    1. **Subagent:** Invoke `@bkit-build-plan-tests` using `Agent` tool:
       Context: You are a subagent in the Build phase. Restore these tests of group `{GROUP}`, which verify logged `test-loosened`: `{VERIFY_LOOSENED}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
       Read: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
@@ -942,39 +931,39 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
       ```
    4. Route — first match wins:
       - **If** exit 0, 1 or 3 → re-run Step 8: the next verify round judges the restored diff, and a test the restore left unproven waits for Step 15 like any other.
-      - **If** exit 81 → end turn, re-run this block.
       - **Else** → **Failure Path**.
-3. **If** `GROUP_BASE` is not held (a Decision Pause re-run or a resume) → re-derive it first:
-   ```bash
-   "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
-   ```
-   Hold `parentSha` as `GROUP_BASE`. **If** `GROUP_BASE` = null → **Failure Path**.
-   **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
-   Context: Build phase. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Group gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP}-fix --attempt={VERIFY_ATTEMPT}`. **If** `VERIFY_VERDICT` = FAIL → add `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-   Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
+3. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
+   Context: Build phase. For verify, Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. For holistic, `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. Include nonempty `{REPEAT_LINE}` and `Scope`: `{SCOPE}`. With `GATE_VERDICT` = FAIL, supply `{GATE_COMMAND}` as `Group gate` for verify or `Holistic gate` for holistic. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
+   For verify:
+   Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`.
+   For holistic:
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`.
    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
    Update: Source files.
+   For verify:
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`.
-4. Finish:
+   For holistic:
+   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
+4. Finish for verify:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate --file="{STATUS}" --attempt-of=build-plan-verify:current --group={GROUP} --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-<attempt>-log.md" --number=9 --post --title="Plan Gaps Remediate" --message="chore({FID}): plan-gaps-remediate group {GROUP} attempt <attempt>"
    ```
+   For holistic:
+   ```bash
+   "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=9 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
+   ```
    **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-   Hold `fields.Fixed` as `VERIFY_FIXED`. `verdict` goes only on the row; Step 8 judges the fixes. A later PASS verify of this group resolves a gaps-fix FAIL in the summary; separate warnings stay concerns.
-5. Check that the attempt changed source files or the plan:
+   The verdict stays on the row. The next verification judges the fixes; a later PASS resolves a gaps-fix FAIL while separate warnings stay concerns.
+5. Route the completed fix:
    ```bash
-   cd "{WORKTREE_PATH}" || exit 2
-   R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null || R=$?
-   if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop={LOOP} {GROUP_FLAG} --outbox="{OUTBOX}" --bkit="{BKIT}"
    ```
-   Exit 1 means neither changed.
-   Route — first match wins:
-   - **If** exit >= 2 → **Failure Path**.
-   - **If** exit 1 **or** `VERIFY_FIXED` = 0:
-     - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`.
-     - Go to **Decision Pause**.
-   - **Else** → re-run Step 8.
+   Hold the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 8 for verify, Step 7 for holistic.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
+   - **Else** → **Failure Path**.
 
 ### 🔒 Gate 9 — Plan Gaps Remediate
 
@@ -1009,17 +998,12 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" steps finish --workflow=build --step=build-plan-verify-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:next --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-<attempt>.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --number=10 --post --title="Plan Verify Holistic" --message="chore({FID}): plan-verify-holistic attempt <attempt>"
    ```
    Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`.
-4. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
-   ```bash
-   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-plan-verify-holistic --position=current
-   ```
-   Hold `value` as `HOLISTIC_ATTEMPT`. The gate writes the trimmed log to the artifact:
+4. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base:
    ```bash
    "{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log" --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md" --fid={FID} --file="{STATUS}" --workflow=build --step=build-holistic-gate --attempt={HOLISTIC_ATTEMPT}
    ```
    Route:
    - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 5.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 5. Finish:
    ```bash
@@ -1027,63 +1011,16 @@ This step checks the whole feature against the plan after the last group, and ag
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-holistic-gate:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-holistic-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify-holistic:current "$@" --number=10 --post --title="Holistic Gate" --message="chore({FID}): holistic-gate attempt <attempt>"
    ```
-6. Route — first match wins:
-   - **If** `GATE_VERDICT` = FAIL → sub-step 7, for a round that fixes the gate.
-   - **If** `HOLISTIC_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 11.
-   - **If** `HOLISTIC_VERDICT` = CONCERNS **and** `HOLISTIC_FAILURES` = 0 **and** `GATE_VERDICT` != FAIL → Step 11. No gap is open: the report's concern is a group count, which the summary lists.
-   - **If** `HOLISTIC_VERDICT` = CONCERNS **or** `HOLISTIC_VERDICT` = FAIL → sub-step 7.
-   - **Else** → **Failure Path**.
-7. Route on the holistic fix rounds of this run:
+6. Route the recorded round:
    ```bash
-   "{BKIT}" counters route --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --file="{STATUS}" --workflow=build --point=build.holistic --continue=within-limit --exceeded=failure-path
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=holistic --outbox="{OUTBOX}" --bkit="{BKIT}"
    ```
-   Hold `value` as `HOLISTIC_ROUNDS` and `max` as `PAUSE_MAX`.
-   Set `PAUSE_STEP` = 10 and `PAUSE_POINT` = `build.holistic`.
-   **If** exit 1 → `PAUSE_LOOP` = `holistic`, so the pause also asks whether to try another round.
-   Route — first match wins:
-   - **If** exit 1 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.holistic.maxAttempts` is used up.
-   - **If** exit 0 **and** `GATE_VERDICT` != FAIL **and** `HOLISTIC_FIXABLE` = false → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause**.
-   - **If** exit 0 → sub-step 8, for a round that fixes the fixable gaps and the gate. Gate failures are always fixed, never asked.
+   Hold the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 11.
+   - **If** `LOOP_NEXT` = fix → set `LOOP` = holistic → Step 9.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
    - **Else** → **Failure Path**.
-8. **Run only if** sub-step 7 **or** the **Decision Pause** routed here. Read status.jsonl for repeated failing tests:
-   ```bash
-   "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-gaps-remediate-holistic
-   ```
-   Hold `repeatTests` as `REPEAT_TESTS`.
-   - **If** `HOLISTIC_ATTEMPT` is not held (resumed into this sub-step) → read the last holistic round's attempt back with sub-step 4's `counters derive` block.
-   - **If** `GATE_VERDICT` is not held (resumed into this sub-step) → read the holistic gate's verdict back:
-     - **If** `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` does not exist → `GATE_VERDICT` = SKIPPED.
-     - **Else** → read the holistic gate's verdict:
-       ```bash
-       "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-holistic-gate --require=verdict
-       ```
-       Hold `verdict` as `GATE_VERDICT`.
-9. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
-   Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-   With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
-   Update: Source files.
-   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
-10. Finish:
-    ```bash
-    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
-    ```
-    **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-    Hold `fields.Fixed` as `HOLISTIC_FIXED`. `verdict` goes only on the row; sub-step 1 judges the fixes. A later PASS holistic verify resolves a gaps-fix FAIL in the summary.
-11. Check that the attempt changed source files or the plan:
-    ```bash
-    cd "{WORKTREE_PATH}" || exit 2
-    R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null || R=$?
-    if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
-    ```
-    Exit 1 means neither changed.
-    Route — first match wins:
-    - **If** exit >= 2 → **Failure Path**.
-    - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
-      - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`.
-      - Go to **Decision Pause**.
-    - **Else** → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
 
 ### 🔒 Gate 10 — Plan Verify Holistic
 
@@ -1092,8 +1029,7 @@ This step checks the whole feature against the plan after the last group, and ag
 - [ ] Holistic gate run and recorded on every round
 - [ ] Step 11 reached only with no red holistic gate
 - [ ] Holistic gaps and gate failures routed: fixed in a holistic round, or asked at the **Decision Pause**
-- [ ] Holistic fix invoked (`@bkit-build-plan-gaps-remediate`, holistic, no inline work), or no round run
-- [ ] No-progress holistic round routed
+- [ ] Holistic remediation routed to shared Step 9
 
 ---
 
@@ -1167,7 +1103,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
        "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-challenge --position=current
        ```
      - For each `CHALLENGE_VALIDATE` item, writing no files:
-       - **If** the check risks harm → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
+       - **If** the check risks harm → clear `PAUSE_LOOP` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
        - **If** `CHECK_HARM` was answered `Skip check` → record `unsettled` with `--basis=read`.
        - **Else** → run `bkit:test:file` or a timed read-only command.
        - **If** the check is locked, times out or is refused → record `unsettled` with `--basis=read`.
@@ -1177,7 +1113,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
          ```
      - Set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` and loop to sub-step 5.
    - **If** `MERGE_ROUTE` = `none` → Step 12.
-   - **If** `MERGE_ROUTE` = `pause` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE` → **Decision Pause**.
+   - **If** `MERGE_ROUTE` = `pause` → clear `PAUSE_LOOP` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE` → **Decision Pause**.
    - **If** `MERGE_ROUTE` = `fix`:
      - **If** `CHALLENGE_ROUND` = `CHALLENGE_MAX` already → `CHALLENGE_DONE` = true.
      - **Else** → `CHALLENGE_ROUND` = `CHALLENGE_ROUND` + 1.
@@ -1212,29 +1148,20 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Decide `TEST_VERDICT`:
    - **If** exit 0 → `TEST_VERDICT` = PASS.
    - **If** exit 1 → `TEST_VERDICT` = FAIL.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 3. Finish — `{FAILURES_FLAG}` = `--failures={TEST_FAILURES}`, empty when `TEST_FAILURES` = null (count unknown):
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-run-tests --file="{STATUS}" --verdict={TEST_VERDICT} {FAILURES_FLAG} --scope="{TEST_SCOPE}" --attempt=next --derived-artifact="docs/plans/{YYYYMM}/logs/{FID}/run-tests-<attempt>.md" --clamp-log="build-run-tests:<attempt>" --number=12 --post --title="Run Tests" --message="chore({FID}): run-tests attempt <attempt>"
    ```
-4. Route:
-   - **If** `TEST_VERDICT` = PASS → Step 15.
-   - **If** `TEST_VERDICT` = FAIL → route on the test rounds:
-     ```bash
-     "{BKIT}" counters route --name=TEST_ATTEMPT --of=build-run-tests:current --file="{STATUS}" --workflow=build --point=build.tests --continue=progress-check --exceeded=failure-path
-     ```
-     Hold `value` as `TEST_ROUNDS` and `max` as `PAUSE_MAX`.
-     Route:
-     - **If** either exit 1 **or** `TEST_ROUNDS` = `PAUSE_MAX` → `PAUSE_STEP` = 12, `PAUSE_POINT` = `build.tests`, `PAUSE_QUESTION` = `TESTS_LOOP` → **Decision Pause** — `build.tests.maxAttempts` is used up.
-     - **If** exit 0 → read the loop's progress.
-       ```bash
-       "{BKIT}" counters progress --file="{STATUS}" --workflow=build --check=build-run-tests --fix=build-failure-remediate
-       ```
-       **If** exit non-zero → **Failure Path**. Hold `trend` as `TEST_TREND`.
-       - **If** `TEST_TREND` = `stuck` **or** `worse` → `PAUSE_STEP` = 12, `PAUSE_POINT` = `build.tests`, `PAUSE_QUESTION` = `TESTS_LOOP` → **Decision Pause**.
-       - **Else** → Step 13; a failed test round whose trend is not `stuck` or `worse` (`closing`, `unknown`) is always fixed, never asked.
-     - **Else** → **Failure Path**.
+4. Route the recorded round:
+   ```bash
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=tests
+   ```
+   Hold `attempt` as `TEST_ATTEMPT` and the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 15.
+   - **If** `LOOP_NEXT` = fix → Step 13.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
    - **Else** → **Failure Path**.
 
 ### 🔒 Gate 12 — Run Tests
@@ -1252,17 +1179,13 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** Step 12 tests FAIL.
 
-1. Read status.jsonl for repeated failing tests:
+1. Restore the test round:
    ```bash
-   "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-failure-diagnose
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=tests
    ```
-   Hold `repeatTests` as `REPEAT_TESTS`. **If** `TEST_ATTEMPT` is not held (resumed into this step) → read the test round back:
-   ```bash
-   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=current
-   ```
-   Hold `value` as `TEST_ATTEMPT`.
+   Hold `attempt` as `TEST_ATTEMPT` and `repeatLine` as `REPEAT_LINE`. This resume-only read does not route.
 2. **Subagent:** Invoke `@bkit-debug-failure-diagnose` using `Agent` tool:
-   Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+   Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. Include nonempty `{REPEAT_LINE}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-{TEST_ATTEMPT}.md`.
 3. Finish:
@@ -1283,11 +1206,11 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** Step 12 tests FAIL.
 
-1. **If** `TEST_ATTEMPT` is not held (resumed into this step) → read the test round back:
+1. Restore the test round:
    ```bash
-   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=current
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=tests
    ```
-   Hold `value` as `TEST_ATTEMPT`.
+   Hold `attempt` as `TEST_ATTEMPT`. This resume-only read does not route.
 2. Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
 3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` entries when `Breaking Changes confirmed` is ticked and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
 4. **Subagent:** Invoke `@bkit-debug-failure-remediate` using `Agent` tool:
@@ -1317,18 +1240,17 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
    Route — first match wins:
-   - **If** exit 81 → end turn, re-run this block.
-   - **If** exit >= 2 → **Failure Path**.
-   - **Else** → continue.
+   - **If** exit 0 **or** 1 → continue.
+   - **Else** → **Failure Path**.
      Hold `unproven` as `UNPROVEN_TESTS`.
      Route:
-   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
+   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → clear `PAUSE_LOOP` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
    - **Else** → check unsettled `HIGH` / `CRITICAL` challenge findings:
      ```bash
      "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md"
      ```
      **If** exit non-zero → **Failure Path**. Hold `unsettledHigh` as `UNSETTLED_HIGH`.
-     - **If** `UNSETTLED_HIGH` is not empty **and** no open `Question: UNSETTLED` pause or one after the latest `build-challenge` row exists → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED` → **Decision Pause**.
+     - **If** `UNSETTLED_HIGH` is not empty **and** no open `Question: UNSETTLED` pause or one after the latest `build-challenge` row exists → clear `PAUSE_LOOP` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED` → **Decision Pause**.
      - **Else** → sub-step 2.
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
    ```bash
@@ -1356,7 +1278,6 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" branches push --mode=feature --set-upstream
    ```
 5. Route:
-   - **If** exit 81 → end turn, re-run this block.
    - **If** `SUMMARY_VERDICT` = PASS **or** CONCERNS → Step 16.
    - **Else** → **Failure Path**.
 
@@ -1465,7 +1386,6 @@ Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    ```
 
    Route:
-   - **If** exit 81 → end turn, re-run this block.
    - **If** exit 0 → continue with the next instruction.
    - **Else** → **Failure Path**.
 
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 613b7ef83..6ee2fc919 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -282,3 +282,7 @@
 {"schema":3,"ts":1797839727793,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":30,"lastConfirmed":1797839727793}
 {"schema":3,"ts":1797908065756,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":11,"lastConfirmed":1797908065756}
 {"schema":3,"ts":1797908169993,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":12,"lastConfirmed":1797908169993}
+{"schema":3,"ts":1797909194207,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":13,"lastConfirmed":1797909194207}
+{"schema":3,"ts":1797915197246,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":27,"lastConfirmed":1797915197246}
+{"schema":3,"ts":1797933373401,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":28,"lastConfirmed":1797933373401}
+{"schema":3,"ts":1797933845804,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":14,"lastConfirmed":1797933845804}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index b235a5fd2..16d2e7200 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1269,7 +1269,7 @@ Clause section lines:
 
 - rule: Universal Rules › Git, CI & Merges
 - drift:
-  - `bkit-build:515`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
+  - `bkit-build:524`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
   - `bkit-design:219`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
@@ -6029,7 +6029,8 @@ Body over 32,767 characters → post as consecutive comments split at line break
 
 - workflow: where-used
 - anchored: yes
-- carriers: workflow `bkit-build`, `bkit-debug`, `bkit-ship`
+- except: bkit-build
+- carriers: workflow `bkit-debug`, `bkit-ship`
 
 ```text
 **Limits:** {{caps}} `ask` and `maxAttempts`, read via `bkit counters route --point=`.
@@ -6086,7 +6087,7 @@ Write the error message / tool response with the file tool to `{LOG_DIR}/{workfl
 ### workflow-max-exceeded
 
 - workflow: where-used
-- carriers: workflow `bkit-build`, `bkit-debug`, `bkit-ship`
+- carriers: workflow `bkit-debug`, `bkit-ship`
 
 ```text
 `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here
@@ -6382,7 +6383,7 @@ Release the lock. NEVER run `workflows fail`:
 ### workflow-question-no-reset
 
 - workflow: where-used
-- carriers: workflow `bkit-build`, `bkit-debug`
+- carriers: workflow `bkit-debug`
 
 ```text
 a question never resets a count.
@@ -6501,7 +6502,7 @@ Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → read the issu
 ### workflow-tests-lock-wait
 
 - workflow: repeatable
-- carriers: workflow `bkit-build`, `bkit-debug`, `bkit-ship`
+- carriers: workflow `bkit-debug`, `bkit-ship`
 
 ```text
 **If** exit 81 → end turn, re-run this block.
@@ -7701,35 +7702,6 @@ Read the runtime:
 Read the strategy the diagnosis was written for:
 ```
 
-### workflow-strategy-held
-
-- retired: yes
-
-```retired
-`nextStrategy` as `STRATEGY` and `repeatTests` as `REPEAT_TESTS`.
-`nextStrategy` as `STRATEGY`.
-`nextStrategy` as `{STRATEGY}`.
-```
-
-### workflow-repeat-tests-held
-
-- workflow: repeatable
-- carriers: workflow `bkit-build`, `bkit-debug`
-
-```text
-Read status.jsonl for repeated failing tests:
-Hold `repeatTests` as `REPEAT_TESTS`.
-```
-
-### workflow-repeat-tests-context
-
-- workflow: repeatable
-- carriers: workflow `bkit-build`, `bkit-debug`
-
-```text
-**If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`.
-```
-
 ### workflow-strategy-row-held
 
 - retired: yes
@@ -8202,15 +8174,6 @@ Worktree removed and feature branch deleted
 `{FAILURES_FLAG}` = `--failures={TEST_FAILURES}`, empty when `TEST_FAILURES` = null (count unknown):
 ```
 
-### workflow-test-verdict-pass
-
-- workflow: repeatable
-- carriers: workflow `bkit-build`, `bkit-debug`
-
-```text
-**If** `TEST_VERDICT` = PASS → Step {{step}}.
-```
-
 ### workflow-label-flags-as-in
 
 - workflow: repeatable
@@ -10987,7 +10950,6 @@ At final verdict, end the wait and remove its snapshot.
 Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
 **If** `group` non-null → hold it as `GROUP`.
 **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
-**If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 8.
 **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
 **Open decision:** Resume the pause `openDecision` returned:
 **If** `from` = `challenge` → restore the tasks:
@@ -10997,20 +10959,8 @@ NEVER go on to Step 11 sub-step 6: the pause routes.
 **If** `gateRerun` = true → the **Gate rerun** steps below.
 **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
 **Else** → set `PAUSE_SHOW` empty → **Decision Pause** step 3.
-**If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 7.
-**If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 4.
-**If** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
 Record the restore. The command reads the group's `TEST FIRST` files from the plan and commits the diff:
 Record the group's red again:
-**If** exit 1 **or** `VERIFY_FIXED` = 0:
-Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-**If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`.
-Go to **Decision Pause**.
-**Else** → re-run Step 8.
-**If** exit 1 **or** `HOLISTIC_FIXED` = 0:
-Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-**If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`.
-Go to **Decision Pause**.
 **Plan:** `docs/plans/{YYYYMM}/{FID}-plan.md`, in task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests per group (`bkit.workflows.tasks`). One group runs per Steps 7-9 pass. Only verify steps and **Decision Pause** tick tasks `[x]` (including accepted challenge tasks, owner or assumed).
 [secrets; workflow-pushes] List stray files first: `bkit workflows handover --list-stray` (`--workflow` / `--fid` / `--month` / `--worktree` as below) → on a feature branch remove only the `modified` / `untracked` files this run created by mistake, NEVER other agents' changes; on `dev` / `main` (`shared` = true) remove nothing (only the run's own record lands, through a throwaway checkout).
 **If** `PUBLISH` = false **or** `PUBLISH` is not held yet → keep the record in the worktree, linked by branch, and NEVER pass `--push`, because a held run pushes nothing and neither does a failure before `status route` resolves `publish`:
@@ -11028,11 +10978,6 @@ A group-gate failure is never an item: the loop question carries it.
 **If** `CHALLENGE_OVERFLOW_LOCATIONS` is set → write one item per listed location.
 **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per `CHALLENGE_TASKS` task, naming `CHALLENGE_IN_GOAL_COUNTS`, with `Recommended: B) Fix now — step 1: {reason}` for each `CRITICAL` or `HIGH` task. `Fix now` with no direction keeps the task as written.
 **If** exit 0 **and** `loop` = `Stop` (`TESTS_LOOP` included) → step 7.
-**If** either exit 1 **or** `VERIFY_ROUNDS` = `PAUSE_MAX` → `PAUSE_LOOP` = `verify`, so the pause also asks whether to try another round.
-**If** exit 1 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.verify.maxAttempts` is used up.
-**If** exit 1 → `PAUSE_LOOP` = `holistic`, so the pause also asks whether to try another round.
-**If** exit 1 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.holistic.maxAttempts` is used up.
-**If** either exit 1 **or** `TEST_ROUNDS` = `PAUSE_MAX` → `PAUSE_STEP` = 12, `PAUSE_POINT` = `build.tests`, `PAUSE_QUESTION` = `TESTS_LOOP` → **Decision Pause** — `build.tests.maxAttempts` is used up.
 **Else** → write one item per task of `CHALLENGE_TASKS` whose plan block says `**Fixable:** false`.
 Title each task item `Task {N} {id} [{loc}]` and each overflow item `{id} [{loc}]`.
 **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
@@ -11055,10 +11000,6 @@ Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.m
 **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
 Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
 Route — first match wins:
-**If** `GATE_VERDICT` = FAIL → sub-step 7, for a round that fixes the gate.
-**If** exit 0 **and** `VERIFY_VERDICT` = FAIL **and** either `VERIFY_FIXABLE` = false **or** `VERIFY_ROUNDS` = `PAUSE_MAX` → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause**.
-**If** exit 0 **and** `VERIFY_VERDICT` = FAIL → Step 9, for a round that fixes only the fixable gaps.
-**If** exit 0 **and** `VERIFY_ROUNDS` < `PAUSE_MAX` → Step 9. Fixable gaps and group-gate failures are always fixed, never asked.
 **If** `From: holistic`, `From: tests` **or** `From: challenge` → put it in a new last group, keeping each new group within the caps.
 Route — first match wins:
 Route on `status resume`:
@@ -11100,24 +11041,11 @@ Check the plan:
 **If** exit non-zero → **Failure Path** naming each problem in the report.
 [commits] **If** a `TEST EXCEPTION` was written → commit the plan alone first:
 Derive the attempt the holistic report is named for:
-**If** `HOLISTIC_VERDICT` = CONCERNS **and** `HOLISTIC_FAILURES` = 0 **and** `GATE_VERDICT` != FAIL → Step 11. No gap is open: the report's concern is a group count, which the summary lists.
-**If** `HOLISTIC_VERDICT` = CONCERNS **or** `HOLISTIC_VERDICT` = FAIL → sub-step 7.
-**If** `HOLISTIC_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 11.
-Route on the holistic fix rounds of this run:
-**If** exit 0 **and** `GATE_VERDICT` != FAIL **and** `HOLISTIC_FIXABLE` = false → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause**.
-**If** `TEST_ATTEMPT` is not held (resumed into this step) → read the test round back:
-**If** `HOLISTIC_ATTEMPT` is not held (resumed into this sub-step) → read the last holistic round's attempt back with sub-step 4's `counters derive` block.
-**If** `GATE_VERDICT` is not held (resumed into this sub-step) → read the holistic gate's verdict back:
-**If** `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` does not exist → `GATE_VERDICT` = SKIPPED.
-**Else** → read the holistic gate's verdict:
 Step 11 reached only with no red holistic gate
 Holistic gate run and recorded on every round
 Holistic gaps and gate failures routed: fixed in a holistic round, or asked at the **Decision Pause**
-Holistic fix invoked (`@bkit-build-plan-gaps-remediate`, holistic, no inline work), or no round run
-No-progress holistic round routed
 **If** `CHALLENGE_ROUND` = `CHALLENGE_MAX` already → `CHALLENGE_DONE` = true.
 **Else** → `CHALLENGE_ROUND` = `CHALLENGE_ROUND` + 1.
-**If** exit >= 2 → **Failure Path**.
 [workflow-pushes] **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
 [workflow-pushes] **Else** → push the record, but NEVER onto a branch with an open PR:
 Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
@@ -11165,8 +11093,6 @@ Record the reds, before any task code exists:
 **If** exit 1 **and** `WRITE_RETRIED` is not held for `GROUP` → a planned test passes, is absent from its report, fails lint or is missing: `WRITE_RETRIED` = `GROUP`, `RED_REPORT` = `docs/plans/{YYYYMM}/logs/{FID}/build-tests-red-{GROUP}-{RED_ATTEMPT}.md` → step 3.
 **If** exit 1 → the gaps stand and the run goes on; `tests green` lists each as `unproven`, and the owner answers them once, at Step 15 → step 7.
 **If** exit 11 → invoke `@bkit-build-plan-tests` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-**Else** → continue.
-**Else** → continue.
 **If** exit 11 → invoke `@bkit-build-plan-tasks` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
 **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
 **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
@@ -11188,28 +11114,18 @@ Finish and tick satisfied tasks (keeping test-first gaps open):
 **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
 **If** `CONVERT_RETRY` is not held **and** exit 1 with `matrix` or `supersession` problems → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
 **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 7.
-**Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
 Test group files changed since the latest passing gate or fix run, falling back to `GROUP_BASE`. **If** `GROUP_BASE` is not held → derive it:
 Hold `parentSha` as `GROUP_BASE`. **If** the derivation returned null → **Failure Path**. Run the gate:
 **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 8.
-**If** `VERIFY_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 7 without asking, which briefs the next group or goes to Step 10 when none is open.
-**If** `VERIFY_VERDICT` = CONCERNS **or** `VERIFY_VERDICT` = FAIL **or** `GATE_VERDICT` = FAIL → route on the group's verify rounds:
-**If** `GROUP_BASE` is not held (a Decision Pause re-run or a resume) → re-derive it first:
 Test-first reds audited (`tests green`)
 Group diff cut from its start commit (`context diff`)
 Group gate verdict decided
 Unfixable gaps routed
 Exhausted fix loop sent to the Decision Pause
-**If** `VERIFY_VERDICT` is not held (resumed into this step) → read group `{GROUP}`'s last verify round back, one block at a time:
-**If** `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` does not exist → `GATE_VERDICT` = SKIPPED.
-**Else** → read the group gate's verdict:
 **If** exit 0, 1 or 3 → re-run Step 8: the next verify round judges the restored diff, and a test the restore left unproven waits for Step 15 like any other.
-Check that the attempt changed source files or the plan:
-Check that the attempt changed source files or the plan:
 Verify round read back on resume
 No-progress attempt routed
 Finish and tick satisfied tasks:
-Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
 **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 5.
 Subagent invoked (`@bkit-build-plan-verify`, holistic, no inline work)
 Set the challenge round — first match wins:
@@ -11232,14 +11148,12 @@ Clear `CHALLENGE_REFORMAT`.
 **If** `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` → **Failure Path**.
 **If** `CHALLENGE_ATTEMPT` is not held → derive it and hold `value` as `CHALLENGE_ATTEMPT`:
 For each `CHALLENGE_VALIDATE` item, writing no files:
-**If** the check risks harm → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
 **If** `CHECK_HARM` was answered `Skip check` → record `unsettled` with `--basis=read`.
 **Else** → run `bkit:test:file` or a timed read-only command.
 **If** the check is locked, times out or is refused → record `unsettled` with `--basis=read`.
 Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
 Set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` and loop to sub-step 5.
 **If** `MERGE_ROUTE` = `none` → Step 12.
-**If** `MERGE_ROUTE` = `pause` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE` → **Decision Pause**.
 **If** `MERGE_ROUTE` = `fix`:
 Then Step 7; its brief takes the first new group.
 Round limit read (`counters max`)
@@ -11249,16 +11163,13 @@ Findings merged into the plan (`challenge merge`)
 Merge route followed
 Derive the attempt the test log is named for:
 Run this block exactly as written:
-**If** `TEST_VERDICT` = FAIL → route on the test rounds:
-**If** `TEST_TREND` = `stuck` **or** `worse` → `PAUSE_STEP` = 12, `PAUSE_POINT` = `build.tests`, `PAUSE_QUESTION` = `TESTS_LOOP` → **Decision Pause**.
+Route the recorded round:
 Tests executed
 Exhausted test loop sent to the Decision Pause
 Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
 Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` entries when `Breaking Changes confirmed` is ticked and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
 Finish, then re-run Step 12:
-**If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
 **Else** → check unsettled `HIGH` / `CRITICAL` challenge findings:
-**If** `UNSETTLED_HIGH` is not empty **and** no open `Question: UNSETTLED` pause or one after the latest `build-challenge` row exists → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED` → **Decision Pause**.
 **Else** → sub-step 2.
 **If** `PUBLISH` = false → sub-step 5.
 **If** one is found → **Failure Path**.
@@ -11303,10 +11214,9 @@ Hold `GROUP` as `TAKEOVER_RETURN`, then set `GROUP` = `pending.group`.
 Set `GROUP` = `TAKEOVER_RETURN`.
 Re-run from step 1.
 **If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
-Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
 Set `PAUSE_POINT`: `UNSETTLED` → `build.challenge`, `UNPROVEN` → `build.verify`, else `build.{from}`.
 **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
-Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers the loop question `Try again` and grants no allowance. An interruption before step 6's `steps finish` leaves the pause `OPEN`, so the next resume re-runs the gate.
+Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers `Try again` without an allowance. After an interruption before `steps finish`, `status resume` restores the gate rerun from pre-answer counts when only the rerun answer exists and no `build-decision` row names the pause.
 Run step 6's `steps finish --step=build-decision` block, then its jump.
 Hold the latest `decisions counts` (ordinary) or `decisions check` (resume) output `show` as `PAUSE_SHOW`, empty when null.
 **If** the owner says stop, **or** answers `Stop` → step 7.
@@ -11334,6 +11244,39 @@ Hold `artifact` as `WRITE_BRIEF` and `tests` as `WRITE_LEFT` (tests already prov
 Run the CI-Dispatch Gate and hold `invocation` as `INVOCATION`:
 **If** `PUBLISH` = false → tick only the local close-commit, lock, final-return, issue-update and artifact-link items.
 Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run` when `--basis=read`:
+Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `holisticAttempt` as `HOLISTIC_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
+**If** `pauseLoop` = null **or** `LOOP_NEXT` = continue → clear `PAUSE_LOOP`.
+**If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then Step 8 sub-step 7.
+**If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then Step 10 sub-step 4.
+**Else** → sub-step 9.
+**If** `LOOP_NEXT` = continue → Step 7 without asking.
+**If** `LOOP_NEXT` = fix → set `LOOP` = verify → Step 9.
+**If** `LOOP_NEXT` = pause → **Decision Pause**.
+**If** `LOOP` = verify **and** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
+Finish for verify:
+Route the completed fix:
+**If** `LOOP_NEXT` = continue → Step 8 for verify, Step 7 for holistic.
+Test files changed since the latest passing holistic gate or fix run, falling back to the feature base:
+**If** `LOOP_NEXT` = continue → Step 11.
+**If** `LOOP_NEXT` = fix → set `LOOP` = holistic → Step 9.
+**If** `LOOP_NEXT` = continue → Step 15.
+**If** `LOOP_NEXT` = fix → Step 13.
+Restore the test round:
+**Limits:** `bkit loops next` reads `build.verify`, `build.holistic` and `build.tests` allowances. `bkit counters max` reads the challenge allowance. Verify counts rounds per group, holistic counts fix rounds over the run, and tests counts test rounds. Exhausted fix-loop allowances enter **Decision Pause**. With `ask` = false or headless, `bkit decisions apply --by=headless` takes recommendations there.
+For routing checks, fixes and remediation resume reads, hold `gateVerdict` as `GATE_VERDICT`, `loosened` as `VERIFY_LOOSENED`, `scope` as `SCOPE`, `repeatLine` as `REPEAT_LINE` and `gateCommand` as `GATE_COMMAND`.
+For routing checks and fixes, also hold `next` as `LOOP_NEXT`. Resume-only reads do not route.
+**If** exit 0 **or** 1 → continue.
+Restore the remediation inputs:
+Restore unheld `LOOP` from `status resume`'s `step`: holistic for `build-plan-gaps-remediate-holistic`, otherwise verify.
+For verify, `{GROUP_FLAG}` = `--group={GROUP}`. For holistic, it is empty.
+For verify, hold `attempt` as `VERIFY_ATTEMPT`.
+For holistic, hold `attempt` as `HOLISTIC_ATTEMPT`.
+Hold the remediation fields per § Loop output without routing this resume-only read.
+Holistic remediation routed to shared Step 9
+**If** the check risks harm → clear `PAUSE_LOOP` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
+**If** `MERGE_ROUTE` = `pause` → clear `PAUSE_LOOP` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE` → **Decision Pause**.
+**If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → clear `PAUSE_LOOP` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
+**If** `UNSETTLED_HIGH` is not empty **and** no open `Question: UNSETTLED` pause or one after the latest `build-challenge` row exists → clear `PAUSE_LOOP` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED` → **Decision Pause**.
 ```
 
 #### bkit-debug
@@ -11341,6 +11284,8 @@ Record the check (`'`→`'\''`) with `--evidence-file` per file, omitting `--run
 - source: `.bkit/core/workflows/bkit-debug.md`
 
 ```text
+Read status.jsonl for repeated failing tests:
+**If** `TEST_VERDICT` = PASS → Step 5.
 Steps 1-2 resolve and persist the evidence selection before the run resumes.
 Explicit references and `[local]` override saved evidence.
 Hold `testVerdict` as `TEST_VERDICT`, `testSource` as `TEST_SOURCE` and `normalAttempt` as `NORMAL_ATTEMPT`, because Steps 4-11 route on Step 3's verdict and source and name their artifacts by its round.
diff --git a/.bkit/version b/.bkit/version
index 9570f428a..e7d476296 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "f302f9b80b0e246372dda0a9fdab43061bd435ebf8a7cab2e9bf6e68134813d1",
     ".claude/commands/bkit-auto.md": "809134d6e1f81267311ee98f70ce0806694754ff29bebd201c231503abdd5926",
-    ".claude/commands/bkit-build.md": "788f166f2355b42c2c9f699cb1a57cfc8a44e789532fa9c1056627f2ca8febfa",
+    ".claude/commands/bkit-build.md": "ded71b8f6b1862499dffa023e819682e6fb2ac0b659ac3dfed3daccbace1e723",
     ".claude/commands/bkit-debug.md": "b1accbf98c781e972bc589e7a471424ffa593c628bdbe2cbeeaf1f1abbbc9c88",
     ".claude/commands/bkit-design.md": "b0498f56a0e46f4d6c8a6c4e777021d3b4b18c2b9334e5038eeab803552f2437",
     ".claude/commands/bkit-plan.md": "7bb809a81a293674df80d7286f75bd2c04cd9e372d4127979ae994cf7d994fc8",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "a53c397f883656f7aa16cff3a1d3b7adf0dc6371c6bbf488616563a355d310fe",
     ".claude/agents/bkit-utility-update-documentation.md": "1afa9cb394d640819d19bdc2245ff527c526fdbfe1cdfb038865fc497a27afd3",
     ".cursor/commands/bkit-auto.md": "eab39283d40f27dc9dfd69a24fccd0f8b46075d57567729902b32dabdfebc979",
-    ".cursor/commands/bkit-build.md": "22c55f3365599b04a949a2483df247a5147ad8c800ca00566349b9bbe5bcc321",
+    ".cursor/commands/bkit-build.md": "e02a042429fe74992ae412147516fca2e215c4f476275829640afee81aec8a4a",
     ".cursor/commands/bkit-debug.md": "0ebda4397ba0edd8dc2c057eaaaee3a34f6b1e31cf17294789d95cf4d04d6281",
     ".cursor/commands/bkit-design.md": "4950ecb2880ddc816bedc1bed7903869fb3aa7048acb491ad5b08a5301a4d3c3",
     ".cursor/commands/bkit-plan.md": "7b732ef5e4f4d4f01ae0ed0584aa4d9293372b36ccb3eaf0ba174e7c2076b46b",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "fb1329299b3de7b3353cbb35b9ead7d838fb9446b62efbeb8b9f6b07df443352",
     ".opencode/agents/bkit-utility-update-documentation.md": "55ec66e332e6b3a2d4081ba473a6b1226afdf3141899f043a3a87b069614086f",
     ".opencode/commands/bkit-auto.md": "94be3ed66192282bde332d7010f7606bbb6588cc653e49fe164442321945fd4e",
-    ".opencode/commands/bkit-build.md": "2b2f589e154080799785f0303cf596609c9d5b9829c0af69450815cc77d4cec6",
+    ".opencode/commands/bkit-build.md": "1948d53339ac72625d143778c99477119ddc8cd8feef711c10b35c8ac203c7a3",
     ".opencode/commands/bkit-debug.md": "2069603489d49fd82bb64f5ab835a2740552ed63869d07f3fb8ffcb998aaa886",
     ".opencode/commands/bkit-design.md": "17baa6bd7c6e628a750a6ab0447e3859ed2b6eb4e2796139b27a8ed0ee9b3371",
     ".opencode/commands/bkit-plan.md": "98456920e3a3e1fd70f16c99de230f224db4c7181e90a657e82f32fe0d7f7da3",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "0d653871c552e1d2e6bac580e3a89cf98eccd290544e87e44d7a35fb4d07fc17",
     ".bkit/prompts.md": "577228e8114ffa5876ec58281e57d19cc88a1e49a17f70e3f37e853ac0648cb0",
     ".bkit/trackers.md": "dd9c40bb95431a45bd7a2fe13fdfe693f4c0b05e4cdc421bcf6bdacb0efd0112",
-    ".bkit/workflows.md": "5e62a5871e2df7db18ae526f9790824ff99d33caf9e489032cb0a39f2fd96681",
+    ".bkit/workflows.md": "98f1c00caad4cd12e87342aa8fe699b79753ab14de0b72996c4c26dc84408cac",
     ".bkit/README.md": "71e10895871c0d5f499660f9ba4e877f9b8530c5068485ee02c8563113079119",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "1b06a7428f513d22bbfff68bb85b53b87fe3f96f9e7b52a6b38938b53255a4fd",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
     ".opencode/plugin/bkit-rules.js": "7b86e2f97ae16d1e6354ae94b16bad10e65b7758148d23331c20bf053e86949c",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "554b77113ef07e8568560bb74e5f100e563f1e44edd56fa730039888eb9b1977",
+    ".bkit/cli.md": "29547ac818e316fd9729613beafb17f8d8a961ea5d9d172cc5e255392a37dda6",
     ".claude/agents/bkit-build-plan-tests.md": "3c9db7b1448c68d492c39e119fe1b3688c41c8152cedb6b96972b03aeb90f25f",
     ".cursor/agents/bkit-build-plan-tests.md": "b20e31cbe0f32568a495127b862df7aac7ea96bb2e0d21566f01f2e2e6ee57bf",
     ".opencode/agents/bkit-build-plan-tests.md": "b354974047ea6edb0853ad3e44ba17a8293791eef8474a85340674fe14aa7b56",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 2a570e859..b5edbba9a 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -110,7 +110,7 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 **Rationale for the workflow files** (kept here, not in them, per `.bkit/authoring.md` § Prompts and Workflows):
 
 - **Recovery precedes failure routing:** All six workflows allow one permitted host-approved retry for a sandbox denial, or one corrected retry for an agent-authored, read-only inspection helper's logic error. Helper recovery requires both operations to read existing inputs and print to stdout, with the same inputs and intended read on retry. Verified exit status and complete output resume the interrupted sub-step without failure bookkeeping. Rewriting a helper or changing tools does not reset its retry limit. Writes, other side effects, uncertain effects, repository code, bkit commands, tests and gates keep their explicit recovery or failure routes. Pending sandbox approval pauses the operation; denied or unavailable approval retains its failure route.
-- **Tests-lock wait:** `bkit tests run`, `bkit tests red`, `bkit tests green` and `bkit branches push` exit 81 when the machine-wide tests lock stays held or the machine's 1-minute load stays at or above its limit past the host's wait budget (`--lock-wait-s` for `tests run`; `BKIT_LOCK_WAIT_S` for every command). Design, plan, build, debug and ship end the turn and re-run every test (`tests run`, `tests red`, `tests green`) or push block on 81, and a subagent handed a group gate command runs the same command again. A holder that keeps the lock too long is stopped by the lock script at its hold limit (§ Tests lock).
+- **Tests-lock wait:** `bkit tests run`, `bkit tests red`, `bkit tests green` and `bkit branches push` exit 81 when the machine-wide tests lock stays held or the machine's 1-minute load stays at or above its limit past the host's wait budget (`--lock-wait-s` for `tests run`; `BKIT_LOCK_WAIT_S` for every command). Each workflow's Commands contract governs re-entry. A holder that keeps the lock too long is stopped by the lock script at its hold limit (§ Tests lock).
 
 - **`bkit branches push` leases a personal branch:** Step 2's rebase onto `origin/dev` rewrites SHAs, so a plain push is non-fast-forward. `--mode=feature` / `--mode=abort` push with `--force-with-lease`. `dev` / `main` push plain and are never forced. Each call makes exactly one `git push`. This mirrors `rules.md` § Force push.
 - **`BKIT_VER` reads `pinnedVersion`, not `version`:** the fallback is `[ -z … ] &&`, not a piped one. A pipeline's status is the last command's, so a `| tr … || echo` fallback never fires when the grep fails.
@@ -994,13 +994,13 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 5 — Plan Current | `@bkit-build-plan-current` (skipped when the mechanical trigger clears) | Orchestrator trigger `bkit branches anchor-read --field=baseSha --against-dev-base` reads the plan's `bkit:anchor` (§ Anchor Block) and exits 12 — skipping the judgement, no agent, no artifact, its own comment naming the skip — on any of: no plan, no anchor, `baseSha` unreachable in this clone, nothing landed since it on the `dev` the branch is based on (local `dev` while it is a fast-forward of `origin/dev`, so landings not yet pushed count; else `origin/dev`). Else it prints `value` (= `BASE_SHA`) and `against` (the ref it compared with), and the agent derives its own changed-path list from it, intersects that against the paths the plan's tasks depend on, and reads per-path diffs for the intersection only. `Executable` tasks are not findings; `Reword` / `Broken` are. Judges the plan against the codebase — the design doc is not an input, and `designPath` / `designBaseSha` have no consumer here. The step's `verdict` is advisory on every value — PASS / CONCERNS / FAIL all → Step 6; CONCERNS / FAIL are recorded, comment-posted with `Affected`, and echoed as a console advisory, never blocking. Findings carry into Step 7 as a Read for `@bkit-build-plan-tasks`; build never revises the plan, a re-run of `/bkit-plan` does. |
 | 6 — Install Skills | `@bkit-build-install-skills` (skip if input contains `[skills=false]`) | If new skills installed → commit `chore({FID}): install-skills`. |
 | 7 — Plan Execute | `@bkit-build-plan-tests`, then `@bkit-build-plan-tasks` | `bkit context brief --next` writes `build-brief-{GROUP}-{n}.md` — the group's open task blocks, the earlier tasks they depend on as context, and the plan's `Reuse Inventory` rows and `Architecture & Component Changes` entries naming the open tasks' `CREATE` / `UPDATE` / `DELETE` files (rows and entries past the 8 KB work cap are left out and counted; execute then reads the plan section) — and prints `group` (null → Step 10), `workBytes` and `workCap`. When the session prompt carries run instructions beyond naming the issue, the orchestrator writes them once to `{SESSION_DIR}/brief-note.md` and passes `--note-file`, so each brief ends with a `Deviations` section the agents apply to the tasks it names. A `build-group-start` row records the commit the group starts from, once per group. The orchestrator passes paths only; each agent reads its brief, not the plan and not `build-input-{RUN}.md`. Tests half (§ Test-first): `bkit context brief --group --tests-only --file` writes `build-brief-tests-{GROUP}-{n}.md`, the open task blocks with a planned test left, the `Derived Test Matrix` rows naming their test files, no `Reuse Inventory` or `Architecture` entries; `tests` = 0 → nothing written, the tests half is skipped. `@bkit-build-plan-tests` writes the group's planned tests and nothing else (`steps finish --step=build-plan-tests --plan` refuses a diff touching a file no `TEST FIRST` line of the group names: exit 15, `source`, one re-ask), log `build-plan-tests-{GROUP}-log.md` (`WROTE` / `PASSES` / `BLOCKED` / `SOURCE` lines). Then the orchestrator runs `bkit tests red --group` once for the group: exit 0 or 3 → code half; exit 1 → the tests agent is re-invoked once with the red report, the second red's gaps stand and reach `tests green` as `unproven`, answered once at Step 15. Code half: `@bkit-build-plan-tasks`, per group `build-plan-tasks-{GROUP}-log.md`, attempt-numbered rows (`--attempt-of=build-plan-tasks:next`), one log appended across attempts. Writes stub-first then incremental `DONE — TASK {N}` / `BLOCKED — TASK {N}` log entries via `Bash echo >>`; writes source and never a planned test case (`steps finish` exit 11, `tests` naming each recorded planned test whose own lines changed since its baseline and `contradicts` naming its takeover task, one re-ask; other tests in the same file are free). Does not modify the plan — ticking is verify's job (per-task `Edit`-tick phase after impl is done is a known timeout vector; verify absorbs recovery). `bkit tasks open --plan= --group= --log=` names each task with an unticked box and neither a `DONE` nor a `BLOCKED` line (a ticked task counts as done) and prints `handover`; `handover` = true (such a task is left — the agent stopped at its turn cap) → Step 7 re-runs once for that group as a handover, not a failed attempt, its briefs leaving out the `DONE` tasks and the tests already proved red; the tracker comment shows `HANDOVER`; after that the verify→remediate loop (Step 8 → Step 9, bounded by `build.verify.maxAttempts`) absorbs the recovery. Else → Step 8. |
-| 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `steps finish --step=build-plan-verify --plan= --green=` writes the `[x]` before the verify commit — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report --no-packing` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question, recommendation taken when `ask` is false or headless). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
-| 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` (only if Step 8 CONCERNS, group gate FAIL, or the fixable-only attempt) | The verify header's `Loosened` line (`VERIFY_LOOSENED`) not `none` → no fixer this round: `@bkit-build-plan-tests` restores each named test (removed or loosened expectations back as at `base`, additions kept, a `WROTE` log line), `steps finish --step=build-plan-tests` commits it, `tests red --group` records it again, Step 8 re-runs. Else attempt-numbered: `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; reads the group's briefs for its task blocks. Group gate FAIL → Context hands the agent the group gate command (`tests run`, log `{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log`): it re-runs it after each fix until exit 0, treats each newly exposed failure as a gap of the same round, sweeps for other tests built on the same failing assumption, and logs `DONE — Group gate: exit 0` (or `BLOCKED — Group gate`); `PASS` needs that line. Prompt-enforced only: Step 8's re-run is the check. Stub-first artifact + flat append-only log (`DONE —` per gap fixed; `BLOCKED —` per blocked gap, appended via `Bash echo >>`); reads glob of own prior attempts to skip already-fixed gaps. Header `Fixed` = gaps with `DONE` this attempt. Resumed into this step (a `retry` decision) → the group's last verify round is read back first: `VERIFY_ATTEMPT` (`counters derive --position=current`), `VERIFY_VERDICT` and the group gate's verdict (`status route`), the gate counted SKIPPED when that round wrote no gate log. No progress — `bkit branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1 (neither source files nor the run's plan file changed), or `Fixed` = 0 → § Decision Pause; verify never re-runs on unchanged code and plan. Else re-run Step 8 (its next row is the next `VERIFY_ATTEMPT`). No progress after a red gate → the loop question with the base-check verdict, not a bare stop. Over `build.verify.maxAttempts` → Failure Path. |
-| 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers on the header's `Tasks` line and `steps finish --step=build-plan-verify-holistic --plan=` ticks them across groups before the verify commit; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`), recommendation taken when `ask` is false or headless; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, `Repeat tests` from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). |
+| 8 — Plan Verify | `@bkit-build-plan-verify` | Audits the group's planned tests with `tests green`, reviews its diff from the group start, and ticks satisfied tasks through `steps finish --plan --green`. PASS checks the plan and runs the group gate when a later group exists. `loops next --loop=verify` then routes `continue` to Step 7, `fix` to shared Step 9, `pause` to Decision Pause and `failure` to Failure Path. The engine owns allowances, skipped-gate state and progress. |
+| 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` | Serves verify and holistic loops. `loops next` restores attempt, gate verdict, loosened tests, scope, repeatLine and gateCommand without routing the resume read. Verify restores loosened tests through the tests writer first. The fixer reads the relevant report and prior logs, including owner sensitive-file decisions, and receives the engine's gate command on a red gate. Verify writes `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; holistic writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`. Both finish at Step 9. The post-fix engine route sends progress to Step 8 for verify or Step 7 for holistic, and no progress to Decision Pause. |
+| 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode) | Reviews the full feature and cross-group integration without running tests. Writes `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`; `steps finish --plan` ticks satisfied tasks. The holistic gate runs every round from the latest passing gate or fix snapshot, falling back to the feature base. `loops next --loop=holistic` routes clean completion to Step 11, fixes to shared Step 9, pauses to Decision Pause and unexpected verdicts to Failure Path. A completed holistic fix resumes at Step 7 to execute any takeover group before verification. |
 | 11 — Build Challenge | `@bkit-build-challenge-2`, plus `@bkit-build-challenge-1` on a large change (parallel) | At most `build.challenge.maxAttempts` rounds (`CHALLENGE_MAX`, `counters max --point=build.challenge`, plus any owner `Try again` allowance granted at Step 15; `challenge merge --round` refuses a round over it, exit 2 → Failure Path): `CHALLENGE_DONE` (`bkit status resume` `challengeDone`, the last round already merged) → Step 12 without reviewing again. `bkit challenge gate` fetches `origin dev` (offline → the last fetch, logged), then sizes the diff from the feature's start commit, on every pass (`docs/plans/**` excluded): under 300 lines and 10 files is small → the security reviewer (`-2`) runs alone and the finish and merge drop challenge-1's artifact and report; else both run. On round 1, `context diff` writes the run's diff to `tmp/bkit-diff-{FID}.md`; on round 2+, `bkit review open --step=build-challenge --round={CHALLENGE_ROUND} --artifact=tmp/bkit-diff-{FID}.md` writes the feature's own changes since round 1 (each file the branch's own commits or a hand-resolved merge changed since round 1, diffed against the feature's start commit, so nothing a `dev` merge brought in), open findings and stale-evidence widened files (falling back to the whole-run diff when the base commit is unresolved). Reviewers read the plan and the diff only and write every finding as one task block under `Findings Log` (`build-challenge-1.md`, `build-challenge-2.md`) with `Severity`, `Class`, `Fixable`, `Location`, `Goal`, `Confidence` (`proven\|likely\|possible`), `Evidence`, round-2 `Prior`, `DONE WHEN` and `TEST FIRST` (never a status). `bkit challenge merge --plan={FID}-plan.md` assigns stable finding ids, omits `rejected` findings, drops findings accepted by `key` (with legacy location fallback), appends in-goal `CRITICAL\|HIGH\|MEDIUM` findings as task blocks stamped `**Round:** N` (reopening still-open tasks at the same location and severity), writes `LOW` and out-of-goal deferrals, and prints the route: `validate` (unchecked `possible` `HIGH` / `CRITICAL` findings exist) → the orchestrator checks each highest-severity-first up to budget with `bkit:test:file` else a read-only command, opens a `CHECK_HARM` Decision Pause (`Run check` / `Skip check` / `Stop`) before any harmful check, records each result with `bkit review check`, and loops back to sub-step 5 (a second `validate` in one round → Failure Path); `none` → Step 12; `fix` → Step 7; `pause` (a `**Fixable:** false` task, `stuck` / `worse` trend, or overflow) → § Decision Pause (`Task {N} {id} [{loc}]` for tasks, `{id} [{loc}]` for overflow). Exit 22 or 23 re-runs reviewers once with the printed reason. |
-| 12 — Run Tests | — | `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration`, `static-unit` (§ Local gate scripts) — and saves the full output to `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log`; `--artifact` writes a copy clamped with `debug-evidence` to `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, which rides the step's commit (row `artifacts` + `clamped`), so the log survives the worktree. `.md`, not `.log`: `*.log` is gitignored. Exit 3 (no gate declared) / 4 (gate could not run, 126 / 127) → Failure Path, never a FAIL verdict. Pre-PR: no E2E (CI covers it on the resulting PR). Build does not run the live tier — the @live boundary needs a deployed URL, so it is validated post-merge by the push-only `bkit-tests-live` CI canary and reproduced on demand via `/bkit-debug`; build gates on local tiers only and records no `testsLiveSkipped` (out of build's scope by design, not skipped). A repo gating unit branch-coverage puts `test:coverage:unit` in `bkit:lane:unit`, so this gate and the CI unit lane run the same `package.json` script (one source for the threshold) and a coverage regression fails in the worktree here instead of only on the PR. `TEST_VERDICT` = PASS → Step 15. FAIL with a round left under `build.tests.maxAttempts` → `counters progress --check=build-run-tests --fix=build-failure-remediate`: `trend` `stuck` or `worse` → § Decision Pause (`TESTS_LOOP`: Stop / Try again), else Step 13 without asking; none left → § Decision Pause (`TESTS_LOOP`), recommendation taken when `ask` is false or headless. |
-| 13 — Failure Diagnose | `@bkit-debug-failure-diagnose` (only if Step 12 FAIL) | When any test failed in an earlier round too, gets `Repeat tests` (`status route` `repeatTests`), as Steps 9 and 10's fix rounds do. Reads the committed Step 12 test log `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md` and prior build diagnose / remediate logs. Writes `build-failure-diagnose-{TEST_ATTEMPT}.md`. Resumed into Steps 13-14 → `TEST_ATTEMPT` is read back (`counters derive --step=build-run-tests --position=current`). |
-| 14 — Failure Remediate | `@bkit-debug-failure-remediate` (only if Step 12 FAIL) | Gets `Invocation` and `Approved sensitive files` (the plan's `Sensitive-file changes` plus owner `Fix now` `Sensitive files` entries from this run's `build-decision-{RUN}-*.md`) in its Context. Writes `build-failure-remediate-{TEST_ATTEMPT}-log.md`. Stub-first artifact + flat append-only log (`DONE —` per fix step; `BLOCKED —` per blocked step, appended via `Bash echo >>`). No skip-done — each attempt is diagnosis-driven. Re-run Step 12 (its next row is the next `TEST_ATTEMPT`). |
+| 12 — Run Tests | — | `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration`, `static-unit` (§ Local gate scripts) — and saves the full output to `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log`; `--artifact` writes a copy clamped with `debug-evidence` to `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, which rides the step's commit (row `artifacts` + `clamped`), so the log survives the worktree. `.md`, not `.log`: `*.log` is gitignored. Exit 3 (no gate declared) / 4 (gate could not run, 126 / 127) → Failure Path, never a FAIL verdict. Pre-PR: no E2E (CI covers it on the resulting PR). Build does not run the live tier — the @live boundary needs a deployed URL, so it is validated post-merge by the push-only `bkit-tests-live` CI canary and reproduced on demand via `/bkit-debug`; build gates on local tiers only and records no `testsLiveSkipped` (out of build's scope by design, not skipped). A repo gating unit branch-coverage puts `test:coverage:unit` in `bkit:lane:unit`, so this gate and the CI unit lane run the same `package.json` script (one source for the threshold) and a coverage regression fails in the worktree here instead of only on the PR. After `steps finish`, `bkit loops next --loop=tests` routes `continue` to Step 15, `fix` to Step 13 and `pause` to § Decision Pause; `failure` enters Failure Path. The engine derives round allowances and progress from persisted rows. |
+| 13 — Failure Diagnose | `@bkit-debug-failure-diagnose` (only if Step 12 FAIL) | Restores `TEST_ATTEMPT` and `REPEAT_LINE` through a resume-only `loops next --loop=tests` read. Reads the committed `run-tests-{TEST_ATTEMPT}.md` and prior diagnose/remediate logs. Writes `build-failure-diagnose-{TEST_ATTEMPT}.md`. |
+| 14 — Failure Remediate | `@bkit-debug-failure-remediate` (only if Step 12 FAIL) | Restores `TEST_ATTEMPT` through a resume-only `loops next --loop=tests` read. Gets `Invocation` and `Approved sensitive files` (the plan's `Sensitive-file changes` plus owner `Fix now` `Sensitive files` entries from this run's `build-decision-{RUN}-*.md`) in its Context. Writes `build-failure-remediate-{TEST_ATTEMPT}-log.md`. Stub-first artifact + flat append-only log (`DONE —` per fix step; `BLOCKED —` per blocked step, appended via `Bash echo >>`). No skip-done — each attempt is diagnosis-driven. Re-run Step 12 (its next row is the next `TEST_ATTEMPT`). |
 | 15 — Summary | `bkit workflows summary` | Checks unproven planned tests once (`UNPROVEN`), then calls `bkit review open --step=build-challenge --file="{STATUS}"` and opens a hard-blocker `UNSETTLED` Decision Pause (`From: summary`, `Try again` / `Stop`, no `Accept`, no headless assumption) when any unsettled `HIGH` / `CRITICAL` challenge finding remains without a settled post-latest-challenge `UNSETTLED` pause; owner `Try again` grants a challenge round allowance and returns to Step 11. A holistic or verify FAIL settled by an all-Accept Decision Pause (`route` = `continue`) is a Resolved Finding, with no re-run row. Unticked plan tasks, or no plan file (`No plan file`) → FAIL. A group's execute or gaps-fix FAIL is resolved by that group's later passing verify, or by a later passing holistic verify, with no failures; a later CONCERNS verify alone leaves the FAIL. A challenge finding is resolved by its verified fix tasks, and one accepted at a Decision Pause stays a CONCERNS reason; `reviewVerdict` floors the build-challenge verdict so an unchecked or unsettled `HIGH` / `CRITICAL` finding never reads as PASS. A group's verify FAIL is resolved by a later passing holistic verify, and a group-gate or holistic-gate FAIL by a later passing Step 12 run, because a Decision Pause `Fix now` can move the fix into a new group so the failed group is never checked again. A gaps-fix FAIL is also resolved when its own gate's last run passes after a later pause that the gate re-run (`decisions apply --by=rerun`) closed for that loop and group, with `Source changed` = `false`. Commit `chore({FID}): summary` → open-PR probe → push (`-u origin {BRANCH}`). PR already open (resumed build) → push would fire CI + cloud auto-router on a branch build is still writing → probe stops run first (same probe as Step 16). `bkit-cloud.yml` backstop: no-op while build runs (`.bkit/cloud.md` § Branch-aware routing). |
 | 16 — Close Workflow & Create PR | — | `bkit:auto` re-read before close-workflow commit; open-PR probe; `bkit branches scan-diff --base=origin/dev --paths='(^\|/)(migrations\|migrate)/'` (case-insensitive, any depth — covers Supabase, Prisma, Drizzle, Rails) → `FORCE_BUILD`. `bkit prs open` (base pinned `dev`; the title is read from `{SESSION_DIR}/pr-title.txt` (`--title-file`), written with the file-write tool so it never passes through a shell command; body = the `bkit:issue` / `bkit:fid` marker + plan path; retries the create once; reads the base back → exit 6 when it is not `dev`, guarding repos whose default base is `main`); exit 80 → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`. `FORCE_BUILD` → `bkit branches force-build --open-pr=<n>` after the PR opens: ` bkit [force build]` into the PR title (`gh pr edit`; exit 80 → `update_pull_request`, re-run `--title-set`), then an empty `chore({FID}): force build bkit [force build]` commit (auto-route suffix from `--label`) pushed — its `synchronize` event starts the run that reads the new title. Never amends; an `engine-action` row skips the commit on a re-run. Then CI-Dispatch Gate (`bkit runs dispatch`). After the push, the labels are re-read once more; an absent `bkit:auto` stops nothing and only adds a `Label bkit:auto removed during this run` line to the final message. Set state `In Review`; phase label `Build` persists. Worktree persists for follow-up `/bkit-debug` or `/bkit-ship`. Final return displays `build-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. |
 
@@ -1011,7 +1011,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 One mechanism for every build question: verify gaps logged `Fixable: false`, a no-progress Step 9 attempt, challenge tasks no agent can fix (`**Fixable:** false`) or more findings than one merge takes, a failed test round after a round that made no progress, a used-up verify or tests limit, and the planned tests still unproven at Step 15. A used-up limit asks (a recommended Stop hands over resumably when `ask` is false or headless), and a go-on answer grants that loop one more allowance (§ Ask points). Every item applies `Decide or ask`: its `Recommended:` line reads `Recommended: A) {option} — step {n}: {why}` (`step 6 (goal: {goal}): {why}` when a goal decided; `Recommended: none — no step decides: {why}` for a hard blocker). `bkit decisions counts` refuses a new pause file whose recommendation names no step 1 to 6 (exit 6, nothing written) and writes `provenance: 1` on its `decision-counts` row; `decisions check` applies the same rule to a pause with that row, and a pause registered without it is read as written. `apply` copies each item's `step` and `goal` into its `decision-answer` row, and `bkit decisions record` takes `--step={n}` and, at step 6, `--goal={goal}`; `record --from-grill` reads each assumed grill line as `- Q{n} {title}: {answer} — step {n}: {why}` and keeps that why as the row's `reason` (the earlier line without a step keeps the engine's fixed reason).
 
 - **Base check:** at a pause after a red group gate (Step 8) or a red final run (Step 12), `bkit tests base --log= --out=` re-runs the failing tests on the base commit (a passing push-event CI run at that exact sha settles `none`; the last CI run on `dev` never settles anything) and prints a verdict `all|some|none|unknown` (`unknown` names its reason; `some` with unchecked cases names them too). `decisions counts --base-check=` words the engine's loop question from it: `all` recommends `Stop` and tells the owner to fix `dev` first (adopt mode: also merge `dev` into the branch before resuming); `some` at a used-up limit recommends `Decide` (`Stop` with no items), because the failures red on base keep any further round from a green gate; `Try again` stays offered in every case. The header carries `Gate: FAIL`, and the round counts include the gate's failing tests, so a red gate never shows `0 → 0`. Gate and suite failures are never items.
-- **Resume into a red-gate pause:** `openDecision.gate` = `FAIL`, `openDecision` `status` = `OPEN` and the loop question is the pause's only undecided question → the resume skips the question and re-runs the gate first (`decisions route --rerun`, which grants no allowance); any other `Gate: FAIL` pause (a `DECIDED` / `ASSUMED` file, which keeps the owner's route, a file with no loop question, or undecided item questions) resumes at **Decision Pause** step 3. Green → the build continues without asking; still red → the pause is asked again with fresh numbers. `questions` = 0 when the pause has no readable question. A readable pause from a run started before `decisionLayout` can have questions with `counted` = false and resumes normally. An ordinary pause takes both `rerunFrom` and the owner's `show` lines from its latest valid `decisions counts`, including after a repair retry. A resumed pause that needs repair or has a valid counts row and needs an answer takes both from its successful `decisions check`. Each pause replaces both values, including an empty display or a null route. A readable uncounted legacy pause shows its in-file questions. On resume, only a pause that needs repair and has no counts row runs `decisions counts`. A checked file that holds items against a `Stop` loop question, or no item against a `Decide` one, therefore makes check exit 6 after the one fix, and the run ends in the **Failure Path**. That state arises only when the run stops inside **Decision Pause** step 2 between `decisions counts` and its re-run (step 2 itself recovers, since it re-runs both commands), for example after an en-dash `**Q2 – …:**` item that counts did not see and the rewrite writes correctly, or when the file is edited by hand after the check. A counted pause is never skipped as unwritten, so no resume rebuilds the row. After the Failure Path the next `/bkit-build` starts a new run, which never reads this run's pause file. Within the same run, moving the pause file away makes the resume follow the step rows, and the step that raised the pause writes it again under the same number, with a new `decision-counts` row that wins. Re-running `decisions counts` by hand needs the pause's own count flags: the last row wins, so a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`). An uncounted `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause with no readable questions first gets a bare `decisions counts`, since it takes no count flag. For other uncounted pauses without readable questions, `openDecision` skips the file and the build summary omits it: the step rows route the resume as if the file was never written, to the gate's step (Step 8, 10 or 12) or, after a fix step, to the step that fix step resumes at (Step 7 after a holistic fix, Step 8 after a plan-gaps fix). A pause the resume reaches again rebuilds the counts and base check and writes the file under the same number, since that number counts `build-decision` rows and the pause wrote none.
+- **Resume into a red-gate pause:** `openDecision.gate` = `FAIL`, `openDecision` `status` = `OPEN` and the loop question is the pause's only undecided question → the resume skips the question and re-runs the gate first (`decisions route --rerun`, which grants no allowance); any other `Gate: FAIL` pause (a `DECIDED` / `ASSUMED` file, which keeps the owner's route, a file with no loop question, or undecided item questions) resumes at **Decision Pause** step 3. A lone rerun answer after the latest counts, before any naming `build-decision` row, also restores the gate rerun from pre-answer counts. Green → the build continues without asking; still red → the pause is asked again with fresh numbers. `questions` = 0 when the pause has no readable question. A readable pause from a run started before `decisionLayout` can have questions with `counted` = false and resumes normally. An ordinary pause takes both `rerunFrom` and the owner's `show` lines from its latest valid `decisions counts`, including after a repair retry. A resumed pause that needs repair or has a valid counts row and needs an answer takes both from its successful `decisions check`. Each pause replaces both values, including an empty display or a null route. A readable uncounted legacy pause shows its in-file questions. On resume, only a pause that needs repair and has no counts row runs `decisions counts`. A checked file that holds items against a `Stop` loop question, or no item against a `Decide` one, therefore makes check exit 6 after the one fix, and the run ends in the **Failure Path**. That state arises only when the run stops inside **Decision Pause** step 2 between `decisions counts` and its re-run (step 2 itself recovers, since it re-runs both commands), for example after an en-dash `**Q2 – …:**` item that counts did not see and the rewrite writes correctly, or when the file is edited by hand after the check. A counted pause is never skipped as unwritten, so no resume rebuilds the row. After the Failure Path the next `/bkit-build` starts a new run, which never reads this run's pause file. Within the same run, moving the pause file away makes the resume follow the step rows, and the step that raised the pause writes it again under the same number, with a new `decision-counts` row that wins. Re-running `decisions counts` by hand needs the pause's own count flags: the last row wins, so a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`). An uncounted `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause with no readable questions first gets a bare `decisions counts`, since it takes no count flag. For other uncounted pauses without readable questions, `openDecision` skips the file and the build summary omits it: the step rows route the resume as if the file was never written, to the gate's step (Step 8, 10 or 12) or, after a fix step, to the step that fix step resumes at (Step 7 after a holistic fix, Step 8 after a plan-gaps fix). A pause the resume reaches again rebuilds the counts and base check and writes the file under the same number, since that number counts `build-decision` rows and the pause wrote none.
 - **Resume after the answers:** a run stopped after step 6 wrote the answers (`Status: DECIDED` or `ASSUMED`) but before `steps finish --step=build-decision` has a decision file no `build-decision` row names; `openDecision` returns it, so the resume goes back to step 3 and step 5 reuses the task each `fixTask` names. An item `bkit decisions answers` already lists as answered writes nothing again: no second `docs/decisions.jsonl` row, no second title suffix, no second `TEST EXCEPTION`. A decided file a `build-decision` row names is not reopened, and `decisions counts` is unchanged.
 - **Record:** the orchestrator writes `build-decision-{RUN}-{K}.md` with the file tool, and `bkit decisions check` refuses a file without lettered options with effects, a Recommended and a Default if unanswered line per question, or a file no `decision-counts` row names, or one numbered from `Q2` whose row holds no loop question, or one whose row's loop question was built for a different question count (exit 6, the `problem` printed); `decisions apply` (`--by=headless`, `owner` or `rerun`) writes no row for a file `decisions check` refuses and exits 6 (owner and rerun pass an old file). `bkit decisions counts` runs for every pause and records the engine's numbers as a `decision-counts` row (a bare row when no count applies). Only an old file keeps its own answer lines: a `Status` header, no `decision-counts` row, in a run whose `workflow-started` row has no `decisionLayout` field (started before this engine). Any other file's `Status:` and `Decision:` lines are never answers, and no answer row settles it while `decisions check` refuses it, nor one written before its first `decision-counts` row. Every answer is a `decision-answer` row in `status.jsonl`, never a line in the orchestrator's file; a pause is open while the `Status` the rows give is `OPEN`. The file holds the header (`Question` (`VERIFY_GAPS|CHALLENGE|TESTS_LOOP|CHANGED_TESTS|UNPROVEN`), `From` (`verify` / `holistic` / `challenge` / `tests` / `summary`), `Pause step`, `Group` (verify), `Verify attempt` or `Test attempt`, `Plan`), then one item per question in the question layout (§ Ask points). A loop pause's `{workflow} {point}: attempt {n} of {max}` line (`{n}` the rounds run, never above `{max}`: an `--attempt` above `--max` is the round the limit refused), `## Progress` block and loop question `Q1` (`--loop`) are never in the file: they are the counts row's `loop` and the `show` lines `decisions counts` prints; a `VERIFY_GAPS` item, verify or holistic, is titled `Task {N}` when its gap names a task, so the `tasks tick --decision` tick finds it; an item answered `Fix now` also gets a `fixTask` on its `decision-answer` row, naming the task that carries its fix, which the summary checks. Status ends `DECIDED`, or `ASSUMED` while an assumed accept is in it. The owner's own words go in `Owner:` lines at the end of the file.
 - **Who asks:**
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 4b0871a8e..77a94f205 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -54,11 +54,10 @@ description: "Build Feature — Autonomous implementation"
   - Route — first match wins:
     - **If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
-    - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 8.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
-    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
+    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `holisticAttempt` as `HOLISTIC_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
     2. Set `PAUSE_POINT`: `UNSETTLED` → `build.challenge`, `UNPROVEN` → `build.verify`, else `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5.
@@ -73,7 +72,7 @@ description: "Build Feature — Autonomous implementation"
        - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
        - **Else** → set `PAUSE_SHOW` empty → **Decision Pause** step 3.
   - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
-    1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers the loop question `Try again` and grants no allowance. An interruption before step 6's `steps finish` leaves the pause `OPEN`, so the next resume re-runs the gate.
+    1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers `Try again` without an allowance. After an interruption before `steps finish`, `status resume` restores the gate rerun from pre-answer counts when only the rerun answer exists and no `build-decision` row names the pause.
     2. Run step 6's `steps finish --step=build-decision` block, then its jump.
 - **Owner decisions:** A subagent learns the owner's answers by running `bkit decisions answers --file=<decision file>` on each decision file in its `Read`, plus that file's `Owner:` lines, and a `Fix now` direction from its task block. NEVER restate, summarise or paraphrase an owner's answer in a subagent's `Context`.
 - **Plan:** `docs/plans/{YYYYMM}/{FID}-plan.md`, in task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests per group (`bkit.workflows.tasks`). One group runs per Steps 7-9 pass. Only verify steps and **Decision Pause** tick tasks `[x]` (including accepted challenge tasks, owner or assumed).
@@ -93,7 +92,8 @@ description: "Build Feature — Autonomous implementation"
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit decisions route`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit loops next` reads `build.verify`, `build.holistic` and `build.tests` allowances. `bkit counters max` reads the challenge allowance. Verify counts rounds per group, holistic counts fix rounds over the run, and tests counts test rounds. Exhausted fix-loop allowances enter **Decision Pause**. With `ask` = false or headless, `bkit decisions apply --by=headless` takes recommendations there.
+  Hard blockers go to **Failure Path** headless. An owner answer grants only its loop another allowance without resetting counts.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -102,6 +102,15 @@ description: "Build Feature — Autonomous implementation"
 
 ---
 
+## Loop output
+
+- For routing checks, fixes and remediation resume reads, hold `gateVerdict` as `GATE_VERDICT`, `loosened` as `VERIFY_LOOSENED`, `scope` as `SCOPE`, `repeatLine` as `REPEAT_LINE` and `gateCommand` as `GATE_COMMAND`.
+- For routing checks and fixes, also hold `next` as `LOOP_NEXT`. Resume-only reads do not route.
+
+For a routed loop pause, before numbering pause questions, hold the routing output's `pauseQuestion` as `PAUSE_QUESTION`, `pauseLoop` as `PAUSE_LOOP`, `pauseStep` as `PAUSE_STEP`, `pausePoint` as `PAUSE_POINT`, `pauseMax` as `PAUSE_MAX` and `pauseAttempt` as `PAUSE_ATTEMPT`.
+
+**If** `pauseLoop` = null **or** `LOOP_NEXT` = continue → clear `PAUSE_LOOP`.
+
 ## Helper fallback accounting
 
 **If** the host provides a fallback budget:
@@ -123,9 +132,9 @@ Steps 7-14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug
 Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`.
 Drop `--next-step` when `NEXT_STEP` is not held.
 
-1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
+1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
-   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
+   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
    - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager.
@@ -221,7 +230,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item naming the finding's id, location and command, with options `Run check`, `Skip check` and `Stop`.
    - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH` / `CRITICAL` finding titled `Task {N} {id} [{location}]`, listing its checks, results and unknowns, with options `Try again` and `Stop` and no `Accept`.
 
-   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
+   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` when the base check ran. A loop pause adds `--file="{STATUS}" --loop={PAUSE_LOOP} --attempt={PAUSE_ATTEMPT} --max={PAUSE_MAX}`, plus `--group={GROUP}` for verify. Otherwise it is empty.
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
@@ -345,9 +354,9 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    "{BKIT}" steps finish --workflow=build --step=build-decision --file="{STATUS}" --attempt-of=build-decision:next --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-<attempt>.md" --field=route={DECISION_ROUTE} --number={PAUSE_STEP} --post --title="Decision Pause" --comment-body --message="chore({FID}): decision <attempt>"
    ```
 
-   Go to Step `ROUTE_NUMBER` at sub-step `ROUTE_SUB_STEP`. Only a gate re-run keeps its earlier verdict:
-   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 7.
-   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 4.
+   Clear `PAUSE_LOOP` before following the printed route:
+   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then Step 8 sub-step 7.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
 7. **If** `PAUSE_ASK` = true → record the wait (step 4 `owner-pause` block). **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
@@ -722,7 +731,6 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **If** exit 3 → the repo declares no `bkit:test:file` script; test-first is not enforced → step 7.
    - **If** exit 1 **and** `WRITE_RETRIED` is not held for `GROUP` → a planned test passes, is absent from its report, fails lint or is missing: `WRITE_RETRIED` = `GROUP`, `RED_REPORT` = `docs/plans/{YYYYMM}/logs/{FID}/build-tests-red-{GROUP}-{RED_ATTEMPT}.md` → step 3.
    - **If** exit 1 → the gaps stand and the run goes on; `tests green` lists each as `unproven`, and the owner answers them once, at Step 15 → step 7.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 7. **Subagent:** Invoke `@bkit-build-plan-tasks` using `Agent` tool:
    Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
@@ -774,9 +782,8 @@ Run § Pending takeovers first.
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --group={GROUP} --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
    ```
    Route — first match wins:
-   - **If** exit 81 → end turn, re-run this block.
-   - **If** exit >= 2 → **Failure Path**.
-   - **Else** → continue.
+   - **If** exit 0 **or** 1 → continue.
+   - **Else** → **Failure Path**.
 3. Cut the group's own diff, from the commit it started at:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
@@ -803,8 +810,8 @@ Run § Pending takeovers first.
      - **If** `CONVERT_RETRY` is not held **and** exit 1 with `matrix` or `supersession` problems → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
      - **If** exit non-zero → **Failure Path**.
      - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 7.
-     - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
-   - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
+     - **Else** → sub-step 9.
+   - **Else** → sub-step 9.
 7. Test group files changed since the latest passing gate or fix run, falling back to `GROUP_BASE`. **If** `GROUP_BASE` is not held → derive it:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
@@ -815,7 +822,6 @@ Run § Pending takeovers first.
    ```
    Route:
    - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 8.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 8. Finish:
    ```bash
@@ -823,22 +829,16 @@ Run § Pending takeovers first.
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-group-gate-{GROUP}:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-group-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify:current --group={GROUP} "$@" --number=8 --post --title="Group Gate" --message="chore({FID}): group-gate group {GROUP} attempt <attempt>"
    ```
-9. **If** `VERIFY_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 7 without asking, which briefs the next group or goes to Step 10 when none is open.
-10. **If** `VERIFY_VERDICT` = CONCERNS **or** `VERIFY_VERDICT` = FAIL **or** `GATE_VERDICT` = FAIL → route on the group's verify rounds:
-    ```bash
-    "{BKIT}" counters route --name=VERIFY_ATTEMPT --of=build-plan-verify:current --file="{STATUS}" --workflow=build --group={GROUP} --point=build.verify --continue=within-limit --exceeded=failure-path
-    ```
-    Hold `value` as `VERIFY_ROUNDS` and `max` as `PAUSE_MAX`.
-    Set `PAUSE_STEP` = 8 and `PAUSE_POINT` = `build.verify`.
-    **If** either exit 1 **or** `VERIFY_ROUNDS` = `PAUSE_MAX` → `PAUSE_LOOP` = `verify`, so the pause also asks whether to try another round.
-    Route — first match wins:
-    - **If** exit 1 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.verify.maxAttempts` is used up.
-    - **If** exit 0 **and** `VERIFY_VERDICT` = FAIL **and** either `VERIFY_FIXABLE` = false **or** `VERIFY_ROUNDS` = `PAUSE_MAX` → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause**.
-    - **If** exit 0 **and** `VERIFY_VERDICT` = FAIL → Step 9, for a round that fixes only the fixable gaps.
-    - **If** exit 0 **and** `VERIFY_ROUNDS` < `PAUSE_MAX` → Step 9. Fixable gaps and group-gate failures are always fixed, never asked.
-    - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left.
-    - **Else** → **Failure Path**.
-11. **Else** → **Failure Path**.
+9. Route the recorded round:
+   ```bash
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=verify --group={GROUP} --outbox="{OUTBOX}" --bkit="{BKIT}"
+   ```
+   Hold the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 7 without asking.
+   - **If** `LOOP_NEXT` = fix → set `LOOP` = verify → Step 9.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
+   - **Else** → **Failure Path**.
 
 ### 🔒 Gate 8 — Plan Verify
 
@@ -856,29 +856,18 @@ Run § Pending takeovers first.
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-**Run only if** Step 8 sub-step 10 **or** the **Decision Pause** routed here.
+**Run only if** Step 8 sub-step 9 or Step 10 sub-step 6 **or** the **Decision Pause** routed here.
 
-1. Read status.jsonl for repeated failing tests:
+1. Restore the remediation inputs:
+   - Restore unheld `LOOP` from `status resume`'s `step`: holistic for `build-plan-gaps-remediate-holistic`, otherwise verify.
+   - For verify, `{GROUP_FLAG}` = `--group={GROUP}`. For holistic, it is empty.
    ```bash
-   "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-gaps-remediate --group={GROUP}
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop={LOOP} {GROUP_FLAG} --outbox="{OUTBOX}" --bkit="{BKIT}"
    ```
-   Hold `repeatTests` as `REPEAT_TESTS`.
-   - **If** `VERIFY_VERDICT` is not held (resumed into this step) → read group `{GROUP}`'s last verify round back, one block at a time:
-     ```bash
-     "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-plan-verify --group={GROUP} --position=current
-     ```
-     Hold `value` as `VERIFY_ATTEMPT`.
-     ```bash
-     "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-verify --group={GROUP} --require=verdict
-     ```
-     Hold `verdict` as `VERIFY_VERDICT`. Read the `Loosened:` line of `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`'s header and hold its value as `VERIFY_LOOSENED`.
-     - **If** `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` does not exist → `GATE_VERDICT` = SKIPPED.
-     - **Else** → read the group gate's verdict:
-       ```bash
-       "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-group-gate --group={GROUP} --require=verdict
-       ```
-       Hold `verdict` as `GATE_VERDICT`.
-2. **If** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
+   - For verify, hold `attempt` as `VERIFY_ATTEMPT`.
+   - For holistic, hold `attempt` as `HOLISTIC_ATTEMPT`.
+   - Hold the remediation fields per § Loop output without routing this resume-only read.
+2. **If** `LOOP` = verify **and** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
    1. **Subagent:** Invoke `@bkit-build-plan-tests` using `Agent` tool:
       Context: You are a subagent in the Build phase. Restore these tests of group `{GROUP}`, which verify logged `test-loosened`: `{VERIFY_LOOSENED}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
       Read: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
@@ -898,39 +887,39 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
       ```
    4. Route — first match wins:
       - **If** exit 0, 1 or 3 → re-run Step 8: the next verify round judges the restored diff, and a test the restore left unproven waits for Step 15 like any other.
-      - **If** exit 81 → end turn, re-run this block.
       - **Else** → **Failure Path**.
-3. **If** `GROUP_BASE` is not held (a Decision Pause re-run or a resume) → re-derive it first:
-   ```bash
-   "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
-   ```
-   Hold `parentSha` as `GROUP_BASE`. **If** `GROUP_BASE` = null → **Failure Path**.
-   **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
-   Context: Build phase. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Group gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP}-fix --attempt={VERIFY_ATTEMPT}`. **If** `VERIFY_VERDICT` = FAIL → add `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-   Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
+3. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
+   Context: Build phase. For verify, Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. For holistic, `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. Include nonempty `{REPEAT_LINE}` and `Scope`: `{SCOPE}`. With `GATE_VERDICT` = FAIL, supply `{GATE_COMMAND}` as `Group gate` for verify or `Holistic gate` for holistic. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
+   For verify:
+   Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`.
+   For holistic:
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`.
    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
    Update: Source files.
+   For verify:
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`.
-4. Finish:
+   For holistic:
+   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
+4. Finish for verify:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate --file="{STATUS}" --attempt-of=build-plan-verify:current --group={GROUP} --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-<attempt>-log.md" --number=9 --post --title="Plan Gaps Remediate" --message="chore({FID}): plan-gaps-remediate group {GROUP} attempt <attempt>"
    ```
+   For holistic:
+   ```bash
+   "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=9 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
+   ```
    **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-   Hold `fields.Fixed` as `VERIFY_FIXED`. `verdict` goes only on the row; Step 8 judges the fixes. A later PASS verify of this group resolves a gaps-fix FAIL in the summary; separate warnings stay concerns.
-5. Check that the attempt changed source files or the plan:
+   The verdict stays on the row. The next verification judges the fixes; a later PASS resolves a gaps-fix FAIL while separate warnings stay concerns.
+5. Route the completed fix:
    ```bash
-   cd "{WORKTREE_PATH}" || exit 2
-   R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null || R=$?
-   if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop={LOOP} {GROUP_FLAG} --outbox="{OUTBOX}" --bkit="{BKIT}"
    ```
-   Exit 1 means neither changed.
-   Route — first match wins:
-   - **If** exit >= 2 → **Failure Path**.
-   - **If** exit 1 **or** `VERIFY_FIXED` = 0:
-     - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`.
-     - Go to **Decision Pause**.
-   - **Else** → re-run Step 8.
+   Hold the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 8 for verify, Step 7 for holistic.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
+   - **Else** → **Failure Path**.
 
 ### 🔒 Gate 9 — Plan Gaps Remediate
 
@@ -965,17 +954,12 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" steps finish --workflow=build --step=build-plan-verify-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:next --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-<attempt>.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --number=10 --post --title="Plan Verify Holistic" --message="chore({FID}): plan-verify-holistic attempt <attempt>"
    ```
    Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`.
-4. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
-   ```bash
-   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-plan-verify-holistic --position=current
-   ```
-   Hold `value` as `HOLISTIC_ATTEMPT`. The gate writes the trimmed log to the artifact:
+4. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base:
    ```bash
    "{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log" --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md" --fid={FID} --file="{STATUS}" --workflow=build --step=build-holistic-gate --attempt={HOLISTIC_ATTEMPT}
    ```
    Route:
    - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 5.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 5. Finish:
    ```bash
@@ -983,63 +967,16 @@ This step checks the whole feature against the plan after the last group, and ag
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-holistic-gate:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-holistic-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify-holistic:current "$@" --number=10 --post --title="Holistic Gate" --message="chore({FID}): holistic-gate attempt <attempt>"
    ```
-6. Route — first match wins:
-   - **If** `GATE_VERDICT` = FAIL → sub-step 7, for a round that fixes the gate.
-   - **If** `HOLISTIC_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 11.
-   - **If** `HOLISTIC_VERDICT` = CONCERNS **and** `HOLISTIC_FAILURES` = 0 **and** `GATE_VERDICT` != FAIL → Step 11. No gap is open: the report's concern is a group count, which the summary lists.
-   - **If** `HOLISTIC_VERDICT` = CONCERNS **or** `HOLISTIC_VERDICT` = FAIL → sub-step 7.
-   - **Else** → **Failure Path**.
-7. Route on the holistic fix rounds of this run:
+6. Route the recorded round:
    ```bash
-   "{BKIT}" counters route --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --file="{STATUS}" --workflow=build --point=build.holistic --continue=within-limit --exceeded=failure-path
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=holistic --outbox="{OUTBOX}" --bkit="{BKIT}"
    ```
-   Hold `value` as `HOLISTIC_ROUNDS` and `max` as `PAUSE_MAX`.
-   Set `PAUSE_STEP` = 10 and `PAUSE_POINT` = `build.holistic`.
-   **If** exit 1 → `PAUSE_LOOP` = `holistic`, so the pause also asks whether to try another round.
-   Route — first match wins:
-   - **If** exit 1 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.holistic.maxAttempts` is used up.
-   - **If** exit 0 **and** `GATE_VERDICT` != FAIL **and** `HOLISTIC_FIXABLE` = false → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause**.
-   - **If** exit 0 → sub-step 8, for a round that fixes the fixable gaps and the gate. Gate failures are always fixed, never asked.
+   Hold the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 11.
+   - **If** `LOOP_NEXT` = fix → set `LOOP` = holistic → Step 9.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
    - **Else** → **Failure Path**.
-8. **Run only if** sub-step 7 **or** the **Decision Pause** routed here. Read status.jsonl for repeated failing tests:
-   ```bash
-   "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-gaps-remediate-holistic
-   ```
-   Hold `repeatTests` as `REPEAT_TESTS`.
-   - **If** `HOLISTIC_ATTEMPT` is not held (resumed into this sub-step) → read the last holistic round's attempt back with sub-step 4's `counters derive` block.
-   - **If** `GATE_VERDICT` is not held (resumed into this sub-step) → read the holistic gate's verdict back:
-     - **If** `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` does not exist → `GATE_VERDICT` = SKIPPED.
-     - **Else** → read the holistic gate's verdict:
-       ```bash
-       "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-holistic-gate --require=verdict
-       ```
-       Hold `verdict` as `GATE_VERDICT`.
-9. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
-   Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-   With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
-   Update: Source files.
-   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
-10. Finish:
-    ```bash
-    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
-    ```
-    **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-    Hold `fields.Fixed` as `HOLISTIC_FIXED`. `verdict` goes only on the row; sub-step 1 judges the fixes. A later PASS holistic verify resolves a gaps-fix FAIL in the summary.
-11. Check that the attempt changed source files or the plan:
-    ```bash
-    cd "{WORKTREE_PATH}" || exit 2
-    R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null || R=$?
-    if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
-    ```
-    Exit 1 means neither changed.
-    Route — first match wins:
-    - **If** exit >= 2 → **Failure Path**.
-    - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
-      - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`.
-      - Go to **Decision Pause**.
-    - **Else** → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
 
 ### 🔒 Gate 10 — Plan Verify Holistic
 
@@ -1048,8 +985,7 @@ This step checks the whole feature against the plan after the last group, and ag
 - [ ] Holistic gate run and recorded on every round
 - [ ] Step 11 reached only with no red holistic gate
 - [ ] Holistic gaps and gate failures routed: fixed in a holistic round, or asked at the **Decision Pause**
-- [ ] Holistic fix invoked (`@bkit-build-plan-gaps-remediate`, holistic, no inline work), or no round run
-- [ ] No-progress holistic round routed
+- [ ] Holistic remediation routed to shared Step 9
 
 ---
 
@@ -1123,7 +1059,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
        "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-challenge --position=current
        ```
      - For each `CHALLENGE_VALIDATE` item, writing no files:
-       - **If** the check risks harm → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
+       - **If** the check risks harm → clear `PAUSE_LOOP` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
        - **If** `CHECK_HARM` was answered `Skip check` → record `unsettled` with `--basis=read`.
        - **Else** → run `bkit:test:file` or a timed read-only command.
        - **If** the check is locked, times out or is refused → record `unsettled` with `--basis=read`.
@@ -1133,7 +1069,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
          ```
      - Set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` and loop to sub-step 5.
    - **If** `MERGE_ROUTE` = `none` → Step 12.
-   - **If** `MERGE_ROUTE` = `pause` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE` → **Decision Pause**.
+   - **If** `MERGE_ROUTE` = `pause` → clear `PAUSE_LOOP` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE` → **Decision Pause**.
    - **If** `MERGE_ROUTE` = `fix`:
      - **If** `CHALLENGE_ROUND` = `CHALLENGE_MAX` already → `CHALLENGE_DONE` = true.
      - **Else** → `CHALLENGE_ROUND` = `CHALLENGE_ROUND` + 1.
@@ -1168,29 +1104,20 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Decide `TEST_VERDICT`:
    - **If** exit 0 → `TEST_VERDICT` = PASS.
    - **If** exit 1 → `TEST_VERDICT` = FAIL.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 3. Finish — `{FAILURES_FLAG}` = `--failures={TEST_FAILURES}`, empty when `TEST_FAILURES` = null (count unknown):
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-run-tests --file="{STATUS}" --verdict={TEST_VERDICT} {FAILURES_FLAG} --scope="{TEST_SCOPE}" --attempt=next --derived-artifact="docs/plans/{YYYYMM}/logs/{FID}/run-tests-<attempt>.md" --clamp-log="build-run-tests:<attempt>" --number=12 --post --title="Run Tests" --message="chore({FID}): run-tests attempt <attempt>"
    ```
-4. Route:
-   - **If** `TEST_VERDICT` = PASS → Step 15.
-   - **If** `TEST_VERDICT` = FAIL → route on the test rounds:
-     ```bash
-     "{BKIT}" counters route --name=TEST_ATTEMPT --of=build-run-tests:current --file="{STATUS}" --workflow=build --point=build.tests --continue=progress-check --exceeded=failure-path
-     ```
-     Hold `value` as `TEST_ROUNDS` and `max` as `PAUSE_MAX`.
-     Route:
-     - **If** either exit 1 **or** `TEST_ROUNDS` = `PAUSE_MAX` → `PAUSE_STEP` = 12, `PAUSE_POINT` = `build.tests`, `PAUSE_QUESTION` = `TESTS_LOOP` → **Decision Pause** — `build.tests.maxAttempts` is used up.
-     - **If** exit 0 → read the loop's progress.
-       ```bash
-       "{BKIT}" counters progress --file="{STATUS}" --workflow=build --check=build-run-tests --fix=build-failure-remediate
-       ```
-       **If** exit non-zero → **Failure Path**. Hold `trend` as `TEST_TREND`.
-       - **If** `TEST_TREND` = `stuck` **or** `worse` → `PAUSE_STEP` = 12, `PAUSE_POINT` = `build.tests`, `PAUSE_QUESTION` = `TESTS_LOOP` → **Decision Pause**.
-       - **Else** → Step 13; a failed test round whose trend is not `stuck` or `worse` (`closing`, `unknown`) is always fixed, never asked.
-     - **Else** → **Failure Path**.
+4. Route the recorded round:
+   ```bash
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=tests
+   ```
+   Hold `attempt` as `TEST_ATTEMPT` and the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 15.
+   - **If** `LOOP_NEXT` = fix → Step 13.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
    - **Else** → **Failure Path**.
 
 ### 🔒 Gate 12 — Run Tests
@@ -1208,17 +1135,13 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** Step 12 tests FAIL.
 
-1. Read status.jsonl for repeated failing tests:
+1. Restore the test round:
    ```bash
-   "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-failure-diagnose
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=tests
    ```
-   Hold `repeatTests` as `REPEAT_TESTS`. **If** `TEST_ATTEMPT` is not held (resumed into this step) → read the test round back:
-   ```bash
-   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=current
-   ```
-   Hold `value` as `TEST_ATTEMPT`.
+   Hold `attempt` as `TEST_ATTEMPT` and `repeatLine` as `REPEAT_LINE`. This resume-only read does not route.
 2. **Subagent:** Invoke `@bkit-debug-failure-diagnose` using `Agent` tool:
-   Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+   Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. Include nonempty `{REPEAT_LINE}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-{TEST_ATTEMPT}.md`.
 3. Finish:
@@ -1239,11 +1162,11 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** Step 12 tests FAIL.
 
-1. **If** `TEST_ATTEMPT` is not held (resumed into this step) → read the test round back:
+1. Restore the test round:
    ```bash
-   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=current
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=tests
    ```
-   Hold `value` as `TEST_ATTEMPT`.
+   Hold `attempt` as `TEST_ATTEMPT`. This resume-only read does not route.
 2. Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
 3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` entries when `Breaking Changes confirmed` is ticked and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
 4. **Subagent:** Invoke `@bkit-debug-failure-remediate` using `Agent` tool:
@@ -1273,18 +1196,17 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
    Route — first match wins:
-   - **If** exit 81 → end turn, re-run this block.
-   - **If** exit >= 2 → **Failure Path**.
-   - **Else** → continue.
+   - **If** exit 0 **or** 1 → continue.
+   - **Else** → **Failure Path**.
      Hold `unproven` as `UNPROVEN_TESTS`.
      Route:
-   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
+   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → clear `PAUSE_LOOP` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
    - **Else** → check unsettled `HIGH` / `CRITICAL` challenge findings:
      ```bash
      "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md"
      ```
      **If** exit non-zero → **Failure Path**. Hold `unsettledHigh` as `UNSETTLED_HIGH`.
-     - **If** `UNSETTLED_HIGH` is not empty **and** no open `Question: UNSETTLED` pause or one after the latest `build-challenge` row exists → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED` → **Decision Pause**.
+     - **If** `UNSETTLED_HIGH` is not empty **and** no open `Question: UNSETTLED` pause or one after the latest `build-challenge` row exists → clear `PAUSE_LOOP` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED` → **Decision Pause**.
      - **Else** → sub-step 2.
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
    ```bash
@@ -1312,7 +1234,6 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" branches push --mode=feature --set-upstream
    ```
 5. Route:
-   - **If** exit 81 → end turn, re-run this block.
    - **If** `SUMMARY_VERDICT` = PASS **or** CONCERNS → Step 16.
    - **Else** → **Failure Path**.
 
@@ -1415,7 +1336,6 @@ Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    ```
 
    Route:
-   - **If** exit 81 → end turn, re-run this block.
    - **If** exit 0 → continue with the next instruction.
    - **Else** → **Failure Path**.
 
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 09be57d88..7675c859f 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -53,11 +53,10 @@ Build Feature — Autonomous implementation
   - Route — first match wins:
     - **If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
-    - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 8.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
-    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
+    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `holisticAttempt` as `HOLISTIC_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
     2. Set `PAUSE_POINT`: `UNSETTLED` → `build.challenge`, `UNPROVEN` → `build.verify`, else `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5.
@@ -72,7 +71,7 @@ Build Feature — Autonomous implementation
        - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
        - **Else** → set `PAUSE_SHOW` empty → **Decision Pause** step 3.
   - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
-    1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers the loop question `Try again` and grants no allowance. An interruption before step 6's `steps finish` leaves the pause `OPEN`, so the next resume re-runs the gate.
+    1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers `Try again` without an allowance. After an interruption before `steps finish`, `status resume` restores the gate rerun from pre-answer counts when only the rerun answer exists and no `build-decision` row names the pause.
     2. Run step 6's `steps finish --step=build-decision` block, then its jump.
 - **Owner decisions:** A subagent learns the owner's answers by running `bkit decisions answers --file=<decision file>` on each decision file in its `Read`, plus that file's `Owner:` lines, and a `Fix now` direction from its task block. NEVER restate, summarise or paraphrase an owner's answer in a subagent's `Context`.
 - **Plan:** `docs/plans/{YYYYMM}/{FID}-plan.md`, in task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests per group (`bkit.workflows.tasks`). One group runs per Steps 7-9 pass. Only verify steps and **Decision Pause** tick tasks `[x]` (including accepted challenge tasks, owner or assumed).
@@ -92,7 +91,8 @@ Build Feature — Autonomous implementation
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit decisions route`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit loops next` reads `build.verify`, `build.holistic` and `build.tests` allowances. `bkit counters max` reads the challenge allowance. Verify counts rounds per group, holistic counts fix rounds over the run, and tests counts test rounds. Exhausted fix-loop allowances enter **Decision Pause**. With `ask` = false or headless, `bkit decisions apply --by=headless` takes recommendations there.
+  Hard blockers go to **Failure Path** headless. An owner answer grants only its loop another allowance without resetting counts.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -101,6 +101,15 @@ Build Feature — Autonomous implementation
 
 ---
 
+## Loop output
+
+- For routing checks, fixes and remediation resume reads, hold `gateVerdict` as `GATE_VERDICT`, `loosened` as `VERIFY_LOOSENED`, `scope` as `SCOPE`, `repeatLine` as `REPEAT_LINE` and `gateCommand` as `GATE_COMMAND`.
+- For routing checks and fixes, also hold `next` as `LOOP_NEXT`. Resume-only reads do not route.
+
+For a routed loop pause, before numbering pause questions, hold the routing output's `pauseQuestion` as `PAUSE_QUESTION`, `pauseLoop` as `PAUSE_LOOP`, `pauseStep` as `PAUSE_STEP`, `pausePoint` as `PAUSE_POINT`, `pauseMax` as `PAUSE_MAX` and `pauseAttempt` as `PAUSE_ATTEMPT`.
+
+**If** `pauseLoop` = null **or** `LOOP_NEXT` = continue → clear `PAUSE_LOOP`.
+
 ## Helper fallback accounting
 
 **If** the host provides a fallback budget:
@@ -122,9 +131,9 @@ Steps 7-14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug
 Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`.
 Drop `--next-step` when `NEXT_STEP` is not held.
 
-1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
+1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
-   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
+   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
    - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager.
@@ -220,7 +229,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item naming the finding's id, location and command, with options `Run check`, `Skip check` and `Stop`.
    - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH` / `CRITICAL` finding titled `Task {N} {id} [{location}]`, listing its checks, results and unknowns, with options `Try again` and `Stop` and no `Accept`.
 
-   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
+   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` when the base check ran. A loop pause adds `--file="{STATUS}" --loop={PAUSE_LOOP} --attempt={PAUSE_ATTEMPT} --max={PAUSE_MAX}`, plus `--group={GROUP}` for verify. Otherwise it is empty.
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
@@ -344,9 +353,9 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    "{BKIT}" steps finish --workflow=build --step=build-decision --file="{STATUS}" --attempt-of=build-decision:next --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-<attempt>.md" --field=route={DECISION_ROUTE} --number={PAUSE_STEP} --post --title="Decision Pause" --comment-body --message="chore({FID}): decision <attempt>"
    ```
 
-   Go to Step `ROUTE_NUMBER` at sub-step `ROUTE_SUB_STEP`. Only a gate re-run keeps its earlier verdict:
-   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 7.
-   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 4.
+   Clear `PAUSE_LOOP` before following the printed route:
+   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then Step 8 sub-step 7.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
 7. **If** `PAUSE_ASK` = true → record the wait (step 4 `owner-pause` block). **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
@@ -721,7 +730,6 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **If** exit 3 → the repo declares no `bkit:test:file` script; test-first is not enforced → step 7.
    - **If** exit 1 **and** `WRITE_RETRIED` is not held for `GROUP` → a planned test passes, is absent from its report, fails lint or is missing: `WRITE_RETRIED` = `GROUP`, `RED_REPORT` = `docs/plans/{YYYYMM}/logs/{FID}/build-tests-red-{GROUP}-{RED_ATTEMPT}.md` → step 3.
    - **If** exit 1 → the gaps stand and the run goes on; `tests green` lists each as `unproven`, and the owner answers them once, at Step 15 → step 7.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 7. **Subagent:** Invoke `/bkit-build-plan-tasks` using `Task` tool:
    Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
@@ -773,9 +781,8 @@ Run § Pending takeovers first.
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --group={GROUP} --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
    ```
    Route — first match wins:
-   - **If** exit 81 → end turn, re-run this block.
-   - **If** exit >= 2 → **Failure Path**.
-   - **Else** → continue.
+   - **If** exit 0 **or** 1 → continue.
+   - **Else** → **Failure Path**.
 3. Cut the group's own diff, from the commit it started at:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
@@ -802,8 +809,8 @@ Run § Pending takeovers first.
      - **If** `CONVERT_RETRY` is not held **and** exit 1 with `matrix` or `supersession` problems → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
      - **If** exit non-zero → **Failure Path**.
      - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 7.
-     - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
-   - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
+     - **Else** → sub-step 9.
+   - **Else** → sub-step 9.
 7. Test group files changed since the latest passing gate or fix run, falling back to `GROUP_BASE`. **If** `GROUP_BASE` is not held → derive it:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
@@ -814,7 +821,6 @@ Run § Pending takeovers first.
    ```
    Route:
    - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 8.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 8. Finish:
    ```bash
@@ -822,22 +828,16 @@ Run § Pending takeovers first.
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-group-gate-{GROUP}:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-group-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify:current --group={GROUP} "$@" --number=8 --post --title="Group Gate" --message="chore({FID}): group-gate group {GROUP} attempt <attempt>"
    ```
-9. **If** `VERIFY_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 7 without asking, which briefs the next group or goes to Step 10 when none is open.
-10. **If** `VERIFY_VERDICT` = CONCERNS **or** `VERIFY_VERDICT` = FAIL **or** `GATE_VERDICT` = FAIL → route on the group's verify rounds:
-    ```bash
-    "{BKIT}" counters route --name=VERIFY_ATTEMPT --of=build-plan-verify:current --file="{STATUS}" --workflow=build --group={GROUP} --point=build.verify --continue=within-limit --exceeded=failure-path
-    ```
-    Hold `value` as `VERIFY_ROUNDS` and `max` as `PAUSE_MAX`.
-    Set `PAUSE_STEP` = 8 and `PAUSE_POINT` = `build.verify`.
-    **If** either exit 1 **or** `VERIFY_ROUNDS` = `PAUSE_MAX` → `PAUSE_LOOP` = `verify`, so the pause also asks whether to try another round.
-    Route — first match wins:
-    - **If** exit 1 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.verify.maxAttempts` is used up.
-    - **If** exit 0 **and** `VERIFY_VERDICT` = FAIL **and** either `VERIFY_FIXABLE` = false **or** `VERIFY_ROUNDS` = `PAUSE_MAX` → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause**.
-    - **If** exit 0 **and** `VERIFY_VERDICT` = FAIL → Step 9, for a round that fixes only the fixable gaps.
-    - **If** exit 0 **and** `VERIFY_ROUNDS` < `PAUSE_MAX` → Step 9. Fixable gaps and group-gate failures are always fixed, never asked.
-    - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left.
-    - **Else** → **Failure Path**.
-11. **Else** → **Failure Path**.
+9. Route the recorded round:
+   ```bash
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=verify --group={GROUP} --outbox="{OUTBOX}" --bkit="{BKIT}"
+   ```
+   Hold the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 7 without asking.
+   - **If** `LOOP_NEXT` = fix → set `LOOP` = verify → Step 9.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
+   - **Else** → **Failure Path**.
 
 ### 🔒 Gate 8 — Plan Verify
 
@@ -855,29 +855,18 @@ Run § Pending takeovers first.
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-**Run only if** Step 8 sub-step 10 **or** the **Decision Pause** routed here.
+**Run only if** Step 8 sub-step 9 or Step 10 sub-step 6 **or** the **Decision Pause** routed here.
 
-1. Read status.jsonl for repeated failing tests:
+1. Restore the remediation inputs:
+   - Restore unheld `LOOP` from `status resume`'s `step`: holistic for `build-plan-gaps-remediate-holistic`, otherwise verify.
+   - For verify, `{GROUP_FLAG}` = `--group={GROUP}`. For holistic, it is empty.
    ```bash
-   "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-gaps-remediate --group={GROUP}
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop={LOOP} {GROUP_FLAG} --outbox="{OUTBOX}" --bkit="{BKIT}"
    ```
-   Hold `repeatTests` as `REPEAT_TESTS`.
-   - **If** `VERIFY_VERDICT` is not held (resumed into this step) → read group `{GROUP}`'s last verify round back, one block at a time:
-     ```bash
-     "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-plan-verify --group={GROUP} --position=current
-     ```
-     Hold `value` as `VERIFY_ATTEMPT`.
-     ```bash
-     "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-verify --group={GROUP} --require=verdict
-     ```
-     Hold `verdict` as `VERIFY_VERDICT`. Read the `Loosened:` line of `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`'s header and hold its value as `VERIFY_LOOSENED`.
-     - **If** `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` does not exist → `GATE_VERDICT` = SKIPPED.
-     - **Else** → read the group gate's verdict:
-       ```bash
-       "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-group-gate --group={GROUP} --require=verdict
-       ```
-       Hold `verdict` as `GATE_VERDICT`.
-2. **If** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
+   - For verify, hold `attempt` as `VERIFY_ATTEMPT`.
+   - For holistic, hold `attempt` as `HOLISTIC_ATTEMPT`.
+   - Hold the remediation fields per § Loop output without routing this resume-only read.
+2. **If** `LOOP` = verify **and** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
    1. **Subagent:** Invoke `/bkit-build-plan-tests` using `Task` tool:
       Context: You are a subagent in the Build phase. Restore these tests of group `{GROUP}`, which verify logged `test-loosened`: `{VERIFY_LOOSENED}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
       Read: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
@@ -897,39 +886,39 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
       ```
    4. Route — first match wins:
       - **If** exit 0, 1 or 3 → re-run Step 8: the next verify round judges the restored diff, and a test the restore left unproven waits for Step 15 like any other.
-      - **If** exit 81 → end turn, re-run this block.
       - **Else** → **Failure Path**.
-3. **If** `GROUP_BASE` is not held (a Decision Pause re-run or a resume) → re-derive it first:
-   ```bash
-   "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
-   ```
-   Hold `parentSha` as `GROUP_BASE`. **If** `GROUP_BASE` = null → **Failure Path**.
-   **Subagent:** Invoke `/bkit-build-plan-gaps-remediate` using `Task` tool:
-   Context: Build phase. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Group gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP}-fix --attempt={VERIFY_ATTEMPT}`. **If** `VERIFY_VERDICT` = FAIL → add `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-   Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
+3. **Subagent:** Invoke `/bkit-build-plan-gaps-remediate` using `Task` tool:
+   Context: Build phase. For verify, Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. For holistic, `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. Include nonempty `{REPEAT_LINE}` and `Scope`: `{SCOPE}`. With `GATE_VERDICT` = FAIL, supply `{GATE_COMMAND}` as `Group gate` for verify or `Holistic gate` for holistic. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
+   For verify:
+   Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`.
+   For holistic:
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`.
    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
    Update: Source files.
+   For verify:
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`.
-4. Finish:
+   For holistic:
+   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
+4. Finish for verify:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate --file="{STATUS}" --attempt-of=build-plan-verify:current --group={GROUP} --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-<attempt>-log.md" --number=9 --post --title="Plan Gaps Remediate" --message="chore({FID}): plan-gaps-remediate group {GROUP} attempt <attempt>"
    ```
+   For holistic:
+   ```bash
+   "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=9 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
+   ```
    **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-   Hold `fields.Fixed` as `VERIFY_FIXED`. `verdict` goes only on the row; Step 8 judges the fixes. A later PASS verify of this group resolves a gaps-fix FAIL in the summary; separate warnings stay concerns.
-5. Check that the attempt changed source files or the plan:
+   The verdict stays on the row. The next verification judges the fixes; a later PASS resolves a gaps-fix FAIL while separate warnings stay concerns.
+5. Route the completed fix:
    ```bash
-   cd "{WORKTREE_PATH}" || exit 2
-   R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null || R=$?
-   if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop={LOOP} {GROUP_FLAG} --outbox="{OUTBOX}" --bkit="{BKIT}"
    ```
-   Exit 1 means neither changed.
-   Route — first match wins:
-   - **If** exit >= 2 → **Failure Path**.
-   - **If** exit 1 **or** `VERIFY_FIXED` = 0:
-     - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`.
-     - Go to **Decision Pause**.
-   - **Else** → re-run Step 8.
+   Hold the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 8 for verify, Step 7 for holistic.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
+   - **Else** → **Failure Path**.
 
 ### 🔒 Gate 9 — Plan Gaps Remediate
 
@@ -964,17 +953,12 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" steps finish --workflow=build --step=build-plan-verify-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:next --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-<attempt>.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --number=10 --post --title="Plan Verify Holistic" --message="chore({FID}): plan-verify-holistic attempt <attempt>"
    ```
    Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`.
-4. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
-   ```bash
-   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-plan-verify-holistic --position=current
-   ```
-   Hold `value` as `HOLISTIC_ATTEMPT`. The gate writes the trimmed log to the artifact:
+4. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base:
    ```bash
    "{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log" --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md" --fid={FID} --file="{STATUS}" --workflow=build --step=build-holistic-gate --attempt={HOLISTIC_ATTEMPT}
    ```
    Route:
    - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 5.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 5. Finish:
    ```bash
@@ -982,63 +966,16 @@ This step checks the whole feature against the plan after the last group, and ag
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-holistic-gate:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-holistic-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify-holistic:current "$@" --number=10 --post --title="Holistic Gate" --message="chore({FID}): holistic-gate attempt <attempt>"
    ```
-6. Route — first match wins:
-   - **If** `GATE_VERDICT` = FAIL → sub-step 7, for a round that fixes the gate.
-   - **If** `HOLISTIC_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 11.
-   - **If** `HOLISTIC_VERDICT` = CONCERNS **and** `HOLISTIC_FAILURES` = 0 **and** `GATE_VERDICT` != FAIL → Step 11. No gap is open: the report's concern is a group count, which the summary lists.
-   - **If** `HOLISTIC_VERDICT` = CONCERNS **or** `HOLISTIC_VERDICT` = FAIL → sub-step 7.
-   - **Else** → **Failure Path**.
-7. Route on the holistic fix rounds of this run:
+6. Route the recorded round:
    ```bash
-   "{BKIT}" counters route --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --file="{STATUS}" --workflow=build --point=build.holistic --continue=within-limit --exceeded=failure-path
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=holistic --outbox="{OUTBOX}" --bkit="{BKIT}"
    ```
-   Hold `value` as `HOLISTIC_ROUNDS` and `max` as `PAUSE_MAX`.
-   Set `PAUSE_STEP` = 10 and `PAUSE_POINT` = `build.holistic`.
-   **If** exit 1 → `PAUSE_LOOP` = `holistic`, so the pause also asks whether to try another round.
-   Route — first match wins:
-   - **If** exit 1 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.holistic.maxAttempts` is used up.
-   - **If** exit 0 **and** `GATE_VERDICT` != FAIL **and** `HOLISTIC_FIXABLE` = false → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause**.
-   - **If** exit 0 → sub-step 8, for a round that fixes the fixable gaps and the gate. Gate failures are always fixed, never asked.
+   Hold the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 11.
+   - **If** `LOOP_NEXT` = fix → set `LOOP` = holistic → Step 9.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
    - **Else** → **Failure Path**.
-8. **Run only if** sub-step 7 **or** the **Decision Pause** routed here. Read status.jsonl for repeated failing tests:
-   ```bash
-   "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-gaps-remediate-holistic
-   ```
-   Hold `repeatTests` as `REPEAT_TESTS`.
-   - **If** `HOLISTIC_ATTEMPT` is not held (resumed into this sub-step) → read the last holistic round's attempt back with sub-step 4's `counters derive` block.
-   - **If** `GATE_VERDICT` is not held (resumed into this sub-step) → read the holistic gate's verdict back:
-     - **If** `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` does not exist → `GATE_VERDICT` = SKIPPED.
-     - **Else** → read the holistic gate's verdict:
-       ```bash
-       "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-holistic-gate --require=verdict
-       ```
-       Hold `verdict` as `GATE_VERDICT`.
-9. **Subagent:** Invoke `/bkit-build-plan-gaps-remediate` using `Task` tool:
-   Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-   With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
-   Update: Source files.
-   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
-10. Finish:
-    ```bash
-    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
-    ```
-    **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-    Hold `fields.Fixed` as `HOLISTIC_FIXED`. `verdict` goes only on the row; sub-step 1 judges the fixes. A later PASS holistic verify resolves a gaps-fix FAIL in the summary.
-11. Check that the attempt changed source files or the plan:
-    ```bash
-    cd "{WORKTREE_PATH}" || exit 2
-    R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null || R=$?
-    if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
-    ```
-    Exit 1 means neither changed.
-    Route — first match wins:
-    - **If** exit >= 2 → **Failure Path**.
-    - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
-      - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`.
-      - Go to **Decision Pause**.
-    - **Else** → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
 
 ### 🔒 Gate 10 — Plan Verify Holistic
 
@@ -1047,8 +984,7 @@ This step checks the whole feature against the plan after the last group, and ag
 - [ ] Holistic gate run and recorded on every round
 - [ ] Step 11 reached only with no red holistic gate
 - [ ] Holistic gaps and gate failures routed: fixed in a holistic round, or asked at the **Decision Pause**
-- [ ] Holistic fix invoked (`@bkit-build-plan-gaps-remediate`, holistic, no inline work), or no round run
-- [ ] No-progress holistic round routed
+- [ ] Holistic remediation routed to shared Step 9
 
 ---
 
@@ -1122,7 +1058,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
        "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-challenge --position=current
        ```
      - For each `CHALLENGE_VALIDATE` item, writing no files:
-       - **If** the check risks harm → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
+       - **If** the check risks harm → clear `PAUSE_LOOP` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
        - **If** `CHECK_HARM` was answered `Skip check` → record `unsettled` with `--basis=read`.
        - **Else** → run `bkit:test:file` or a timed read-only command.
        - **If** the check is locked, times out or is refused → record `unsettled` with `--basis=read`.
@@ -1132,7 +1068,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
          ```
      - Set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` and loop to sub-step 5.
    - **If** `MERGE_ROUTE` = `none` → Step 12.
-   - **If** `MERGE_ROUTE` = `pause` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE` → **Decision Pause**.
+   - **If** `MERGE_ROUTE` = `pause` → clear `PAUSE_LOOP` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE` → **Decision Pause**.
    - **If** `MERGE_ROUTE` = `fix`:
      - **If** `CHALLENGE_ROUND` = `CHALLENGE_MAX` already → `CHALLENGE_DONE` = true.
      - **Else** → `CHALLENGE_ROUND` = `CHALLENGE_ROUND` + 1.
@@ -1167,29 +1103,20 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Decide `TEST_VERDICT`:
    - **If** exit 0 → `TEST_VERDICT` = PASS.
    - **If** exit 1 → `TEST_VERDICT` = FAIL.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 3. Finish — `{FAILURES_FLAG}` = `--failures={TEST_FAILURES}`, empty when `TEST_FAILURES` = null (count unknown):
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-run-tests --file="{STATUS}" --verdict={TEST_VERDICT} {FAILURES_FLAG} --scope="{TEST_SCOPE}" --attempt=next --derived-artifact="docs/plans/{YYYYMM}/logs/{FID}/run-tests-<attempt>.md" --clamp-log="build-run-tests:<attempt>" --number=12 --post --title="Run Tests" --message="chore({FID}): run-tests attempt <attempt>"
    ```
-4. Route:
-   - **If** `TEST_VERDICT` = PASS → Step 15.
-   - **If** `TEST_VERDICT` = FAIL → route on the test rounds:
-     ```bash
-     "{BKIT}" counters route --name=TEST_ATTEMPT --of=build-run-tests:current --file="{STATUS}" --workflow=build --point=build.tests --continue=progress-check --exceeded=failure-path
-     ```
-     Hold `value` as `TEST_ROUNDS` and `max` as `PAUSE_MAX`.
-     Route:
-     - **If** either exit 1 **or** `TEST_ROUNDS` = `PAUSE_MAX` → `PAUSE_STEP` = 12, `PAUSE_POINT` = `build.tests`, `PAUSE_QUESTION` = `TESTS_LOOP` → **Decision Pause** — `build.tests.maxAttempts` is used up.
-     - **If** exit 0 → read the loop's progress.
-       ```bash
-       "{BKIT}" counters progress --file="{STATUS}" --workflow=build --check=build-run-tests --fix=build-failure-remediate
-       ```
-       **If** exit non-zero → **Failure Path**. Hold `trend` as `TEST_TREND`.
-       - **If** `TEST_TREND` = `stuck` **or** `worse` → `PAUSE_STEP` = 12, `PAUSE_POINT` = `build.tests`, `PAUSE_QUESTION` = `TESTS_LOOP` → **Decision Pause**.
-       - **Else** → Step 13; a failed test round whose trend is not `stuck` or `worse` (`closing`, `unknown`) is always fixed, never asked.
-     - **Else** → **Failure Path**.
+4. Route the recorded round:
+   ```bash
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=tests
+   ```
+   Hold `attempt` as `TEST_ATTEMPT` and the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 15.
+   - **If** `LOOP_NEXT` = fix → Step 13.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
    - **Else** → **Failure Path**.
 
 ### 🔒 Gate 12 — Run Tests
@@ -1207,17 +1134,13 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** Step 12 tests FAIL.
 
-1. Read status.jsonl for repeated failing tests:
+1. Restore the test round:
    ```bash
-   "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-failure-diagnose
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=tests
    ```
-   Hold `repeatTests` as `REPEAT_TESTS`. **If** `TEST_ATTEMPT` is not held (resumed into this step) → read the test round back:
-   ```bash
-   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=current
-   ```
-   Hold `value` as `TEST_ATTEMPT`.
+   Hold `attempt` as `TEST_ATTEMPT` and `repeatLine` as `REPEAT_LINE`. This resume-only read does not route.
 2. **Subagent:** Invoke `/bkit-debug-failure-diagnose` using `Task` tool:
-   Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+   Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. Include nonempty `{REPEAT_LINE}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-{TEST_ATTEMPT}.md`.
 3. Finish:
@@ -1238,11 +1161,11 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** Step 12 tests FAIL.
 
-1. **If** `TEST_ATTEMPT` is not held (resumed into this step) → read the test round back:
+1. Restore the test round:
    ```bash
-   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=current
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=tests
    ```
-   Hold `value` as `TEST_ATTEMPT`.
+   Hold `attempt` as `TEST_ATTEMPT`. This resume-only read does not route.
 2. Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
 3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` entries when `Breaking Changes confirmed` is ticked and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
 4. **Subagent:** Invoke `/bkit-debug-failure-remediate` using `Task` tool:
@@ -1272,18 +1195,17 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
    Route — first match wins:
-   - **If** exit 81 → end turn, re-run this block.
-   - **If** exit >= 2 → **Failure Path**.
-   - **Else** → continue.
+   - **If** exit 0 **or** 1 → continue.
+   - **Else** → **Failure Path**.
      Hold `unproven` as `UNPROVEN_TESTS`.
      Route:
-   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
+   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → clear `PAUSE_LOOP` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
    - **Else** → check unsettled `HIGH` / `CRITICAL` challenge findings:
      ```bash
      "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md"
      ```
      **If** exit non-zero → **Failure Path**. Hold `unsettledHigh` as `UNSETTLED_HIGH`.
-     - **If** `UNSETTLED_HIGH` is not empty **and** no open `Question: UNSETTLED` pause or one after the latest `build-challenge` row exists → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED` → **Decision Pause**.
+     - **If** `UNSETTLED_HIGH` is not empty **and** no open `Question: UNSETTLED` pause or one after the latest `build-challenge` row exists → clear `PAUSE_LOOP` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED` → **Decision Pause**.
      - **Else** → sub-step 2.
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
    ```bash
@@ -1311,7 +1233,6 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" branches push --mode=feature --set-upstream
    ```
 5. Route:
-   - **If** exit 81 → end turn, re-run this block.
    - **If** `SUMMARY_VERDICT` = PASS **or** CONCERNS → Step 16.
    - **Else** → **Failure Path**.
 
@@ -1414,7 +1335,6 @@ Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    ```
 
    Route:
-   - **If** exit 81 → end turn, re-run this block.
    - **If** exit 0 → continue with the next instruction.
    - **Else** → **Failure Path**.
 
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 7cb3ebcdf..3e10dc544 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -57,11 +57,10 @@ $ARGUMENTS
   - Route — first match wins:
     - **If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
-    - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 8.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
-    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
+    1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `holisticAttempt` as `HOLISTIC_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
     2. Set `PAUSE_POINT`: `UNSETTLED` → `build.challenge`, `UNPROVEN` → `build.verify`, else `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5.
@@ -76,7 +75,7 @@ $ARGUMENTS
        - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
        - **Else** → set `PAUSE_SHOW` empty → **Decision Pause** step 3.
   - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
-    1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers the loop question `Try again` and grants no allowance. An interruption before step 6's `steps finish` leaves the pause `OPEN`, so the next resume re-runs the gate.
+    1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers `Try again` without an allowance. After an interruption before `steps finish`, `status resume` restores the gate rerun from pre-answer counts when only the rerun answer exists and no `build-decision` row names the pause.
     2. Run step 6's `steps finish --step=build-decision` block, then its jump.
 - **Owner decisions:** A subagent learns the owner's answers by running `bkit decisions answers --file=<decision file>` on each decision file in its `Read`, plus that file's `Owner:` lines, and a `Fix now` direction from its task block. NEVER restate, summarise or paraphrase an owner's answer in a subagent's `Context`.
 - **Plan:** `docs/plans/{YYYYMM}/{FID}-plan.md`, in task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests per group (`bkit.workflows.tasks`). One group runs per Steps 7-9 pass. Only verify steps and **Decision Pause** tick tasks `[x]` (including accepted challenge tasks, owner or assumed).
@@ -96,7 +95,8 @@ $ARGUMENTS
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit decisions route`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit loops next` reads `build.verify`, `build.holistic` and `build.tests` allowances. `bkit counters max` reads the challenge allowance. Verify counts rounds per group, holistic counts fix rounds over the run, and tests counts test rounds. Exhausted fix-loop allowances enter **Decision Pause**. With `ask` = false or headless, `bkit decisions apply --by=headless` takes recommendations there.
+  Hard blockers go to **Failure Path** headless. An owner answer grants only its loop another allowance without resetting counts.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -105,6 +105,15 @@ $ARGUMENTS
 
 ---
 
+## Loop output
+
+- For routing checks, fixes and remediation resume reads, hold `gateVerdict` as `GATE_VERDICT`, `loosened` as `VERIFY_LOOSENED`, `scope` as `SCOPE`, `repeatLine` as `REPEAT_LINE` and `gateCommand` as `GATE_COMMAND`.
+- For routing checks and fixes, also hold `next` as `LOOP_NEXT`. Resume-only reads do not route.
+
+For a routed loop pause, before numbering pause questions, hold the routing output's `pauseQuestion` as `PAUSE_QUESTION`, `pauseLoop` as `PAUSE_LOOP`, `pauseStep` as `PAUSE_STEP`, `pausePoint` as `PAUSE_POINT`, `pauseMax` as `PAUSE_MAX` and `pauseAttempt` as `PAUSE_ATTEMPT`.
+
+**If** `pauseLoop` = null **or** `LOOP_NEXT` = continue → clear `PAUSE_LOOP`.
+
 ## Helper fallback accounting
 
 **If** the host provides a fallback budget:
@@ -126,9 +135,9 @@ Steps 7-14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug
 Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`.
 Drop `--next-step` when `NEXT_STEP` is not held.
 
-1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
+1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
-   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
+   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
    - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager.
@@ -224,7 +233,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item naming the finding's id, location and command, with options `Run check`, `Skip check` and `Stop`.
    - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH` / `CRITICAL` finding titled `Task {N} {id} [{location}]`, listing its checks, results and unknowns, with options `Try again` and `Stop` and no `Accept`.
 
-   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
+   `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` when the base check ran. A loop pause adds `--file="{STATUS}" --loop={PAUSE_LOOP} --attempt={PAUSE_ATTEMPT} --max={PAUSE_MAX}`, plus `--group={GROUP}` for verify. Otherwise it is empty.
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
@@ -348,9 +357,9 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    "{BKIT}" steps finish --workflow=build --step=build-decision --file="{STATUS}" --attempt-of=build-decision:next --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-<attempt>.md" --field=route={DECISION_ROUTE} --number={PAUSE_STEP} --post --title="Decision Pause" --comment-body --message="chore({FID}): decision <attempt>"
    ```
 
-   Go to Step `ROUTE_NUMBER` at sub-step `ROUTE_SUB_STEP`. Only a gate re-run keeps its earlier verdict:
-   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 7.
-   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 4.
+   Clear `PAUSE_LOOP` before following the printed route:
+   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then Step 8 sub-step 7.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
 7. **If** `PAUSE_ASK` = true → record the wait (step 4 `owner-pause` block). **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
@@ -725,7 +734,6 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **If** exit 3 → the repo declares no `bkit:test:file` script; test-first is not enforced → step 7.
    - **If** exit 1 **and** `WRITE_RETRIED` is not held for `GROUP` → a planned test passes, is absent from its report, fails lint or is missing: `WRITE_RETRIED` = `GROUP`, `RED_REPORT` = `docs/plans/{YYYYMM}/logs/{FID}/build-tests-red-{GROUP}-{RED_ATTEMPT}.md` → step 3.
    - **If** exit 1 → the gaps stand and the run goes on; `tests green` lists each as `unproven`, and the owner answers them once, at Step 15 → step 7.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 7. **Subagent:** Invoke `/bkit-build-plan-tasks` using `subagent` tool:
    Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
@@ -777,9 +785,8 @@ Run § Pending takeovers first.
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --group={GROUP} --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
    ```
    Route — first match wins:
-   - **If** exit 81 → end turn, re-run this block.
-   - **If** exit >= 2 → **Failure Path**.
-   - **Else** → continue.
+   - **If** exit 0 **or** 1 → continue.
+   - **Else** → **Failure Path**.
 3. Cut the group's own diff, from the commit it started at:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
@@ -806,8 +813,8 @@ Run § Pending takeovers first.
      - **If** `CONVERT_RETRY` is not held **and** exit 1 with `matrix` or `supersession` problems → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
      - **If** exit non-zero → **Failure Path**.
      - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 7.
-     - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
-   - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
+     - **Else** → sub-step 9.
+   - **Else** → sub-step 9.
 7. Test group files changed since the latest passing gate or fix run, falling back to `GROUP_BASE`. **If** `GROUP_BASE` is not held → derive it:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
@@ -818,7 +825,6 @@ Run § Pending takeovers first.
    ```
    Route:
    - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 8.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 8. Finish:
    ```bash
@@ -826,22 +832,16 @@ Run § Pending takeovers first.
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-group-gate-{GROUP}:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-group-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify:current --group={GROUP} "$@" --number=8 --post --title="Group Gate" --message="chore({FID}): group-gate group {GROUP} attempt <attempt>"
    ```
-9. **If** `VERIFY_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 7 without asking, which briefs the next group or goes to Step 10 when none is open.
-10. **If** `VERIFY_VERDICT` = CONCERNS **or** `VERIFY_VERDICT` = FAIL **or** `GATE_VERDICT` = FAIL → route on the group's verify rounds:
-    ```bash
-    "{BKIT}" counters route --name=VERIFY_ATTEMPT --of=build-plan-verify:current --file="{STATUS}" --workflow=build --group={GROUP} --point=build.verify --continue=within-limit --exceeded=failure-path
-    ```
-    Hold `value` as `VERIFY_ROUNDS` and `max` as `PAUSE_MAX`.
-    Set `PAUSE_STEP` = 8 and `PAUSE_POINT` = `build.verify`.
-    **If** either exit 1 **or** `VERIFY_ROUNDS` = `PAUSE_MAX` → `PAUSE_LOOP` = `verify`, so the pause also asks whether to try another round.
-    Route — first match wins:
-    - **If** exit 1 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.verify.maxAttempts` is used up.
-    - **If** exit 0 **and** `VERIFY_VERDICT` = FAIL **and** either `VERIFY_FIXABLE` = false **or** `VERIFY_ROUNDS` = `PAUSE_MAX` → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause**.
-    - **If** exit 0 **and** `VERIFY_VERDICT` = FAIL → Step 9, for a round that fixes only the fixable gaps.
-    - **If** exit 0 **and** `VERIFY_ROUNDS` < `PAUSE_MAX` → Step 9. Fixable gaps and group-gate failures are always fixed, never asked.
-    - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left.
-    - **Else** → **Failure Path**.
-11. **Else** → **Failure Path**.
+9. Route the recorded round:
+   ```bash
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=verify --group={GROUP} --outbox="{OUTBOX}" --bkit="{BKIT}"
+   ```
+   Hold the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 7 without asking.
+   - **If** `LOOP_NEXT` = fix → set `LOOP` = verify → Step 9.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
+   - **Else** → **Failure Path**.
 
 ### 🔒 Gate 8 — Plan Verify
 
@@ -859,29 +859,18 @@ Run § Pending takeovers first.
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-**Run only if** Step 8 sub-step 10 **or** the **Decision Pause** routed here.
+**Run only if** Step 8 sub-step 9 or Step 10 sub-step 6 **or** the **Decision Pause** routed here.
 
-1. Read status.jsonl for repeated failing tests:
+1. Restore the remediation inputs:
+   - Restore unheld `LOOP` from `status resume`'s `step`: holistic for `build-plan-gaps-remediate-holistic`, otherwise verify.
+   - For verify, `{GROUP_FLAG}` = `--group={GROUP}`. For holistic, it is empty.
    ```bash
-   "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-gaps-remediate --group={GROUP}
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop={LOOP} {GROUP_FLAG} --outbox="{OUTBOX}" --bkit="{BKIT}"
    ```
-   Hold `repeatTests` as `REPEAT_TESTS`.
-   - **If** `VERIFY_VERDICT` is not held (resumed into this step) → read group `{GROUP}`'s last verify round back, one block at a time:
-     ```bash
-     "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-plan-verify --group={GROUP} --position=current
-     ```
-     Hold `value` as `VERIFY_ATTEMPT`.
-     ```bash
-     "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-verify --group={GROUP} --require=verdict
-     ```
-     Hold `verdict` as `VERIFY_VERDICT`. Read the `Loosened:` line of `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`'s header and hold its value as `VERIFY_LOOSENED`.
-     - **If** `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` does not exist → `GATE_VERDICT` = SKIPPED.
-     - **Else** → read the group gate's verdict:
-       ```bash
-       "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-group-gate --group={GROUP} --require=verdict
-       ```
-       Hold `verdict` as `GATE_VERDICT`.
-2. **If** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
+   - For verify, hold `attempt` as `VERIFY_ATTEMPT`.
+   - For holistic, hold `attempt` as `HOLISTIC_ATTEMPT`.
+   - Hold the remediation fields per § Loop output without routing this resume-only read.
+2. **If** `LOOP` = verify **and** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
    1. **Subagent:** Invoke `/bkit-build-plan-tests` using `subagent` tool:
       Context: You are a subagent in the Build phase. Restore these tests of group `{GROUP}`, which verify logged `test-loosened`: `{VERIFY_LOOSENED}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
       Read: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
@@ -901,39 +890,39 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
       ```
    4. Route — first match wins:
       - **If** exit 0, 1 or 3 → re-run Step 8: the next verify round judges the restored diff, and a test the restore left unproven waits for Step 15 like any other.
-      - **If** exit 81 → end turn, re-run this block.
       - **Else** → **Failure Path**.
-3. **If** `GROUP_BASE` is not held (a Decision Pause re-run or a resume) → re-derive it first:
-   ```bash
-   "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
-   ```
-   Hold `parentSha` as `GROUP_BASE`. **If** `GROUP_BASE` = null → **Failure Path**.
-   **Subagent:** Invoke `/bkit-build-plan-gaps-remediate` using `subagent` tool:
-   Context: Build phase. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Group gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP}-fix --attempt={VERIFY_ATTEMPT}`. **If** `VERIFY_VERDICT` = FAIL → add `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-   Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
+3. **Subagent:** Invoke `/bkit-build-plan-gaps-remediate` using `subagent` tool:
+   Context: Build phase. For verify, Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. For holistic, `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. Include nonempty `{REPEAT_LINE}` and `Scope`: `{SCOPE}`. With `GATE_VERDICT` = FAIL, supply `{GATE_COMMAND}` as `Group gate` for verify or `Holistic gate` for holistic. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
+   For verify:
+   Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`.
+   For holistic:
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`.
    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
    Update: Source files.
+   For verify:
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`.
-4. Finish:
+   For holistic:
+   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
+4. Finish for verify:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate --file="{STATUS}" --attempt-of=build-plan-verify:current --group={GROUP} --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-<attempt>-log.md" --number=9 --post --title="Plan Gaps Remediate" --message="chore({FID}): plan-gaps-remediate group {GROUP} attempt <attempt>"
    ```
+   For holistic:
+   ```bash
+   "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=9 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
+   ```
    **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-   Hold `fields.Fixed` as `VERIFY_FIXED`. `verdict` goes only on the row; Step 8 judges the fixes. A later PASS verify of this group resolves a gaps-fix FAIL in the summary; separate warnings stay concerns.
-5. Check that the attempt changed source files or the plan:
+   The verdict stays on the row. The next verification judges the fixes; a later PASS resolves a gaps-fix FAIL while separate warnings stay concerns.
+5. Route the completed fix:
    ```bash
-   cd "{WORKTREE_PATH}" || exit 2
-   R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null || R=$?
-   if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop={LOOP} {GROUP_FLAG} --outbox="{OUTBOX}" --bkit="{BKIT}"
    ```
-   Exit 1 means neither changed.
-   Route — first match wins:
-   - **If** exit >= 2 → **Failure Path**.
-   - **If** exit 1 **or** `VERIFY_FIXED` = 0:
-     - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`.
-     - Go to **Decision Pause**.
-   - **Else** → re-run Step 8.
+   Hold the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 8 for verify, Step 7 for holistic.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
+   - **Else** → **Failure Path**.
 
 ### 🔒 Gate 9 — Plan Gaps Remediate
 
@@ -968,17 +957,12 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" steps finish --workflow=build --step=build-plan-verify-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:next --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-<attempt>.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --number=10 --post --title="Plan Verify Holistic" --message="chore({FID}): plan-verify-holistic attempt <attempt>"
    ```
    Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`.
-4. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
-   ```bash
-   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-plan-verify-holistic --position=current
-   ```
-   Hold `value` as `HOLISTIC_ATTEMPT`. The gate writes the trimmed log to the artifact:
+4. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base:
    ```bash
    "{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log" --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md" --fid={FID} --file="{STATUS}" --workflow=build --step=build-holistic-gate --attempt={HOLISTIC_ATTEMPT}
    ```
    Route:
    - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 5.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 5. Finish:
    ```bash
@@ -986,63 +970,16 @@ This step checks the whole feature against the plan after the last group, and ag
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-holistic-gate:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-holistic-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify-holistic:current "$@" --number=10 --post --title="Holistic Gate" --message="chore({FID}): holistic-gate attempt <attempt>"
    ```
-6. Route — first match wins:
-   - **If** `GATE_VERDICT` = FAIL → sub-step 7, for a round that fixes the gate.
-   - **If** `HOLISTIC_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 11.
-   - **If** `HOLISTIC_VERDICT` = CONCERNS **and** `HOLISTIC_FAILURES` = 0 **and** `GATE_VERDICT` != FAIL → Step 11. No gap is open: the report's concern is a group count, which the summary lists.
-   - **If** `HOLISTIC_VERDICT` = CONCERNS **or** `HOLISTIC_VERDICT` = FAIL → sub-step 7.
-   - **Else** → **Failure Path**.
-7. Route on the holistic fix rounds of this run:
+6. Route the recorded round:
    ```bash
-   "{BKIT}" counters route --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --file="{STATUS}" --workflow=build --point=build.holistic --continue=within-limit --exceeded=failure-path
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=holistic --outbox="{OUTBOX}" --bkit="{BKIT}"
    ```
-   Hold `value` as `HOLISTIC_ROUNDS` and `max` as `PAUSE_MAX`.
-   Set `PAUSE_STEP` = 10 and `PAUSE_POINT` = `build.holistic`.
-   **If** exit 1 → `PAUSE_LOOP` = `holistic`, so the pause also asks whether to try another round.
-   Route — first match wins:
-   - **If** exit 1 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.holistic.maxAttempts` is used up.
-   - **If** exit 0 **and** `GATE_VERDICT` != FAIL **and** `HOLISTIC_FIXABLE` = false → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause**.
-   - **If** exit 0 → sub-step 8, for a round that fixes the fixable gaps and the gate. Gate failures are always fixed, never asked.
+   Hold the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 11.
+   - **If** `LOOP_NEXT` = fix → set `LOOP` = holistic → Step 9.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
    - **Else** → **Failure Path**.
-8. **Run only if** sub-step 7 **or** the **Decision Pause** routed here. Read status.jsonl for repeated failing tests:
-   ```bash
-   "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-gaps-remediate-holistic
-   ```
-   Hold `repeatTests` as `REPEAT_TESTS`.
-   - **If** `HOLISTIC_ATTEMPT` is not held (resumed into this sub-step) → read the last holistic round's attempt back with sub-step 4's `counters derive` block.
-   - **If** `GATE_VERDICT` is not held (resumed into this sub-step) → read the holistic gate's verdict back:
-     - **If** `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` does not exist → `GATE_VERDICT` = SKIPPED.
-     - **Else** → read the holistic gate's verdict:
-       ```bash
-       "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-holistic-gate --require=verdict
-       ```
-       Hold `verdict` as `GATE_VERDICT`.
-9. **Subagent:** Invoke `/bkit-build-plan-gaps-remediate` using `subagent` tool:
-   Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-   With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
-   Update: Source files.
-   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
-10. Finish:
-    ```bash
-    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
-    ```
-    **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-    Hold `fields.Fixed` as `HOLISTIC_FIXED`. `verdict` goes only on the row; sub-step 1 judges the fixes. A later PASS holistic verify resolves a gaps-fix FAIL in the summary.
-11. Check that the attempt changed source files or the plan:
-    ```bash
-    cd "{WORKTREE_PATH}" || exit 2
-    R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null || R=$?
-    if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
-    ```
-    Exit 1 means neither changed.
-    Route — first match wins:
-    - **If** exit >= 2 → **Failure Path**.
-    - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
-      - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`.
-      - Go to **Decision Pause**.
-    - **Else** → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
 
 ### 🔒 Gate 10 — Plan Verify Holistic
 
@@ -1051,8 +988,7 @@ This step checks the whole feature against the plan after the last group, and ag
 - [ ] Holistic gate run and recorded on every round
 - [ ] Step 11 reached only with no red holistic gate
 - [ ] Holistic gaps and gate failures routed: fixed in a holistic round, or asked at the **Decision Pause**
-- [ ] Holistic fix invoked (`@bkit-build-plan-gaps-remediate`, holistic, no inline work), or no round run
-- [ ] No-progress holistic round routed
+- [ ] Holistic remediation routed to shared Step 9
 
 ---
 
@@ -1126,7 +1062,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
        "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-challenge --position=current
        ```
      - For each `CHALLENGE_VALIDATE` item, writing no files:
-       - **If** the check risks harm → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
+       - **If** the check risks harm → clear `PAUSE_LOOP` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
        - **If** `CHECK_HARM` was answered `Skip check` → record `unsettled` with `--basis=read`.
        - **Else** → run `bkit:test:file` or a timed read-only command.
        - **If** the check is locked, times out or is refused → record `unsettled` with `--basis=read`.
@@ -1136,7 +1072,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
          ```
      - Set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` and loop to sub-step 5.
    - **If** `MERGE_ROUTE` = `none` → Step 12.
-   - **If** `MERGE_ROUTE` = `pause` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE` → **Decision Pause**.
+   - **If** `MERGE_ROUTE` = `pause` → clear `PAUSE_LOOP` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE` → **Decision Pause**.
    - **If** `MERGE_ROUTE` = `fix`:
      - **If** `CHALLENGE_ROUND` = `CHALLENGE_MAX` already → `CHALLENGE_DONE` = true.
      - **Else** → `CHALLENGE_ROUND` = `CHALLENGE_ROUND` + 1.
@@ -1171,29 +1107,20 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Decide `TEST_VERDICT`:
    - **If** exit 0 → `TEST_VERDICT` = PASS.
    - **If** exit 1 → `TEST_VERDICT` = FAIL.
-   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 3. Finish — `{FAILURES_FLAG}` = `--failures={TEST_FAILURES}`, empty when `TEST_FAILURES` = null (count unknown):
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-run-tests --file="{STATUS}" --verdict={TEST_VERDICT} {FAILURES_FLAG} --scope="{TEST_SCOPE}" --attempt=next --derived-artifact="docs/plans/{YYYYMM}/logs/{FID}/run-tests-<attempt>.md" --clamp-log="build-run-tests:<attempt>" --number=12 --post --title="Run Tests" --message="chore({FID}): run-tests attempt <attempt>"
    ```
-4. Route:
-   - **If** `TEST_VERDICT` = PASS → Step 15.
-   - **If** `TEST_VERDICT` = FAIL → route on the test rounds:
-     ```bash
-     "{BKIT}" counters route --name=TEST_ATTEMPT --of=build-run-tests:current --file="{STATUS}" --workflow=build --point=build.tests --continue=progress-check --exceeded=failure-path
-     ```
-     Hold `value` as `TEST_ROUNDS` and `max` as `PAUSE_MAX`.
-     Route:
-     - **If** either exit 1 **or** `TEST_ROUNDS` = `PAUSE_MAX` → `PAUSE_STEP` = 12, `PAUSE_POINT` = `build.tests`, `PAUSE_QUESTION` = `TESTS_LOOP` → **Decision Pause** — `build.tests.maxAttempts` is used up.
-     - **If** exit 0 → read the loop's progress.
-       ```bash
-       "{BKIT}" counters progress --file="{STATUS}" --workflow=build --check=build-run-tests --fix=build-failure-remediate
-       ```
-       **If** exit non-zero → **Failure Path**. Hold `trend` as `TEST_TREND`.
-       - **If** `TEST_TREND` = `stuck` **or** `worse` → `PAUSE_STEP` = 12, `PAUSE_POINT` = `build.tests`, `PAUSE_QUESTION` = `TESTS_LOOP` → **Decision Pause**.
-       - **Else** → Step 13; a failed test round whose trend is not `stuck` or `worse` (`closing`, `unknown`) is always fixed, never asked.
-     - **Else** → **Failure Path**.
+4. Route the recorded round:
+   ```bash
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=tests
+   ```
+   Hold `attempt` as `TEST_ATTEMPT` and the routing output per § Loop output.
+   Route on `LOOP_NEXT`:
+   - **If** `LOOP_NEXT` = continue → Step 15.
+   - **If** `LOOP_NEXT` = fix → Step 13.
+   - **If** `LOOP_NEXT` = pause → **Decision Pause**.
    - **Else** → **Failure Path**.
 
 ### 🔒 Gate 12 — Run Tests
@@ -1211,17 +1138,13 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** Step 12 tests FAIL.
 
-1. Read status.jsonl for repeated failing tests:
+1. Restore the test round:
    ```bash
-   "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-failure-diagnose
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=tests
    ```
-   Hold `repeatTests` as `REPEAT_TESTS`. **If** `TEST_ATTEMPT` is not held (resumed into this step) → read the test round back:
-   ```bash
-   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=current
-   ```
-   Hold `value` as `TEST_ATTEMPT`.
+   Hold `attempt` as `TEST_ATTEMPT` and `repeatLine` as `REPEAT_LINE`. This resume-only read does not route.
 2. **Subagent:** Invoke `/bkit-debug-failure-diagnose` using `subagent` tool:
-   Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+   Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. Include nonempty `{REPEAT_LINE}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-failure-remediate-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-{TEST_ATTEMPT}.md`.
 3. Finish:
@@ -1242,11 +1165,11 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
 **Run only if** Step 12 tests FAIL.
 
-1. **If** `TEST_ATTEMPT` is not held (resumed into this step) → read the test round back:
+1. Restore the test round:
    ```bash
-   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=current
+   "{BKIT}" loops next --file="{STATUS}" --workflow=build --loop=tests
    ```
-   Hold `value` as `TEST_ATTEMPT`.
+   Hold `attempt` as `TEST_ATTEMPT`. This resume-only read does not route.
 2. Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
 3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` entries when `Breaking Changes confirmed` is ticked and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
 4. **Subagent:** Invoke `/bkit-debug-failure-remediate` using `subagent` tool:
@@ -1276,18 +1199,17 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
    Route — first match wins:
-   - **If** exit 81 → end turn, re-run this block.
-   - **If** exit >= 2 → **Failure Path**.
-   - **Else** → continue.
+   - **If** exit 0 **or** 1 → continue.
+   - **Else** → **Failure Path**.
      Hold `unproven` as `UNPROVEN_TESTS`.
      Route:
-   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
+   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → clear `PAUSE_LOOP` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
    - **Else** → check unsettled `HIGH` / `CRITICAL` challenge findings:
      ```bash
      "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md"
      ```
      **If** exit non-zero → **Failure Path**. Hold `unsettledHigh` as `UNSETTLED_HIGH`.
-     - **If** `UNSETTLED_HIGH` is not empty **and** no open `Question: UNSETTLED` pause or one after the latest `build-challenge` row exists → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED` → **Decision Pause**.
+     - **If** `UNSETTLED_HIGH` is not empty **and** no open `Question: UNSETTLED` pause or one after the latest `build-challenge` row exists → clear `PAUSE_LOOP` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED` → **Decision Pause**.
      - **Else** → sub-step 2.
 2. Write `build-summary.md` from this run's status rows and the plan's tasks:
    ```bash
@@ -1315,7 +1237,6 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" branches push --mode=feature --set-upstream
    ```
 5. Route:
-   - **If** exit 81 → end turn, re-run this block.
    - **If** `SUMMARY_VERDICT` = PASS **or** CONCERNS → Step 16.
    - **Else** → **Failure Path**.
 
@@ -1418,7 +1339,6 @@ Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    ```
 
    Route:
-   - **If** exit 81 → end turn, re-run this block.
    - **If** exit 0 → continue with the next instruction.
    - **Else** → **Failure Path**.
 
diff --git a/DETAILS.md b/DETAILS.md
index a55e84416..044bf7658 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>369 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2764 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2768 symbols · 66 files"]
     n_bkit_core_engine_install["install<br/>527 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -357,7 +357,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|639| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|641| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|528| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|207| n_bkit_core_engine_shared
diff --git a/dist/commands/registry.js b/dist/commands/registry.js
index 9cf90630a..dd3d4e38d 100644
--- a/dist/commands/registry.js
+++ b/dist/commands/registry.js
@@ -18,6 +18,7 @@ import { guardCommand } from "./workflow/guard.js";
 import { issuesCommand } from "./workflow/issues.js";
 import { ledgersCommand } from "./workflow/ledgers.js";
 import { locksCommand } from "./workflow/locks.js";
+import { loopsCommand } from "./workflow/loops.js";
 import { plansCommand } from "./workflow/plans.js";
 import { prsCommand } from "./workflow/prs.js";
 import { repoCommand } from "./workflow/repo.js";
@@ -35,6 +36,7 @@ import { worktreesCommand } from "./workflow/worktrees.js";
 export const COMMANDS = [
     statusCommand,
     countersCommand,
+    loopsCommand,
     stepsCommand,
     tasksCommand,
     runtimeCommand,
diff --git a/dist/commands/workflow/counters.js b/dist/commands/workflow/counters.js
index 4f4fa4eb5..22d7b7ecc 100644
--- a/dist/commands/workflow/counters.js
+++ b/dist/commands/workflow/counters.js
@@ -13,7 +13,7 @@ import * as path from "node:path";
 import { activeDoneSteps, activeDoneStepsSinceClean, activeRunStatusRows, allRunsDoneSteps, appendLine, cleanRound, CORRECTION_CANDIDATE_ROW, managerUnstickEpisodes, runNumber, statusTimestamp, } from "../../ledgers/status.js";
 import { ASK_POINTS, ESCALATE_WORKFLOWS, readBkitConfig, readEscalateSetting, } from "../../shared/settings.js";
 import { oneLine } from "../../shared/text.js";
-import { LOOPS } from "./loops.js";
+import { LOOPS } from "./loop-defs.js";
 import { checkoutOf, decisionHeader, parseDecisionItems, SOURCE_PATHS, supersededDecisionNumber, } from "./open-decision.js";
 import { headlessRun } from "./runtime.js";
 import { CommandError, EXIT, git, runGit, wholeNumber, } from "../lib.js";
@@ -649,7 +649,7 @@ function pointLimit(ctx) {
         allRuns: ctx.flags.allRuns === true,
     });
 }
-function limitOf(o) {
+export function limitOf(o) {
     const { point, run } = o;
     const frozen = run ? frozenAskSetting(run.file, run.workflow, point) : undefined;
     const setting = frozen ?? askSetting(o.cwd, point);
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index f9a642dae..abf27681f 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -36,7 +36,7 @@ import { readJsonFile, readTextFile } from "../../shared/json.js";
 import { CommandError, EXIT, git } from "../lib.js";
 import { askPoint, askSetting, frozenAskSetting, grantCount, grantLoopAllowance, loopProgress, } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
-import { LOOPS, loopGateStep } from "./loops.js";
+import { LOOPS, loopGateStep } from "./loop-defs.js";
 import { checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, readRunPlan, routeProblem, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, } from "./open-decision.js";
 import { classifyAt, headlessRun } from "./runtime.js";
 import { positiveInt, readRuns, str } from "./status.js";
@@ -1629,8 +1629,6 @@ export const decisionsCommand = {
                     if (target !== "build-plan-tasks")
                         subStep = rerun.rerunFrom === "verify" ? 7 : rerun.rerunFrom === "holistic" ? 4 : 1;
                 }
-                else if (target === "build-plan-gaps-remediate-holistic")
-                    subStep = 8;
                 if (target === undefined)
                     return refuse(`no step follows route ${route} from a ${from || "headerless"} pause`);
                 let granted = false;
diff --git a/dist/commands/workflow/loop-defs.js b/dist/commands/workflow/loop-defs.js
new file mode 100644
index 000000000..430da6f5c
--- /dev/null
+++ b/dist/commands/workflow/loop-defs.js
@@ -0,0 +1,85 @@
+// The build fix loops, and the step whose test-run rows judge each fix round.
+export const LOOPS = {
+    verify: {
+        workflow: "build",
+        title: "Verify",
+        check: "build-plan-verify",
+        fix: "build-plan-gaps-remediate",
+        point: "verify",
+        gate: "build-group-gate",
+        gateTitle: "Group gate",
+        grouped: true,
+    },
+    // The whole-feature check reopens after each clean round, so its loop starts there. Its allowance is `build.holistic`.
+    holistic: {
+        workflow: "build",
+        title: "Holistic verify",
+        check: "build-plan-verify-holistic",
+        fix: "build-plan-gaps-remediate-holistic",
+        point: "holistic",
+        sinceClean: true,
+        gate: "build-holistic-gate",
+        gateTitle: "Holistic gate",
+    },
+    tests: {
+        workflow: "build",
+        title: "Tests",
+        check: "build-run-tests",
+        fix: "build-failure-diagnose",
+        point: "tests",
+    },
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
+};
+export const buildLoops = () => Object.values(LOOPS).filter((l) => l.workflow === "build");
+/** Fix steps outside the build loops, and the test step each one's rounds are judged by. */
+export const OTHER_FIX_TESTS = {
+    "debug-failure-diagnose": "debug-run-tests",
+};
+/**
+ * The test-run step a loop's gate writes: the gate, with `-{group}` appended for a grouped
+ * loop. Undefined for a loop with no gate, or a grouped loop given no group.
+ */
+export function loopGateStep(loop, group) {
+    if (loop.gate === undefined)
+        return undefined;
+    if (loop.grouped !== true)
+        return loop.gate;
+    return group === undefined ? undefined : `${loop.gate}-${group}`;
+}
+/**
+ * The step whose test-run rows show what a fix step's rounds left failing: the loop's gate
+ * (with the group for a grouped loop), else its check; `debug-failure-diagnose` gives
+ * `debug-run-tests`. Undefined for any other step, or a grouped loop given no group.
+ */
+export function fixTestStep(fix, group) {
+    const other = OTHER_FIX_TESTS[fix];
+    if (other !== undefined)
+        return other;
+    const loop = buildLoops().find((l) => l.fix === fix);
+    if (loop === undefined)
+        return undefined;
+    return loop.gate === undefined ? loop.check : loopGateStep(loop, group);
+}
+/**
+ * The check step whose current attempt a fix step's round follows, for a loop whose gate
+ * does not run on every round: the gate's newest row can belong to an older attempt.
+ * Undefined for a loop with no gate, whose test step is the check itself.
+ */
+export function gatedCheckStep(fix) {
+    const loop = buildLoops().find((l) => l.fix === fix);
+    return loop?.gate === undefined ? undefined : loop.check;
+}
diff --git a/dist/commands/workflow/loops.js b/dist/commands/workflow/loops.js
index f29c864e8..2a2cda0ca 100644
--- a/dist/commands/workflow/loops.js
+++ b/dist/commands/workflow/loops.js
@@ -1,86 +1,227 @@
-// The build fix loops, and the step whose test-run rows judge each fix round.
-// Kept apart from decisions.ts and status.ts so both can import it without an import cycle.
-export const LOOPS = {
-    verify: {
-        workflow: "build",
-        title: "Verify",
-        check: "build-plan-verify",
-        fix: "build-plan-gaps-remediate",
-        point: "verify",
-        gate: "build-group-gate",
-        gateTitle: "Group gate",
-        grouped: true,
+import * as fs from "node:fs";
+import * as path from "node:path";
+import { CommandError, EXIT, runGit } from "../lib.js";
+import { repeatTests } from "../../ledgers/status.js";
+import { limitOf, loopProgress } from "./counters.js";
+import { LOOPS, loopGateStep } from "./loop-defs.js";
+import { checkoutOf, decisionHeader, gateRerunAtCounts, resolveGroupStartSha, runPlanPath, SOURCE_PATHS, } from "./open-decision.js";
+import { resolveBkitBinary } from "./repo.js";
+import { stepBase } from "./step-base.js";
+import { WORKFLOW_STEPS } from "./step-table.js";
+import { FILE_FLAG, GROUP_FLAG, readStatusRows, positiveInt } from "./status.js";
+export { LOOPS, buildLoops, OTHER_FIX_TESTS, loopGateStep, fixTestStep, gatedCheckStep, } from "./loop-defs.js";
+const quote = (value) => "'" + value.replaceAll("'", "'\\''") + "'";
+export const loopsCommand = {
+    noun: "loops",
+    summary: "Route the next build fix-loop round.",
+    verbs: {
+        next: {
+            summary: "Read persisted check and gate results and select the next action.",
+            use: "workflow",
+            flags: [
+                FILE_FLAG,
+                { name: "workflow", type: "string", help: "workflow name (build)" },
+                { name: "loop", type: "string", required: true, help: "verify, holistic, or tests" },
+                GROUP_FLAG,
+                { name: "outbox", type: "string", help: "private gate log directory" },
+                { name: "bkit", type: "string", help: "bkit executable for gate commands" },
+            ],
+            output: {
+                next: "continue, fix, pause, or failure",
+                attempt: "current check attempt",
+                gateVerdict: "PASS, FAIL, or SKIPPED",
+                loosened: "loosened-test evidence",
+                scope: "test scope",
+                repeatTests: "tests failing across rounds",
+                repeatLine: "repeated-test context",
+                gateCommand: "resolved gate command",
+                pauseQuestion: "pause question or null",
+                pauseLoop: "pause loop or null",
+                pauseStep: "pause origin step number",
+                pausePoint: "allowance point",
+                pauseMax: "allowance limit",
+                pauseAttempt: "current attempt",
+            },
+            exitCodes: { 3: "Status file is missing.", 4: "No check row exists." },
+            run: (ctx) => {
+                const workflow = String(ctx.flags.workflow ?? "build");
+                const name = String(ctx.flags.loop);
+                const loop = LOOPS[name];
+                if (workflow !== "build" || loop === undefined || loop.workflow !== "build")
+                    throw new CommandError(EXIT.USAGE, "expected a build loop: verify, holistic, or tests");
+                const group = positiveInt(ctx.flags.group, "group");
+                if ((loop.grouped === true) !== (group !== undefined))
+                    throw new CommandError(EXIT.USAGE, "only verify requires --group");
+                const file = path.resolve(ctx.cwd, String(ctx.flags.file));
+                const all = readStatusRows(file);
+                let start = -1;
+                all.forEach((r, index) => {
+                    if (r.type === "workflow-started" && r.workflow === workflow)
+                        start = index;
+                });
+                const rows = all.slice(start + 1).filter((r) => r.workflow === workflow);
+                const checks = rows.filter((r) => r.type === "step-done" &&
+                    r.step === loop.check &&
+                    (group === undefined || r.group === group));
+                const check = checks.at(-1);
+                if (check === undefined)
+                    throw new CommandError(4, "no check row for this loop");
+                const attempt = typeof check.attempt === "number" ? check.attempt : checks.length;
+                const root = checkoutOf(file, ctx.cwd);
+                const header = {};
+                for (const artifact of Array.isArray(check.artifacts) ? check.artifacts : []) {
+                    if (typeof artifact !== "string")
+                        continue;
+                    const target = path.resolve(root, artifact);
+                    if (fs.existsSync(target))
+                        Object.assign(header, decisionHeader(fs.readFileSync(target, "utf8")));
+                }
+                const gateStep = loopGateStep(loop, group);
+                const gate = gateStep === undefined
+                    ? undefined
+                    : rows
+                        .filter((r) => r.type === "test-run" && r.step === gateStep && r.attempt === attempt)
+                        .at(-1);
+                const gateVerdict = gate?.verdict ?? (name === "tests" ? check.verdict : "SKIPPED");
+                const repeats = repeatTests(all, workflow, gateStep ?? loop.check, attempt);
+                const repeatLine = repeats.length === 0 ? "" : "Repeated failing tests: " + repeats.join(", ");
+                const scope = name === "holistic" || (name === "verify" && check.verdict === "FAIL")
+                    ? "fixable only"
+                    : (check.scope ?? "all");
+                const limit = limitOf({
+                    cwd: root,
+                    point: name === "verify"
+                        ? "build.verify"
+                        : name === "holistic"
+                            ? "build.holistic"
+                            : "build.tests",
+                    run: { file, workflow },
+                    group,
+                    allRuns: false,
+                });
+                let gateCommand = "";
+                if (gateStep !== undefined) {
+                    if (ctx.flags.outbox === undefined && gateVerdict === "FAIL")
+                        throw new CommandError(EXIT.USAGE, "red gates require --outbox");
+                    const binary = String(ctx.flags.bkit ?? resolveBkitBinary(root));
+                    const baseRow = rows
+                        .filter((r) => r.type === "step-done" && r.step === "build-group-start" && r.group === group)
+                        .at(-1);
+                    const base = baseRow !== undefined && typeof baseRow.parentSha === "string"
+                        ? resolveGroupStartSha(file, baseRow, baseRow.parentSha)
+                        : "";
+                    gateCommand =
+                        quote(binary) +
+                            " tests run --gate=bkit:gate:static-unit --workflow=build" +
+                            " --step=" +
+                            gateStep +
+                            "-fix" +
+                            " --attempt=" +
+                            attempt +
+                            " --file=" +
+                            quote(file) +
+                            " --log=" +
+                            quote(path.join(String(ctx.flags.outbox ?? ""), `${gateStep}-${attempt}-fix.log`)) +
+                            " --changed-since=" +
+                            quote(name === "holistic" || base === "" ? "feature-base" : base) +
+                            " --since-pass-of=" +
+                            quote(`${gateStep},${gateStep}-fix`);
+                }
+                let next;
+                const checkIndex = rows.indexOf(check);
+                const last = rows.filter((r) => r.type === "step-done").at(-1);
+                const postFix = name !== "tests" && last?.step === loop.fix && rows.indexOf(last) > checkIndex;
+                const gateRerun = gate !== undefined &&
+                    rows.slice(checkIndex + 1, rows.indexOf(gate)).some((r) => r.type === "step-done" &&
+                        r.step === "build-decision" &&
+                        (r.route === name || r.route === "retry") &&
+                        Array.isArray(r.artifacts) &&
+                        r.artifacts.some((artifact) => {
+                            if (typeof artifact !== "string")
+                                return false;
+                            const read = (rel) => {
+                                const target = path.resolve(root, rel);
+                                return fs.existsSync(target) ? fs.readFileSync(target, "utf8") : null;
+                            };
+                            const text = read(artifact);
+                            if (text === null || decisionHeader(text).From !== name)
+                                return false;
+                            return (gateRerunAtCounts(read, artifact).gateRerun ||
+                                rows
+                                    .slice(checkIndex + 1, rows.indexOf(r))
+                                    .some((event) => event.type === "decision-answer" &&
+                                    event.file === artifact &&
+                                    event.by === "rerun" &&
+                                    event.q === 1));
+                        }));
+                const known = ["PASS", "CONCERNS", "FAIL"].includes(String(check.verdict));
+                const clean = (check.verdict === "PASS" || (check.verdict === "CONCERNS" && check.failures === 0)) &&
+                    gateVerdict !== "FAIL";
+                const progress = loopProgress(file, root, workflow, loop.check, loop.fix, group, loop.sinceClean === true, loop.gate);
+                const used = name === "holistic"
+                    ? rows.filter((r) => r.type === "step-done" && r.step === loop.fix && rows.indexOf(r) < checkIndex).length + 1
+                    : attempt;
+                const exhausted = name === "holistic" ? used > limit.max : used >= limit.max;
+                if (!known)
+                    next = "failure";
+                else if (gateRerun && gateVerdict === "PASS")
+                    next = "continue";
+                else if (gateRerun)
+                    next = exhausted ? "pause" : "fix";
+                else if (postFix) {
+                    const base = typeof last.parentSha === "string"
+                        ? last.parentSha
+                        : stepBase({ cwd: root, file, step: loop.fix });
+                    if (base === null)
+                        throw new CommandError(EXIT.USAGE, "cannot resolve fix baseline");
+                    const source = runGit(root, ["diff", "--name-only", base, "--", ...SOURCE_PATHS]);
+                    const plan = runGit(root, ["diff", "--name-only", base, "--", runPlanPath(file)]);
+                    if (!source.ok || !plan.ok)
+                        throw new CommandError(EXIT.USAGE, "post-fix git diff failed");
+                    let fixed;
+                    for (const artifact of Array.isArray(last.artifacts) ? last.artifacts : []) {
+                        if (typeof artifact !== "string")
+                            continue;
+                        const target = path.resolve(root, artifact);
+                        if (fs.existsSync(target))
+                            fixed = decisionHeader(fs.readFileSync(target, "utf8")).Fixed;
+                    }
+                    next =
+                        fixed !== "0" && (source.stdout.trim() !== "" || plan.stdout.trim() !== "")
+                            ? "continue"
+                            : "pause";
+                }
+                else if (clean)
+                    next = "continue";
+                else if (exhausted ||
+                    (header.Fixable === "false" && gateVerdict !== "FAIL") ||
+                    progress.recommend === "stop")
+                    next = "pause";
+                else
+                    next = "fix";
+                ctx.emit({
+                    next,
+                    attempt,
+                    gateVerdict,
+                    loosened: header.Loosened ?? "none",
+                    scope,
+                    repeatTests: repeats,
+                    repeatLine,
+                    gateCommand,
+                    pauseQuestion: next === "pause" ? (name === "tests" ? "TESTS_LOOP" : "VERIFY_GAPS") : null,
+                    pauseLoop: next === "pause" &&
+                        (gateVerdict === "FAIL" || (!postFix && (exhausted || name === "tests")))
+                        ? name
+                        : null,
+                    pauseStep: WORKFLOW_STEPS.build.find((s) => s.step === (postFix && name === "verify" ? loop.fix : loop.check))?.number ?? null,
+                    pausePoint: limit.point,
+                    pauseMax: limit.max,
+                    pauseAttempt: name === "holistic"
+                        ? rows.filter((r) => r.type === "step-done" && r.step === loop.fix).length
+                        : attempt,
+                });
+                return EXIT.OK;
+            },
+        },
     },
-    // The whole-feature check reopens after each clean round, so its loop starts there. Its allowance is `build.holistic`.
-    holistic: {
-        workflow: "build",
-        title: "Holistic verify",
-        check: "build-plan-verify-holistic",
-        fix: "build-plan-gaps-remediate-holistic",
-        point: "holistic",
-        sinceClean: true,
-        gate: "build-holistic-gate",
-        gateTitle: "Holistic gate",
-    },
-    tests: {
-        workflow: "build",
-        title: "Tests",
-        check: "build-run-tests",
-        fix: "build-failure-diagnose",
-        point: "tests",
-    },
-    // The debug loop questions have no decision file: `decisions counts --loop=fix|soak` composes them.
-    fix: {
-        workflow: "debug",
-        title: "Fix",
-        check: "debug-run-tests",
-        fix: "debug-failure-remediate",
-        point: "fix",
-    },
-    soak: {
-        workflow: "debug",
-        title: "Soak",
-        check: "debug-run-tests",
-        fix: "debug-failure-soak",
-        point: "soak",
-    },
-};
-const buildLoops = () => Object.values(LOOPS).filter((l) => l.workflow === "build");
-/** Fix steps outside the build loops, and the test step each one's rounds are judged by. */
-const OTHER_FIX_TESTS = {
-    "debug-failure-diagnose": "debug-run-tests",
 };
-/**
- * The test-run step a loop's gate writes: the gate, with `-{group}` appended for a grouped
- * loop. Undefined for a loop with no gate, or a grouped loop given no group.
- */
-export function loopGateStep(loop, group) {
-    if (loop.gate === undefined)
-        return undefined;
-    if (loop.grouped !== true)
-        return loop.gate;
-    return group === undefined ? undefined : `${loop.gate}-${group}`;
-}
-/**
- * The step whose test-run rows show what a fix step's rounds left failing: the loop's gate
- * (with the group for a grouped loop), else its check; `debug-failure-diagnose` gives
- * `debug-run-tests`. Undefined for any other step, or a grouped loop given no group.
- */
-export function fixTestStep(fix, group) {
-    const other = OTHER_FIX_TESTS[fix];
-    if (other !== undefined)
-        return other;
-    const loop = buildLoops().find((l) => l.fix === fix);
-    if (loop === undefined)
-        return undefined;
-    return loop.gate === undefined ? loop.check : loopGateStep(loop, group);
-}
-/**
- * The check step whose current attempt a fix step's round follows, for a loop whose gate
- * does not run on every round: the gate's newest row can belong to an older attempt.
- * Undefined for a loop with no gate, whose test step is the check itself.
- */
-export function gatedCheckStep(fix) {
-    const loop = buildLoops().find((l) => l.fix === fix);
-    return loop?.gate === undefined ? undefined : loop.check;
-}
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index d28ef9edb..5dae38027 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -1133,8 +1133,9 @@ function supersededPause(read, rel, abs, header) {
     if (!Number.isFinite(madeMs))
         return false;
     const made = Math.floor(madeMs / 1000) * 1000;
-    const pausedAttempt = /^[0-9]+$/.test(header["Verify attempt"] ?? "")
-        ? Number(header["Verify attempt"])
+    const attemptHeader = from === "verify" ? "Verify attempt" : "Holistic attempt";
+    const pausedAttempt = /^[0-9]+$/.test(header[attemptHeader] ?? "")
+        ? Number(header[attemptHeader])
         : null;
     const step = from === "verify" ? "build-plan-verify" : "build-plan-verify-holistic";
     return statusRowsBeside(read, rel).some((r) => r.type === "step-done" &&
@@ -1142,8 +1143,9 @@ function supersededPause(read, rel, abs, header) {
         r.step === step &&
         r.status === "DONE" &&
         (from === "holistic" || String(r.group) === header.Group) &&
-        Date.parse(String(r.at)) >= made &&
-        (pausedAttempt === null || Number(r.attempt) > pausedAttempt));
+        (pausedAttempt === null
+            ? Date.parse(String(r.at)) > made
+            : Date.parse(String(r.at)) >= made && Number(r.attempt) > pausedAttempt));
 }
 /**
  * The highest decision number among the run's pause files a later verification replaced
@@ -1215,6 +1217,7 @@ export function openDecision(logDir, tree, workflow, run, finished = []) {
             pauseStep: num("Pause step"),
             group: num("Group"),
             verifyAttempt: num("Verify attempt"),
+            holisticAttempt: num("Holistic attempt"),
             testAttempt: num("Test attempt"),
             plan: header.Plan ?? null,
             gate: header.Gate ?? null,
diff --git a/dist/commands/workflow/status.js b/dist/commands/workflow/status.js
index e7588cd16..49e87c1ad 100644
--- a/dist/commands/workflow/status.js
+++ b/dist/commands/workflow/status.js
@@ -10,8 +10,8 @@ import { readBkitConfig } from "../../shared/settings.js";
 import { activeCheckRows, checkoutRoot, deriveFindingStatuses, evaluateStaleRejectedChecks, reviewVerdict, snapshotFindings, } from "./review-findings.js";
 import { activeDoneSteps, validateCiSelection, ciSelectionIdentity, appendLine, DIRECTED_ROW_TYPES, directedRowProblems, ENGINE_ROW_TYPES, fold, lastRun, parseStatusLines, repeatTests, runNumber, runOrStepField, statusTimestamp, tsCompare, } from "../../ledgers/status.js";
 import { CommandError, EXIT, git, parseJson, resolveActiveRun, statusLocation, worktreeFingerprint, writeInvocation, } from "../lib.js";
-import { fixTestStep, gatedCheckStep } from "./loops.js";
-import { gateRerun, groupHandoverClosed, hasOpenTakeover, openDecision, readRunPlan, resolveGroupStartSha, sourceChangedSinceVerify, } from "./open-decision.js";
+import { fixTestStep, gatedCheckStep } from "./loop-defs.js";
+import { gateRerun, gateRerunAtCounts, groupHandoverClosed, hasOpenTakeover, openDecision, readRunPlan, resolveGroupStartSha, sourceChangedSinceVerify, } from "./open-decision.js";
 import { WORKFLOW_STEPS, isResumable, recoveryTarget, resumePoint, } from "./step-table.js";
 // ---------------------------------------------------------------------------
 // Shared with counters / steps
@@ -910,7 +910,7 @@ export const statusCommand = {
                     : openDecision(path.dirname(file), root, workflow, runNumber(runs, workflow), current.steps
                         .filter((s) => s.step === `${workflow}-decision`)
                         .flatMap((s) => s.artifacts));
-                const rerun = gateRerun(open, open === null
+                let rerun = gateRerun(open, open === null
                     ? ""
                     : (rel) => {
                         const abs = path.resolve(root, rel);
@@ -924,6 +924,36 @@ export const statusCommand = {
                 const recovery = workflow === "build" && resumed.active
                     ? verificationRecovery(runs, resumed, open, file, root)
                     : null;
+                if (recovery !== null)
+                    rerun = { gateRerun: false, rerunFrom: null };
+                else if (workflow === "build" && resumed.active && !rerun.gateRerun) {
+                    const rows = readStatusRows(file);
+                    const start = rows
+                        .map((r) => r.type === "workflow-started" && r.workflow === "build")
+                        .lastIndexOf(true);
+                    const active = rows.slice(start + 1);
+                    const answer = active
+                        .filter((r) => r.type === "decision-answer" && r.by === "rerun" && r.q === 1)
+                        .at(-1);
+                    if (answer !== undefined && typeof answer.file === "string") {
+                        const after = active.slice(active.indexOf(answer) + 1);
+                        const named = after.some((r) => r.type === "step-done" &&
+                            r.step === "build-decision" &&
+                            Array.isArray(r.artifacts) &&
+                            r.artifacts.includes(answer.file));
+                        const counts = active
+                            .filter((r) => r.type === "decision-counts" && r.file === answer.file)
+                            .at(-1);
+                        const answers = active
+                            .slice(counts === undefined ? 0 : active.indexOf(counts) + 1)
+                            .filter((r) => r.file === answer.file && r.type === "decision-answer");
+                        if (!named && counts !== undefined && answers.length === 1)
+                            rerun = gateRerunAtCounts((rel) => {
+                                const abs = path.resolve(root, rel);
+                                return fs.existsSync(abs) ? fs.readFileSync(abs, "utf8") : null;
+                            }, answer.file);
+                    }
+                }
                 let point = resumed;
                 if (recovery !== null)
                     point = at(openTakeover ? "build-plan-tasks" : recovery.target, {
diff --git a/dist/commands/workflow/step-table.js b/dist/commands/workflow/step-table.js
index 66e7df77b..80ce68428 100644
--- a/dist/commands/workflow/step-table.js
+++ b/dist/commands/workflow/step-table.js
@@ -92,8 +92,8 @@ export const WORKFLOW_STEPS = {
         // Step 10 when no group is open.
         {
             step: "build-plan-gaps-remediate-holistic",
-            number: 10,
-            title: "Plan Verify Holistic",
+            number: 9,
+            title: "Plan Gaps Remediate",
             resumeAt: "build-plan-tasks",
         },
         // The reports are written: Step 11 continues at `bkit challenge merge`.
@@ -267,19 +267,21 @@ export const isResumable = (w) => w in WORKFLOW_STEPS;
 /** A completed numbered position, with build groups expanded in plan order. */
 export function runProgress(input) {
     const table = WORKFLOW_STEPS[input.workflow];
-    const entry = table.find((s) => input.number === undefined ? s.step === input.step : s.number === input.number);
+    const entry = table.find((s) => input.step !== undefined && s.step === input.step) ??
+        table.find((s) => s.number === input.number);
     if (entry === undefined)
         throw new Error("unknown workflow progress position");
     const steps = new Set(table.map((s) => s.number)).size;
     const groups = input.groups?.length ? input.groups : [1];
     const ordinal = Math.max(1, groups.indexOf(input.group ?? groups[0]) + 1);
-    const grouped = input.workflow === "build" && entry.number >= 7 && entry.number <= 9;
+    const holisticFix = entry.step === "build-plan-gaps-remediate-holistic";
+    const grouped = input.workflow === "build" && entry.number >= 7 && entry.number <= 9 && !holisticFix;
     const total = input.workflow === "build" ? 13 + 3 * groups.length : steps;
     const position = input.workflow !== "build" || entry.number < 7
         ? entry.number
         : grouped
             ? 6 + 3 * (ordinal - 1) + entry.number - 6
-            : 6 + 3 * groups.length + entry.number - 9;
+            : 6 + 3 * groups.length + (holisticFix ? 10 : entry.number) - 9;
     const percent = entry.number === steps ? 100 : Math.min(99, Math.round((100 * position) / total));
     const filled = Math.min(10, Math.max(0, Math.round(percent / 10)));
     let progressLine = `Progress: ${"█".repeat(filled)}${"░".repeat(10 - filled)} ${percent}% · Step ${entry.number}/${steps} ${entry.title}`;
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 76db5358a..39b57120a 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -2559,7 +2559,7 @@ export const workflowsCommand = {
                 row: "the appended workflow-started row, with `limits` (the workflow's ask points from bkit.workflows, frozen for the run) and, for build, `decisionLayout: rows` (its pause answers are rows, so no decision file of the run is read as an old file), or null when resuming",
                 run: "which run of the workflow this is (1-based)",
                 lastDoneStep: "the current run's last DONE step: resume after it (null on a new run)",
-                openDecision: "{file, decision, question, from, pauseStep, group, verifyAttempt, testAttempt, plan, gate, sourceChanged, status, questions, counted} of the current run's highest {workflow}-decision-{run}-{N}.md holding Status: OPEN, or DECIDED / ASSUMED when no {workflow}-decision row names it, else null; a file with questions 0 that no decision-counts row names is skipped unless its Question is CHALLENGE, CHANGED_TESTS, UNPROVEN, UNSETTLED or CHECK_HARM, so the gate's step writes it again",
+                openDecision: "{file, decision, question, from, pauseStep, group, verifyAttempt, holisticAttempt, testAttempt, plan, gate, sourceChanged, status, questions, counted} of the current run's highest {workflow}-decision-{run}-{N}.md holding Status: OPEN, or DECIDED / ASSUMED when no {workflow}-decision row names it, else null; a file with questions 0 that no decision-counts row names is skipped unless its Question is CHALLENGE, CHANGED_TESTS, UNPROVEN, UNSETTLED or CHECK_HARM, so the gate's step writes it again",
             },
             textOmit: ["row"],
             exitCodes: {
diff --git a/docs/capabilities.md b/docs/capabilities.md
index dbc22c7f1..268f6ac51 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -89,17 +89,17 @@ Not scanned; run the rollup with `--reachability`.
 
 ## Import-time side effects
 
-16 module-scope side effects in 7 of 137 source files. A call here runs on **import**, not on first use, so every file downstream pays for it, and a test that never touches the thing still has to stub it. Sorted by reach.
+16 module-scope side effects in 7 of 138 source files. A call here runs on **import**, not on first use, so every file downstream pays for it, and a test that never touches the thing still has to stub it. Sorted by reach.
 
 <!-- prettier-ignore -->
 | File | Evaluates at import | Downstream files | of which tests |
 | --- | --- | --- | --- |
-| `.bkit/core/engine/shared/text.ts` | `Symbol` | 255 | 158 |
-| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 230 | 144 |
-| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 230 | 144 |
-| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 230 | 144 |
-| `.bkit/core/engine/commands/workflow/counters.ts` | `ESCALATE_WORKFLOWS.map` | 230 | 144 |
-| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 230 | 144 |
+| `.bkit/core/engine/shared/text.ts` | `Symbol` | 258 | 159 |
+| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 233 | 145 |
+| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 233 | 145 |
+| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 233 | 145 |
+| `.bkit/core/engine/commands/workflow/counters.ts` | `ESCALATE_WORKFLOWS.map` | 233 | 145 |
+| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 233 | 145 |
 
 1 further file nothing imports, though an entrypoint is supposed to do work when it loads. In the JSON report only.
 
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>369 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2764 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2768 symbols · 66 files"]
     n_bkit_core_engine_install["install<br/>527 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -135,7 +135,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|639| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|641| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|528| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|207| n_bkit_core_engine_shared
@@ -294,12 +294,14 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_junit["junit<br/>48 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_ledgers["ledgers<br/>148 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_locks["locks<br/>41 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_loop_defs["loop-defs<br/>8 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_loops["loops<br/>3 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>83 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>53 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plans["plans<br/>29 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>12 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_review["review<br/>27 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_review["review<br/>28 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_review_findings["review-findings<br/>86 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>74 symbols · 1 files"]
@@ -384,9 +386,9 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_issues -->|32| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_checks_tips_catalogue -->|30| n_bkit_core_engine_checks_tips_detect
   n_bkit_core_engine_commands_workflow_branches -->|30| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_runs -->|30| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_checks_tips_catalogue -->|29| n_bkit_core_engine_checks_tips_detect
   n_bkit_core_engine_commands_workflow_steps -->|29| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests -->|29| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_status -->|28| n_bkit_core_engine_commands_lib
@@ -479,6 +481,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_context -->|12| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_ledgers -->|12| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_repo -->|12| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_status -->|12| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_tasks -->|12| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_workflows -->|12| n_bkit_core_engine_commands_land
@@ -489,7 +492,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_ledgers -->|11| n_bkit_core_engine_commands_workflow_audit_report
   n_bkit_core_engine_commands_workflow_locks -->|11| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_run_facts -->|11| n_bkit_core_engine_commands_workflow_review_findings
-  n_bkit_core_engine_commands_workflow_status -->|11| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_tasks -->|11| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tracker -->|11| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_workflows -->|11| n_bkit_core_engine_commands_workflow_branches
@@ -506,7 +508,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_issues -->|10| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_open_decision -->|10| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_plans -->|10| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_review_findings -->|10| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_runs -->|10| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_commands_workflow_runs -->|10| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_tasks -->|10| n_bkit_core_engine_commands_workflow_open_decision
@@ -526,6 +527,8 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|9| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_compaction_advice -->|9| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_decisions -->|9| n_bkit_core_engine_commands_workflow_status
+  n_bkit_core_engine_commands_workflow_review -->|9| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_review_findings -->|9| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_commands_workflow_repo
   n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_open_decision
@@ -553,6 +556,7 @@ flowchart LR
   n_bkit_core_engine_install_modules_codex -->|8| n_bkit_core_engine_install_write
   n_bkit_core_engine_install_template_copies -->|8| n_bkit_core_engine_install_project_docs
   n_bkit_core_engine_install_template_copies -->|8| n_bkit_core_engine_shared_package_roots
+  n_bkit_core_engine_commands_workflow_loops -->|8| n_bkit_core_engine_commands_workflow_loop_defs
   n_bkit_core_engine_cli -->|7| n_bkit_core_engine_install_manifest
   n_bkit_core_engine_checks_after_github -->|7| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_checks_after_index -->|7| n_bkit_core_engine_checks_tips_index
@@ -581,7 +585,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_decisions -->|7| n_bkit_core_engine_commands_workflow_counters
   n_bkit_core_engine_commands_workflow_disk -->|7| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_open_decision -->|7| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_review -->|7| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_review_findings -->|7| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_run_facts -->|7| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_status -->|7| n_bkit_core_engine_ledgers_journal
@@ -604,6 +607,7 @@ flowchart LR
   n_bkit_core_engine_install_network_allowlist -->|7| n_bkit_core_engine_install_cloud_env
   n_bkit_core_engine_commands_workflow_completeness -->|7| n_bkit_core_engine_checks_status_holes
   n_bkit_core_engine_commands_workflow_decisions -->|7| n_bkit_core_engine_commands_workflow_step_table
+  n_bkit_core_engine_commands_workflow_loops -->|7| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_checks_before_files -->|6| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_checks_before_repo -->|6| n_bkit_core_engine_shared_json
   n_bkit_core_engine_checks_tips_index -->|6| n_bkit_core_engine_commands_lib
@@ -717,6 +721,8 @@ flowchart LR
   style n_bkit_core_engine_commands_workflow_junit stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_ledgers stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_locks stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
+  style n_bkit_core_engine_commands_workflow_loop_defs stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
+  style n_bkit_core_engine_commands_workflow_loops stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_open_decision stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_plan_blocks stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_commands_workflow_plans stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
@@ -961,8 +967,8 @@ flowchart LR
   linkStyle 190 stroke:#59636eb3,stroke-width:3px
   linkStyle 191 stroke:#59636eb3,stroke-width:3px
   linkStyle 192 stroke:#59636eb3,stroke-width:3px
-  linkStyle 193 stroke:#59636e80,stroke-width:2px
-  linkStyle 194 stroke:#59636e80,stroke-width:2px
+  linkStyle 193 stroke:#59636eb3,stroke-width:3px
+  linkStyle 194 stroke:#59636eb3,stroke-width:3px
   linkStyle 195 stroke:#59636e80,stroke-width:2px
   linkStyle 196 stroke:#59636e80,stroke-width:2px
   linkStyle 197 stroke:#59636e80,stroke-width:2px
@@ -1054,6 +1060,8 @@ flowchart LR
   linkStyle 283 stroke:#59636e80,stroke-width:2px
   linkStyle 284 stroke:#59636e80,stroke-width:2px
   linkStyle 285 stroke:#59636e80,stroke-width:2px
+  linkStyle 286 stroke:#59636e80,stroke-width:2px
+  linkStyle 287 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 8b843702f..5aacff5cb 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -371,3 +371,4 @@
 {"schema":3,"ts":1797832764655,"firstTs":1794620219192,"updates":3,"kind":"failure","key":"audit-dependencies-release-age-check-never-clears-for-updates-with-","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:ledger-issue-matching"},"references":["docs/audits/202611/dependencies.md","dependencies-6","bcd1b8fc3fae7ec6e8f61fcd39ac0bd67802e1cc","c0db9025f"],"summary":"Release-age check never clears for updates with no release timestamp (lock file maintenance #735, ubuntu digest #898)","severity":"LOW","description":"Release-age check never clears for updates with no release timestamp (lock file maintenance #735, ubuntu digest #898) (.github/renovate.json5:85); audit dependencies finding dependencies-6 Closed 2026-12-21, fixed in commit c0db9025f with the owner's approval: a packageRule in .github/renovate.json5 (and its template copy) sets minimumReleaseAge: null for lockFileMaintenance only; pnpm still ages the locked packages.","status":"CLOSED"}
 {"schema":3,"ts":1797832764656,"firstTs":1797038639910,"updates":3,"kind":"failure","key":"steps-finish-generate-render-snapshot-lock-wait-60s","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:ledger-issue-matching"},"references":["1180-rules-one-decision","package.json bkit:generate",".bkit/core/engine/commands/workflow/steps.ts:1991","vitest.test-lock.ts:216","281bf3755","c0db9025f"],"category":"other","severity":"LOW","status":"CLOSED","summary":"bkit:generate at a code step's finish fails when its render-snapshot vitest step cannot get the shared tests lock within the default 60s","description":"While other builds' gates held the machine-wide tests lock, the `vitest run .bkit/core/engine/render -u` part of `bkit:generate` waited 60s, gave up (Vitest tests lock exited before readiness (75)), and `bkit steps finish` reported generate: failed; the step landed with a possibly stale render snapshot. The earlier parts (build, cli:sync, instructions:sync, upgrade) ran clean. Rerunning that part with LOCAL_STACK_LOCK_WAIT_S=1100 passed (304/304) and updated one snapshot, committed in 281bf3755. Not caused by the 1180 change; the same failure hit the holistic fix step earlier in this run. Closed 2026-12-21, fixed in commit c0db9025f with the owner's approval: bkit:generate in package.json passes BKIT_LOCK_WAIT_S to the render step as LOCAL_STACK_LOCK_WAIT_S unless that is already set."}
 {"schema":3,"ts":1797839164883,"firstTs":1797839164883,"updates":1,"kind":"failure","key":"workflow-start-and-resume-disagree-after-intervening-plan","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-worktree-setup"},"references":["1000-build-one-engine",".bkit/core/engine/commands/workflow/workflows.ts:3204",".bkit/core/engine/commands/workflow/step-table.ts:419","docs/plans/202612/logs/1000-build-one-engine/manager-diagnose-1.md"],"category":"tooling","severity":"MEDIUM","status":"OPEN","summary":"Build startup and resume disagree after a later plan completes","description":"After build 1 remained open and plan 2 completed, workflows start resumed build 1 while status resume reported an inactive build at Step 1. Setup stopped to preserve the tracked build-input-1.md.","rootCause":"Startup selects the latest run of the requested workflow. Resume checks only the latest run across all workflows.","remediation":"Use consistent run selection and test that an intervening plan cannot cause setup to overwrite prior build evidence."}
+{"schema":3,"ts":1797933781640,"firstTs":1797933781640,"updates":1,"kind":"failure","key":"build-loops-next-emits-unsupported-gate-command","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":["1000-build-one-engine",".bkit/core/engine/commands/workflow/loops.ts:137","415836003"],"category":"tooling","severity":"MEDIUM","status":"OPEN","summary":"The fix loop emits an invalid gate command","description":"The generated tests run command uses --name, --outbox and --group-base and omits the required gate and log arguments. A fix agent cannot run it as supplied.","rootCause":"The command builder does not follow the tests run flag contract.","remediation":"Match the group and whole-build gate commands and verify their arguments against the actual CLI."}
diff --git a/docs/testing.md b/docs/testing.md
index 478976f76..f08d2a32c 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -983,7 +983,9 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `commands/workflow/tasks.test.ts` | Unit (boundary: real temp git repo for `currency`) | `bkit tasks tick / open / currency`: `tick` marks only the named group tasks, refuses another group's task, a plan with no task blocks, a non-number and a missing file, narrows the group by `--tasks`, reads `--green` gaps only from the report's `## Gaps` section (a task listed only under `## Updated tests` or `## Already landed` is ticked; an empty section ticks every named task; a report with no `## Gaps` heading, or fewer gap lines than its `Gaps: N` header, exits 2 and ticks nothing), treats `--tasks=none` (the verify header's empty form) as nothing to tick, `--decision` ticks only the task each item with an `Accept` or assumed `Accept` row names at the start of its title (`Task {N}`, any case; a title that only mentions a task and a `Fix now` item's task stay open), still refuses an unknown or other-group `--tasks` number, refuses a file with no or another `From`, a `Gate: FAIL` header, or a verify `Group` that is missing or not `--group`, and ticks a `From: holistic` file's accepted tasks in their own groups without `--group` (twice ticks nothing new), leaves every other plan line byte-identical, idempotent on a ticked task; `open` lists each task holding neither a `DONE` nor a `BLOCKED` line and sets `handover` only when one is open; `currency` matches a task on a moved symbol, emits no hunk outside the matched set, judges `{base}...{against}`, exits 0 with no match, refuses a plan with no task blocks; `addTakeoverTasks` output passing `checkPlanText` under default caps after an open tail group or an earlier red-recorded takeover group. |
 | `commands/workflow/decisions.test.ts` | Unit (boundary: real temp git repo) | `bkit decisions check / counts / apply / answers / skip / pending` (`check` refuses an orchestrator file without lettered options, a Recommended or a Default line, exit 6, and a `Decision`, `Fix task`, `Rejected` or `Deferred` line, a file no `decision-counts` row names, one numbered from `Q2` whose row holds no loop question, and one whose row's loop question was built for a different question count, while a `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause numbered from `Q1` passes with a bare row; `counts` appends a `decision-counts` row to the `status.jsonl` beside the file; `apply` appends `decision-answer` rows and never edits the decision file, and on a file `check` refuses writes no row and exits 6: each form (`--by=headless`; `--by=owner` with `--answer`, `--confirm` or `--reject`; `--by=rerun`; `--fix-task` alone with no `--by`, and refused with `--by`) on a file no counts row names; headless on a loop question built for a different question count, and each owner form and rerun on a counted file whose loop question no longer fits its item count (the owner forms with an item against a `Stop` loop, rerun with no item against a `Decide` loop); owner `--answer` on a file that gained a `Decision:` line after the check, and rerun on one that gained a `Source changed:` header line, which leaves a later `decision-counts` row with no answer, while a checked counted file takes the owner's answers and reads `DECIDED`, and stays checked and `DECIDED` after an `Owner ({date}):` block of `> `-quoted lines is appended, even lines that quote `Decision:` or a `**Qn — …:**` item; an answer row written before the file's first `decision-counts` row answers nothing; `answers` prints the row appended last for each question, its `by` and flags and writes nothing): `skip` exits 0 with `route: continue` only for a `From: verify` / `holistic` pause whose items are all `Accept` / `Accept (assumed)`, whose loop question is `Decide`, with no `Gate: FAIL` header and `Source changed: false`; exit 1 names the first failing fact (`From`, an item not `Accept`, the loop question, `Gate: FAIL`, a missing `Source changed`), exit 2 for a missing file; `pending` refuses a `--fid` that is not a lowercase slug (exit 2); a holistic limit pause given `--attempt` above `--max` prints the rounds run (`attempt 2 of 2`), never above max. `decisions route` covers every route in `DECISION_ROUTES` (exit 6 for an open or invalid pause, exit 2 with nothing written for a missing or unknown `From` or a verify pause with no `Group`, on the settled path and with `--rerun`, grants once, ticks once, `--rerun`, takeover and missing-commit recovery, including a pause counted with no `Source changed`); `decisions counts` derives `sourceChanged` from the code files committed since the verification's commit and rejects `--source-changed`; `decisions counts --loop=fix\|soak` prints the debug Loop Question with nothing written; `decisions record` writes settled-question rows for `design.questions` and `plan.questions` with required, checked `--evidence` and `why: "settled"`. |
 | `commands/workflow/open-decision.test.ts` | Unit | The decision-file readers: `decisionHeader` reads the header block only, `parseDecisionItems` each item's number, title and answer, `optionAnswer` a letter reply; one reader folds a decision file's `decision-counts` and `decision-answer` rows (the row appended last for a question wins, computed `Status`; a file with no readable question reads `OPEN` with `questions` 0); `openDecision` skips a file `unwrittenPause` reads as never written (`questions` 0, no `decision-counts` row names it, and its `Question` is not `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN`) (an old file with questions stays), so a lower open pause is found as if the file were absent; `gateRerun` true only for an open red-gate pause whose one undecided question is the loop question; `skipProblem` null when all five conditions hold, else the first failing fact; `sourceChangedSinceVerify` counts only code files committed between the commit that holds the verify row (or the same verification's gate row, when one follows it) and `HEAD`, finds that commit's rebased copy, and reads unknown when no commit holds the row; `settledPause`, `isPauseSettled`, `sourceChangedSinceVerify`, `skipProblem` and `gateRerunAtCounts` share one rule across missing `Source changed`, Gate FAIL, rejected items, 0-gap pauses, Q1 Decide and verify Fix now tasks. |
-| `commands/workflow/loops.test.ts` | Unit | The build fix loops: `loopGateStep` per group for a grouped loop, `fixTestStep` for each fix step (the gate, else the check; debug's diagnose gives `debug-run-tests`), `gatedCheckStep` only for a loop with a gate Loop names for `decisions counts --loop` (verify, holistic, tests, fix, soak) come from this table. |
+| `commands/workflow/loop-defs.test.ts` | Unit | All five loop definitions and helpers, with no command-module imports. |
+| `commands/workflow/loops.test.ts` | Unit (boundary: real local Git and files) | `loops next` routes verify, holistic and tests rounds, restores interrupted retries, handles both gate-rerun paths and sensitive-file fixes, recognizes source and plan progress, and emits no strategy fields. |
+| `commands/workflow/status.test.ts` | Unit (boundary: real local Git and persisted decisions) | Verification recovery suppresses gate reruns; a lone rerun answer before `build-decision` completion restores the gate from pre-answer counts. |
 | `commands/workflow/plan-blocks.test.ts` | Unit (no file-system access) | `parsePlanBlocks`: group and task order, one `TEST FIRST` test per sub-bullet, `DEPENDS ON` bare numbers, CRLF plans read like LF, markers inside a fence ignored, a fence line with an info string, an unclosed fence, the file-only form, a repeated field keeping the first, task-like text outside a block, TASK 0 and GROUP 0, duplicate task numbers, mismatched markers; `reuseInventory`, `outOfScope` and `derivedTestMatrix` read the table under their own heading, never a later section's. |
 | `commands/workflow/challenge.integration.test.ts` | Integration (real `runCommand` with `COMMANDS`, temporary git checkout) | `bkit challenge merge` appends an `out-of-goal` deferral row to `docs/deferrals.jsonl`; the real ledger check accepts it and `ledgers triage` reports it `Exempt`. Two `steps finish` rows drive the round-2 merge to `pause` on a `stuck` trend. |
 | `commands/workflow/challenge.test.ts` | Unit (boundary: real temp git repo) | `bkit challenge merge`: findings appended as task blocks in new last groups within the caps (7 findings → groups of 3, 3 and 1), one `Derived Test Matrix` row per appended task, repeats deduped by `path:line`, severity and normalized title, two distinct findings at one line kept, an open earlier task reopened vs a done one getting a new task, `LOW` → a `low-severity` deferral row (a failed append leaves the plan unchanged), overflow → `pause` writing only the deferral rows, the `**Goal:**` mark (`in`, `out`, `unnamed-attacker`) resolved by `findingGoal` (out-of-goal findings → `out-of-goal` deferral rows, never tasks; an unmarked finding counts as in goal; a mark outside the set → exit 22), the round trend (`stuck` / `worse` → `pause`, `closing` → `fix`, `first-round`, `unknown`, accepted locations dropped, round 3 against the first recorded round, overflow merges), exit 23 for a block that fails `plan-check` with `packing` excluded, round-2 findings appending without exit 23 while a round-1 challenge group stays open; a structured finding whose `title`, `cls`, `doneWhen` or a `tests` entry holds a line break refused naming the finding and field. `bkit challenge gate`: sizes the diff, fetches `origin/dev` first, writes a `challenge-gate` row. |
@@ -1007,8 +1009,8 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `commands/ci/ci.test.ts` | Unit + real `slop-scan` | With stale origin/dev, a real default workflow gate excludes inherited findings at the run start while rejecting a feature finding; both runners reject uncommitted feature findings when the inferred start equals HEAD, while explicit flag, bare and inherited bases and clean trees retain the HEAD shortcut. An inferred marker must match the selected base. `bkit ci slop`: net-finding / net-score gate, net-new / worsened findings named (line-shift pairs dropped), base resolution (`--base`, bare argument, `$SLOP_BASE_REF`, merge-base fallbacks, skip when absent or HEAD), slop-scan could-not-run vs failed, base worktree removed on SIGTERM. `bkit ci prose` (fake vale): glob selection, vale exit mapping, fail when Vale/styles are unavailable; skip a valid empty file selection, write-good restore from the main worktree else `vale sync`. `bkit ci skip-token`: token in subject or body, `--ref`, unreadable commit. `bkit ci min-push`: the floor (`docs/plans/**`, `docs/audits/**`, `minPushPaths`, `ciSkipPaths`), every `--ref` checked, and the audit-template exception: accepted only when the text through `<!-- bkit:end -->` is unchanged; a new, deleted or renamed template, a second marker, `bkit-plan.md` or a nested template is refused; `--update` logs an accepted template once. `--target=main`: measured from the merge-base with `refs/remotes/origin/main`, so a local branch or tag named `origin/main` does not move the base; refuses a `docs/audits/**` file (a non-ASCII name too) or a changed audit-template project section, even when `minPushPaths` matches or the change is already on `origin/dev`; a template whose managed block does not parse (no markers, a second `<!-- bkit:end -->`, CRLF, new to `main` below a duplicated end marker) counts its whole text as project text, and one that parses at both sides is compared by its project section only; the refused files go in `audit`, `outside` keeps the files no min-push path matches, and stderr carries the dev-only sentence on an audit refusal only; a plans-only range is accepted, and a range that looks empty against `origin/dev` gets the same answer as without `--target` and names no audit file; exits 7 when `refs/remotes/origin/main` does not resolve or a changed template cannot be read at the pushed commit; without `--target` an audit-only range stays a min push. |
 | `commands/setup/setup.test.ts` | Unit (stub `gh`) | `bkit setup protect-main`: policy payload requiring `bkit.testing.ciCapstone`, pre-flight on the CI workflow and job name, `--dry-run`, `--print`, unauthenticated vs missing `gh`. |
 | `.bkit/core/engine/shared/settings.test.ts`, `json.test.ts`, `package-json.test.ts`, `package-manager.test.ts`, `timeouts.test.ts`, `egress.test.ts`, `branches.test.ts` | Unit | `package.json` `bkit` settings with per-key defaults (`testing.ciWorkflow`, `testing.ciCapstone`, `testing.ciGenerated` and `ciGeneratedSteps` = `CI_GENERATED_FLOOR` plus the key, `workflows.worktree.copy` / `install`, ask points (`ask` and limit per point, bad values falling back), tracker, board, required lanes, OpenCode providers, cloud variant, dependency-updater opt-out, which of tracker / cloud variant were explicitly set, an unknown tracker value kept as written); `package.json` edits; `parseJson` / `readJsonFile` (not JSON, a missing file and a directory all give `{ ok: false }`, never a throw); the installing-version reader (`readInstallingVersion`: the package's own version, and a throw naming the file when `package.json` is missing, not a JSON object, or lacks a non-empty string `version`); package-manager commands and could-not-run codes; the `TIMEOUTS` table; egress registry shape (bare lowercase hostnames, no duplicates, provider key placeholders); shared-branch rule (`isSharedBranch` true for `dev` / `main` only, false for look-alikes and the empty string); `workflows.build.publish` (default `true`, an explicit `local: false`, `remote: false` coerced to `true`, every invalid key listed, a non-object block reported). |
-| `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | Unit (markdown-invariant) | Shapes commands and routes depend on: one bkit lookup per workflow held as `{BKIT}`, Step 1 prompt file + `fids parse --prompt-file` + `fids resolve` + gated FID / lock in every phase workflow, `status resume` Resume and build's `openDecision` (a red gate re-run taken from `gateRerun` and `rerunFrom`, with no `GATE_RERUN` in `bkit-build.md`), build Decision Pause `Fix now` (a challenge task rewritten in place to the owner's direction, a hard blocker with no direction asked again, each `Fix now` item's `--fix-task` recorded before `tests plan-check`, `bkit-build` recording owner answers with one `decisions apply` call and routing a resumed pause with no question to `decisions check`, no workflow naming the engine decision file or the build reason file or passing the owner's words in `--reason`, no second acceptance on a reopened `DECIDED` / `ASSUMED` pause, a verify or holistic pause routed `continue` ahead of the re-runs only through `decisions skip` (holistic through `tasks tick --decision` without `--group` before the decision row, then Step 11; verify through `tasks tick --decision` before the decision row, a non-zero exit to the Failure Path, then Step 7; both `VERIFY_GAPS` lists titling items `Task {N}`), the **Owner decisions** contract naming the task block), ship `fids plans`, plan `fids design` with files, pre-worktree commit `--root`, one `workflows fail` per Failure Path (error via `--error-file` to `{workflow}-error.md` in the log folder, stderr file limited to the last 20 lines, no heredoc in any prompt or workflow, no `{OUTBOX}/*-result.json`, `--result-file`, `decision-items.json` or `decisions compose`), design / plan / build / debug keep the record through one `handover --push --worktree="{WORKTREE_PATH}"` skipped without a worktree, and ship `--flush`, build and debug gate logs written by `tests run --artifact` with failures from the engine's count, the committed test log and Step 13 reading it, challenge attempt via `--attempt-of`, PR URL in `artifacts`, the exit 5 / 6 re-ask Finish line and no `steps verdict`, the four fix-loop `status route` sites (without `--require=strategy`), each holding `repeatTests` and passing `Repeat tests` to its agent, with the gaps-remediate and failure-diagnose prompts enforcing the retry + `BLOCKED —` rule, auto's single `runs context`, a fresh `context diff` file written right before each agent that reads the diff, debug Step 1 decided by one `status route --prompt-file`, ship `runs gate --squash-of` / `branches sync-dev` / skill prune / `runs revalidate` / `prs merge` / `workflows close --flush` removing the worktree then returning to `{REPO_ROOT}`, design / plan close through `promote` → `land` → `links`, Locks lines without a lock-age wait, issue-less runs (no Step 1 STOP on a missing issue, the true-block `fids parse` Route with its exit 3 STOP for a non-slug branch, the `base.ref` = `dev` assert on every MCP merge fallback, every issue-tied call behind `**Skip if** ISSUE_ID empty`, `fids resolve` / `steps gate` carrying `--issue`, kill-switch checks skipped) and debug on `dev` (`{BASE_FLAG}` on every `context diff` and non-marker `branches scan-diff` line, `--base={startSha}` in place on dev and empty otherwise, the no-leak scan taking `{NOLEAK_BASE}` (`--base={startSha}` in place on dev, else `--base=origin/dev`), the build migration scan and the ship `context diff` lines passing `--base=origin/dev`, no push in Steps 9 / 10, the `EXIT_FOREIGN_PATH` stop-and-ask); plan's single review round (two reviewers + scope check), `tests plan-check --existence=refuse` after every plan-writing step, build Decision Pause `Fix now` and Step 8 sub-step 7 passing `--no-packing` while build Step 4 and `bkit-plan.md` omit it, no workflow naming a removed plan flag; build Branch Sync merging its docs, Plan Convert checking the plan, converting one with no task markers and checking again, Step 7 taking the next group's brief, Step 8 verifying the group's own diff; build Step 10 routing a red holistic gate to the holistic fix round with a `Holistic gate` Context line, a holistic pause with a red gate asking the loop question and never routing `continue`, the Decision Pause reading the holistic gate log for the base check, and no `cleanBase` or `HOLISTIC_BASE`; build Step 11 running `challenge gate` before the reviewers; build publish ending (`publish` resolved through `status route`, re-derived on resume, the non-LOCAL coercion warning, a held close skipping push / PR / CI and appending the held roadmap row, the `publish=true` close path kept, Gate 15 conditional, only the close gate on the held path, no push on a held or pre-publish Failure Path and Decision Pause); the build challenge (Step 11 holding the merge's trend and overflow locations for the Decision Pause, which asks about each task on a `stuck` or `worse` trend and recommends `Fix now` for every CRITICAL or HIGH task; each challenge prompt's output task block parsing with a `Goal` mark; plan conversion creating every goal section the reviewers judge against). Build's Decision Pause delegates routing, grants and ticking to `decisions route` (no prose route table, `decisions skip`, `tasks tick` or `--source-changed`; fewer condition lines than 72 and 76); Debug's Loop Question calls `decisions counts --loop`; Resume reads `verificationRecovery` before any open-decision branch. |
-| `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | Unit (markdown-invariant) | Local gates in workflows and prompts: a build close push retry that repeats no `workflows close`, no toolchain command inlined, every call site dispatching through a gate install seeds, workflows running gates only through `bkit tests run`, every `tests run`, `bkit tests changed` and `branches push` site (a Context command included) re-run on exit 81, the deepest declared gate tried first; only the migration scan names `origin/dev`; Step 8's group gate and the remediate `Group gate` command testing from `GROUP_BASE` (re-derived first) and `--since-pass-of` the group gate and its fix run, the fix command writing `build-group-gate-{GROUP}-fix` rows; Step 10's holistic gate on every round from `--since-pass-of=build-holistic-gate,build-holistic-gate-fix` with `--changed-since=feature-base`, the `Holistic gate` command writing `build-holistic-gate-fix` rows, the holistic verifier running no tests and taking no `Test base`, the holistic remediate prompt running the `Holistic gate` command until exit 0 and again on exit 81; the soak prompt running the changed-files gate. |
+| `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | Unit (markdown-invariant) | Shapes commands and routes depend on: one bkit lookup per workflow held as `{BKIT}`, Step 1 prompt file + `fids parse --prompt-file` + `fids resolve` + gated FID / lock in every phase workflow, `status resume` Resume and build's `openDecision` (a red gate re-run taken from `gateRerun` and `rerunFrom`, with no `GATE_RERUN` in `bkit-build.md`), build Decision Pause `Fix now` (a challenge task rewritten in place to the owner's direction, a hard blocker with no direction asked again, each `Fix now` item's `--fix-task` recorded before `tests plan-check`, `bkit-build` recording owner answers with one `decisions apply` call and routing a resumed pause with no question to `decisions check`, no workflow naming the engine decision file or the build reason file or passing the owner's words in `--reason`, no second acceptance on a reopened `DECIDED` / `ASSUMED` pause, a verify or holistic pause routed `continue` ahead of the re-runs only through `decisions skip` (holistic through `tasks tick --decision` without `--group` before the decision row, then Step 11; verify through `tasks tick --decision` before the decision row, a non-zero exit to the Failure Path, then Step 7; the `VERIFY_GAPS` list titling items `Task {N}`), the **Owner decisions** contract naming the task block), ship `fids plans`, plan `fids design` with files, pre-worktree commit `--root`, one `workflows fail` per Failure Path (error via `--error-file` to `{workflow}-error.md` in the log folder, stderr file limited to the last 20 lines, no heredoc in any prompt or workflow, no `{OUTBOX}/*-result.json`, `--result-file`, `decision-items.json` or `decisions compose`), design / plan / build / debug keep the record through one `handover --push --worktree="{WORKTREE_PATH}"` skipped without a worktree, and ship `--flush`, build and debug gate logs written by `tests run --artifact` with failures from the engine's count, the committed test log and Step 13 reading it, challenge attempt via `--attempt-of`, PR URL in `artifacts`, the exit 5 / 6 re-ask Finish line and no `steps verdict`, build fix loops using `loops next` and preformatted `repeatLine`, with debug retaining `status route` and `repeatTests`, with the gaps-remediate and failure-diagnose prompts enforcing the retry + `BLOCKED —` rule, auto's single `runs context`, a fresh `context diff` file written right before each agent that reads the diff, debug Step 1 decided by one `status route --prompt-file`, ship `runs gate --squash-of` / `branches sync-dev` / skill prune / `runs revalidate` / `prs merge` / `workflows close --flush` removing the worktree then returning to `{REPO_ROOT}`, design / plan close through `promote` → `land` → `links`, Locks lines without a lock-age wait, issue-less runs (no Step 1 STOP on a missing issue, the true-block `fids parse` Route with its exit 3 STOP for a non-slug branch, the `base.ref` = `dev` assert on every MCP merge fallback, every issue-tied call behind `**Skip if** ISSUE_ID empty`, `fids resolve` / `steps gate` carrying `--issue`, kill-switch checks skipped) and debug on `dev` (`{BASE_FLAG}` on every `context diff` and non-marker `branches scan-diff` line, `--base={startSha}` in place on dev and empty otherwise, the no-leak scan taking `{NOLEAK_BASE}` (`--base={startSha}` in place on dev, else `--base=origin/dev`), the build migration scan and the ship `context diff` lines passing `--base=origin/dev`, no push in Steps 9 / 10, the `EXIT_FOREIGN_PATH` stop-and-ask); plan's single review round (two reviewers + scope check), `tests plan-check --existence=refuse` after every plan-writing step, build Decision Pause `Fix now` and Step 8 sub-step 6 passing `--no-packing` while build Step 4 and `bkit-plan.md` omit it, no workflow naming a removed plan flag; build Branch Sync merging its docs, Plan Convert checking the plan, converting one with no task markers and checking again, Step 7 taking the next group's brief, Step 8 verifying the group's own diff; build Step 10 routing a red holistic gate to shared Step 9 with the engine-resolved `Holistic gate` command, a holistic pause with a red gate asking the loop question and never routing `continue`, the Decision Pause reading the holistic gate log for the base check, and no `cleanBase` or `HOLISTIC_BASE`; build Step 11 running `challenge gate` before the reviewers; build publish ending (`publish` resolved through `status route`, re-derived on resume, the non-LOCAL coercion warning, a held close skipping push / PR / CI and appending the held roadmap row, the `publish=true` close path kept, Gate 15 conditional, only the close gate on the held path, no push on a held or pre-publish Failure Path and Decision Pause); the build challenge (Step 11 holding the merge's trend and overflow locations for the Decision Pause, which asks about each task on a `stuck` or `worse` trend and recommends `Fix now` for every CRITICAL or HIGH task; each challenge prompt's output task block parsing with a `Goal` mark; plan conversion creating every goal section the reviewers judge against). Build's Decision Pause delegates routing, grants and ticking to `decisions route` (no prose route table, `decisions skip`, `tasks tick` or `--source-changed`; fewer condition lines than 72 and 76); Debug's Loop Question calls `decisions counts --loop`; Resume reads `verificationRecovery` before any open-decision branch. |
+| `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | Unit (markdown-invariant) | Local gates in workflows and prompts: a build close push retry that repeats no `workflows close`, no toolchain command inlined, every call site dispatching through a gate install seeds, workflows running gates only through `bkit tests run`, every `tests run`, `bkit tests changed` and `branches push` site (a Context command included) re-run on exit 81, the deepest declared gate tried first; only the migration scan names `origin/dev`; Step 8's group gate and the engine-resolved remediate `Group gate` command testing from the resolved group start and `--since-pass-of` the group gate and its fix run, the fix command writing `build-group-gate-{GROUP}-fix` rows; Step 10's holistic gate on every round from `--since-pass-of=build-holistic-gate,build-holistic-gate-fix` with `--changed-since=feature-base`, the `Holistic gate` command writing `build-holistic-gate-fix` rows, the holistic verifier running no tests and taking no `Test base`, the holistic remediate prompt running the `Holistic gate` command until exit 0 and again on exit 81; the soak prompt running the changed-files gate. |
 | `.bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts` | Unit (real `bash` / `zsh`) | Every fenced shell block in `.bkit/core/workflows/*.md`, placeholders replaced, parses under `bash -n` and `zsh -n` (zsh half skipped when zsh is absent). |
 | `.bkit/core/engine/audits/templates/template-ci-yml.test.ts` | Unit (YAML via the `yaml` devDependency; `tests/fixtures/gh/` stub) | The template `bkit-ci.yml`, placeholders filled, parses as YAML with the capstone needing every other job, passes actionlint (skipped when absent); `bkit runs gate` finds the capstone among the template's job names and refuses when it fails; in both the repo and the template workflow, `Check Capability Register` runs on `pull_request` (no event filter on its step or job `if:`, `pull_request` in `on:`). |
 | `.bkit/templates/scripts/ci/bkit-check-capstone.test.mjs` | Standalone `node` (also `scripts/ci/`) | The capstone verdict, one environment per case: a lane that failed / skipped / was cancelled, a lane that ran under `run_level=none`, a lane that succeeded with 0 tests or a non-numeric count (`0`, `00`, `abc`, `-3`), a plan that is not JSON / not an object / has no `run_level`, a failed scope job, no `LANES`; exemptions (`EMPTY_COUNT=warn`, `run_level=none` with every lane skipped); exit code and `::error::` lines through the command line. |
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 3c4854693..e73c8be66 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -8,7 +8,7 @@
     "reason": "#1238 plan and design reviews on shared findings engine"
   },
   "workflows": {
-    "ceiling": 58512,
+    "ceiling": 57422,
     "reason": "#1238 task 21 quotes the design spike evidence file (+5 words)"
   }
 }
diff --git a/tests/fixtures/loop-router.ts b/tests/fixtures/loop-router.ts
new file mode 100644
index 000000000..eb6f0c685
--- /dev/null
+++ b/tests/fixtures/loop-router.ts
@@ -0,0 +1,139 @@
+import { spawnSync } from "node:child_process";
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+import { runCommand } from "../../.bkit/core/engine/commands/lib.js";
+import { COMMANDS } from "../../.bkit/core/engine/commands/registry.js";
+
+export function loopFixture(ask = true, max = 2) {
+  const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-loop-test-")));
+  const git = (...args: string[]) => {
+    const result = spawnSync("git", args, { cwd: root, encoding: "utf8" });
+    if (result.status !== 0) throw new Error(result.stderr);
+    return result.stdout.trim();
+  };
+  git("init", "-q");
+  git(
+    "-c",
+    "user.name=test",
+    "-c",
+    "user.email=test@example.invalid",
+    "commit",
+    "--allow-empty",
+    "-qm",
+    "base",
+  );
+  const logs = path.join(root, "docs/plans/202612/logs/7-loop");
+  fs.mkdirSync(logs, { recursive: true });
+  const file = path.join(logs, "status.jsonl");
+  const plan = path.join(root, "docs/plans/202612/7-loop-plan.md");
+  fs.writeFileSync(plan, "- [ ] **TASK 1:** repair\n");
+  git("add", plan);
+  git(
+    "-c",
+    "user.name=test",
+    "-c",
+    "user.email=test@example.invalid",
+    "commit",
+    "-qm",
+    "initial plan",
+  );
+  const sha = git("rev-parse", "HEAD");
+  let clock = 0;
+  const at = () => new Date(Date.UTC(2026, 11, 1, 0, 0, clock++)).toISOString();
+  const rows: Record<string, unknown>[] = [
+    {
+      type: "workflow-started",
+      workflow: "build",
+      at: at(),
+      limits: {
+        "build.verify": { ask, max },
+        "build.holistic": { ask, max },
+        "build.tests": { ask, max },
+      },
+    },
+  ];
+  const save = () =>
+    fs.writeFileSync(file, rows.map((row) => JSON.stringify(row)).join("\n") + "\n");
+  const row = (type: string, extra: Record<string, unknown>) => {
+    rows.push({ type, workflow: "build", at: at(), ...extra });
+    save();
+  };
+  const step = (name: string, extra: Record<string, unknown> = {}) =>
+    row("step-done", {
+      step: name,
+      status: "DONE",
+      parentSha: sha,
+      artifacts: [],
+      ...extra,
+    });
+  step("build-group-start", { group: 1 });
+  const report = (name: string, text: string) => {
+    const target = path.join(logs, name);
+    fs.writeFileSync(target, text);
+    return path.relative(root, target);
+  };
+  const command = async (args: string[]) => {
+    const out: string[] = [];
+    const err: string[] = [];
+    const code = await runCommand([...args, "--json"], COMMANDS, {
+      cwd: root,
+      classicVerbs: new Set(),
+      io: { stdout: (text) => out.push(text), stderr: (text) => err.push(text) },
+    });
+    const json: Record<string, unknown> = out.length ? JSON.parse(out.join("")) : {};
+    return { code, json, err: err.join("") };
+  };
+  const next = (loop: string, extra: string[] = []) =>
+    command([
+      "loops",
+      "next",
+      `--file=${file}`,
+      `--loop=${loop}`,
+      ...(loop === "verify" ? ["--group=1"] : []),
+      `--outbox=${logs}`,
+      "--bkit=/opt/test/bkit",
+      ...extra,
+    ]);
+  const check = (
+    loop: string,
+    verdict: string,
+    failures = 1,
+    extra: Record<string, unknown> = {},
+  ) =>
+    step(
+      loop === "verify"
+        ? "build-plan-verify"
+        : loop === "holistic"
+          ? "build-plan-verify-holistic"
+          : "build-run-tests",
+      { verdict, failures, attempt: 1, ...(loop === "verify" ? { group: 1 } : {}), ...extra },
+    );
+  const gate = (loop: string, verdict: string) =>
+    row("test-run", {
+      step: loop === "verify" ? "build-group-gate-1" : "build-holistic-gate",
+      verdict,
+      failures: verdict === "PASS" ? 0 : 1,
+      attempt: 1,
+      failedTests: ["a.test.ts > fails"],
+    });
+  save();
+  return {
+    root,
+    logs,
+    file,
+    plan,
+    sha,
+    rows,
+    save,
+    row,
+    step,
+    report,
+    command,
+    next,
+    check,
+    gate,
+    git,
+    cleanup: () => fs.rmSync(root, { recursive: true, force: true }),
+  };
+}
