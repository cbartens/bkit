diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 0ae73c423..f071c9dfb 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -57,7 +57,7 @@ description: "Build Feature — Autonomous implementation (Antigravity)"
   - Route — first match wins:
     - **If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
-    - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
+    - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 8.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
@@ -335,8 +335,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```
 
    Go to Step `ROUTE_NUMBER` at sub-step `ROUTE_SUB_STEP`. Only a gate re-run keeps its earlier verdict:
-   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
-   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 7.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
 7. **If** `PAUSE_ASK` = true, record the wait (step 4 `owner-pause` block). Create `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md` = `PAUSE_SHOW`, then the decision file, plus the line `Stopped by {the owner|the recommendation} ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.`; `REF` empty → `{FID}`. Then keep the record:
@@ -750,16 +750,12 @@ Run § Pending takeovers first.
    Context: You are a subagent in the Build phase. Group verification. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls). Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
    Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`.
-5. Finish:
-   ```bash
-   "{BKIT}" steps finish --workflow=build --step=build-plan-verify --file="{STATUS}" --attempt-of=build-plan-verify:next --group={GROUP} --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-<attempt>.md" --number=8 --post --title="Plan Verify" --message="chore({FID}): plan-verify group {GROUP} attempt <attempt>"
-   ```
-   Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`, `fields.Loosened` as `VERIFY_LOOSENED`.
-6. Tick satisfied tasks. Keep test-first gaps open:
+5. Finish and tick satisfied tasks (keeping test-first gaps open):
    ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
+   "{BKIT}" steps finish --workflow=build --step=build-plan-verify --file="{STATUS}" --attempt-of=build-plan-verify:next --group={GROUP} --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-<attempt>.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-<attempt>.md" --number=8 --post --title="Plan Verify" --message="chore({FID}): plan-verify group {GROUP} attempt <attempt>"
    ```
-7. Route:
+   Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Loosened` as `VERIFY_LOOSENED`.
+6. Route:
    - **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
      ```bash
      "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --no-packing --log="{OUTBOX}/build-plan-check-{GROUP}.md"
@@ -767,10 +763,10 @@ Run § Pending takeovers first.
      Route — first match wins:
      - **If** `CONVERT_RETRY` is not held **and** exit 1 with `matrix` or `supersession` problems → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
      - **If** exit non-zero → **Failure Path**.
-     - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 8.
-     - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
-   - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
-8. Test group files changed since the latest passing gate or fix run, falling back to `GROUP_BASE`. **If** `GROUP_BASE` is not held → derive it:
+     - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 7.
+     - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
+   - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
+7. Test group files changed since the latest passing gate or fix run, falling back to `GROUP_BASE`. **If** `GROUP_BASE` is not held → derive it:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
    ```
@@ -779,17 +775,17 @@ Run § Pending takeovers first.
    "{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.log" --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md" --fid={FID} --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP} --attempt={VERIFY_ATTEMPT}
    ```
    Route:
-   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 9.
+   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 8.
    - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
-9. Finish:
+8. Finish:
    ```bash
    set --
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-group-gate-{GROUP}:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-group-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify:current --group={GROUP} "$@" --number=8 --post --title="Group Gate" --message="chore({FID}): group-gate group {GROUP} attempt <attempt>"
    ```
-10. **If** `VERIFY_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 7 without asking, which briefs the next group or goes to Step 10 when none is open.
-11. **If** `VERIFY_VERDICT` = CONCERNS **or** `VERIFY_VERDICT` = FAIL **or** `GATE_VERDICT` = FAIL → route on the group's verify rounds:
+9. **If** `VERIFY_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 7 without asking, which briefs the next group or goes to Step 10 when none is open.
+10. **If** `VERIFY_VERDICT` = CONCERNS **or** `VERIFY_VERDICT` = FAIL **or** `GATE_VERDICT` = FAIL → route on the group's verify rounds:
     ```bash
     "{BKIT}" counters route --name=VERIFY_ATTEMPT --of=build-plan-verify:current --file="{STATUS}" --workflow=build --group={GROUP} --point=build.verify --continue=within-limit --exceeded=failure-path
     ```
@@ -803,7 +799,7 @@ Run § Pending takeovers first.
     - **If** exit 0 **and** `VERIFY_ROUNDS` < `PAUSE_MAX` → Step 9. Fixable gaps and group-gate failures are always fixed, never asked.
     - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left.
     - **Else** → **Failure Path**.
-12. **Else** → **Failure Path**.
+11. **Else** → **Failure Path**.
 
 ### 🔒 Gate 8 — Plan Verify
 
@@ -821,7 +817,7 @@ Run § Pending takeovers first.
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-**Run only if** Step 8 sub-step 11 **or** the **Decision Pause** routed here.
+**Run only if** Step 8 sub-step 10 **or** the **Decision Pause** routed here.
 
 1. Read status.jsonl and derive the next `STRATEGY`:
    ```bash
@@ -884,18 +880,17 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 5. Check that the attempt changed source files or the plan:
    ```bash
    cd "{WORKTREE_PATH}" || exit 2
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
-   R=$?; [ "$R" -ne 1 ] && exit "$R"
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+   R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null || R=$?
+   if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
    ```
    Exit 1 means neither changed.
    Route — first match wins:
+   - **If** exit >= 2 → **Failure Path**.
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`, so the pause asks the loop question.
+     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`.
      - Go to **Decision Pause**.
-   - **If** exit 0 → re-run Step 8.
-   - **Else** → **Failure Path**.
+   - **Else** → re-run Step 8.
 
 ### 🔒 Gate 9 — Plan Gaps Remediate
 
@@ -926,16 +921,12 @@ This step checks the whole feature against the plan after the last group, and ag
    Context: You are a subagent in the Build phase. Holistic plan verification (every group), attempt `{HOLISTIC_ATTEMPT}`. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls). Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff; review full feature diff for cross-group integration).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`.
-3. Finish:
+3. Finish and tick satisfied tasks:
    ```bash
-   "{BKIT}" steps finish --workflow=build --step=build-plan-verify-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:next --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-<attempt>.md" --number=10 --post --title="Plan Verify Holistic" --message="chore({FID}): plan-verify-holistic attempt <attempt>"
+   "{BKIT}" steps finish --workflow=build --step=build-plan-verify-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:next --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-<attempt>.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --number=10 --post --title="Plan Verify Holistic" --message="chore({FID}): plan-verify-holistic attempt <attempt>"
    ```
-   Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`.
-4. Tick each group's satisfied tasks, with one call per task group. Set `{GROUP}` to that group and `{VERIFIED_TASKS}` to the numbers `Tasks:` names for it:
-   ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}"
-   ```
-5. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
+   Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`.
+4. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
    ```bash
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-plan-verify-holistic --position=current
    ```
@@ -944,22 +935,22 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log" --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md" --fid={FID} --file="{STATUS}" --workflow=build --step=build-holistic-gate --attempt={HOLISTIC_ATTEMPT}
    ```
    Route:
-   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 6.
+   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 5.
    - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
-6. Finish:
+5. Finish:
    ```bash
    set --
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-holistic-gate:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-holistic-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify-holistic:current "$@" --number=10 --post --title="Holistic Gate" --message="chore({FID}): holistic-gate attempt <attempt>"
    ```
-7. Route — first match wins:
-   - **If** `GATE_VERDICT` = FAIL → sub-step 8, for a round that fixes the gate.
+6. Route — first match wins:
+   - **If** `GATE_VERDICT` = FAIL → sub-step 7, for a round that fixes the gate.
    - **If** `HOLISTIC_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 11.
    - **If** `HOLISTIC_VERDICT` = CONCERNS **and** `HOLISTIC_FAILURES` = 0 **and** `GATE_VERDICT` != FAIL → Step 11. No gap is open: the report's concern is a group count, which the summary lists.
-   - **If** `HOLISTIC_VERDICT` = CONCERNS **or** `HOLISTIC_VERDICT` = FAIL → sub-step 8.
+   - **If** `HOLISTIC_VERDICT` = CONCERNS **or** `HOLISTIC_VERDICT` = FAIL → sub-step 7.
    - **Else** → **Failure Path**.
-8. Route on the holistic fix rounds of this run:
+7. Route on the holistic fix rounds of this run:
    ```bash
    "{BKIT}" counters route --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --file="{STATUS}" --workflow=build --point=build.holistic --continue=within-limit --exceeded=failure-path
    ```
@@ -969,14 +960,14 @@ This step checks the whole feature against the plan after the last group, and ag
    Route — first match wins:
    - **If** exit 1 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.holistic.maxAttempts` is used up.
    - **If** exit 0 **and** `GATE_VERDICT` != FAIL **and** `HOLISTIC_FIXABLE` = false → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause**.
-   - **If** exit 0 → sub-step 9, for a round that fixes the fixable gaps and the gate. Gate failures are always fixed, never asked.
+   - **If** exit 0 → sub-step 8, for a round that fixes the fixable gaps and the gate. Gate failures are always fixed, never asked.
    - **Else** → **Failure Path**.
-9. **Run only if** sub-step 8 **or** the **Decision Pause** routed here. Read status.jsonl and derive the next `STRATEGY`:
+8. **Run only if** sub-step 7 **or** the **Decision Pause** routed here. Read status.jsonl and derive the next `STRATEGY`:
    ```bash
    "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-gaps-remediate-holistic --require=strategy
    ```
    Hold `nextStrategy` as `STRATEGY` and `repeatTests` as `REPEAT_TESTS`.
-   - **If** `HOLISTIC_ATTEMPT` is not held (resumed into this sub-step) → read the last holistic round's attempt back with sub-step 5's `counters derive` block.
+   - **If** `HOLISTIC_ATTEMPT` is not held (resumed into this sub-step) → read the last holistic round's attempt back with sub-step 4's `counters derive` block.
    - **If** `GATE_VERDICT` is not held (resumed into this sub-step) → read the holistic gate's verdict back:
      - **If** `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` does not exist → `GATE_VERDICT` = SKIPPED.
      - **Else** → read the holistic gate's verdict:
@@ -984,33 +975,32 @@ This step checks the whole feature against the plan after the last group, and ag
        "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-holistic-gate --require=verdict
        ```
        Hold `verdict` as `GATE_VERDICT`.
-10. **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md` using `invoke_subagent` tool (`TypeName: "self"`, `Workspace: "inherit"`):
-    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls).
-    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-    Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
-    Update: Source files.
-    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
-11. Finish. The command records the header's `Strategy`:
+9. **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md` using `invoke_subagent` tool (`TypeName: "self"`, `Workspace: "inherit"`):
+   Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls).
+   With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
+   Update: Source files.
+   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
+10. Finish. The command records the header's `Strategy`:
     ```bash
     "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
     ```
     **If** exit 11 → invoke `.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md` (via `send_message` to the active subagent or a fresh `invoke_subagent` / `swarm` spawn) again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
     Hold `fields.Fixed` as `HOLISTIC_FIXED`. `verdict` goes only on the row; sub-step 1 judges the fixes. A later PASS holistic verify resolves a gaps-fix FAIL in the summary.
-12. Check that the attempt changed source files or the plan:
+11. Check that the attempt changed source files or the plan:
     ```bash
     cd "{WORKTREE_PATH}" || exit 2
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
-    R=$?; [ "$R" -ne 1 ] && exit "$R"
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+    R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null || R=$?
+    if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
     ```
     Exit 1 means neither changed.
     Route — first match wins:
+    - **If** exit >= 2 → **Failure Path**.
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question.
+      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`.
       - Go to **Decision Pause**.
-    - **If** exit 0 → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
-    - **Else** → **Failure Path**.
+    - **Else** → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
 
 ### 🔒 Gate 10 — Plan Verify Holistic
 
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index e53d7fcae..44113debe 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -58,7 +58,7 @@ description: "Build Feature — Autonomous implementation (Codex)"
   - Route — first match wins:
     - **If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
-    - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
+    - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 8.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
@@ -336,8 +336,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```
 
    Go to Step `ROUTE_NUMBER` at sub-step `ROUTE_SUB_STEP`. Only a gate re-run keeps its earlier verdict:
-   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
-   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 7.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
 7. **If** `PAUSE_ASK` = true, record the wait (step 4 `owner-pause` block). Create `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md` = `PAUSE_SHOW`, then the decision file, plus the line `Stopped by {the owner|the recommendation} ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.`; `REF` empty → `{FID}`. Then keep the record:
@@ -751,16 +751,12 @@ Run § Pending takeovers first.
    Context: You are a subagent in the Build phase. Group verification. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
    Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`.
-5. Finish:
-   ```bash
-   "{BKIT}" steps finish --workflow=build --step=build-plan-verify --file="{STATUS}" --attempt-of=build-plan-verify:next --group={GROUP} --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-<attempt>.md" --number=8 --post --title="Plan Verify" --message="chore({FID}): plan-verify group {GROUP} attempt <attempt>"
-   ```
-   Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`, `fields.Loosened` as `VERIFY_LOOSENED`.
-6. Tick satisfied tasks. Keep test-first gaps open:
+5. Finish and tick satisfied tasks (keeping test-first gaps open):
    ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
+   "{BKIT}" steps finish --workflow=build --step=build-plan-verify --file="{STATUS}" --attempt-of=build-plan-verify:next --group={GROUP} --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-<attempt>.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-<attempt>.md" --number=8 --post --title="Plan Verify" --message="chore({FID}): plan-verify group {GROUP} attempt <attempt>"
    ```
-7. Route:
+   Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Loosened` as `VERIFY_LOOSENED`.
+6. Route:
    - **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
      ```bash
      "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --no-packing --log="{OUTBOX}/build-plan-check-{GROUP}.md"
@@ -768,10 +764,10 @@ Run § Pending takeovers first.
      Route — first match wins:
      - **If** `CONVERT_RETRY` is not held **and** exit 1 with `matrix` or `supersession` problems → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
      - **If** exit non-zero → **Failure Path**.
-     - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 8.
-     - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
-   - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
-8. Test group files changed since the latest passing gate or fix run, falling back to `GROUP_BASE`. **If** `GROUP_BASE` is not held → derive it:
+     - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 7.
+     - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
+   - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
+7. Test group files changed since the latest passing gate or fix run, falling back to `GROUP_BASE`. **If** `GROUP_BASE` is not held → derive it:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
    ```
@@ -780,17 +776,17 @@ Run § Pending takeovers first.
    "{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.log" --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md" --fid={FID} --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP} --attempt={VERIFY_ATTEMPT}
    ```
    Route:
-   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 9.
+   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 8.
    - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
-9. Finish:
+8. Finish:
    ```bash
    set --
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-group-gate-{GROUP}:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-group-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify:current --group={GROUP} "$@" --number=8 --post --title="Group Gate" --message="chore({FID}): group-gate group {GROUP} attempt <attempt>"
    ```
-10. **If** `VERIFY_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 7 without asking, which briefs the next group or goes to Step 10 when none is open.
-11. **If** `VERIFY_VERDICT` = CONCERNS **or** `VERIFY_VERDICT` = FAIL **or** `GATE_VERDICT` = FAIL → route on the group's verify rounds:
+9. **If** `VERIFY_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 7 without asking, which briefs the next group or goes to Step 10 when none is open.
+10. **If** `VERIFY_VERDICT` = CONCERNS **or** `VERIFY_VERDICT` = FAIL **or** `GATE_VERDICT` = FAIL → route on the group's verify rounds:
     ```bash
     "{BKIT}" counters route --name=VERIFY_ATTEMPT --of=build-plan-verify:current --file="{STATUS}" --workflow=build --group={GROUP} --point=build.verify --continue=within-limit --exceeded=failure-path
     ```
@@ -804,7 +800,7 @@ Run § Pending takeovers first.
     - **If** exit 0 **and** `VERIFY_ROUNDS` < `PAUSE_MAX` → Step 9. Fixable gaps and group-gate failures are always fixed, never asked.
     - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left.
     - **Else** → **Failure Path**.
-12. **Else** → **Failure Path**.
+11. **Else** → **Failure Path**.
 
 ### 🔒 Gate 8 — Plan Verify
 
@@ -822,7 +818,7 @@ Run § Pending takeovers first.
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-**Run only if** Step 8 sub-step 11 **or** the **Decision Pause** routed here.
+**Run only if** Step 8 sub-step 10 **or** the **Decision Pause** routed here.
 
 1. Read status.jsonl and derive the next `STRATEGY`:
    ```bash
@@ -885,18 +881,17 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 5. Check that the attempt changed source files or the plan:
    ```bash
    cd "{WORKTREE_PATH}" || exit 2
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
-   R=$?; [ "$R" -ne 1 ] && exit "$R"
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+   R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null || R=$?
+   if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
    ```
    Exit 1 means neither changed.
    Route — first match wins:
+   - **If** exit >= 2 → **Failure Path**.
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`, so the pause asks the loop question.
+     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`.
      - Go to **Decision Pause**.
-   - **If** exit 0 → re-run Step 8.
-   - **Else** → **Failure Path**.
+   - **Else** → re-run Step 8.
 
 ### 🔒 Gate 9 — Plan Gaps Remediate
 
@@ -927,16 +922,12 @@ This step checks the whole feature against the plan after the last group, and ag
    Context: You are a subagent in the Build phase. Holistic plan verification (every group), attempt `{HOLISTIC_ATTEMPT}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff; review full feature diff for cross-group integration).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`.
-3. Finish:
+3. Finish and tick satisfied tasks:
    ```bash
-   "{BKIT}" steps finish --workflow=build --step=build-plan-verify-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:next --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-<attempt>.md" --number=10 --post --title="Plan Verify Holistic" --message="chore({FID}): plan-verify-holistic attempt <attempt>"
+   "{BKIT}" steps finish --workflow=build --step=build-plan-verify-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:next --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-<attempt>.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --number=10 --post --title="Plan Verify Holistic" --message="chore({FID}): plan-verify-holistic attempt <attempt>"
    ```
-   Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`.
-4. Tick each group's satisfied tasks, with one call per task group. Set `{GROUP}` to that group and `{VERIFIED_TASKS}` to the numbers `Tasks:` names for it:
-   ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}"
-   ```
-5. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
+   Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`.
+4. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
    ```bash
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-plan-verify-holistic --position=current
    ```
@@ -945,22 +936,22 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log" --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md" --fid={FID} --file="{STATUS}" --workflow=build --step=build-holistic-gate --attempt={HOLISTIC_ATTEMPT}
    ```
    Route:
-   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 6.
+   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 5.
    - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
-6. Finish:
+5. Finish:
    ```bash
    set --
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-holistic-gate:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-holistic-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify-holistic:current "$@" --number=10 --post --title="Holistic Gate" --message="chore({FID}): holistic-gate attempt <attempt>"
    ```
-7. Route — first match wins:
-   - **If** `GATE_VERDICT` = FAIL → sub-step 8, for a round that fixes the gate.
+6. Route — first match wins:
+   - **If** `GATE_VERDICT` = FAIL → sub-step 7, for a round that fixes the gate.
    - **If** `HOLISTIC_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 11.
    - **If** `HOLISTIC_VERDICT` = CONCERNS **and** `HOLISTIC_FAILURES` = 0 **and** `GATE_VERDICT` != FAIL → Step 11. No gap is open: the report's concern is a group count, which the summary lists.
-   - **If** `HOLISTIC_VERDICT` = CONCERNS **or** `HOLISTIC_VERDICT` = FAIL → sub-step 8.
+   - **If** `HOLISTIC_VERDICT` = CONCERNS **or** `HOLISTIC_VERDICT` = FAIL → sub-step 7.
    - **Else** → **Failure Path**.
-8. Route on the holistic fix rounds of this run:
+7. Route on the holistic fix rounds of this run:
    ```bash
    "{BKIT}" counters route --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --file="{STATUS}" --workflow=build --point=build.holistic --continue=within-limit --exceeded=failure-path
    ```
@@ -970,14 +961,14 @@ This step checks the whole feature against the plan after the last group, and ag
    Route — first match wins:
    - **If** exit 1 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.holistic.maxAttempts` is used up.
    - **If** exit 0 **and** `GATE_VERDICT` != FAIL **and** `HOLISTIC_FIXABLE` = false → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause**.
-   - **If** exit 0 → sub-step 9, for a round that fixes the fixable gaps and the gate. Gate failures are always fixed, never asked.
+   - **If** exit 0 → sub-step 8, for a round that fixes the fixable gaps and the gate. Gate failures are always fixed, never asked.
    - **Else** → **Failure Path**.
-9. **Run only if** sub-step 8 **or** the **Decision Pause** routed here. Read status.jsonl and derive the next `STRATEGY`:
+8. **Run only if** sub-step 7 **or** the **Decision Pause** routed here. Read status.jsonl and derive the next `STRATEGY`:
    ```bash
    "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-gaps-remediate-holistic --require=strategy
    ```
    Hold `nextStrategy` as `STRATEGY` and `repeatTests` as `REPEAT_TESTS`.
-   - **If** `HOLISTIC_ATTEMPT` is not held (resumed into this sub-step) → read the last holistic round's attempt back with sub-step 5's `counters derive` block.
+   - **If** `HOLISTIC_ATTEMPT` is not held (resumed into this sub-step) → read the last holistic round's attempt back with sub-step 4's `counters derive` block.
    - **If** `GATE_VERDICT` is not held (resumed into this sub-step) → read the holistic gate's verdict back:
      - **If** `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` does not exist → `GATE_VERDICT` = SKIPPED.
      - **Else** → read the holistic gate's verdict:
@@ -985,33 +976,32 @@ This step checks the whole feature against the plan after the last group, and ag
        "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-holistic-gate --require=verdict
        ```
        Hold `verdict` as `GATE_VERDICT`.
-10. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `spawn_agent` tool (`fork_turns: "none"`):
-    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-    Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
-    Update: Source files.
-    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
-11. Finish. The command records the header's `Strategy`:
+9. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `spawn_agent` tool (`fork_turns: "none"`):
+   Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+   With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
+   Update: Source files.
+   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
+10. Finish. The command records the header's `Strategy`:
     ```bash
     "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
     ```
     **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
     Hold `fields.Fixed` as `HOLISTIC_FIXED`. `verdict` goes only on the row; sub-step 1 judges the fixes. A later PASS holistic verify resolves a gaps-fix FAIL in the summary.
-12. Check that the attempt changed source files or the plan:
+11. Check that the attempt changed source files or the plan:
     ```bash
     cd "{WORKTREE_PATH}" || exit 2
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
-    R=$?; [ "$R" -ne 1 ] && exit "$R"
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+    R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null || R=$?
+    if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
     ```
     Exit 1 means neither changed.
     Route — first match wins:
+    - **If** exit >= 2 → **Failure Path**.
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question.
+      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`.
       - Go to **Decision Pause**.
-    - **If** exit 0 → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
-    - **Else** → **Failure Path**.
+    - **Else** → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
 
 ### 🔒 Gate 10 — Plan Verify Holistic
 
diff --git a/.bkit/cli.md b/.bkit/cli.md
index 07b5145d5..bf14411d6 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -371,7 +371,7 @@ Write a step's status row, finish a step in one call, read a verdict header, che

<!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
 | `done` | workflow | **`--file`** **`--workflow`** **`--step`** `--status` `--verdict` `--agent` `--allowed` `--failures` `--attempt` `--group` `--strategy` `--artifact` `--field` `--parent-sha` `--commit` `--message` | Append a step-done row and commit it (parentSha captured first). Exit 2 on build-plan-tests, build-plan-verify, or code steps in a build run. |
-| `finish` | workflow | **`--file`** **`--workflow`** **`--step`** `--artifact` `--optional-artifact` `--derived-artifact` `--required-derived-artifact` `--agent` `--verdict` `--allowed` `--failures` `--attempt` `--attempt-of` `--count-field` `--group` `--strategy` `--scope` `--field` `--clamp-log` `--docs-only` `--plan` `--parent-sha` `--commit` `--message` `--done-fallback` `--verbose-ci-local` `--number` `--title` `--post` `--group-count` `--link-ref` `--tree` `--owner-repo` `--comment-body` `--comment-field` | End a step: read the verdict header(s), derive the attempt, check the gate, write the row, commit, print the tracker comment; a build code step first runs a declared bkit:generate. Exit 2 on build-plan-tests when the group's planned tests are already proven red in the active run with no subsequent build-plan-verify Loosened restore. Exit 11 on a build tests step that changed an earlier task's recorded test no open task of the group names, and on a code step that changed a recorded planned test; for each refused test, whether its owner task is ticked or open, a code step reuses an open later pure takeover task or adds a takeover task and its build-takeover row, and prints them under contradicts. |
+| `finish` | workflow | **`--file`** **`--workflow`** **`--step`** `--artifact` `--optional-artifact` `--derived-artifact` `--required-derived-artifact` `--agent` `--verdict` `--allowed` `--failures` `--attempt` `--attempt-of` `--count-field` `--group` `--strategy` `--scope` `--field` `--clamp-log` `--docs-only` `--plan` `--green` `--parent-sha` `--commit` `--message` `--done-fallback` `--verbose-ci-local` `--number` `--title` `--post` `--group-count` `--link-ref` `--tree` `--owner-repo` `--comment-body` `--comment-field` | End a step: read the verdict header(s), derive the attempt, check the gate, write the row, commit, print the tracker comment; a build code step first runs a declared bkit:generate. Exit 2 on build-plan-tests when the group's planned tests are already proven red in the active run with no subsequent build-plan-verify Loosened restore. Exit 11 on a build tests step that changed an earlier task's recorded test no open task of the group names, and on a code step that changed a recorded planned test; for each refused test, whether its owner task is ticked or open, a code step reuses an open later pure takeover task or adds a takeover task and its build-takeover row, and prints them under contradicts. |
 | `verdict` | by hand | **`--file`** `--agent` `--allowed` `--field` | Read an artifact's header down to <!-- verdict:end -->. |
 | `gate` | workflow | `--file` `--ref` **`--workflow`** **`--step`** `--group` `--progress-number` `--attempt` `--attempt-of` `--artifact` `--verdict-required` `--agent` `--allowed` `--placeholder` `--fid` `--issue` `--month` `--token` | Mechanical gate checks for one step: placeholders, FID, lock, artifacts, verdict, status row (with its attempt / strategy / scope where the step writes them). |
 | `stub` | workflow | `--from` **`--to`** `--strip-header` | Seed a versioned artifact: copy the prior version, then put a PENDING verdict header on top. |
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 30598833b..4287c0f2a 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -371,7 +371,7 @@ Write a step's status row, finish a step in one call, read a verdict header, che

<!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
 | `done` | workflow | **`--file`** **`--workflow`** **`--step`** `--status` `--verdict` `--agent` `--allowed` `--failures` `--attempt` `--group` `--strategy` `--artifact` `--field` `--parent-sha` `--commit` `--message` | Append a step-done row and commit it (parentSha captured first). Exit 2 on build-plan-tests, build-plan-verify, or code steps in a build run. |
-| `finish` | workflow | **`--file`** **`--workflow`** **`--step`** `--artifact` `--optional-artifact` `--derived-artifact` `--required-derived-artifact` `--agent` `--verdict` `--allowed` `--failures` `--attempt` `--attempt-of` `--count-field` `--group` `--strategy` `--scope` `--field` `--clamp-log` `--docs-only` `--plan` `--parent-sha` `--commit` `--message` `--done-fallback` `--verbose-ci-local` `--number` `--title` `--post` `--group-count` `--link-ref` `--tree` `--owner-repo` `--comment-body` `--comment-field` | End a step: read the verdict header(s), derive the attempt, check the gate, write the row, commit, print the tracker comment; a build code step first runs a declared bkit:generate. Exit 2 on build-plan-tests when the group's planned tests are already proven red in the active run with no subsequent build-plan-verify Loosened restore. Exit 11 on a build tests step that changed an earlier task's recorded test no open task of the group names, and on a code step that changed a recorded planned test; for each refused test, whether its owner task is ticked or open, a code step reuses an open later pure takeover task or adds a takeover task and its build-takeover row, and prints them under contradicts. |
+| `finish` | workflow | **`--file`** **`--workflow`** **`--step`** `--artifact` `--optional-artifact` `--derived-artifact` `--required-derived-artifact` `--agent` `--verdict` `--allowed` `--failures` `--attempt` `--attempt-of` `--count-field` `--group` `--strategy` `--scope` `--field` `--clamp-log` `--docs-only` `--plan` `--green` `--parent-sha` `--commit` `--message` `--done-fallback` `--verbose-ci-local` `--number` `--title` `--post` `--group-count` `--link-ref` `--tree` `--owner-repo` `--comment-body` `--comment-field` | End a step: read the verdict header(s), derive the attempt, check the gate, write the row, commit, print the tracker comment; a build code step first runs a declared bkit:generate. Exit 2 on build-plan-tests when the group's planned tests are already proven red in the active run with no subsequent build-plan-verify Loosened restore. Exit 11 on a build tests step that changed an earlier task's recorded test no open task of the group names, and on a code step that changed a recorded planned test; for each refused test, whether its owner task is ticked or open, a code step reuses an open later pure takeover task or adds a takeover task and its build-takeover row, and prints them under contradicts. |
 | `verdict` | by hand | **`--file`** `--agent` `--allowed` `--field` | Read an artifact's header down to <!-- verdict:end -->. |
 | `gate` | workflow | `--file` `--ref` **`--workflow`** **`--step`** `--group` `--progress-number` `--attempt` `--attempt-of` `--artifact` `--verdict-required` `--agent` `--allowed` `--placeholder` `--fid` `--issue` `--month` `--token` | Mechanical gate checks for one step: placeholders, FID, lock, artifacts, verdict, status row (with its attempt / strategy / scope where the step writes them). |
 | `stub` | workflow | `--from` **`--to`** `--strip-header` | Seed a versioned artifact: copy the prior version, then put a PENDING verdict header on top. |
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index c40991729..7824bf565 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -993,9 +993,9 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 5 — Plan Current | `@bkit-build-plan-current` (skipped when the mechanical trigger clears) | Orchestrator trigger `bkit branches anchor-read --field=baseSha --against-dev-base` reads the plan's `bkit:anchor` (§ Anchor Block) and exits 12 — skipping the judgement, no agent, no artifact, its own comment naming the skip — on any of: no plan, no anchor, `baseSha` unreachable in this clone, nothing landed since it on the `dev` the branch is based on (local `dev` while it is a fast-forward of `origin/dev`, so landings not yet pushed count; else `origin/dev`). Else it prints `value` (= `BASE_SHA`) and `against` (the ref it compared with), and the agent derives its own changed-path list from it, intersects that against the paths the plan's tasks depend on, and reads per-path diffs for the intersection only. `Executable` tasks are not findings; `Reword` / `Broken` are. Judges the plan against the codebase — the design doc is not an input, and `designPath` / `designBaseSha` have no consumer here. The step's `verdict` is advisory on every value — PASS / CONCERNS / FAIL all → Step 6; CONCERNS / FAIL are recorded, comment-posted with `Affected`, and echoed as a console advisory, never blocking. Findings carry into Step 7 as a Read for `@bkit-build-plan-tasks`; build never revises the plan, a re-run of `/bkit-plan` does. |
 | 6 — Install Skills | `@bkit-build-install-skills` (skip if input contains `[skills=false]`) | If new skills installed → commit `chore({FID}): install-skills`. |
 | 7 — Plan Execute | `@bkit-build-plan-tests`, then `@bkit-build-plan-tasks` | `bkit context brief --next` writes `build-brief-{GROUP}-{n}.md` — the group's open task blocks, the earlier tasks they depend on as context, and the plan's `Reuse Inventory` rows and `Architecture & Component Changes` entries naming the open tasks' `CREATE` / `UPDATE` / `DELETE` files (rows and entries past the 8 KB work cap are left out and counted; execute then reads the plan section) — and prints `group` (null → Step 10), `workBytes` and `workCap`. When the session prompt carries run instructions beyond naming the issue, the orchestrator writes them once to `{SESSION_DIR}/brief-note.md` and passes `--note-file`, so each brief ends with a `Deviations` section the agents apply to the tasks it names. A `build-group-start` row records the commit the group starts from, once per group. The orchestrator passes paths only; each agent reads its brief, not the plan and not `build-input-{RUN}.md`. Tests half (§ Test-first): `bkit context brief --group --tests-only --file` writes `build-brief-tests-{GROUP}-{n}.md`, the open task blocks with a planned test left, the `Derived Test Matrix` rows naming their test files, no `Reuse Inventory` or `Architecture` entries; `tests` = 0 → nothing written, the tests half is skipped. `@bkit-build-plan-tests` writes the group's planned tests and nothing else (`steps finish --step=build-plan-tests --plan` refuses a diff touching a file no `TEST FIRST` line of the group names: exit 15, `source`, one re-ask), log `build-plan-tests-{GROUP}-log.md` (`WROTE` / `PASSES` / `BLOCKED` / `SOURCE` lines). Then the orchestrator runs `bkit tests red --group` once for the group: exit 0 or 3 → code half; exit 1 → the tests agent is re-invoked once with the red report, the second red's gaps stand and reach `tests green` as `unproven`, answered once at Step 15. Code half: `@bkit-build-plan-tasks`, per group `build-plan-tasks-{GROUP}-log.md`, attempt-numbered rows (`--attempt-of=build-plan-tasks:next`), one log appended across attempts. Writes stub-first then incremental `DONE — TASK {N}` / `BLOCKED — TASK {N}` log entries via `Bash echo >>`; writes source and never a planned test case (`steps finish` exit 11, `tests` naming each recorded planned test whose own lines changed since its baseline and `contradicts` naming its takeover task, one re-ask; other tests in the same file are free). Does not modify the plan — ticking is verify's job (per-task `Edit`-tick phase after impl is done is a known timeout vector; verify absorbs recovery). `bkit tasks open --plan= --group= --log=` names each task with an unticked box and neither a `DONE` nor a `BLOCKED` line (a ticked task counts as done) and prints `handover`; verdict `HANDOVER` (turn cap near) or `handover` = true (such a task is left — the agent hit its turn cap) → Step 7 re-runs once for that group as a handover, not a failed attempt, its briefs leaving out the `DONE` tasks and the tests already proved red; the tracker comment shows `HANDOVER`; after that the verify→remediate loop (Step 8 → Step 9, bounded by `build.verify.maxAttempts`) absorbs the recovery. Else → Step 8. |
-| 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `bkit tasks tick --plan= --group= --tasks="<numbers>" --green=<tests-green artifact>` writes the `[x]` — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report --no-packing` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question, recommendation taken when `ask` is false or headless). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
+| 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `steps finish --step=build-plan-verify --plan= --green=` writes the `[x]` before the verify commit — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report --no-packing` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question, recommendation taken when `ask` is false or headless). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
 | 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` (only if Step 8 CONCERNS, group gate FAIL, or the fixable-only attempt) | The verify header's `Loosened` line (`VERIFY_LOOSENED`) not `none` → no fixer this round: `@bkit-build-plan-tests` restores each named test (removed or loosened expectations back as at `base`, additions kept, a `WROTE` log line), `steps finish --step=build-plan-tests` commits it, `tests red --group` records it again, Step 8 re-runs. Else attempt-numbered: `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; reads the group's briefs for its task blocks. Group gate FAIL → Context hands the agent the group gate command (`tests run`, log `{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log`): it re-runs it after each fix until exit 0, treats each newly exposed failure as a gap of the same round, sweeps for other tests built on the same failing assumption, and logs `DONE — Group gate: exit 0` (or `BLOCKED — Group gate`); `PASS` needs that line. Prompt-enforced only: Step 8's re-run is the check. Stub-first artifact + flat append-only log (`DONE —` per gap fixed; `BLOCKED —` per blocked gap, appended via `Bash echo >>`); reads glob of own prior attempts to skip already-fixed gaps. Header `Fixed` = gaps with `DONE` this attempt. Resumed into this step (a `retry` decision) → the group's last verify round is read back first: `VERIFY_ATTEMPT` (`counters derive --position=current`), `VERIFY_VERDICT` and the group gate's verdict (`status route`), the gate counted SKIPPED when that round wrote no gate log. No progress — `bkit branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1 (neither source files nor the run's plan file changed), or `Fixed` = 0 → § Decision Pause; verify never re-runs on unchanged code and plan. Else re-run Step 8 (its next row is the next `VERIFY_ATTEMPT`). No progress after a red gate → the loop question with the base-check verdict, not a bare stop. Over `build.verify.maxAttempts` → Failure Path. |
-| 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers per group on the header's `Tasks` line and the workflow ticks them — one `bkit tasks tick --plan= --group= --tasks="<numbers>"` call per task group; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`), recommendation taken when `ask` is false or headless; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, strategy from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). |
+| 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers on the header's `Tasks` line and `steps finish --step=build-plan-verify-holistic --plan=` ticks them across groups before the verify commit; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`), recommendation taken when `ask` is false or headless; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, strategy from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). |
 | 11 — Build Challenge | `@bkit-build-challenge-2`, plus `@bkit-build-challenge-1` on a large change (parallel) | At most `build.challenge.maxAttempts` rounds (`CHALLENGE_MAX`, `counters max --point=build.challenge`; `challenge merge --round` refuses a round over it, exit 2 → Failure Path): `CHALLENGE_DONE` (`bkit status resume` `challengeDone`, the last round already merged) → Step 12 without reviewing again. `bkit challenge gate` fetches `origin dev` (offline → the last fetch, logged), then sizes the diff from the feature's start commit, on every pass (`docs/plans/**` excluded): under 300 lines and 10 files is small → the security reviewer (`-2`) runs alone and the finish and merge drop challenge-1's artifact and report; else both run. Each reviewer reads the same `tmp/bkit-diff-{FID}.md`, written just before (§ Diff per reader); on `partial diff coverage` challenge-2 runs a targeted `git diff` on each omitted file touching a security-relevant path. Reviewers read the plan and the diff only. Each writes every finding as one task block under `Findings Log` (`build-challenge-1.md`, `build-challenge-2.md`): severity, class, `Fixable`, `Location`, the `Goal` mark (`in`, `out`, or `unnamed-attacker` from the security reviewer), `DONE WHEN`, and a `TEST FIRST` for every finding. `bkit challenge merge --plan={FID}-plan.md` then appends the in-goal `CRITICAL\|HIGH\|MEDIUM` findings to the plan as task blocks stamped `**Round:** N`, in new last groups of <= `bkit.workflows.tasks.maxPerGroup` tasks, plus one `Derived Test Matrix` row per appended task's test when the plan carries the table; a finding at the `Location` and severity of an earlier challenge task that is still open reopens that task instead (its `**Round:**` line gains the round, e.g. `1, 2`; listed in `reopened` and `fixTasks`), one already done in an earlier round gets a new task; writes each `LOW` one as a `docs/deferrals.jsonl` row (`reason` `low-severity`), writes each out-of-goal finding (`out`, or `unnamed-attacker` below `HIGH`) as a deferral row with `reason` `out-of-goal` and never a task (the build summary lists them), drops findings a `build-decision-*.md` item accepted, and prints the route: `none` → Step 12; `fix` (every task fixable, in any round) → Step 7, whose brief takes the first new group, `CHALLENGE_ROUND` + 1 before the last round, `CHALLENGE_DONE` = true in it; `pause` (a `**Fixable:** false` task, an in-goal count that did not fall from round 1 to round 2 (`trend` `stuck` or `worse`, held as `CHALLENGE_TREND` with `CHALLENGE_IN_GOAL_COUNTS`; the Decision Pause asks about each task of `CHALLENGE_TASKS`), or more findings than one merge takes, which writes the round's `LOW` and `out-of-goal` deferral rows, then lists the in-goal locations as `CHALLENGE_OVERFLOW_LOCATIONS`) → § Decision Pause. A re-run on the same reports appends nothing. Exit 22 (a report not in task-block form) or exit 23 (the findings fail `plan-check`: a missing `TEST FIRST`, a test cap passed; `problems` printed) → reviewers re-run once with the reason in their Context, then Failure Path. Resumed into an open challenge Decision Pause → the limit read (`CHALLENGE_MAX`) and sub-steps 2 and 5 run again (the merge finds its tasks in the plan, writes nothing and prints the round's open tasks as `fixTasks`) → back to the pause's question. The challenge row carries the `round` it ran as (`--field=round=`); `bkit status resume` reads it back as `challengeRound` — one more once a challenge's merge wrote tasks (its next row is `build-plan-tasks` or `build-decision`, not `build-run-tests`), at most `CHALLENGE_MAX`; `challengeDone` = true once a last-round challenge row has a route row after it. |
 | 12 — Run Tests | — | `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration`, `static-unit` (§ Local gate scripts) — and saves the full output to `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log`; `--artifact` writes a copy clamped with `debug-evidence` to `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, which rides the step's commit (row `artifacts` + `clamped`), so the log survives the worktree. `.md`, not `.log`: `*.log` is gitignored. Exit 3 (no gate declared) / 4 (gate could not run, 126 / 127) → Failure Path, never a FAIL verdict. Pre-PR: no E2E (CI covers it on the resulting PR). Build does not run the live tier — the @live boundary needs a deployed URL, so it is validated post-merge by the push-only `bkit-tests-live` CI canary and reproduced on demand via `/bkit-debug`; build gates on local tiers only and records no `testsLiveSkipped` (out of build's scope by design, not skipped). A repo gating unit branch-coverage puts `test:coverage:unit` in `bkit:lane:unit`, so this gate and the CI unit lane run the same `package.json` script (one source for the threshold) and a coverage regression fails in the worktree here instead of only on the PR. `TEST_VERDICT` = PASS → Step 15. FAIL with a round left under `build.tests.maxAttempts` → `counters progress --check=build-run-tests --fix=build-failure-remediate`: `trend` `stuck` or `worse` → § Decision Pause (`TESTS_LOOP`: Stop / Try again), else Step 13 without asking; none left → § Decision Pause (`TESTS_LOOP`), recommendation taken when `ask` is false or headless. |
 | 13 — Failure Diagnose | `@bkit-debug-failure-diagnose` (only if Step 12 FAIL) | Gets `Strategy` and, when any test failed in an earlier round too, `Repeat tests` (`status route` `nextStrategy` / `repeatTests`), as Steps 9 and 10's fix rounds do. Reads the committed Step 12 test log `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`. Writes `build-failure-diagnose-{TEST_ATTEMPT}.md`. Resumed into Steps 13-14 → `TEST_ATTEMPT` is read back (`counters derive --step=build-run-tests --position=current`). |
@@ -1021,7 +1021,7 @@ One mechanism for every build question: verify gaps logged `Fixable: false`, a n
 - **Accept** by the owner: written ONLY after explicit human approval of that item. Agents NEVER write one on their own judgement. An `exception-refused` gap or an `UNPROVEN` item → a `**TEST EXCEPTION:**` field in the task's block, committed alone (`git commit -- {plan}`) so `tests green` honours them; each entry ends `— {reason} (owner, {YYYY-MM-DD})`, and the field replaces the task's existing one, never a second, so the plan-alone commit always changes its lines and blame points at it; other → `docs/decisions.jsonl` row (`by.step` `build-decision`, `rationale` `accepted by owner: …`). Verify and `bkit challenge merge` read the decision files' answers and drop accepted items. An accepted challenge task is also ticked `[x]` and its title ends ` — accepted by owner`, so the summary does not count it as unfinished. Group-gate failures are never items.
 - **Accept (assumed):** taken without the owner — a `decision-answer` row with `assumed: true` (`by` `headless`, with the runtime and reason). Settled for this build (verify, `acceptedLocations()`, gaps-remediate treat it as accepted), but it is not an acceptance: no `docs/decisions.jsonl` row, no `TEST EXCEPTION`. The build summary lists each one under `## Decisions Taken Without You` and keeps the verdict at CONCERNS; `/bkit-ship` asks the owner to confirm it (§ `/bkit-ship`, Confirm Assumed Items).
 - **Fix now:** a new task block with `DONE WHEN` + `TEST FIRST` and one `Derived Test Matrix` row per test in it, numbered above the plan's highest task. From verify: inside the paused group when it stays within `bkit.workflows.tasks.maxPerGroup` tasks and `bkit.workflows.tasks.maxTestsPerGroup` tests, else a new group straight after it, every later group renumbered. From holistic, tests or challenge: a new last group. The pause writes no test or fix code: Step 7 writes each test with `@bkit-build-plan-tests`, records its red with `tests red`, and only then writes the fix with `@bkit-build-plan-tasks`. Then `tests plan-check --no-packing` (non-zero → Failure Path) → Step 7, whose brief picks the group holding the open task → Step 8 → onward. Fix now on a challenge task rewrites that task in place to the owner's direction (its `DONE WHEN`, `TEST FIRST` and `Derived Test Matrix` rows, keeping its number, title, group and meta line), and a challenge-originated fix reaches the challenge reviewers again through Steps 10-11. Each `Fix now` item then gets its task recorded with `decisions apply --fix-task`, passed alone when the answer is already recorded, so the row keeps who answered; an item whose row already has a `fixTask` reuses that task. Step 5 records it right after the task block, before `tests plan-check`, so a run stopped between the two finds it on resume. Taken without asking → a `Fix now` row with `by` `headless`.
-- **Try again** (loop questions only): when `decisions counts` prints `gateRerun` = true for a verify or holistic pause, `decisions route` sends the run to that gate first (Step 8 sub-step 8 or Step 10 sub-step 5, or Step 7 while a takeover task is unticked). Session and resume retries keep `--since-pass-of` and the base fallback. A nonempty selection runs the gate and refreshes its evidence. A zero-file selection records PASS with `0 changed files` in the scope and attaches no artifact or clamp record to the step. A gate that remains red takes the fix round. Otherwise, run one more fix round on the same problems, leaving the items undecided. `From: verify` → Step 9, `From: holistic` → Step 10's fix round, `From: tests` → Step 13. The round counts against the same limit. A verify or holistic pause at its used-up limit asks the loop question too (`--loop=verify`, `--loop=holistic`); with `ask` false or headless the recommendation is taken.
+- **Try again** (loop questions only): when `decisions counts` prints `gateRerun` = true for a verify or holistic pause, `decisions route` sends the run to that gate first (Step 8 sub-step 7 or Step 10 sub-step 4, or Step 7 while a takeover task is unticked). Session and resume retries keep `--since-pass-of` and the base fallback. A nonempty selection runs the gate and refreshes its evidence. A zero-file selection records PASS with `0 changed files` in the scope and attaches no artifact or clamp record to the step. A gate that remains red takes the fix round. Otherwise, run one more fix round on the same problems, leaving the items undecided. `From: verify` → Step 9, `From: holistic` → Step 10's fix round, `From: tests` → Step 13. The round counts against the same limit. A verify or holistic pause at its used-up limit asks the loop question too (`--loop=verify`, `--loop=holistic`); with `ask` false or headless the recommendation is taken.
 - **Allowance:** `decisions route` runs the grant for every route but Stop from a verify, holistic or tests pause, for that loop (holistic counts the run's fix rounds against `build.holistic`); it writes a row only when the limit is used up and `ask` is true.
 - **Then:** `steps finish --step=build-decision --field=route={fix|retry|verify|holistic|tests|summary|continue} --comment-body` (decision posted to the tracker) → the step `bkit decisions route --file=` prints. `DECISION_ROUTES` in `step-table.ts` is the one table of routes (`fix`, `retry`, `continue`, `verify`, `holistic`, `tests`, `summary`); the command reads it, ticks the accepted gaps' tasks once, grants the allowance and settles the challenge round, and prints `route`, `record` (the route to record: the re-run check for a gate re-run), `step`, `number`, `subStep`, `gateRerun`, `rerunFrom`, `pendingTakeovers`, `challengeRound`, `challengeDone` and `recovery`. A holistic route goes to Step 7 first while a takeover task is unticked, and to Step 10 otherwise. Missing verification evidence: `recovery` = true, or `status resume` `verificationRecovery` non-null, restarts the full group or whole-build verification at sub-step 1 with nothing granted or ticked, and the fresh verdict routes. A source change since a verification is a committed code file (the `branches scan-diff --code` set, minus the run's log folder) changed between the commit that holds the verify row (or the same verification's gate row, when one follows it) and `HEAD`. Untracked and uncommitted files never count. When no commit holding the row is found, the answer is unknown, which means recovery. The row's `route` is what `bkit status resume` reads to resume after a decision: `retry` resumes at Step 9 (`build-plan-gaps-remediate`) when the paused step was `build-plan-verify` or `build-group-gate`, at Step 10's fix round (`build-plan-gaps-remediate-holistic`) when it was `build-plan-verify-holistic` or `build-plan-gaps-remediate-holistic`, at Step 13 (`build-failure-diagnose`) when it was `build-run-tests`. A challenge decision with a fix to run → `fix`; one already in the last round also sets `CHALLENGE_DONE`, so the challenge goes on to Step 12.
 - **Fixer reads the answer:** Step 9 and Step 10's fix round (`@bkit-build-plan-gaps-remediate`) and Step 13 (`@bkit-debug-failure-diagnose`) read the newest `build-decision-{RUN}-*.md`: each runs `bkit decisions answers --file=<the decision file>` and follows its output plus the file's `Owner:` lines, so the owner's words reach the next round (an answer whose `by` is not `owner` is not the owner's). Step 7's agents read a `Fix now` direction from the task block in their brief, and Steps 8-10 run `decisions answers` the same way. No subagent learns an owner's answer from a paraphrase in its `Context` (the build's **Owner decisions** contract line). The `STANDARD → PIVOT → FINAL` ladder reads every run and is not reset by a decision: each further round moves up a rung, `FINAL` stays `FINAL`.
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index f8dfa778c..1bfe2d15f 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -1,7 +1,7 @@
 // Workflow shapes the reviews pinned: each test reads the shipped `.bkit/core/workflows/*.md`
 // and fails when the shape a command or route depends on is gone.
 
-import { execFileSync } from "node:child_process";
+import { execFileSync, spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
@@ -734,9 +734,9 @@ describe("resume facts", () => {
     const verify = lines.find((line) => /`rerunFrom` = `verify`/.test(line))!;
     const holistic = lines.find((line) => /`rerunFrom` = `holistic`/.test(line))!;
     expect(verify).toContain("Pending takeovers");
-    expect(verify).toMatch(/`VERIFY_VERDICT` = PASS[^\n]*Step 8 sub-step 8/);
+    expect(verify).toMatch(/`VERIFY_VERDICT` = PASS[^\n]*Step 8 sub-step 7/);
     expect(holistic).toContain("Pending takeovers");
-    expect(holistic).toMatch(/`HOLISTIC_VERDICT` = PASS[^\n]*Step 10 sub-step 5/);
+    expect(holistic).toMatch(/`HOLISTIC_VERDICT` = PASS[^\n]*Step 10 sub-step 4/);
     expect(jump).toMatch(/\*\*Else\*\* → the printed step and sub-step/);
     const resume = bulletBlock(workflow("build"), "Resume");
     expect(resume).toContain("`--rerun` added");
@@ -1622,8 +1622,8 @@ describe("build", () => {
     expect(fixChecks[0]).toContain("--no-packing");
 
     const step8 = stepBody(build, /Step 8 — Plan Verify/);
-    const sub7 = step8.slice(step8.indexOf("7. Route:"), step8.indexOf("8. Test group files"));
-    const step8Checks = commandLines(sub7, "tests plan-check");
+    const sub6 = step8.slice(step8.indexOf("6. Route:"), step8.indexOf("7. Test group files"));
+    const step8Checks = commandLines(sub6, "tests plan-check");
     expect(step8Checks).toHaveLength(1);
     expect(step8Checks[0]).toContain("--no-packing");
 
@@ -3390,8 +3390,195 @@ describe("build gaps-fix source checks", () => {
     expect(in10[1]).toContain('--file="{STATUS}"');
     expect(in10[1]).toContain(planFlag);
   });
+
+  it("Step 8 does not leave an uncommitted tasks tick plan edit before Step 9 plan scan-diff", () => {
+    const cases = [
+      {
+        label: "Step 8",
+        body: stepBody(build, /Step 8 — Plan Verify/),
+        finishStep: "build-plan-verify",
+        nextBoundary: /\n\d+\. Route:/,
+      },
+      {
+        label: "Step 10",
+        body: stepBody(build, /Step 10 — Plan Verify Holistic/),
+        finishStep: "build-plan-verify-holistic",
+        nextBoundary: /tests run --gate=/,
+      },
+    ];
+    for (const { label, body, finishStep, nextBoundary } of cases) {
+      expect(
+        verifyTickCommittedAtBoundary(body, finishStep, nextBoundary),
+        `${label}: tasks tick must be folded into or committed at ${finishStep} before the fix round plan scan-diff`,
+      ).toBe(true);
+    }
+  });
+
+  it("build gaps-fix no-progress blocks run the plan fallback under set -e and avoid exiting the host shell on exit 0", () => {
+    const fakeBkit = [
+      "fake_bkit() {",
+      '  case " $* " in',
+      '    *" --code "*) printf "%s\\n" "code" >&2; return "$CODE_RC" ;;',
+      '    *" --paths="*) printf "%s\\n" "paths" >&2; return "$PATHS_RC" ;;',
+      '    *) printf "%s\\n" "unexpected:$*" >&2; return 99 ;;',
+      "  esac",
+      "}",
+    ].join("\n");
+
+    const cases = [
+      {
+        label: "Step 9",
+        body: stepBody(build, /Step 9 — /),
+        sinceStep: "build-plan-gaps-remediate",
+      },
+      {
+        label: "Step 10",
+        body: stepBody(build, /Step 10 — Plan Verify Holistic/),
+        sinceStep: "build-plan-gaps-remediate-holistic",
+      },
+    ];
+
+    for (const { label, body, sinceStep } of cases) {
+      const fence = [...body.matchAll(/```bash\n([\s\S]*?)```/g)]
+        .map((m) => m[1]!)
+        .find((b) => b.includes(`--since-step=${sinceStep}`));
+      expect(fence, `${label}: missing scan-diff bash fence`).toBeDefined();
+      const rendered = fence!
+        .replaceAll("{WORKTREE_PATH}", os.tmpdir())
+        .replaceAll("{BKIT}", "fake_bkit")
+        .replaceAll("{STATUS}", "status.jsonl")
+        .replaceAll("{YYYYMM}", "202612")
+        .replaceAll("{FID}", "1216");
+
+      const runStrict = (codeRc: number, pathsRc: number) =>
+        spawnSync("sh", ["-ec", `${fakeBkit}\n${rendered}`], {
+          encoding: "utf8",
+          env: { ...process.env, CODE_RC: String(codeRc), PATHS_RC: String(pathsRc) },
+        });
+
+      const planOnly = runStrict(1, 0);
+      expect(planOnly.status, `${label}: sh -e plan-only fallback status`).toBe(0);
+      expect(planOnly.stderr.trim().split("\n"), `${label}: sh -e plan-only calls`).toEqual([
+        "code",
+        "paths",
+      ]);
+
+      const neither = runStrict(1, 1);
+      expect(neither.status, `${label}: sh -e no-change status`).toBe(1);
+      expect(neither.stderr.trim().split("\n"), `${label}: sh -e no-change calls`).toEqual([
+        "code",
+        "paths",
+      ]);
+
+      const diffFailed = runStrict(23, 0);
+      expect(diffFailed.status, `${label}: sh -e EXIT_DIFF_FAILED status`).toBe(23);
+      expect(
+        diffFailed.stderr.trim().split("\n"),
+        `${label}: sh -e EXIT_DIFF_FAILED calls`,
+      ).toEqual(["code"]);
+
+      const wrapperScript = [
+        fakeBkit,
+        rendered,
+        "BLOCK_STATUS=$?",
+        'printf "AFTER:%s:%s\\n" "$BLOCK_STATUS" "$(pwd)"',
+      ].join("\n");
+      const sourceEdit = spawnSync("sh", ["-c", wrapperScript], {
+        encoding: "utf8",
+        env: { ...process.env, CODE_RC: "0", PATHS_RC: "1" },
+      });
+      expect(sourceEdit.status, `${label}: cwd wrapper source-edit status`).toBe(0);
+      expect(sourceEdit.stdout, `${label}: cwd wrapper must continue after exit 0`).toMatch(
+        /^AFTER:0:.+/m,
+      );
+      expect(
+        sourceEdit.stderr.trim().split("\n"),
+        `${label}: cwd wrapper source-edit calls`,
+      ).toEqual(["code"]);
+    }
+  });
+
+  it("build gaps-fix no-progress blocks route non-0 and non-1 exits to Failure Path before Fixed 0", () => {
+    const cases = [
+      {
+        label: "Step 9",
+        body: stepBody(build, /Step 9 — /),
+        fixedVar: "VERIFY_FIXED",
+      },
+      {
+        label: "Step 10",
+        body: stepBody(build, /Step 10 — Plan Verify Holistic/),
+        fixedVar: "HOLISTIC_FIXED",
+      },
+    ];
+
+    for (const { label, body, fixedVar } of cases) {
+      const { hasFirstMatch, failureIdx, fixedZeroIdx } = noProgressRouteOrder(body, fixedVar);
+      expect(hasFirstMatch, `${label}: missing first-match route`).toBe(true);
+      expect(
+        failureIdx,
+        `${label}: must route non-0 and non-1 exits to Failure Path with an explicit If condition`,
+      ).toBeGreaterThanOrEqual(0);
+      expect(fixedZeroIdx, `${label}: missing ${fixedVar} = 0 route`).toBeGreaterThanOrEqual(0);
+      expect(
+        failureIdx,
+        `${label}: non-0/non-1 Failure Path route must precede ${fixedVar} = 0`,
+      ).toBeLessThan(fixedZeroIdx);
+    }
+  });
 });
 
+function verifyTickCommittedAtBoundary(
+  body: string,
+  finishStep: string,
+  nextBoundary: RegExp,
+): boolean {
+  const finishLine = commandLines(body, "steps finish").find((l) =>
+    l.includes(`--step=${finishStep} `),
+  );
+  const finishAt = body.indexOf(`--step=${finishStep} `);
+  if (!finishLine || finishAt < 0) return false;
+  const beforeFinish = body.slice(0, finishAt);
+  const afterFinish = body.slice(finishAt);
+  const ticksAfter = commandLines(afterFinish, "tasks tick");
+  if (ticksAfter.length === 0) {
+    return (
+      commandLines(beforeFinish, "tasks tick").length > 0 ||
+      finishLine.includes("--plan=") ||
+      /--tick\b/.test(finishLine)
+    );
+  }
+  const boundaryMatch = nextBoundary.exec(afterFinish);
+  if (!boundaryMatch) return false;
+  const betweenFinishAndFix = afterFinish.slice(0, boundaryMatch.index);
+  return (
+    ticksAfter.every((l) => l.includes("--commit")) || /\bgit commit\b/.test(betweenFinishAndFix)
+  );
+}
+
+function noProgressRouteOrder(
+  body: string,
+  fixedVar: string,
+): { hasFirstMatch: boolean; failureIdx: number; fixedZeroIdx: number } {
+  const scanAt = body.lastIndexOf("branches scan-diff");
+  if (scanAt < 0) return { hasFirstMatch: false, failureIdx: -1, fixedZeroIdx: -1 };
+  const afterScan = body.slice(scanAt);
+  const gateAt = afterScan.indexOf("### 🔒 Gate");
+  const route = gateAt === -1 ? afterScan : afterScan.slice(0, gateAt);
+  const bullets = route.split("\n").filter((l) => /^\s*- \*\*(?:If|Else)\*\*/.test(l));
+  const failureIdx = bullets.findIndex(
+    (l) =>
+      l.includes("**Failure Path**") &&
+      /\*\*If\*\*[^\n]*exit[^\n]*(?:>=?\s*2|not\s+0|!=?\s*0|neither\s+0|other\s+than\s+0)/i.test(l),
+  );
+  const fixedZeroIdx = bullets.findIndex((l) => new RegExp(`\`${fixedVar}\`\\s*=\\s*0`).test(l));
+  return {
+    hasFirstMatch: route.includes("Route — first match wins:"),
+    failureIdx,
+    fixedZeroIdx,
+  };
+}
+
 describe("Owner Answers comment posts", () => {
   const statusFlag = '--file="{REPO_ROOT}/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl"';
 
@@ -3561,10 +3748,10 @@ describe("Decision Pause routing and Debug loop questions live in the engine", (
     // The route the engine prints is held, and the gate re-run jumps keep their PASS holds.
     expect(pause).toMatch(/`DECISION_ROUTE`/);
     expect(pause).toMatch(
-      /`VERIFY_VERDICT` = `?PASS`?[^\n]*(?:sub-step 8)|(?:sub-step 8)[^\n]*`VERIFY_VERDICT` = `?PASS/,
+      /`VERIFY_VERDICT` = `?PASS`?[^\n]*(?:sub-step 7)|(?:sub-step 7)[^\n]*`VERIFY_VERDICT` = `?PASS/,
     );
     expect(pause).toMatch(
-      /`HOLISTIC_VERDICT` = `?PASS`?[^\n]*(?:sub-step 5)|(?:sub-step 5)[^\n]*`HOLISTIC_VERDICT` = `?PASS/,
+      /`HOLISTIC_VERDICT` = `?PASS`?[^\n]*(?:sub-step 4)|(?:sub-step 4)[^\n]*`HOLISTIC_VERDICT` = `?PASS/,
     );
     // No prose route table: no line picks a step from the route and `From:`.
     const table = pause
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 592797a6a..5e4161937 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -4763,7 +4763,7 @@ describe("bkit decisions route", () => {
         pause: pauseText({ from: "verify", headers: gateFail, loop: "A", items: [] }),
         step: "build-plan-verify",
         number: 8,
-        shape: { subStep: 8 },
+        shape: { subStep: 7 },
         gateRerun: true,
       },
       {
@@ -4771,7 +4771,7 @@ describe("bkit decisions route", () => {
         pause: pauseText({ from: "holistic", headers: gateFail, loop: "A", items: [] }),
         step: "build-plan-verify-holistic",
         number: 10,
-        shape: { subStep: 5 },
+        shape: { subStep: 4 },
         gateRerun: true,
       },
       {
@@ -4786,7 +4786,7 @@ describe("bkit decisions route", () => {
         pause: pauseText({ from: "holistic", headers: gateFail, loop: "A", items: ACCEPT }),
         step: "build-plan-gaps-remediate-holistic",
         number: 10,
-        shape: { subStep: 9 },
+        shape: { subStep: 8 },
         gateRerun: false,
       },
     ];
@@ -4812,13 +4812,13 @@ describe("bkit decisions route", () => {
     const unrecorded = await withTakeover(false).route();
     expect(unrecorded.json).toMatchObject({
       step: "build-plan-verify",
-      subStep: 8,
+      subStep: 7,
       pendingTakeovers: true,
     });
     const recorded = await withTakeover(true).route();
     expect(recorded.json).toMatchObject({
       step: "build-plan-verify",
-      subStep: 8,
+      subStep: 7,
       pendingTakeovers: false,
     });
   });
@@ -4854,7 +4854,7 @@ describe("bkit decisions route", () => {
         route: "continue",
         ...toStep7,
       });
-      // --rerun on an OPEN gate-only holistic pause: Step 7, not Step 10 sub-step 5.
+      // --rerun on an OPEN gate-only holistic pause: Step 7, not Step 10 sub-step 4.
       const rerun = fixture({
         pause: pauseText({
           from: "holistic",
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index ae4daa1da..87dbfbccf 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -1488,9 +1488,9 @@ export const decisionsCommand: CommandSpec = {
               target === "build-plan-tasks"
                 ? 1
                 : g.rerunFrom === "verify"
-                  ? 8
+                  ? 7
                   : g.rerunFrom === "holistic"
-                    ? 5
+                    ? 4
                     : 1,
             gateRerun: true,
             rerunFrom: g.rerunFrom,
@@ -1554,8 +1554,8 @@ export const decisionsCommand: CommandSpec = {
         if (route === "retry" && rerun.gateRerun && rerun.rerunFrom !== null) {
           target = resolveDecisionTarget("build", rerun.rerunFrom, undefined, { openTakeover });
           if (target !== "build-plan-tasks")
-            subStep = rerun.rerunFrom === "verify" ? 8 : rerun.rerunFrom === "holistic" ? 5 : 1;
-        } else if (target === "build-plan-gaps-remediate-holistic") subStep = 9;
+            subStep = rerun.rerunFrom === "verify" ? 7 : rerun.rerunFrom === "holistic" ? 4 : 1;
+        } else if (target === "build-plan-gaps-remediate-holistic") subStep = 8;
         if (target === undefined)
           return refuse(`no step follows route ${route} from a ${from || "headerless"} pause`);
 
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index f420df81a..f3a43fece 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -5972,4 +5972,306 @@ describe("bkit steps finish — a build code step makes the generated output cur
     expect(rerun.code, rerun.err).toBe(0);
     expect(git(cwd, "rev-parse", "HEAD")).not.toBe(headBefore);
   });
+
+  it("folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step", async () => {
+    const cwd = repo();
+    fs.mkdirSync(path.join(cwd, "docs/plans/202612/logs/1-x"), { recursive: true });
+    const planRel = "docs/plans/202612/1-x-plan.md";
+    const statusRel = "docs/plans/202612/logs/1-x/status.jsonl";
+    const planBody = [
+      "# Plan",
+      "",
+      "<!-- bkit:group 1 start -->",
+      "### TASK GROUP 1: Demo",
+      "",
+      "<!-- bkit:task 1 start -->",
+      "- [ ] **TASK 1:** First task",
+      "<!-- bkit:task 1 end -->",
+      "",
+      "<!-- bkit:task 2 start -->",
+      "- [ ] **TASK 2:** Second task",
+      "<!-- bkit:task 2 end -->",
+      "",
+      "<!-- bkit:task 3 start -->",
+      "- [ ] **TASK 3:** Gapped task",
+      "<!-- bkit:task 3 end -->",
+      "<!-- bkit:group 1 end -->",
+      "",
+    ].join("\n");
+    write(cwd, planRel, planBody);
+    const baseSha = git(cwd, "rev-parse", "HEAD");
+    write(
+      cwd,
+      statusRel,
+      JSON.stringify({
+        type: "workflow-started",
+        workflow: "build",
+        at: "2026-12-14T10:00:00Z",
+        parentSha: baseSha,
+      }) + "\n",
+    );
+    git(cwd, "add", "-A");
+    git(cwd, "commit", "-q", "-m", "start build");
+
+    const greenRel = "docs/plans/202612/logs/1-x/build-tests-green-1-1.md";
+    write(
+      cwd,
+      greenRel,
+      [
+        "Enforced: true",
+        "Verdict: FAIL",
+        "Gaps: 1",
+        "Unproven: 0",
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "## Gaps",
+        "",
+        "- Task 3 `red`: test still failing",
+        "",
+      ].join("\n"),
+    );
+    const verifyRel = "docs/plans/202612/logs/1-x/build-plan-verify-1-1.md";
+    write(
+      cwd,
+      verifyRel,
+      [
+        "Verdict: CONCERNS",
+        "Failures: 1",
+        "Fixable: true",
+        "Tasks: 2, 3",
+        "Loosened: none",
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "# Verify",
+        "",
+        "## Scope",
+        "Group 1",
+        "",
+        "## Groups Verified",
+        "None",
+        "",
+        "## Integration Gaps",
+        "None",
+        "",
+        "## Previously Attempted",
+        "None",
+        "",
+        "## Notes",
+        "Task 2 done; Task 1 open; Task 3 gapped by tests green.",
+        "",
+        "## Identified Gaps Log",
+        "TASK 1: missing implementation — Fixable: true",
+        "",
+      ].join("\n"),
+    );
+
+    const verified = await run(cwd, [
+      "steps",
+      "finish",
+      `--file=${statusRel}`,
+      "--workflow=build",
+      "--step=build-plan-verify",
+      "--group=1",
+      "--attempt-of=build-plan-verify:next",
+      "--agent=bkit-build-plan-verify",
+      `--artifact=docs/plans/202612/logs/1-x/build-plan-verify-1-<attempt>.md`,
+      `--plan=${planRel}`,
+      `--green=docs/plans/202612/logs/1-x/build-tests-green-1-<attempt>.md`,
+      "--message=chore(1-x): plan-verify group 1 attempt <attempt>",
+    ]);
+    expect(verified.code, verified.err).toBe(0);
+    expect(verified.json.ticked).toEqual([2]);
+    const planAfterVerify = fs.readFileSync(path.join(cwd, planRel), "utf-8");
+    expect(planAfterVerify).toContain("- [ ] **TASK 1:**");
+    expect(planAfterVerify).toContain("- [x] **TASK 2:**");
+    expect(planAfterVerify).toContain("- [ ] **TASK 3:**");
+    // Working tree is clean: the [x] tick landed inside the build-plan-verify commit.
+    expect(git(cwd, "status", "--porcelain")).toBe("");
+
+    // Step 9 runs an empty / log-only fix round (build-group-gate was skipped on CONCERNS).
+    const fixLogRel = "docs/plans/202612/logs/1-x/build-plan-gaps-remediate-1-1-log.md";
+    write(
+      cwd,
+      fixLogRel,
+      [
+        "Verdict: PASS",
+        "Strategy: STANDARD",
+        "Fixed: 1",
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "# Plan Gaps",
+        "",
+        "## Remediation Log",
+        "DONE — Gap 1: log-only round",
+        "",
+      ].join("\n"),
+    );
+    const fixFinish = await run(cwd, [
+      "steps",
+      "finish",
+      `--file=${statusRel}`,
+      "--workflow=build",
+      "--step=build-plan-gaps-remediate",
+      "--group=1",
+      "--attempt-of=build-plan-verify:current",
+      "--agent=bkit-build-plan-gaps-remediate",
+      `--artifact=${fixLogRel}`,
+      "--message=chore(1-x): plan-gaps-remediate group 1 attempt 1",
+    ]);
+    expect(fixFinish.code, fixFinish.err).toBe(0);
+
+    // stepBase for build-plan-gaps-remediate resolves the build-plan-verify commit (which already
+    // holds Task 2's [x] tick), so scan-diff --since-step on the plan file exits 1 (no progress).
+    const noProgress = await run(cwd, [
+      "branches",
+      "scan-diff",
+      "--since-step=build-plan-gaps-remediate",
+      `--file=${statusRel}`,
+      "--paths=^docs/plans/202612/1-x-plan\\.md$",
+    ]);
+    expect(noProgress.code, noProgress.err).toBe(1);
+
+    // A fix round that genuinely edits the plan file (e.g. fixing a matrix row) exits 0.
+    write(cwd, planRel, planAfterVerify + "\n<!-- matrix update -->\n");
+    const fixLog2Rel = "docs/plans/202612/logs/1-x/build-plan-gaps-remediate-1-2-log.md";
+    write(
+      cwd,
+      fixLog2Rel,
+      [
+        "Verdict: PASS",
+        "Strategy: PIVOT",
+        "Fixed: 1",
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "# Plan Gaps",
+        "",
+        "## Remediation Log",
+        "DONE — Gap 1: updated plan matrix",
+        "",
+      ].join("\n"),
+    );
+    const fixFinish2 = await run(cwd, [
+      "steps",
+      "finish",
+      `--file=${statusRel}`,
+      "--workflow=build",
+      "--step=build-plan-gaps-remediate",
+      "--group=1",
+      "--attempt=2",
+      "--agent=bkit-build-plan-gaps-remediate",
+      `--artifact=${fixLog2Rel}`,
+      "--message=chore(1-x): plan-gaps-remediate group 1 attempt 2",
+    ]);
+    expect(fixFinish2.code, fixFinish2.err).toBe(0);
+
+    const planProgress = await run(cwd, [
+      "branches",
+      "scan-diff",
+      "--since-step=build-plan-gaps-remediate",
+      `--file=${statusRel}`,
+      "--paths=^docs/plans/202612/1-x-plan\\.md$",
+    ]);
+    expect(planProgress.code, planProgress.err).toBe(0);
+  });
+
+  it("folds cross-group task ticking into build-plan-verify-holistic commit", async () => {
+    const cwd = repo();
+    fs.mkdirSync(path.join(cwd, "docs/plans/202612/logs/1-x"), { recursive: true });
+    const planRel = "docs/plans/202612/1-x-plan.md";
+    const statusRel = "docs/plans/202612/logs/1-x/status.jsonl";
+    write(
+      cwd,
+      planRel,
+      [
+        "# Plan",
+        "",
+        "<!-- bkit:group 1 start -->",
+        "### TASK GROUP 1: First",
+        "",
+        "<!-- bkit:task 1 start -->",
+        "- [x] **TASK 1:** Already ticked",
+        "<!-- bkit:task 1 end -->",
+        "<!-- bkit:group 1 end -->",
+        "",
+        "<!-- bkit:group 2 start -->",
+        "### TASK GROUP 2: Second",
+        "",
+        "<!-- bkit:task 2 start -->",
+        "- [ ] **TASK 2:** Satisfied in holistic",
+        "<!-- bkit:task 2 end -->",
+        "<!-- bkit:group 2 end -->",
+        "",
+      ].join("\n"),
+    );
+    const baseSha = git(cwd, "rev-parse", "HEAD");
+    write(
+      cwd,
+      statusRel,
+      JSON.stringify({
+        type: "workflow-started",
+        workflow: "build",
+        at: "2026-12-14T10:00:00Z",
+        parentSha: baseSha,
+      }) + "\n",
+    );
+    git(cwd, "add", "-A");
+    git(cwd, "commit", "-q", "-m", "start holistic");
+
+    const verifyRel = "docs/plans/202612/logs/1-x/build-plan-verify-holistic-1-1.md";
+    write(
+      cwd,
+      verifyRel,
+      [
+        "Verdict: PASS",
+        "Failures: 0",
+        "Fixable: false",
+        "Tasks: 1, 2",
+        "Loosened: none",
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "# Verify",
+        "",
+        "## Scope",
+        "Holistic",
+        "",
+        "## Groups Verified",
+        "Group 1, Group 2",
+        "",
+        "## Integration Gaps",
+        "None",
+        "",
+        "## Previously Attempted",
+        "None",
+        "",
+        "## Notes",
+        "All satisfied.",
+        "",
+        "## Identified Gaps Log",
+        "None",
+        "",
+      ].join("\n"),
+    );
+
+    const finished = await run(cwd, [
+      "steps",
+      "finish",
+      `--file=${statusRel}`,
+      "--workflow=build",
+      "--step=build-plan-verify-holistic",
+      "--attempt-of=build-plan-verify-holistic:next",
+      "--agent=bkit-build-plan-verify",
+      `--artifact=docs/plans/202612/logs/1-x/build-plan-verify-holistic-1-<attempt>.md`,
+      `--plan=${planRel}`,
+      "--message=chore(1-x): plan-verify-holistic attempt <attempt>",
+    ]);
+    expect(finished.code, finished.err).toBe(0);
+    expect(finished.json.ticked).toEqual([2]);
+    expect(fs.readFileSync(path.join(cwd, planRel), "utf-8")).toContain("- [x] **TASK 2:**");
+    expect(git(cwd, "status", "--porcelain")).toBe("");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 5df2621a9..cb04cfa7b 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -98,7 +98,12 @@ import {
   type TouchedDetail,
   doneTasks,
 } from "./tests.js";
-import { addTakeoverTasks, type TakeoverEntry } from "./tasks.js";
+import {
+  addTakeoverTasks,
+  preparePlanTick,
+  type PlanTickPreparation,
+  type TakeoverEntry,
+} from "./tasks.js";
 import { addAllButCopied } from "./worktrees.js";
 
 /** The recorded file blob an agent can inspect while restoring one locked test. */
@@ -2114,6 +2119,27 @@ async function finish(ctx: RunContext): Promise<number> {
       return EXIT_OUTSIDE_DOCS;
     }
   }
+  const greenFlag = str(f.green);
+  const isVerifyTickStep =
+    workflow === "build" && (step === "build-plan-verify" || step === "build-plan-verify-holistic");
+  if (greenFlag !== undefined && !isVerifyTickStep)
+    throw new CommandError(EXIT.USAGE, "--green is only valid on build-plan-verify");
+  if (greenFlag !== undefined && str(f.plan) === undefined)
+    throw new CommandError(EXIT.USAGE, "--green requires --plan");
+  let planTick: PlanTickPreparation | undefined;
+  if (isVerifyTickStep && str(f.plan) !== undefined) {
+    if (fields.Tasks === undefined)
+      throw new CommandError(EXIT.USAGE, `--plan on ${step} requires a Tasks header field`);
+    planTick = preparePlanTick({
+      cwd: ctx.cwd,
+      planArg: str(f.plan)!,
+      group: step === "build-plan-verify" ? group : undefined,
+      tasks: [fields.Tasks],
+      greenArg: greenFlag === undefined ? undefined : fill(greenFlag, attempt),
+      allowCrossGroup: step === "build-plan-verify-holistic",
+    });
+  }
+
   let message = str(f.message);
   if (message !== undefined) {
     message = fill(message, attempt);
@@ -2200,6 +2226,8 @@ async function finish(ctx: RunContext): Promise<number> {
     });
   }
 
+  if (planTick !== undefined && planTick.ticked.length > 0)
+    fs.writeFileSync(planTick.planFile, planTick.nextText);
   const written = writeStepRow(
     ctx.cwd,
     {
@@ -2219,6 +2247,11 @@ async function finish(ctx: RunContext): Promise<number> {
     },
     ctx.log,
   );
+  if (written.code !== EXIT.OK && planTick !== undefined && planTick.ticked.length > 0)
+    fs.writeFileSync(planTick.planFile, planTick.originalText);
+  if (written.code === EXIT.OK && planTick !== undefined) {
+    for (const n of planTick.ticked) ctx.log(`ticked TASK ${n}`);
+  }
   const checks = gateChecks(ctx.cwd, {
     file,
     workflow,
@@ -2243,6 +2276,7 @@ async function finish(ctx: RunContext): Promise<number> {
     parentSha: written.row.parentSha,
     commit: written.commit,
     ...(written.progressLine === undefined ? {} : { progressLine: written.progressLine }),
+    ...(planTick === undefined ? {} : { ticked: planTick.ticked }),
     pass,
     generate,
     ...(addedWorkflowKeys.length > 0 ? { generatedWorkflows: addedWorkflowKeys } : {}),
@@ -2515,7 +2549,12 @@ export const stepsCommand: CommandSpec = {
         {
           name: "plan",
           type: "string",
-          help: `${PLAN_TESTS_STEP}: the plan file whose TEST FIRST lines bound the step's commit (required there); the code steps: the plan whose TEST FIRST lines name the planned tests the lock checks (default: the plan beside the status file)`,
+          help: `${PLAN_TESTS_STEP}: the plan file whose TEST FIRST lines bound the step's commit (required there); build-plan-verify / build-plan-verify-holistic: the plan file whose verified tasks are ticked before the commit; the code steps: the plan whose TEST FIRST lines name the planned tests the lock checks (default: the plan beside the status file)`,
+        },
+        {
+          name: "green",
+          type: "string",
+          help: `build-plan-verify: a \`bkit tests green\` report whose gapped tasks stay unticked (${ATTEMPT_TOKEN} becomes the attempt)`,
         },
         ...COMMIT_FLAGS.map((c) =>
           c.name === "message"
@@ -2577,6 +2616,8 @@ export const stepsCommand: CommandSpec = {
           "a build code step's `bkit:generate`: ran, undeclared, failed (the step still lands; its last 20 lines are logged and a friction row is appended), or null (not a code step, or --commit=none)",
         pass: "every gate check passed",
         progressLine: "the exact chat progress line after a successful numbered completion",
+        ticked:
+          "[task numbers] ticked in --plan before the verify commit (build-plan-verify / build-plan-verify-holistic with --plan only)",
         checks: "[{check, ok, detail}] per gate check",
         comment: "the step's tracker comment body (with --number), else null",
         commentFile: COMMENT_FILE_OUTPUT,
diff --git a/.bkit/core/engine/commands/workflow/tasks.ts b/.bkit/core/engine/commands/workflow/tasks.ts
index c22c84358..37bc35264 100644
--- a/.bkit/core/engine/commands/workflow/tasks.ts
+++ b/.bkit/core/engine/commands/workflow/tasks.ts
@@ -579,6 +579,105 @@ export function addTakeoverTasks(
   return entryToUnique.map((index) => allocated.get(index)!);
 }
 
+export interface PlanTickPreparation {
+  planFile: string;
+  group: number | null;
+  ticked: number[];
+  originalText: string;
+  nextText: string;
+}
+
+/**
+ * Validate and compute the `[ ]` -> `[x]` plan edits without writing disk, so callers can
+ * fail before side effects (tracker comments, commits) and roll back cleanly on failure.
+ */
+export function preparePlanTick(opts: {
+  cwd: string;
+  planArg: string;
+  group?: number;
+  tasks?: readonly string[];
+  greenArg?: string;
+  decisionArg?: string;
+  allowCrossGroup?: boolean;
+}): PlanTickPreparation {
+  const { cwd, planArg, group, tasks: tasksFlag, greenArg, decisionArg, allowCrossGroup } = opts;
+  if (greenArg === "") throw new CommandError(EXIT.USAGE, "--green must be non-empty");
+  if (decisionArg === "") throw new CommandError(EXIT.USAGE, "--decision must be non-empty");
+  if (tasksFlag === undefined && greenArg === undefined && decisionArg === undefined)
+    throw new CommandError(EXIT.USAGE, "give one of --tasks, --green and --decision");
+  let decisionFile: string | undefined;
+  const readDecision = (p: string) => (fs.existsSync(p) ? fs.readFileSync(p, "utf-8") : null);
+  if (decisionArg !== undefined) {
+    decisionFile = path.resolve(cwd, decisionArg);
+    if (fs.statSync(decisionFile, { throwIfNoEntry: false })?.isFile() !== true)
+      throw new CommandError(EXIT.USAGE, `--decision ${decisionArg} does not exist`);
+  }
+  // Only a holistic decision alone (or an explicit cross-group verify tick) may leave out --group.
+  const holisticOnly =
+    decisionFile !== undefined &&
+    decisionFileHeader(readDecision, decisionFile).From === "holistic" &&
+    tasksFlag === undefined &&
+    greenArg === undefined;
+  if (group === undefined && !holisticOnly && allowCrossGroup !== true)
+    throw new CommandError(EXIT.USAGE, "missing required flag --group");
+  const plan = readPlan(cwd, planArg);
+  const candidates = group === undefined ? plan.tasks : groupTasks(plan, planArg, group);
+  let named = tasksFlag === undefined ? undefined : taskNumbers(tasksFlag, "tasks");
+  for (const n of named ?? []) {
+    const task = plan.tasks.find((t) => t.task === n);
+    if (task === undefined) throw new CommandError(EXIT.USAGE, `${planArg} has no TASK ${n}`);
+    if (group !== undefined && task.group !== group)
+      throw new CommandError(EXIT.USAGE, `TASK ${n} is in group ${task.group}, not group ${group}`);
+  }
+  if (decisionFile !== undefined) {
+    const problem = decisionProblem(decisionFileHeader(readDecision, decisionFile), group);
+    if (problem !== null)
+      throw new CommandError(
+        EXIT.USAGE,
+        `--decision ${decisionArg}: ${problem}, so nothing is ticked`,
+      );
+    const accepted = acceptedTaskNumbers(readDecision, decisionFile);
+    named = [...(named ?? []), ...accepted.filter((n) => candidates.some((t) => t.task === n))];
+  }
+  const gapped = new Set<number>();
+  if (greenArg !== undefined) {
+    const greenFile = path.resolve(cwd, greenArg);
+    if (fs.statSync(greenFile, { throwIfNoEntry: false })?.isFile() !== true)
+      throw new CommandError(EXIT.USAGE, `--green ${greenArg} does not exist`);
+    const greenText = fs.readFileSync(greenFile, "utf-8");
+    const gaps = gappedTasks(greenText);
+    if (gaps === null)
+      throw new CommandError(
+        EXIT.USAGE,
+        `--green ${greenArg}: report has no Gaps section, so nothing is ticked`,
+      );
+    const shortfall = gapsShortfall(greenText);
+    if (shortfall !== null)
+      throw new CommandError(EXIT.USAGE, `--green ${greenArg}: ${shortfall}, so nothing is ticked`);
+    for (const n of gaps) gapped.add(n);
+  }
+  const wanted = named ?? candidates.map((t) => t.task);
+  const lines = plan.text.split(/\r?\n/);
+  const eol = plan.text.includes("\r\n") ? "\r\n" : "\n";
+  const ticked: number[] = [];
+  for (const n of wanted) {
+    if (gapped.has(n)) continue;
+    const task = candidates.find((t) => t.task === n);
+    if (task === undefined) continue;
+    const head = headBox(lines, task);
+    if (head === null || head.ticked) continue;
+    lines[head.index] = lines[head.index]!.replace(/^(\s*)- \[ \] /, "$1- [x] ");
+    ticked.push(n);
+  }
+  return {
+    planFile: plan.file,
+    group: group ?? null,
+    ticked,
+    originalText: plan.text,
+    nextText: lines.join(eol),
+  };
+}
+
 export const tasksCommand: CommandSpec = {
   noun: "tasks",
   summary: "Tick a plan's task boxes, from the tasks a verify judged satisfied.",
@@ -624,93 +723,20 @@ export const tasksCommand: CommandSpec = {
       },
       run: (ctx) => {
         const planArg = String(ctx.flags.plan);
-        const group = positiveInt(ctx.flags.group, "group");
-        const tasksFlag = ctx.flags.tasks as string[] | undefined;
-        const greenArg = str(ctx.flags.green);
-        if (greenArg === "") throw new CommandError(EXIT.USAGE, "--green must be non-empty");
-        const decisionArg = str(ctx.flags.decision);
-        if (decisionArg === "") throw new CommandError(EXIT.USAGE, "--decision must be non-empty");
-        if (tasksFlag === undefined && greenArg === undefined && decisionArg === undefined)
-          throw new CommandError(EXIT.USAGE, "give one of --tasks, --green and --decision");
-        let decisionFile: string | undefined;
-        const readDecision = (p: string) => (fs.existsSync(p) ? fs.readFileSync(p, "utf-8") : null);
-        if (decisionArg !== undefined) {
-          decisionFile = path.resolve(ctx.cwd, decisionArg);
-          if (fs.statSync(decisionFile, { throwIfNoEntry: false })?.isFile() !== true)
-            throw new CommandError(EXIT.USAGE, `--decision ${decisionArg} does not exist`);
-        }
-        // Only a holistic decision alone may leave out --group: its accepted tasks span groups.
-        const holisticOnly =
-          decisionFile !== undefined &&
-          decisionFileHeader(readDecision, decisionFile).From === "holistic" &&
-          tasksFlag === undefined &&
-          greenArg === undefined;
-        if (group === undefined && !holisticOnly)
-          throw new CommandError(EXIT.USAGE, "missing required flag --group");
-        const plan = readPlan(ctx.cwd, planArg);
-        const candidates = group === undefined ? plan.tasks : groupTasks(plan, planArg, group);
-        let named = tasksFlag === undefined ? undefined : taskNumbers(tasksFlag, "tasks");
-        for (const n of named ?? []) {
-          const task = plan.tasks.find((t) => t.task === n);
-          if (task === undefined) throw new CommandError(EXIT.USAGE, `${planArg} has no TASK ${n}`);
-          if (task.group !== group)
-            throw new CommandError(
-              EXIT.USAGE,
-              `TASK ${n} is in group ${task.group}, not group ${group}`,
-            );
-        }
-        if (decisionFile !== undefined) {
-          const problem = decisionProblem(decisionFileHeader(readDecision, decisionFile), group);
-          if (problem !== null)
-            throw new CommandError(
-              EXIT.USAGE,
-              `--decision ${decisionArg}: ${problem}, so nothing is ticked`,
-            );
-          const accepted = acceptedTaskNumbers(readDecision, decisionFile);
-          named = [
-            ...(named ?? []),
-            ...accepted.filter((n) => candidates.some((t) => t.task === n)),
-          ];
-        }
-        const gapped = new Set<number>();
-        if (greenArg !== undefined) {
-          const greenFile = path.resolve(ctx.cwd, greenArg);
-          if (fs.statSync(greenFile, { throwIfNoEntry: false })?.isFile() !== true)
-            throw new CommandError(EXIT.USAGE, `--green ${greenArg} does not exist`);
-          const greenText = fs.readFileSync(greenFile, "utf-8");
-          const gaps = gappedTasks(greenText);
-          if (gaps === null)
-            throw new CommandError(
-              EXIT.USAGE,
-              `--green ${greenArg}: report has no Gaps section, so nothing is ticked`,
-            );
-          const shortfall = gapsShortfall(greenText);
-          if (shortfall !== null)
-            throw new CommandError(
-              EXIT.USAGE,
-              `--green ${greenArg}: ${shortfall}, so nothing is ticked`,
-            );
-          for (const n of gaps) gapped.add(n);
-        }
-        const wanted = named ?? candidates.map((t) => t.task);
-        const lines = plan.text.split(/\r?\n/);
-        const eol = plan.text.includes("\r\n") ? "\r\n" : "\n";
-        const ticked: number[] = [];
-        for (const n of wanted) {
-          if (gapped.has(n)) continue;
-          const task = candidates.find((t) => t.task === n);
-          if (task === undefined) continue;
-          const head = headBox(lines, task);
-          if (head === null || head.ticked) continue;
-          lines[head.index] = lines[head.index]!.replace(/^(\s*)- \[ \] /, "$1- [x] ");
-          ticked.push(n);
-        }
-        if (ticked.length > 0) fs.writeFileSync(plan.file, lines.join(eol));
-        for (const n of ticked) ctx.log(`ticked TASK ${n}`);
+        const prepared = preparePlanTick({
+          cwd: ctx.cwd,
+          planArg,
+          group: positiveInt(ctx.flags.group, "group"),
+          tasks: ctx.flags.tasks as string[] | undefined,
+          greenArg: str(ctx.flags.green),
+          decisionArg: str(ctx.flags.decision),
+        });
+        if (prepared.ticked.length > 0) fs.writeFileSync(prepared.planFile, prepared.nextText);
+        for (const n of prepared.ticked) ctx.log(`ticked TASK ${n}`);
         ctx.emit({
           plan: planArg,
-          group: group ?? null,
-          ticked,
+          group: prepared.group,
+          ticked: prepared.ticked,
         });
         return EXIT.OK;
       },
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 0d4ee6522..20d0731c9 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -53,7 +53,7 @@ description: "Build Feature — Autonomous implementation"
   - Route — first match wins:
     - **If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
-    - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
+    - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 8.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
@@ -323,8 +323,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```
 
    Go to Step `ROUTE_NUMBER` at sub-step `ROUTE_SUB_STEP`. Only a gate re-run keeps its earlier verdict:
-   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
-   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 7.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
 7. **If** `PAUSE_ASK` = true, record the wait (step 4 `owner-pause` block). Create `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md` = `PAUSE_SHOW`, then the decision file, plus the line `Stopped by {the owner|the recommendation} ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.`; `REF` empty → `{FID}`. Then keep the record:
@@ -703,16 +703,12 @@ Run § Pending takeovers first.
    Context: You are a subagent in the Build phase. Group verification. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
    Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`.
-5. Finish:
-   ```bash
-   "{BKIT}" steps finish --workflow=build --step=build-plan-verify --file="{STATUS}" --attempt-of=build-plan-verify:next --group={GROUP} --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-<attempt>.md" --number=8 --post --title="Plan Verify" --message="chore({FID}): plan-verify group {GROUP} attempt <attempt>"
-   ```
-   Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`, `fields.Loosened` as `VERIFY_LOOSENED`.
-6. Tick satisfied tasks. Keep test-first gaps open:
+5. Finish and tick satisfied tasks (keeping test-first gaps open):
    ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
+   "{BKIT}" steps finish --workflow=build --step=build-plan-verify --file="{STATUS}" --attempt-of=build-plan-verify:next --group={GROUP} --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-<attempt>.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-<attempt>.md" --number=8 --post --title="Plan Verify" --message="chore({FID}): plan-verify group {GROUP} attempt <attempt>"
    ```
-7. Route:
+   Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Loosened` as `VERIFY_LOOSENED`.
+6. Route:
    - **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
      ```bash
      "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --no-packing --log="{OUTBOX}/build-plan-check-{GROUP}.md"
@@ -720,10 +716,10 @@ Run § Pending takeovers first.
      Route — first match wins:
      - **If** `CONVERT_RETRY` is not held **and** exit 1 with `matrix` or `supersession` problems → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
      - **If** exit non-zero → **Failure Path**.
-     - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 8.
-     - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
-   - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
-8. Test group files changed since the latest passing gate or fix run, falling back to `GROUP_BASE`. **If** `GROUP_BASE` is not held → derive it:
+     - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 7.
+     - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
+   - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
+7. Test group files changed since the latest passing gate or fix run, falling back to `GROUP_BASE`. **If** `GROUP_BASE` is not held → derive it:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
    ```
@@ -732,17 +728,17 @@ Run § Pending takeovers first.
    "{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.log" --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md" --fid={FID} --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP} --attempt={VERIFY_ATTEMPT}
    ```
    Route:
-   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 9.
+   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 8.
    - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
-9. Finish:
+8. Finish:
    ```bash
    set --
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-group-gate-{GROUP}:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-group-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify:current --group={GROUP} "$@" --number=8 --post --title="Group Gate" --message="chore({FID}): group-gate group {GROUP} attempt <attempt>"
    ```
-10. **If** `VERIFY_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 7 without asking, which briefs the next group or goes to Step 10 when none is open.
-11. **If** `VERIFY_VERDICT` = CONCERNS **or** `VERIFY_VERDICT` = FAIL **or** `GATE_VERDICT` = FAIL → route on the group's verify rounds:
+9. **If** `VERIFY_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 7 without asking, which briefs the next group or goes to Step 10 when none is open.
+10. **If** `VERIFY_VERDICT` = CONCERNS **or** `VERIFY_VERDICT` = FAIL **or** `GATE_VERDICT` = FAIL → route on the group's verify rounds:
     ```bash
     "{BKIT}" counters route --name=VERIFY_ATTEMPT --of=build-plan-verify:current --file="{STATUS}" --workflow=build --group={GROUP} --point=build.verify --continue=within-limit --exceeded=failure-path
     ```
@@ -756,7 +752,7 @@ Run § Pending takeovers first.
     - **If** exit 0 **and** `VERIFY_ROUNDS` < `PAUSE_MAX` → Step 9. Fixable gaps and group-gate failures are always fixed, never asked.
     - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left.
     - **Else** → **Failure Path**.
-12. **Else** → **Failure Path**.
+11. **Else** → **Failure Path**.
 
 ### 🔒 Gate 8 — Plan Verify
 
@@ -774,7 +770,7 @@ Run § Pending takeovers first.
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-**Run only if** Step 8 sub-step 11 **or** the **Decision Pause** routed here.
+**Run only if** Step 8 sub-step 10 **or** the **Decision Pause** routed here.
 
 1. Read status.jsonl and derive the next `STRATEGY`:
    ```bash
@@ -837,18 +833,17 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 5. Check that the attempt changed source files or the plan:
    ```bash
    cd "{WORKTREE_PATH}" || exit 2
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
-   R=$?; [ "$R" -ne 1 ] && exit "$R"
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+   R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null || R=$?
+   if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
    ```
    Exit 1 means neither changed.
    Route — first match wins:
+   - **If** exit >= 2 → **Failure Path**.
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`, so the pause asks the loop question.
+     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`.
      - Go to **Decision Pause**.
-   - **If** exit 0 → re-run Step 8.
-   - **Else** → **Failure Path**.
+   - **Else** → re-run Step 8.
 
 ### 🔒 Gate 9 — Plan Gaps Remediate
 
@@ -879,16 +874,12 @@ This step checks the whole feature against the plan after the last group, and ag
    Context: You are a subagent in the Build phase. Holistic plan verification (every group), attempt `{HOLISTIC_ATTEMPT}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff; review full feature diff for cross-group integration).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`.
-3. Finish:
+3. Finish and tick satisfied tasks:
    ```bash
-   "{BKIT}" steps finish --workflow=build --step=build-plan-verify-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:next --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-<attempt>.md" --number=10 --post --title="Plan Verify Holistic" --message="chore({FID}): plan-verify-holistic attempt <attempt>"
+   "{BKIT}" steps finish --workflow=build --step=build-plan-verify-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:next --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-<attempt>.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --number=10 --post --title="Plan Verify Holistic" --message="chore({FID}): plan-verify-holistic attempt <attempt>"
    ```
-   Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`.
-4. Tick each group's satisfied tasks, with one call per task group. Set `{GROUP}` to that group and `{VERIFIED_TASKS}` to the numbers `Tasks:` names for it:
-   ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}"
-   ```
-5. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
+   Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`.
+4. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
    ```bash
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-plan-verify-holistic --position=current
    ```
@@ -897,22 +888,22 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log" --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md" --fid={FID} --file="{STATUS}" --workflow=build --step=build-holistic-gate --attempt={HOLISTIC_ATTEMPT}
    ```
    Route:
-   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 6.
+   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 5.
    - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
-6. Finish:
+5. Finish:
    ```bash
    set --
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-holistic-gate:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-holistic-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify-holistic:current "$@" --number=10 --post --title="Holistic Gate" --message="chore({FID}): holistic-gate attempt <attempt>"
    ```
-7. Route — first match wins:
-   - **If** `GATE_VERDICT` = FAIL → sub-step 8, for a round that fixes the gate.
+6. Route — first match wins:
+   - **If** `GATE_VERDICT` = FAIL → sub-step 7, for a round that fixes the gate.
    - **If** `HOLISTIC_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 11.
    - **If** `HOLISTIC_VERDICT` = CONCERNS **and** `HOLISTIC_FAILURES` = 0 **and** `GATE_VERDICT` != FAIL → Step 11. No gap is open: the report's concern is a group count, which the summary lists.
-   - **If** `HOLISTIC_VERDICT` = CONCERNS **or** `HOLISTIC_VERDICT` = FAIL → sub-step 8.
+   - **If** `HOLISTIC_VERDICT` = CONCERNS **or** `HOLISTIC_VERDICT` = FAIL → sub-step 7.
    - **Else** → **Failure Path**.
-8. Route on the holistic fix rounds of this run:
+7. Route on the holistic fix rounds of this run:
    ```bash
    "{BKIT}" counters route --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --file="{STATUS}" --workflow=build --point=build.holistic --continue=within-limit --exceeded=failure-path
    ```
@@ -922,14 +913,14 @@ This step checks the whole feature against the plan after the last group, and ag
    Route — first match wins:
    - **If** exit 1 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.holistic.maxAttempts` is used up.
    - **If** exit 0 **and** `GATE_VERDICT` != FAIL **and** `HOLISTIC_FIXABLE` = false → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause**.
-   - **If** exit 0 → sub-step 9, for a round that fixes the fixable gaps and the gate. Gate failures are always fixed, never asked.
+   - **If** exit 0 → sub-step 8, for a round that fixes the fixable gaps and the gate. Gate failures are always fixed, never asked.
    - **Else** → **Failure Path**.
-9. **Run only if** sub-step 8 **or** the **Decision Pause** routed here. Read status.jsonl and derive the next `STRATEGY`:
+8. **Run only if** sub-step 7 **or** the **Decision Pause** routed here. Read status.jsonl and derive the next `STRATEGY`:
    ```bash
    "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-gaps-remediate-holistic --require=strategy
    ```
    Hold `nextStrategy` as `STRATEGY` and `repeatTests` as `REPEAT_TESTS`.
-   - **If** `HOLISTIC_ATTEMPT` is not held (resumed into this sub-step) → read the last holistic round's attempt back with sub-step 5's `counters derive` block.
+   - **If** `HOLISTIC_ATTEMPT` is not held (resumed into this sub-step) → read the last holistic round's attempt back with sub-step 4's `counters derive` block.
    - **If** `GATE_VERDICT` is not held (resumed into this sub-step) → read the holistic gate's verdict back:
      - **If** `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` does not exist → `GATE_VERDICT` = SKIPPED.
      - **Else** → read the holistic gate's verdict:
@@ -937,33 +928,32 @@ This step checks the whole feature against the plan after the last group, and ag
        "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-holistic-gate --require=verdict
        ```
        Hold `verdict` as `GATE_VERDICT`.
-10. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
-    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-    Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
-    Update: Source files.
-    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
-11. Finish. The command records the header's `Strategy`:
+9. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
+   Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+   With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
+   Update: Source files.
+   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
+10. Finish. The command records the header's `Strategy`:
     ```bash
     "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
     ```
     **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
     Hold `fields.Fixed` as `HOLISTIC_FIXED`. `verdict` goes only on the row; sub-step 1 judges the fixes. A later PASS holistic verify resolves a gaps-fix FAIL in the summary.
-12. Check that the attempt changed source files or the plan:
+11. Check that the attempt changed source files or the plan:
     ```bash
     cd "{WORKTREE_PATH}" || exit 2
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
-    R=$?; [ "$R" -ne 1 ] && exit "$R"
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+    R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null || R=$?
+    if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
     ```
     Exit 1 means neither changed.
     Route — first match wins:
+    - **If** exit >= 2 → **Failure Path**.
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question.
+      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`.
       - Go to **Decision Pause**.
-    - **If** exit 0 → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
-    - **Else** → **Failure Path**.
+    - **Else** → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
 
 ### 🔒 Gate 10 — Plan Verify Holistic
 
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 86bad579e..78c13fa0f 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -53,7 +53,7 @@ description: "Build Feature — Autonomous implementation"
   - Route — first match wins:
     - **If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
-    - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
+    - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 8.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
@@ -351,8 +351,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```
 
    Go to Step `ROUTE_NUMBER` at sub-step `ROUTE_SUB_STEP`. Only a gate re-run keeps its earlier verdict:
-   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
-   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 7.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
 7. **If** `PAUSE_ASK` = true, record the wait (step 4 `owner-pause` block). Create `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md` = `PAUSE_SHOW`, then the decision file, plus the line `Stopped by {the owner|the recommendation} ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.`; `REF` empty → `{FID}`. Then keep the record:
@@ -789,16 +789,12 @@ Run § Pending takeovers first.
    Context: You are a subagent in the Build phase. Group verification. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
    Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`.
-5. Finish:
-   ```bash
-   "{BKIT}" steps finish --workflow=build --step=build-plan-verify --file="{STATUS}" --attempt-of=build-plan-verify:next --group={GROUP} --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-<attempt>.md" --number=8 --post --title="Plan Verify" --message="chore({FID}): plan-verify group {GROUP} attempt <attempt>"
-   ```
-   Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`, `fields.Loosened` as `VERIFY_LOOSENED`.
-6. Tick satisfied tasks. Keep test-first gaps open:
+5. Finish and tick satisfied tasks (keeping test-first gaps open):
    ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
+   "{BKIT}" steps finish --workflow=build --step=build-plan-verify --file="{STATUS}" --attempt-of=build-plan-verify:next --group={GROUP} --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-<attempt>.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-<attempt>.md" --number=8 --post --title="Plan Verify" --message="chore({FID}): plan-verify group {GROUP} attempt <attempt>"
    ```
-7. Route:
+   Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Loosened` as `VERIFY_LOOSENED`.
+6. Route:
    - **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
      ```bash
      "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --no-packing --log="{OUTBOX}/build-plan-check-{GROUP}.md"
@@ -806,10 +802,10 @@ Run § Pending takeovers first.
      Route — first match wins:
      - **If** `CONVERT_RETRY` is not held **and** exit 1 with `matrix` or `supersession` problems → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
      - **If** exit non-zero → **Failure Path**.
-     - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 8.
-     - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
-   - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
-8. Test group files changed since the latest passing gate or fix run, falling back to `GROUP_BASE`. **If** `GROUP_BASE` is not held → derive it:
+     - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 7.
+     - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
+   - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
+7. Test group files changed since the latest passing gate or fix run, falling back to `GROUP_BASE`. **If** `GROUP_BASE` is not held → derive it:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
    ```
@@ -818,17 +814,17 @@ Run § Pending takeovers first.
    "{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.log" --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md" --fid={FID} --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP} --attempt={VERIFY_ATTEMPT}
    ```
    Route:
-   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 9.
+   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 8.
    - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
-9. Finish:
+8. Finish:
    ```bash
    set --
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-group-gate-{GROUP}:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-group-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify:current --group={GROUP} "$@" --number=8 --post --title="Group Gate" --message="chore({FID}): group-gate group {GROUP} attempt <attempt>"
    ```
-10. **If** `VERIFY_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 7 without asking, which briefs the next group or goes to Step 10 when none is open.
-11. **If** `VERIFY_VERDICT` = CONCERNS **or** `VERIFY_VERDICT` = FAIL **or** `GATE_VERDICT` = FAIL → route on the group's verify rounds:
+9. **If** `VERIFY_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 7 without asking, which briefs the next group or goes to Step 10 when none is open.
+10. **If** `VERIFY_VERDICT` = CONCERNS **or** `VERIFY_VERDICT` = FAIL **or** `GATE_VERDICT` = FAIL → route on the group's verify rounds:
     ```bash
     "{BKIT}" counters route --name=VERIFY_ATTEMPT --of=build-plan-verify:current --file="{STATUS}" --workflow=build --group={GROUP} --point=build.verify --continue=within-limit --exceeded=failure-path
     ```
@@ -842,7 +838,7 @@ Run § Pending takeovers first.
     - **If** exit 0 **and** `VERIFY_ROUNDS` < `PAUSE_MAX` → Step 9. Fixable gaps and group-gate failures are always fixed, never asked.
     - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left.
     - **Else** → **Failure Path**.
-12. **Else** → **Failure Path**.
+11. **Else** → **Failure Path**.
 
 ### 🔒 Gate 8 — Plan Verify
 
@@ -860,7 +856,7 @@ Run § Pending takeovers first.
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-**Run only if** Step 8 sub-step 11 **or** the **Decision Pause** routed here.
+**Run only if** Step 8 sub-step 10 **or** the **Decision Pause** routed here.
 
 1. Read status.jsonl and derive the next `STRATEGY`:
    ```bash
@@ -923,18 +919,17 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 5. Check that the attempt changed source files or the plan:
    ```bash
    cd "{WORKTREE_PATH}" || exit 2
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
-   R=$?; [ "$R" -ne 1 ] && exit "$R"
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+   R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null || R=$?
+   if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
    ```
    Exit 1 means neither changed.
    Route — first match wins:
+   - **If** exit >= 2 → **Failure Path**.
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`, so the pause asks the loop question.
+     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`.
      - Go to **Decision Pause**.
-   - **If** exit 0 → re-run Step 8.
-   - **Else** → **Failure Path**.
+   - **Else** → re-run Step 8.
 
 ### 🔒 Gate 9 — Plan Gaps Remediate
 
@@ -965,16 +960,12 @@ This step checks the whole feature against the plan after the last group, and ag
    Context: You are a subagent in the Build phase. Holistic plan verification (every group), attempt `{HOLISTIC_ATTEMPT}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff; review full feature diff for cross-group integration).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`.
-3. Finish:
+3. Finish and tick satisfied tasks:
    ```bash
-   "{BKIT}" steps finish --workflow=build --step=build-plan-verify-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:next --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-<attempt>.md" --number=10 --post --title="Plan Verify Holistic" --message="chore({FID}): plan-verify-holistic attempt <attempt>"
+   "{BKIT}" steps finish --workflow=build --step=build-plan-verify-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:next --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-<attempt>.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --number=10 --post --title="Plan Verify Holistic" --message="chore({FID}): plan-verify-holistic attempt <attempt>"
    ```
-   Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`.
-4. Tick each group's satisfied tasks, with one call per task group. Set `{GROUP}` to that group and `{VERIFIED_TASKS}` to the numbers `Tasks:` names for it:
-   ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}"
-   ```
-5. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
+   Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`.
+4. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
    ```bash
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-plan-verify-holistic --position=current
    ```
@@ -983,22 +974,22 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log" --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md" --fid={FID} --file="{STATUS}" --workflow=build --step=build-holistic-gate --attempt={HOLISTIC_ATTEMPT}
    ```
    Route:
-   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 6.
+   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 5.
    - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
-6. Finish:
+5. Finish:
    ```bash
    set --
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-holistic-gate:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-holistic-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify-holistic:current "$@" --number=10 --post --title="Holistic Gate" --message="chore({FID}): holistic-gate attempt <attempt>"
    ```
-7. Route — first match wins:
-   - **If** `GATE_VERDICT` = FAIL → sub-step 8, for a round that fixes the gate.
+6. Route — first match wins:
+   - **If** `GATE_VERDICT` = FAIL → sub-step 7, for a round that fixes the gate.
    - **If** `HOLISTIC_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 11.
    - **If** `HOLISTIC_VERDICT` = CONCERNS **and** `HOLISTIC_FAILURES` = 0 **and** `GATE_VERDICT` != FAIL → Step 11. No gap is open: the report's concern is a group count, which the summary lists.
-   - **If** `HOLISTIC_VERDICT` = CONCERNS **or** `HOLISTIC_VERDICT` = FAIL → sub-step 8.
+   - **If** `HOLISTIC_VERDICT` = CONCERNS **or** `HOLISTIC_VERDICT` = FAIL → sub-step 7.
    - **Else** → **Failure Path**.
-8. Route on the holistic fix rounds of this run:
+7. Route on the holistic fix rounds of this run:
    ```bash
    "{BKIT}" counters route --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --file="{STATUS}" --workflow=build --point=build.holistic --continue=within-limit --exceeded=failure-path
    ```
@@ -1008,14 +999,14 @@ This step checks the whole feature against the plan after the last group, and ag
    Route — first match wins:
    - **If** exit 1 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.holistic.maxAttempts` is used up.
    - **If** exit 0 **and** `GATE_VERDICT` != FAIL **and** `HOLISTIC_FIXABLE` = false → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause**.
-   - **If** exit 0 → sub-step 9, for a round that fixes the fixable gaps and the gate. Gate failures are always fixed, never asked.
+   - **If** exit 0 → sub-step 8, for a round that fixes the fixable gaps and the gate. Gate failures are always fixed, never asked.
    - **Else** → **Failure Path**.
-9. **Run only if** sub-step 8 **or** the **Decision Pause** routed here. Read status.jsonl and derive the next `STRATEGY`:
+8. **Run only if** sub-step 7 **or** the **Decision Pause** routed here. Read status.jsonl and derive the next `STRATEGY`:
    ```bash
    "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-gaps-remediate-holistic --require=strategy
    ```
    Hold `nextStrategy` as `STRATEGY` and `repeatTests` as `REPEAT_TESTS`.
-   - **If** `HOLISTIC_ATTEMPT` is not held (resumed into this sub-step) → read the last holistic round's attempt back with sub-step 5's `counters derive` block.
+   - **If** `HOLISTIC_ATTEMPT` is not held (resumed into this sub-step) → read the last holistic round's attempt back with sub-step 4's `counters derive` block.
    - **If** `GATE_VERDICT` is not held (resumed into this sub-step) → read the holistic gate's verdict back:
      - **If** `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` does not exist → `GATE_VERDICT` = SKIPPED.
      - **Else** → read the holistic gate's verdict:
@@ -1023,33 +1014,32 @@ This step checks the whole feature against the plan after the last group, and ag
        "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-holistic-gate --require=verdict
        ```
        Hold `verdict` as `GATE_VERDICT`.
-10. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
-    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-    Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
-    Update: Source files.
-    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
-11. Finish. The command records the header's `Strategy`:
+9. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
+   Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+   With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
+   Update: Source files.
+   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
+10. Finish. The command records the header's `Strategy`:
     ```bash
     "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
     ```
     **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
     Hold `fields.Fixed` as `HOLISTIC_FIXED`. `verdict` goes only on the row; sub-step 1 judges the fixes. A later PASS holistic verify resolves a gaps-fix FAIL in the summary.
-12. Check that the attempt changed source files or the plan:
+11. Check that the attempt changed source files or the plan:
     ```bash
     cd "{WORKTREE_PATH}" || exit 2
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
-    R=$?; [ "$R" -ne 1 ] && exit "$R"
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+    R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null || R=$?
+    if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
     ```
     Exit 1 means neither changed.
     Route — first match wins:
+    - **If** exit >= 2 → **Failure Path**.
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question.
+      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`.
       - Go to **Decision Pause**.
-    - **If** exit 0 → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
-    - **Else** → **Failure Path**.
+    - **Else** → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
 
 ### 🔒 Gate 10 — Plan Verify Holistic
 
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index e6834207e..71ac847d5 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -10791,7 +10791,7 @@ At final verdict, end the wait and remove its snapshot.
 Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
 **If** `group` non-null → hold it as `GROUP`.
 **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
-**If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
+**If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 8.
 **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
 **Open decision:** Resume the pause `openDecision` returned:
 **If** `from` = `challenge` → restore the tasks:
@@ -10801,18 +10801,19 @@ NEVER go on to Step 11 sub-step 6: the pause routes.
 **If** `gateRerun` = true → the **Gate rerun** steps below.
 **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
 **Else** → set `PAUSE_SHOW` empty → **Decision Pause** step 3.
-**If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
-**If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
+**If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 7.
+**If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 4.
 **If** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
 Record the restore. The command reads the group's `TEST FIRST` files from the plan and commits the diff:
 Record the group's red again:
 **If** exit 1 **or** `VERIFY_FIXED` = 0:
 Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-**If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`, so the pause asks the loop question.
+**If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`.
 Go to **Decision Pause**.
+**Else** → re-run Step 8.
 **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
 Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-**If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question.
+**If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`.
 Go to **Decision Pause**.
 **Plan:** `docs/plans/{YYYYMM}/{FID}-plan.md`, in task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook). Each group holds at most `MAX_TASKS_PER_GROUP` tasks and at most `MAX_TESTS_PER_GROUP` `TEST FIRST` tests (`bkit.workflows.tasks`, held at Step 1). One group runs per pass of Steps 7-9. Only the verify steps and the **Decision Pause** tick a task `[x]`. The pause ticks a challenge task it accepts, whether the owner accepts it or the run assumes the accept.
 [secrets; workflow-pushes] List stray files first: `bkit workflows handover --list-stray` (`--workflow` / `--fid` / `--month` / `--worktree` as below) → on a feature branch remove only the `modified` / `untracked` files this run created by mistake, NEVER other agents' changes; on `dev` / `main` (`shared` = true) remove nothing (only the run's own record lands, through a throwaway checkout).
@@ -10854,7 +10855,7 @@ Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.m
 **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
 Discuss the follow-ups with the owner; ask a `Fix now` with no direction what it should do.
 Route — first match wins:
-**If** `GATE_VERDICT` = FAIL → sub-step 8, for a round that fixes the gate.
+**If** `GATE_VERDICT` = FAIL → sub-step 7, for a round that fixes the gate.
 **If** exit 0 **and** `VERIFY_VERDICT` = FAIL **and** either `VERIFY_FIXABLE` = false **or** `VERIFY_ROUNDS` = `PAUSE_MAX` → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause**.
 **If** exit 0 **and** `VERIFY_VERDICT` = FAIL → Step 9, for a round that fixes only the fixable gaps.
 **If** exit 0 **and** `VERIFY_ROUNDS` < `PAUSE_MAX` → Step 9. Fixable gaps and group-gate failures are always fixed, never asked.
@@ -10901,12 +10902,12 @@ Check the plan:
 [commits] **If** a `TEST EXCEPTION` was written → commit the plan alone first:
 Derive the attempt the holistic report is named for:
 **If** `HOLISTIC_VERDICT` = CONCERNS **and** `HOLISTIC_FAILURES` = 0 **and** `GATE_VERDICT` != FAIL → Step 11. No gap is open: the report's concern is a group count, which the summary lists.
-**If** `HOLISTIC_VERDICT` = CONCERNS **or** `HOLISTIC_VERDICT` = FAIL → sub-step 8.
+**If** `HOLISTIC_VERDICT` = CONCERNS **or** `HOLISTIC_VERDICT` = FAIL → sub-step 7.
 **If** `HOLISTIC_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 11.
 Route on the holistic fix rounds of this run:
 **If** exit 0 **and** `GATE_VERDICT` != FAIL **and** `HOLISTIC_FIXABLE` = false → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause**.
-**Run only if** sub-step 8 **or** the **Decision Pause** routed here. Read status.jsonl and derive the next `STRATEGY`:
-**If** `HOLISTIC_ATTEMPT` is not held (resumed into this sub-step) → read the last holistic round's attempt back with sub-step 5's `counters derive` block.
+**Run only if** sub-step 7 **or** the **Decision Pause** routed here. Read status.jsonl and derive the next `STRATEGY`:
+**If** `HOLISTIC_ATTEMPT` is not held (resumed into this sub-step) → read the last holistic round's attempt back with sub-step 4's `counters derive` block.
 **If** `GATE_VERDICT` is not held (resumed into this sub-step) → read the holistic gate's verdict back:
 **If** `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` does not exist → `GATE_VERDICT` = SKIPPED.
 **Else** → read the holistic gate's verdict:
@@ -10993,14 +10994,14 @@ Derive the attempt the verify artifact is named for:
 [reproduce-first] Audit the group's test-first reds:
 Cut the group's own diff, from the commit it started at:
 Hold `parentSha` as `GROUP_BASE`. **If** `GROUP_BASE` = null → **Failure Path**.
-Tick satisfied tasks. Keep test-first gaps open:
+Finish and tick satisfied tasks (keeping test-first gaps open):
 **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
 **If** `CONVERT_RETRY` is not held **and** exit 1 with `matrix` or `supersession` problems → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
-**If** the printed `groups` hold a group numbered above `GROUP` → sub-step 8.
-**Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
+**If** the printed `groups` hold a group numbered above `GROUP` → sub-step 7.
+**Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
 Test group files changed since the latest passing gate or fix run, falling back to `GROUP_BASE`. **If** `GROUP_BASE` is not held → derive it:
 Hold `parentSha` as `GROUP_BASE`. **If** the derivation returned null → **Failure Path**. Run the gate:
-**If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 9.
+**If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 8.
 **If** `VERIFY_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 7 without asking, which briefs the next group or goes to Step 10 when none is open.
 **If** `VERIFY_VERDICT` = CONCERNS **or** `VERIFY_VERDICT` = FAIL **or** `GATE_VERDICT` = FAIL → route on the group's verify rounds:
 **If** `GROUP_BASE` is not held (a Decision Pause re-run or a resume) → re-derive it first:
@@ -11021,9 +11022,9 @@ Check that the attempt changed source files or the plan:
 Strategy computed before invocation
 Verify round read back on resume
 No-progress attempt routed
-Tick each group's satisfied tasks, with one call per task group. Set `{GROUP}` to that group and `{VERIFIED_TASKS}` to the numbers `Tasks:` names for it:
+Finish and tick satisfied tasks:
 Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
-**If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 6.
+**If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 5.
 Subagent invoked (`@bkit-build-plan-verify`, holistic, no inline work)
 Set the challenge round — first match wins:
 **If** `CHALLENGE_DONE` = true → Step 12.
diff --git a/.bkit/version b/.bkit/version
index 8bca4ed6e..9e3f30ac9 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "f302f9b80b0e246372dda0a9fdab43061bd435ebf8a7cab2e9bf6e68134813d1",
     ".claude/commands/bkit-auto.md": "2c300fbc7535e789c855bf65f0732c98362257f19052137b5dfd6311f1af7127",
-    ".claude/commands/bkit-build.md": "cf6c2b9bfd5efc0b95c1ae38faee17b24155f8896384c214122e3990c22d3068",
+    ".claude/commands/bkit-build.md": "fe193caedccd332a4354bb1a39cfd10a21756c0a32a06c5e2b4c9f61abd11345",
     ".claude/commands/bkit-debug.md": "9a864abed56a684078a89ad4384d68be0cabeef7291951d2474e3a33c48511e3",
     ".claude/commands/bkit-design.md": "9b9bb9f8169a58bc62799d09a1340b8d90a50685a223a98fc9767249f5348661",
     ".claude/commands/bkit-plan.md": "846e158ccea1904969356d263ad2f3b91e6d0f3f4bb58edff175bec4786742e5",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "4166fcc15da448a7ffabf3fe766cdad79533ae5237b8f762259320a0b23c4d03",
     ".claude/agents/bkit-utility-update-documentation.md": "c9f22ed8ab44d95b75a27b81fbc665a768b3a037fef4b52b52c0df54b41e7955",
     ".cursor/commands/bkit-auto.md": "3f060dd5776b5bb7ba87cd6dd070a454baad42d8b75726aed456d4206272106b",
-    ".cursor/commands/bkit-build.md": "e09b7bd5b25f58b96911aa8a8303a87277f0cfecc4489b7af8ee358afc0af132",
+    ".cursor/commands/bkit-build.md": "b2c53164aadb3d11e23e7c43145c8f6b3601d8460abbb90ad0fb7b5783fa47f5",
     ".cursor/commands/bkit-debug.md": "23df843fce5a4744d2899f7687ba0dd102a06714e9b55415d8a9603fbf357f0c",
     ".cursor/commands/bkit-design.md": "7611f291ce4159fe5a99e0236583ce9b8866535cf4abe28b3fc92bceec2b1a92",
     ".cursor/commands/bkit-plan.md": "f20e68baf66df7aff2f229335531beddfb28ed480d9767a6f0796af5c2430f56",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "7d0f6969f0265445abf4ed67f512f2ef834d713e45210c8b4e20eebbe44766b1",
     ".opencode/agents/bkit-utility-update-documentation.md": "b8f988c3799f957eb310afc2eed7426af440779ff0a3fa617361353fd2ee8922",
     ".opencode/commands/bkit-auto.md": "77965a2b31df89e1a9fbd1b49dfbe3586dc2c1d4f1cf6fa5391172f78372cebf",
-    ".opencode/commands/bkit-build.md": "dbacb8a1f2f198829e3953ed07303cbeedb41ff8ecd9e51777da1783e5366bb4",
+    ".opencode/commands/bkit-build.md": "6b5115d2622d8b1e432cbb52a3c6b34f2617afdec08dc8b0a81a2e8f11b83b3f",
     ".opencode/commands/bkit-debug.md": "794267f8d17b54bdcd94cda449334327347225e2bd28de67def9a79acde9f232",
     ".opencode/commands/bkit-design.md": "531f67fde64efdfbbff73911d8a55a0d7dde4b907c60dab0beb2b18d994b643d",
     ".opencode/commands/bkit-plan.md": "6876dfdeac8cb188df20114853131c7689a0b196d91170527291790b54a8c6ff",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "c2dd248c899bfec12f7ed92e521afa642d52cc46ce8b0fe2e427cb690d993db7",
     ".bkit/prompts.md": "498d16eb248a3c36665408fddc3b6a18b2f926f8082079cf2534e36af2c6350b",
     ".bkit/trackers.md": "fc5e4dfd2328c855ee14f9608c7f09110accd4308fbf4ed8139ccab8f5922ee4",
-    ".bkit/workflows.md": "3c7437cfb9caa97c2ca875d44ca6b40f478ac58ca0e662d59e79a7033fa59f7b",
+    ".bkit/workflows.md": "6c9753eefa5c176ddb2259b617e6098c330dca5ee3ad4a837bf15fc11ec2df33",
     ".bkit/README.md": "8c07b62f9bab1bf0e28e21ddb52f6930bfd212ffa396f6b9a3d77b7d7cbf585b",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "e07add463d6b376a8bf10d293dee8fb5a06b09f9c1436173348f38f543fdb427",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
     ".opencode/plugin/bkit-rules.js": "7b86e2f97ae16d1e6354ae94b16bad10e65b7758148d23331c20bf053e86949c",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "41c65196db57fb1186140b4a55d163277035a42af3f38f2749da4ac30eb4b3d2",
+    ".bkit/cli.md": "f6fc1a5007c9805b8df16b47e3aae188b3831dd21688597801b3ecc0f559b930",
     ".claude/agents/bkit-build-plan-tests.md": "bf418b62506ac6d2d1f68b70a0d684f896be36975f7aa9100a703cd42ec702ea",
     ".cursor/agents/bkit-build-plan-tests.md": "7ce5eb1625525a7559b09815757c8ff99fdf390d89282ebc9c13a772f6b43bdc",
     ".opencode/agents/bkit-build-plan-tests.md": "f4a08c8bc06a42fc80c172c4375a6d9809095e6b75971bdd609962ee8db6a005",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index a495f6bbc..05dc2e600 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -993,9 +993,9 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 5 — Plan Current | `@bkit-build-plan-current` (skipped when the mechanical trigger clears) | Orchestrator trigger `bkit branches anchor-read --field=baseSha --against-dev-base` reads the plan's `bkit:anchor` (§ Anchor Block) and exits 12 — skipping the judgement, no agent, no artifact, its own comment naming the skip — on any of: no plan, no anchor, `baseSha` unreachable in this clone, nothing landed since it on the `dev` the branch is based on (local `dev` while it is a fast-forward of `origin/dev`, so landings not yet pushed count; else `origin/dev`). Else it prints `value` (= `BASE_SHA`) and `against` (the ref it compared with), and the agent derives its own changed-path list from it, intersects that against the paths the plan's tasks depend on, and reads per-path diffs for the intersection only. `Executable` tasks are not findings; `Reword` / `Broken` are. Judges the plan against the codebase — the design doc is not an input, and `designPath` / `designBaseSha` have no consumer here. The step's `verdict` is advisory on every value — PASS / CONCERNS / FAIL all → Step 6; CONCERNS / FAIL are recorded, comment-posted with `Affected`, and echoed as a console advisory, never blocking. Findings carry into Step 7 as a Read for `@bkit-build-plan-tasks`; build never revises the plan, a re-run of `/bkit-plan` does. |
 | 6 — Install Skills | `@bkit-build-install-skills` (skip if input contains `[skills=false]`) | If new skills installed → commit `chore({FID}): install-skills`. |
 | 7 — Plan Execute | `@bkit-build-plan-tests`, then `@bkit-build-plan-tasks` | `bkit context brief --next` writes `build-brief-{GROUP}-{n}.md` — the group's open task blocks, the earlier tasks they depend on as context, and the plan's `Reuse Inventory` rows and `Architecture & Component Changes` entries naming the open tasks' `CREATE` / `UPDATE` / `DELETE` files (rows and entries past the 8 KB work cap are left out and counted; execute then reads the plan section) — and prints `group` (null → Step 10), `workBytes` and `workCap`. When the session prompt carries run instructions beyond naming the issue, the orchestrator writes them once to `{SESSION_DIR}/brief-note.md` and passes `--note-file`, so each brief ends with a `Deviations` section the agents apply to the tasks it names. A `build-group-start` row records the commit the group starts from, once per group. The orchestrator passes paths only; each agent reads its brief, not the plan and not `build-input-{RUN}.md`. Tests half (§ Test-first): `bkit context brief --group --tests-only --file` writes `build-brief-tests-{GROUP}-{n}.md`, the open task blocks with a planned test left, the `Derived Test Matrix` rows naming their test files, no `Reuse Inventory` or `Architecture` entries; `tests` = 0 → nothing written, the tests half is skipped. `@bkit-build-plan-tests` writes the group's planned tests and nothing else (`steps finish --step=build-plan-tests --plan` refuses a diff touching a file no `TEST FIRST` line of the group names: exit 15, `source`, one re-ask), log `build-plan-tests-{GROUP}-log.md` (`WROTE` / `PASSES` / `BLOCKED` / `SOURCE` lines). Then the orchestrator runs `bkit tests red --group` once for the group: exit 0 or 3 → code half; exit 1 → the tests agent is re-invoked once with the red report, the second red's gaps stand and reach `tests green` as `unproven`, answered once at Step 15. Code half: `@bkit-build-plan-tasks`, per group `build-plan-tasks-{GROUP}-log.md`, attempt-numbered rows (`--attempt-of=build-plan-tasks:next`), one log appended across attempts. Writes stub-first then incremental `DONE — TASK {N}` / `BLOCKED — TASK {N}` log entries via `Bash echo >>`; writes source and never a planned test case (`steps finish` exit 11, `tests` naming each recorded planned test whose own lines changed since its baseline and `contradicts` naming its takeover task, one re-ask; other tests in the same file are free). Does not modify the plan — ticking is verify's job (per-task `Edit`-tick phase after impl is done is a known timeout vector; verify absorbs recovery). `bkit tasks open --plan= --group= --log=` names each task with an unticked box and neither a `DONE` nor a `BLOCKED` line (a ticked task counts as done) and prints `handover`; verdict `HANDOVER` (turn cap near) or `handover` = true (such a task is left — the agent hit its turn cap) → Step 7 re-runs once for that group as a handover, not a failed attempt, its briefs leaving out the `DONE` tasks and the tests already proved red; the tracker comment shows `HANDOVER`; after that the verify→remediate loop (Step 8 → Step 9, bounded by `build.verify.maxAttempts`) absorbs the recovery. Else → Step 8. |
-| 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `bkit tasks tick --plan= --group= --tasks="<numbers>" --green=<tests-green artifact>` writes the `[x]` — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report --no-packing` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question, recommendation taken when `ask` is false or headless). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
+| 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `steps finish --step=build-plan-verify --plan= --green=` writes the `[x]` before the verify commit — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report --no-packing` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question, recommendation taken when `ask` is false or headless). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
 | 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` (only if Step 8 CONCERNS, group gate FAIL, or the fixable-only attempt) | The verify header's `Loosened` line (`VERIFY_LOOSENED`) not `none` → no fixer this round: `@bkit-build-plan-tests` restores each named test (removed or loosened expectations back as at `base`, additions kept, a `WROTE` log line), `steps finish --step=build-plan-tests` commits it, `tests red --group` records it again, Step 8 re-runs. Else attempt-numbered: `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; reads the group's briefs for its task blocks. Group gate FAIL → Context hands the agent the group gate command (`tests run`, log `{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log`): it re-runs it after each fix until exit 0, treats each newly exposed failure as a gap of the same round, sweeps for other tests built on the same failing assumption, and logs `DONE — Group gate: exit 0` (or `BLOCKED — Group gate`); `PASS` needs that line. Prompt-enforced only: Step 8's re-run is the check. Stub-first artifact + flat append-only log (`DONE —` per gap fixed; `BLOCKED —` per blocked gap, appended via `Bash echo >>`); reads glob of own prior attempts to skip already-fixed gaps. Header `Fixed` = gaps with `DONE` this attempt. Resumed into this step (a `retry` decision) → the group's last verify round is read back first: `VERIFY_ATTEMPT` (`counters derive --position=current`), `VERIFY_VERDICT` and the group gate's verdict (`status route`), the gate counted SKIPPED when that round wrote no gate log. No progress — `bkit branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1 (neither source files nor the run's plan file changed), or `Fixed` = 0 → § Decision Pause; verify never re-runs on unchanged code and plan. Else re-run Step 8 (its next row is the next `VERIFY_ATTEMPT`). No progress after a red gate → the loop question with the base-check verdict, not a bare stop. Over `build.verify.maxAttempts` → Failure Path. |
-| 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers per group on the header's `Tasks` line and the workflow ticks them — one `bkit tasks tick --plan= --group= --tasks="<numbers>"` call per task group; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`), recommendation taken when `ask` is false or headless; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, strategy from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). |
+| 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers on the header's `Tasks` line and `steps finish --step=build-plan-verify-holistic --plan=` ticks them across groups before the verify commit; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`), recommendation taken when `ask` is false or headless; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, strategy from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). |
 | 11 — Build Challenge | `@bkit-build-challenge-2`, plus `@bkit-build-challenge-1` on a large change (parallel) | At most `build.challenge.maxAttempts` rounds (`CHALLENGE_MAX`, `counters max --point=build.challenge`; `challenge merge --round` refuses a round over it, exit 2 → Failure Path): `CHALLENGE_DONE` (`bkit status resume` `challengeDone`, the last round already merged) → Step 12 without reviewing again. `bkit challenge gate` fetches `origin dev` (offline → the last fetch, logged), then sizes the diff from the feature's start commit, on every pass (`docs/plans/**` excluded): under 300 lines and 10 files is small → the security reviewer (`-2`) runs alone and the finish and merge drop challenge-1's artifact and report; else both run. Each reviewer reads the same `tmp/bkit-diff-{FID}.md`, written just before (§ Diff per reader); on `partial diff coverage` challenge-2 runs a targeted `git diff` on each omitted file touching a security-relevant path. Reviewers read the plan and the diff only. Each writes every finding as one task block under `Findings Log` (`build-challenge-1.md`, `build-challenge-2.md`): severity, class, `Fixable`, `Location`, the `Goal` mark (`in`, `out`, or `unnamed-attacker` from the security reviewer), `DONE WHEN`, and a `TEST FIRST` for every finding. `bkit challenge merge --plan={FID}-plan.md` then appends the in-goal `CRITICAL\|HIGH\|MEDIUM` findings to the plan as task blocks stamped `**Round:** N`, in new last groups of <= `bkit.workflows.tasks.maxPerGroup` tasks, plus one `Derived Test Matrix` row per appended task's test when the plan carries the table; a finding at the `Location` and severity of an earlier challenge task that is still open reopens that task instead (its `**Round:**` line gains the round, e.g. `1, 2`; listed in `reopened` and `fixTasks`), one already done in an earlier round gets a new task; writes each `LOW` one as a `docs/deferrals.jsonl` row (`reason` `low-severity`), writes each out-of-goal finding (`out`, or `unnamed-attacker` below `HIGH`) as a deferral row with `reason` `out-of-goal` and never a task (the build summary lists them), drops findings a `build-decision-*.md` item accepted, and prints the route: `none` → Step 12; `fix` (every task fixable, in any round) → Step 7, whose brief takes the first new group, `CHALLENGE_ROUND` + 1 before the last round, `CHALLENGE_DONE` = true in it; `pause` (a `**Fixable:** false` task, an in-goal count that did not fall from round 1 to round 2 (`trend` `stuck` or `worse`, held as `CHALLENGE_TREND` with `CHALLENGE_IN_GOAL_COUNTS`; the Decision Pause asks about each task of `CHALLENGE_TASKS`), or more findings than one merge takes, which writes the round's `LOW` and `out-of-goal` deferral rows, then lists the in-goal locations as `CHALLENGE_OVERFLOW_LOCATIONS`) → § Decision Pause. A re-run on the same reports appends nothing. Exit 22 (a report not in task-block form) or exit 23 (the findings fail `plan-check`: a missing `TEST FIRST`, a test cap passed; `problems` printed) → reviewers re-run once with the reason in their Context, then Failure Path. Resumed into an open challenge Decision Pause → the limit read (`CHALLENGE_MAX`) and sub-steps 2 and 5 run again (the merge finds its tasks in the plan, writes nothing and prints the round's open tasks as `fixTasks`) → back to the pause's question. The challenge row carries the `round` it ran as (`--field=round=`); `bkit status resume` reads it back as `challengeRound` — one more once a challenge's merge wrote tasks (its next row is `build-plan-tasks` or `build-decision`, not `build-run-tests`), at most `CHALLENGE_MAX`; `challengeDone` = true once a last-round challenge row has a route row after it. |
 | 12 — Run Tests | — | `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration`, `static-unit` (§ Local gate scripts) — and saves the full output to `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log`; `--artifact` writes a copy clamped with `debug-evidence` to `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, which rides the step's commit (row `artifacts` + `clamped`), so the log survives the worktree. `.md`, not `.log`: `*.log` is gitignored. Exit 3 (no gate declared) / 4 (gate could not run, 126 / 127) → Failure Path, never a FAIL verdict. Pre-PR: no E2E (CI covers it on the resulting PR). Build does not run the live tier — the @live boundary needs a deployed URL, so it is validated post-merge by the push-only `bkit-tests-live` CI canary and reproduced on demand via `/bkit-debug`; build gates on local tiers only and records no `testsLiveSkipped` (out of build's scope by design, not skipped). A repo gating unit branch-coverage puts `test:coverage:unit` in `bkit:lane:unit`, so this gate and the CI unit lane run the same `package.json` script (one source for the threshold) and a coverage regression fails in the worktree here instead of only on the PR. `TEST_VERDICT` = PASS → Step 15. FAIL with a round left under `build.tests.maxAttempts` → `counters progress --check=build-run-tests --fix=build-failure-remediate`: `trend` `stuck` or `worse` → § Decision Pause (`TESTS_LOOP`: Stop / Try again), else Step 13 without asking; none left → § Decision Pause (`TESTS_LOOP`), recommendation taken when `ask` is false or headless. |
 | 13 — Failure Diagnose | `@bkit-debug-failure-diagnose` (only if Step 12 FAIL) | Gets `Strategy` and, when any test failed in an earlier round too, `Repeat tests` (`status route` `nextStrategy` / `repeatTests`), as Steps 9 and 10's fix rounds do. Reads the committed Step 12 test log `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`. Writes `build-failure-diagnose-{TEST_ATTEMPT}.md`. Resumed into Steps 13-14 → `TEST_ATTEMPT` is read back (`counters derive --step=build-run-tests --position=current`). |
@@ -1021,7 +1021,7 @@ One mechanism for every build question: verify gaps logged `Fixable: false`, a n
 - **Accept** by the owner: written ONLY after explicit human approval of that item. Agents NEVER write one on their own judgement. An `exception-refused` gap or an `UNPROVEN` item → a `**TEST EXCEPTION:**` field in the task's block, committed alone (`git commit -- {plan}`) so `tests green` honours them; each entry ends `— {reason} (owner, {YYYY-MM-DD})`, and the field replaces the task's existing one, never a second, so the plan-alone commit always changes its lines and blame points at it; other → `docs/decisions.jsonl` row (`by.step` `build-decision`, `rationale` `accepted by owner: …`). Verify and `bkit challenge merge` read the decision files' answers and drop accepted items. An accepted challenge task is also ticked `[x]` and its title ends ` — accepted by owner`, so the summary does not count it as unfinished. Group-gate failures are never items.
 - **Accept (assumed):** taken without the owner — a `decision-answer` row with `assumed: true` (`by` `headless`, with the runtime and reason). Settled for this build (verify, `acceptedLocations()`, gaps-remediate treat it as accepted), but it is not an acceptance: no `docs/decisions.jsonl` row, no `TEST EXCEPTION`. The build summary lists each one under `## Decisions Taken Without You` and keeps the verdict at CONCERNS; `/bkit-ship` asks the owner to confirm it (§ `/bkit-ship`, Confirm Assumed Items).
 - **Fix now:** a new task block with `DONE WHEN` + `TEST FIRST` and one `Derived Test Matrix` row per test in it, numbered above the plan's highest task. From verify: inside the paused group when it stays within `bkit.workflows.tasks.maxPerGroup` tasks and `bkit.workflows.tasks.maxTestsPerGroup` tests, else a new group straight after it, every later group renumbered. From holistic, tests or challenge: a new last group. The pause writes no test or fix code: Step 7 writes each test with `@bkit-build-plan-tests`, records its red with `tests red`, and only then writes the fix with `@bkit-build-plan-tasks`. Then `tests plan-check --no-packing` (non-zero → Failure Path) → Step 7, whose brief picks the group holding the open task → Step 8 → onward. Fix now on a challenge task rewrites that task in place to the owner's direction (its `DONE WHEN`, `TEST FIRST` and `Derived Test Matrix` rows, keeping its number, title, group and meta line), and a challenge-originated fix reaches the challenge reviewers again through Steps 10-11. Each `Fix now` item then gets its task recorded with `decisions apply --fix-task`, passed alone when the answer is already recorded, so the row keeps who answered; an item whose row already has a `fixTask` reuses that task. Step 5 records it right after the task block, before `tests plan-check`, so a run stopped between the two finds it on resume. Taken without asking → a `Fix now` row with `by` `headless`.
-- **Try again** (loop questions only): when `decisions counts` prints `gateRerun` = true for a verify or holistic pause, `decisions route` sends the run to that gate first (Step 8 sub-step 8 or Step 10 sub-step 5, or Step 7 while a takeover task is unticked). Session and resume retries keep `--since-pass-of` and the base fallback. A nonempty selection runs the gate and refreshes its evidence. A zero-file selection records PASS with `0 changed files` in the scope and attaches no artifact or clamp record to the step. A gate that remains red takes the fix round. Otherwise, run one more fix round on the same problems, leaving the items undecided. `From: verify` → Step 9, `From: holistic` → Step 10's fix round, `From: tests` → Step 13. The round counts against the same limit. A verify or holistic pause at its used-up limit asks the loop question too (`--loop=verify`, `--loop=holistic`); with `ask` false or headless the recommendation is taken.
+- **Try again** (loop questions only): when `decisions counts` prints `gateRerun` = true for a verify or holistic pause, `decisions route` sends the run to that gate first (Step 8 sub-step 7 or Step 10 sub-step 4, or Step 7 while a takeover task is unticked). Session and resume retries keep `--since-pass-of` and the base fallback. A nonempty selection runs the gate and refreshes its evidence. A zero-file selection records PASS with `0 changed files` in the scope and attaches no artifact or clamp record to the step. A gate that remains red takes the fix round. Otherwise, run one more fix round on the same problems, leaving the items undecided. `From: verify` → Step 9, `From: holistic` → Step 10's fix round, `From: tests` → Step 13. The round counts against the same limit. A verify or holistic pause at its used-up limit asks the loop question too (`--loop=verify`, `--loop=holistic`); with `ask` false or headless the recommendation is taken.
 - **Allowance:** `decisions route` runs the grant for every route but Stop from a verify, holistic or tests pause, for that loop (holistic counts the run's fix rounds against `build.holistic`); it writes a row only when the limit is used up and `ask` is true.
 - **Then:** `steps finish --step=build-decision --field=route={fix|retry|verify|holistic|tests|summary|continue} --comment-body` (decision posted to the tracker) → the step `bkit decisions route --file=` prints. `DECISION_ROUTES` in `step-table.ts` is the one table of routes (`fix`, `retry`, `continue`, `verify`, `holistic`, `tests`, `summary`); the command reads it, ticks the accepted gaps' tasks once, grants the allowance and settles the challenge round, and prints `route`, `record` (the route to record: the re-run check for a gate re-run), `step`, `number`, `subStep`, `gateRerun`, `rerunFrom`, `pendingTakeovers`, `challengeRound`, `challengeDone` and `recovery`. A holistic route goes to Step 7 first while a takeover task is unticked, and to Step 10 otherwise. Missing verification evidence: `recovery` = true, or `status resume` `verificationRecovery` non-null, restarts the full group or whole-build verification at sub-step 1 with nothing granted or ticked, and the fresh verdict routes. A source change since a verification is a committed code file (the `branches scan-diff --code` set, minus the run's log folder) changed between the commit that holds the verify row (or the same verification's gate row, when one follows it) and `HEAD`. Untracked and uncommitted files never count. When no commit holding the row is found, the answer is unknown, which means recovery. The row's `route` is what `bkit status resume` reads to resume after a decision: `retry` resumes at Step 9 (`build-plan-gaps-remediate`) when the paused step was `build-plan-verify` or `build-group-gate`, at Step 10's fix round (`build-plan-gaps-remediate-holistic`) when it was `build-plan-verify-holistic` or `build-plan-gaps-remediate-holistic`, at Step 13 (`build-failure-diagnose`) when it was `build-run-tests`. A challenge decision with a fix to run → `fix`; one already in the last round also sets `CHALLENGE_DONE`, so the challenge goes on to Step 12.
 - **Fixer reads the answer:** Step 9 and Step 10's fix round (`@bkit-build-plan-gaps-remediate`) and Step 13 (`@bkit-debug-failure-diagnose`) read the newest `build-decision-{RUN}-*.md`: each runs `bkit decisions answers --file=<the decision file>` and follows its output plus the file's `Owner:` lines, so the owner's words reach the next round (an answer whose `by` is not `owner` is not the owner's). Step 7's agents read a `Fix now` direction from the task block in their brief, and Steps 8-10 run `decisions answers` the same way. No subagent learns an owner's answer from a paraphrase in its `Context` (the build's **Owner decisions** contract line). The `STANDARD → PIVOT → FINAL` ladder reads every run and is not reset by a decision: each further round moves up a rung, `FINAL` stays `FINAL`.
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 2a901103a..8410f287f 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -54,7 +54,7 @@ description: "Build Feature — Autonomous implementation"
   - Route — first match wins:
     - **If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
-    - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
+    - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 8.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
@@ -332,8 +332,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```
 
    Go to Step `ROUTE_NUMBER` at sub-step `ROUTE_SUB_STEP`. Only a gate re-run keeps its earlier verdict:
-   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
-   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 7.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
 7. **If** `PAUSE_ASK` = true, record the wait (step 4 `owner-pause` block). Create `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md` = `PAUSE_SHOW`, then the decision file, plus the line `Stopped by {the owner|the recommendation} ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.`; `REF` empty → `{FID}`. Then keep the record:
@@ -747,16 +747,12 @@ Run § Pending takeovers first.
    Context: You are a subagent in the Build phase. Group verification. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
    Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`.
-5. Finish:
-   ```bash
-   "{BKIT}" steps finish --workflow=build --step=build-plan-verify --file="{STATUS}" --attempt-of=build-plan-verify:next --group={GROUP} --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-<attempt>.md" --number=8 --post --title="Plan Verify" --message="chore({FID}): plan-verify group {GROUP} attempt <attempt>"
-   ```
-   Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`, `fields.Loosened` as `VERIFY_LOOSENED`.
-6. Tick satisfied tasks. Keep test-first gaps open:
+5. Finish and tick satisfied tasks (keeping test-first gaps open):
    ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
+   "{BKIT}" steps finish --workflow=build --step=build-plan-verify --file="{STATUS}" --attempt-of=build-plan-verify:next --group={GROUP} --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-<attempt>.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-<attempt>.md" --number=8 --post --title="Plan Verify" --message="chore({FID}): plan-verify group {GROUP} attempt <attempt>"
    ```
-7. Route:
+   Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Loosened` as `VERIFY_LOOSENED`.
+6. Route:
    - **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
      ```bash
      "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --no-packing --log="{OUTBOX}/build-plan-check-{GROUP}.md"
@@ -764,10 +760,10 @@ Run § Pending takeovers first.
      Route — first match wins:
      - **If** `CONVERT_RETRY` is not held **and** exit 1 with `matrix` or `supersession` problems → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
      - **If** exit non-zero → **Failure Path**.
-     - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 8.
-     - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
-   - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
-8. Test group files changed since the latest passing gate or fix run, falling back to `GROUP_BASE`. **If** `GROUP_BASE` is not held → derive it:
+     - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 7.
+     - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
+   - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
+7. Test group files changed since the latest passing gate or fix run, falling back to `GROUP_BASE`. **If** `GROUP_BASE` is not held → derive it:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
    ```
@@ -776,17 +772,17 @@ Run § Pending takeovers first.
    "{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.log" --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md" --fid={FID} --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP} --attempt={VERIFY_ATTEMPT}
    ```
    Route:
-   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 9.
+   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 8.
    - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
-9. Finish:
+8. Finish:
    ```bash
    set --
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-group-gate-{GROUP}:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-group-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify:current --group={GROUP} "$@" --number=8 --post --title="Group Gate" --message="chore({FID}): group-gate group {GROUP} attempt <attempt>"
    ```
-10. **If** `VERIFY_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 7 without asking, which briefs the next group or goes to Step 10 when none is open.
-11. **If** `VERIFY_VERDICT` = CONCERNS **or** `VERIFY_VERDICT` = FAIL **or** `GATE_VERDICT` = FAIL → route on the group's verify rounds:
+9. **If** `VERIFY_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 7 without asking, which briefs the next group or goes to Step 10 when none is open.
+10. **If** `VERIFY_VERDICT` = CONCERNS **or** `VERIFY_VERDICT` = FAIL **or** `GATE_VERDICT` = FAIL → route on the group's verify rounds:
     ```bash
     "{BKIT}" counters route --name=VERIFY_ATTEMPT --of=build-plan-verify:current --file="{STATUS}" --workflow=build --group={GROUP} --point=build.verify --continue=within-limit --exceeded=failure-path
     ```
@@ -800,7 +796,7 @@ Run § Pending takeovers first.
     - **If** exit 0 **and** `VERIFY_ROUNDS` < `PAUSE_MAX` → Step 9. Fixable gaps and group-gate failures are always fixed, never asked.
     - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left.
     - **Else** → **Failure Path**.
-12. **Else** → **Failure Path**.
+11. **Else** → **Failure Path**.
 
 ### 🔒 Gate 8 — Plan Verify
 
@@ -818,7 +814,7 @@ Run § Pending takeovers first.
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-**Run only if** Step 8 sub-step 11 **or** the **Decision Pause** routed here.
+**Run only if** Step 8 sub-step 10 **or** the **Decision Pause** routed here.
 
 1. Read status.jsonl and derive the next `STRATEGY`:
    ```bash
@@ -881,18 +877,17 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 5. Check that the attempt changed source files or the plan:
    ```bash
    cd "{WORKTREE_PATH}" || exit 2
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
-   R=$?; [ "$R" -ne 1 ] && exit "$R"
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+   R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null || R=$?
+   if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
    ```
    Exit 1 means neither changed.
    Route — first match wins:
+   - **If** exit >= 2 → **Failure Path**.
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`, so the pause asks the loop question.
+     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`.
      - Go to **Decision Pause**.
-   - **If** exit 0 → re-run Step 8.
-   - **Else** → **Failure Path**.
+   - **Else** → re-run Step 8.
 
 ### 🔒 Gate 9 — Plan Gaps Remediate
 
@@ -923,16 +918,12 @@ This step checks the whole feature against the plan after the last group, and ag
    Context: You are a subagent in the Build phase. Holistic plan verification (every group), attempt `{HOLISTIC_ATTEMPT}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff; review full feature diff for cross-group integration).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`.
-3. Finish:
+3. Finish and tick satisfied tasks:
    ```bash
-   "{BKIT}" steps finish --workflow=build --step=build-plan-verify-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:next --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-<attempt>.md" --number=10 --post --title="Plan Verify Holistic" --message="chore({FID}): plan-verify-holistic attempt <attempt>"
+   "{BKIT}" steps finish --workflow=build --step=build-plan-verify-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:next --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-<attempt>.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --number=10 --post --title="Plan Verify Holistic" --message="chore({FID}): plan-verify-holistic attempt <attempt>"
    ```
-   Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`.
-4. Tick each group's satisfied tasks, with one call per task group. Set `{GROUP}` to that group and `{VERIFIED_TASKS}` to the numbers `Tasks:` names for it:
-   ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}"
-   ```
-5. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
+   Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`.
+4. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
    ```bash
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-plan-verify-holistic --position=current
    ```
@@ -941,22 +932,22 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log" --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md" --fid={FID} --file="{STATUS}" --workflow=build --step=build-holistic-gate --attempt={HOLISTIC_ATTEMPT}
    ```
    Route:
-   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 6.
+   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 5.
    - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
-6. Finish:
+5. Finish:
    ```bash
    set --
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-holistic-gate:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-holistic-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify-holistic:current "$@" --number=10 --post --title="Holistic Gate" --message="chore({FID}): holistic-gate attempt <attempt>"
    ```
-7. Route — first match wins:
-   - **If** `GATE_VERDICT` = FAIL → sub-step 8, for a round that fixes the gate.
+6. Route — first match wins:
+   - **If** `GATE_VERDICT` = FAIL → sub-step 7, for a round that fixes the gate.
    - **If** `HOLISTIC_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 11.
    - **If** `HOLISTIC_VERDICT` = CONCERNS **and** `HOLISTIC_FAILURES` = 0 **and** `GATE_VERDICT` != FAIL → Step 11. No gap is open: the report's concern is a group count, which the summary lists.
-   - **If** `HOLISTIC_VERDICT` = CONCERNS **or** `HOLISTIC_VERDICT` = FAIL → sub-step 8.
+   - **If** `HOLISTIC_VERDICT` = CONCERNS **or** `HOLISTIC_VERDICT` = FAIL → sub-step 7.
    - **Else** → **Failure Path**.
-8. Route on the holistic fix rounds of this run:
+7. Route on the holistic fix rounds of this run:
    ```bash
    "{BKIT}" counters route --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --file="{STATUS}" --workflow=build --point=build.holistic --continue=within-limit --exceeded=failure-path
    ```
@@ -966,14 +957,14 @@ This step checks the whole feature against the plan after the last group, and ag
    Route — first match wins:
    - **If** exit 1 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.holistic.maxAttempts` is used up.
    - **If** exit 0 **and** `GATE_VERDICT` != FAIL **and** `HOLISTIC_FIXABLE` = false → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause**.
-   - **If** exit 0 → sub-step 9, for a round that fixes the fixable gaps and the gate. Gate failures are always fixed, never asked.
+   - **If** exit 0 → sub-step 8, for a round that fixes the fixable gaps and the gate. Gate failures are always fixed, never asked.
    - **Else** → **Failure Path**.
-9. **Run only if** sub-step 8 **or** the **Decision Pause** routed here. Read status.jsonl and derive the next `STRATEGY`:
+8. **Run only if** sub-step 7 **or** the **Decision Pause** routed here. Read status.jsonl and derive the next `STRATEGY`:
    ```bash
    "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-gaps-remediate-holistic --require=strategy
    ```
    Hold `nextStrategy` as `STRATEGY` and `repeatTests` as `REPEAT_TESTS`.
-   - **If** `HOLISTIC_ATTEMPT` is not held (resumed into this sub-step) → read the last holistic round's attempt back with sub-step 5's `counters derive` block.
+   - **If** `HOLISTIC_ATTEMPT` is not held (resumed into this sub-step) → read the last holistic round's attempt back with sub-step 4's `counters derive` block.
    - **If** `GATE_VERDICT` is not held (resumed into this sub-step) → read the holistic gate's verdict back:
      - **If** `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` does not exist → `GATE_VERDICT` = SKIPPED.
      - **Else** → read the holistic gate's verdict:
@@ -981,33 +972,32 @@ This step checks the whole feature against the plan after the last group, and ag
        "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-holistic-gate --require=verdict
        ```
        Hold `verdict` as `GATE_VERDICT`.
-10. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
-    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-    Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
-    Update: Source files.
-    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
-11. Finish. The command records the header's `Strategy`:
+9. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
+   Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+   With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
+   Update: Source files.
+   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
+10. Finish. The command records the header's `Strategy`:
     ```bash
     "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
     ```
     **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
     Hold `fields.Fixed` as `HOLISTIC_FIXED`. `verdict` goes only on the row; sub-step 1 judges the fixes. A later PASS holistic verify resolves a gaps-fix FAIL in the summary.
-12. Check that the attempt changed source files or the plan:
+11. Check that the attempt changed source files or the plan:
     ```bash
     cd "{WORKTREE_PATH}" || exit 2
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
-    R=$?; [ "$R" -ne 1 ] && exit "$R"
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+    R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null || R=$?
+    if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
     ```
     Exit 1 means neither changed.
     Route — first match wins:
+    - **If** exit >= 2 → **Failure Path**.
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question.
+      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`.
       - Go to **Decision Pause**.
-    - **If** exit 0 → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
-    - **Else** → **Failure Path**.
+    - **Else** → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
 
 ### 🔒 Gate 10 — Plan Verify Holistic
 
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 58e86a53f..84919a866 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -53,7 +53,7 @@ Build Feature — Autonomous implementation
   - Route — first match wins:
     - **If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
-    - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
+    - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 8.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
@@ -331,8 +331,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```
 
    Go to Step `ROUTE_NUMBER` at sub-step `ROUTE_SUB_STEP`. Only a gate re-run keeps its earlier verdict:
-   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
-   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 7.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
 7. **If** `PAUSE_ASK` = true, record the wait (step 4 `owner-pause` block). Create `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md` = `PAUSE_SHOW`, then the decision file, plus the line `Stopped by {the owner|the recommendation} ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.`; `REF` empty → `{FID}`. Then keep the record:
@@ -746,16 +746,12 @@ Run § Pending takeovers first.
    Context: You are a subagent in the Build phase. Group verification. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
    Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`.
-5. Finish:
-   ```bash
-   "{BKIT}" steps finish --workflow=build --step=build-plan-verify --file="{STATUS}" --attempt-of=build-plan-verify:next --group={GROUP} --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-<attempt>.md" --number=8 --post --title="Plan Verify" --message="chore({FID}): plan-verify group {GROUP} attempt <attempt>"
-   ```
-   Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`, `fields.Loosened` as `VERIFY_LOOSENED`.
-6. Tick satisfied tasks. Keep test-first gaps open:
+5. Finish and tick satisfied tasks (keeping test-first gaps open):
    ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
+   "{BKIT}" steps finish --workflow=build --step=build-plan-verify --file="{STATUS}" --attempt-of=build-plan-verify:next --group={GROUP} --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-<attempt>.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-<attempt>.md" --number=8 --post --title="Plan Verify" --message="chore({FID}): plan-verify group {GROUP} attempt <attempt>"
    ```
-7. Route:
+   Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Loosened` as `VERIFY_LOOSENED`.
+6. Route:
    - **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
      ```bash
      "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --no-packing --log="{OUTBOX}/build-plan-check-{GROUP}.md"
@@ -763,10 +759,10 @@ Run § Pending takeovers first.
      Route — first match wins:
      - **If** `CONVERT_RETRY` is not held **and** exit 1 with `matrix` or `supersession` problems → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
      - **If** exit non-zero → **Failure Path**.
-     - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 8.
-     - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
-   - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
-8. Test group files changed since the latest passing gate or fix run, falling back to `GROUP_BASE`. **If** `GROUP_BASE` is not held → derive it:
+     - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 7.
+     - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
+   - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
+7. Test group files changed since the latest passing gate or fix run, falling back to `GROUP_BASE`. **If** `GROUP_BASE` is not held → derive it:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
    ```
@@ -775,17 +771,17 @@ Run § Pending takeovers first.
    "{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.log" --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md" --fid={FID} --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP} --attempt={VERIFY_ATTEMPT}
    ```
    Route:
-   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 9.
+   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 8.
    - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
-9. Finish:
+8. Finish:
    ```bash
    set --
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-group-gate-{GROUP}:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-group-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify:current --group={GROUP} "$@" --number=8 --post --title="Group Gate" --message="chore({FID}): group-gate group {GROUP} attempt <attempt>"
    ```
-10. **If** `VERIFY_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 7 without asking, which briefs the next group or goes to Step 10 when none is open.
-11. **If** `VERIFY_VERDICT` = CONCERNS **or** `VERIFY_VERDICT` = FAIL **or** `GATE_VERDICT` = FAIL → route on the group's verify rounds:
+9. **If** `VERIFY_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 7 without asking, which briefs the next group or goes to Step 10 when none is open.
+10. **If** `VERIFY_VERDICT` = CONCERNS **or** `VERIFY_VERDICT` = FAIL **or** `GATE_VERDICT` = FAIL → route on the group's verify rounds:
     ```bash
     "{BKIT}" counters route --name=VERIFY_ATTEMPT --of=build-plan-verify:current --file="{STATUS}" --workflow=build --group={GROUP} --point=build.verify --continue=within-limit --exceeded=failure-path
     ```
@@ -799,7 +795,7 @@ Run § Pending takeovers first.
     - **If** exit 0 **and** `VERIFY_ROUNDS` < `PAUSE_MAX` → Step 9. Fixable gaps and group-gate failures are always fixed, never asked.
     - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left.
     - **Else** → **Failure Path**.
-12. **Else** → **Failure Path**.
+11. **Else** → **Failure Path**.
 
 ### 🔒 Gate 8 — Plan Verify
 
@@ -817,7 +813,7 @@ Run § Pending takeovers first.
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-**Run only if** Step 8 sub-step 11 **or** the **Decision Pause** routed here.
+**Run only if** Step 8 sub-step 10 **or** the **Decision Pause** routed here.
 
 1. Read status.jsonl and derive the next `STRATEGY`:
    ```bash
@@ -880,18 +876,17 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 5. Check that the attempt changed source files or the plan:
    ```bash
    cd "{WORKTREE_PATH}" || exit 2
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
-   R=$?; [ "$R" -ne 1 ] && exit "$R"
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+   R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null || R=$?
+   if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
    ```
    Exit 1 means neither changed.
    Route — first match wins:
+   - **If** exit >= 2 → **Failure Path**.
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`, so the pause asks the loop question.
+     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`.
      - Go to **Decision Pause**.
-   - **If** exit 0 → re-run Step 8.
-   - **Else** → **Failure Path**.
+   - **Else** → re-run Step 8.
 
 ### 🔒 Gate 9 — Plan Gaps Remediate
 
@@ -922,16 +917,12 @@ This step checks the whole feature against the plan after the last group, and ag
    Context: You are a subagent in the Build phase. Holistic plan verification (every group), attempt `{HOLISTIC_ATTEMPT}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff; review full feature diff for cross-group integration).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`.
-3. Finish:
+3. Finish and tick satisfied tasks:
    ```bash
-   "{BKIT}" steps finish --workflow=build --step=build-plan-verify-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:next --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-<attempt>.md" --number=10 --post --title="Plan Verify Holistic" --message="chore({FID}): plan-verify-holistic attempt <attempt>"
+   "{BKIT}" steps finish --workflow=build --step=build-plan-verify-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:next --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-<attempt>.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --number=10 --post --title="Plan Verify Holistic" --message="chore({FID}): plan-verify-holistic attempt <attempt>"
    ```
-   Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`.
-4. Tick each group's satisfied tasks, with one call per task group. Set `{GROUP}` to that group and `{VERIFIED_TASKS}` to the numbers `Tasks:` names for it:
-   ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}"
-   ```
-5. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
+   Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`.
+4. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
    ```bash
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-plan-verify-holistic --position=current
    ```
@@ -940,22 +931,22 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log" --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md" --fid={FID} --file="{STATUS}" --workflow=build --step=build-holistic-gate --attempt={HOLISTIC_ATTEMPT}
    ```
    Route:
-   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 6.
+   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 5.
    - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
-6. Finish:
+5. Finish:
    ```bash
    set --
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-holistic-gate:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-holistic-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify-holistic:current "$@" --number=10 --post --title="Holistic Gate" --message="chore({FID}): holistic-gate attempt <attempt>"
    ```
-7. Route — first match wins:
-   - **If** `GATE_VERDICT` = FAIL → sub-step 8, for a round that fixes the gate.
+6. Route — first match wins:
+   - **If** `GATE_VERDICT` = FAIL → sub-step 7, for a round that fixes the gate.
    - **If** `HOLISTIC_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 11.
    - **If** `HOLISTIC_VERDICT` = CONCERNS **and** `HOLISTIC_FAILURES` = 0 **and** `GATE_VERDICT` != FAIL → Step 11. No gap is open: the report's concern is a group count, which the summary lists.
-   - **If** `HOLISTIC_VERDICT` = CONCERNS **or** `HOLISTIC_VERDICT` = FAIL → sub-step 8.
+   - **If** `HOLISTIC_VERDICT` = CONCERNS **or** `HOLISTIC_VERDICT` = FAIL → sub-step 7.
    - **Else** → **Failure Path**.
-8. Route on the holistic fix rounds of this run:
+7. Route on the holistic fix rounds of this run:
    ```bash
    "{BKIT}" counters route --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --file="{STATUS}" --workflow=build --point=build.holistic --continue=within-limit --exceeded=failure-path
    ```
@@ -965,14 +956,14 @@ This step checks the whole feature against the plan after the last group, and ag
    Route — first match wins:
    - **If** exit 1 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.holistic.maxAttempts` is used up.
    - **If** exit 0 **and** `GATE_VERDICT` != FAIL **and** `HOLISTIC_FIXABLE` = false → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause**.
-   - **If** exit 0 → sub-step 9, for a round that fixes the fixable gaps and the gate. Gate failures are always fixed, never asked.
+   - **If** exit 0 → sub-step 8, for a round that fixes the fixable gaps and the gate. Gate failures are always fixed, never asked.
    - **Else** → **Failure Path**.
-9. **Run only if** sub-step 8 **or** the **Decision Pause** routed here. Read status.jsonl and derive the next `STRATEGY`:
+8. **Run only if** sub-step 7 **or** the **Decision Pause** routed here. Read status.jsonl and derive the next `STRATEGY`:
    ```bash
    "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-gaps-remediate-holistic --require=strategy
    ```
    Hold `nextStrategy` as `STRATEGY` and `repeatTests` as `REPEAT_TESTS`.
-   - **If** `HOLISTIC_ATTEMPT` is not held (resumed into this sub-step) → read the last holistic round's attempt back with sub-step 5's `counters derive` block.
+   - **If** `HOLISTIC_ATTEMPT` is not held (resumed into this sub-step) → read the last holistic round's attempt back with sub-step 4's `counters derive` block.
    - **If** `GATE_VERDICT` is not held (resumed into this sub-step) → read the holistic gate's verdict back:
      - **If** `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` does not exist → `GATE_VERDICT` = SKIPPED.
      - **Else** → read the holistic gate's verdict:
@@ -980,33 +971,32 @@ This step checks the whole feature against the plan after the last group, and ag
        "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-holistic-gate --require=verdict
        ```
        Hold `verdict` as `GATE_VERDICT`.
-10. **Subagent:** Invoke `/bkit-build-plan-gaps-remediate` using `Task` tool:
-    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-    Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
-    Update: Source files.
-    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
-11. Finish. The command records the header's `Strategy`:
+9. **Subagent:** Invoke `/bkit-build-plan-gaps-remediate` using `Task` tool:
+   Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+   With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
+   Update: Source files.
+   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
+10. Finish. The command records the header's `Strategy`:
     ```bash
     "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
     ```
     **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
     Hold `fields.Fixed` as `HOLISTIC_FIXED`. `verdict` goes only on the row; sub-step 1 judges the fixes. A later PASS holistic verify resolves a gaps-fix FAIL in the summary.
-12. Check that the attempt changed source files or the plan:
+11. Check that the attempt changed source files or the plan:
     ```bash
     cd "{WORKTREE_PATH}" || exit 2
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
-    R=$?; [ "$R" -ne 1 ] && exit "$R"
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+    R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null || R=$?
+    if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
     ```
     Exit 1 means neither changed.
     Route — first match wins:
+    - **If** exit >= 2 → **Failure Path**.
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question.
+      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`.
       - Go to **Decision Pause**.
-    - **If** exit 0 → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
-    - **Else** → **Failure Path**.
+    - **Else** → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
 
 ### 🔒 Gate 10 — Plan Verify Holistic
 
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index e685dd341..b4c867214 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -57,7 +57,7 @@ $ARGUMENTS
   - Route — first match wins:
     - **If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
-    - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
+    - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 8.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
@@ -335,8 +335,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```
 
    Go to Step `ROUTE_NUMBER` at sub-step `ROUTE_SUB_STEP`. Only a gate re-run keeps its earlier verdict:
-   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 8.
-   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 5.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `verify` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `VERIFY_VERDICT` = PASS, the held `{VERIFY_ATTEMPT}` unchanged → Step 8 sub-step 7.
+   - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
 7. **If** `PAUSE_ASK` = true, record the wait (step 4 `owner-pause` block). Create `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md` = `PAUSE_SHOW`, then the decision file, plus the line `Stopped by {the owner|the recommendation} ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.`; `REF` empty → `{FID}`. Then keep the record:
@@ -750,16 +750,12 @@ Run § Pending takeovers first.
    Context: You are a subagent in the Build phase. Group verification. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
    Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`.
-5. Finish:
-   ```bash
-   "{BKIT}" steps finish --workflow=build --step=build-plan-verify --file="{STATUS}" --attempt-of=build-plan-verify:next --group={GROUP} --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-<attempt>.md" --number=8 --post --title="Plan Verify" --message="chore({FID}): plan-verify group {GROUP} attempt <attempt>"
-   ```
-   Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`, `fields.Loosened` as `VERIFY_LOOSENED`.
-6. Tick satisfied tasks. Keep test-first gaps open:
+5. Finish and tick satisfied tasks (keeping test-first gaps open):
    ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
+   "{BKIT}" steps finish --workflow=build --step=build-plan-verify --file="{STATUS}" --attempt-of=build-plan-verify:next --group={GROUP} --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-<attempt>.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-<attempt>.md" --number=8 --post --title="Plan Verify" --message="chore({FID}): plan-verify group {GROUP} attempt <attempt>"
    ```
-7. Route:
+   Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Loosened` as `VERIFY_LOOSENED`.
+6. Route:
    - **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
      ```bash
      "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --no-packing --log="{OUTBOX}/build-plan-check-{GROUP}.md"
@@ -767,10 +763,10 @@ Run § Pending takeovers first.
      Route — first match wins:
      - **If** `CONVERT_RETRY` is not held **and** exit 1 with `matrix` or `supersession` problems → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
      - **If** exit non-zero → **Failure Path**.
-     - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 8.
-     - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
-   - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
-8. Test group files changed since the latest passing gate or fix run, falling back to `GROUP_BASE`. **If** `GROUP_BASE` is not held → derive it:
+     - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 7.
+     - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
+   - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 9.
+7. Test group files changed since the latest passing gate or fix run, falling back to `GROUP_BASE`. **If** `GROUP_BASE` is not held → derive it:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
    ```
@@ -779,17 +775,17 @@ Run § Pending takeovers first.
    "{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.log" --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md" --fid={FID} --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP} --attempt={VERIFY_ATTEMPT}
    ```
    Route:
-   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 9.
+   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 8.
    - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
-9. Finish:
+8. Finish:
    ```bash
    set --
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-group-gate-{GROUP}:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-group-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify:current --group={GROUP} "$@" --number=8 --post --title="Group Gate" --message="chore({FID}): group-gate group {GROUP} attempt <attempt>"
    ```
-10. **If** `VERIFY_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 7 without asking, which briefs the next group or goes to Step 10 when none is open.
-11. **If** `VERIFY_VERDICT` = CONCERNS **or** `VERIFY_VERDICT` = FAIL **or** `GATE_VERDICT` = FAIL → route on the group's verify rounds:
+9. **If** `VERIFY_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 7 without asking, which briefs the next group or goes to Step 10 when none is open.
+10. **If** `VERIFY_VERDICT` = CONCERNS **or** `VERIFY_VERDICT` = FAIL **or** `GATE_VERDICT` = FAIL → route on the group's verify rounds:
     ```bash
     "{BKIT}" counters route --name=VERIFY_ATTEMPT --of=build-plan-verify:current --file="{STATUS}" --workflow=build --group={GROUP} --point=build.verify --continue=within-limit --exceeded=failure-path
     ```
@@ -803,7 +799,7 @@ Run § Pending takeovers first.
     - **If** exit 0 **and** `VERIFY_ROUNDS` < `PAUSE_MAX` → Step 9. Fixable gaps and group-gate failures are always fixed, never asked.
     - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left.
     - **Else** → **Failure Path**.
-12. **Else** → **Failure Path**.
+11. **Else** → **Failure Path**.
 
 ### 🔒 Gate 8 — Plan Verify
 
@@ -821,7 +817,7 @@ Run § Pending takeovers first.
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-**Run only if** Step 8 sub-step 11 **or** the **Decision Pause** routed here.
+**Run only if** Step 8 sub-step 10 **or** the **Decision Pause** routed here.
 
 1. Read status.jsonl and derive the next `STRATEGY`:
    ```bash
@@ -884,18 +880,17 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 5. Check that the attempt changed source files or the plan:
    ```bash
    cd "{WORKTREE_PATH}" || exit 2
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
-   R=$?; [ "$R" -ne 1 ] && exit "$R"
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+   R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null || R=$?
+   if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
    ```
    Exit 1 means neither changed.
    Route — first match wins:
+   - **If** exit >= 2 → **Failure Path**.
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`, so the pause asks the loop question.
+     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`.
      - Go to **Decision Pause**.
-   - **If** exit 0 → re-run Step 8.
-   - **Else** → **Failure Path**.
+   - **Else** → re-run Step 8.
 
 ### 🔒 Gate 9 — Plan Gaps Remediate
 
@@ -926,16 +921,12 @@ This step checks the whole feature against the plan after the last group, and ag
    Context: You are a subagent in the Build phase. Holistic plan verification (every group), attempt `{HOLISTIC_ATTEMPT}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff; review full feature diff for cross-group integration).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`.
-3. Finish:
+3. Finish and tick satisfied tasks:
    ```bash
-   "{BKIT}" steps finish --workflow=build --step=build-plan-verify-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:next --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-<attempt>.md" --number=10 --post --title="Plan Verify Holistic" --message="chore({FID}): plan-verify-holistic attempt <attempt>"
+   "{BKIT}" steps finish --workflow=build --step=build-plan-verify-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:next --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-<attempt>.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --number=10 --post --title="Plan Verify Holistic" --message="chore({FID}): plan-verify-holistic attempt <attempt>"
    ```
-   Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`.
-4. Tick each group's satisfied tasks, with one call per task group. Set `{GROUP}` to that group and `{VERIFIED_TASKS}` to the numbers `Tasks:` names for it:
-   ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}"
-   ```
-5. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
+   Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`.
+4. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
    ```bash
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-plan-verify-holistic --position=current
    ```
@@ -944,22 +935,22 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log" --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md" --fid={FID} --file="{STATUS}" --workflow=build --step=build-holistic-gate --attempt={HOLISTIC_ATTEMPT}
    ```
    Route:
-   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 6.
+   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 5.
    - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
-6. Finish:
+5. Finish:
    ```bash
    set --
    if [ -n "{GATE_ARTIFACT}" ]; then set -- --derived-artifact="{GATE_ARTIFACT}" --clamp-log="build-holistic-gate:<attempt>"; fi
    "{BKIT}" steps finish --workflow=build --step=build-holistic-gate --file="{STATUS}" --verdict={GATE_VERDICT} --scope="{TEST_SCOPE}" --attempt-of=build-plan-verify-holistic:current "$@" --number=10 --post --title="Holistic Gate" --message="chore({FID}): holistic-gate attempt <attempt>"
    ```
-7. Route — first match wins:
-   - **If** `GATE_VERDICT` = FAIL → sub-step 8, for a round that fixes the gate.
+6. Route — first match wins:
+   - **If** `GATE_VERDICT` = FAIL → sub-step 7, for a round that fixes the gate.
    - **If** `HOLISTIC_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 11.
    - **If** `HOLISTIC_VERDICT` = CONCERNS **and** `HOLISTIC_FAILURES` = 0 **and** `GATE_VERDICT` != FAIL → Step 11. No gap is open: the report's concern is a group count, which the summary lists.
-   - **If** `HOLISTIC_VERDICT` = CONCERNS **or** `HOLISTIC_VERDICT` = FAIL → sub-step 8.
+   - **If** `HOLISTIC_VERDICT` = CONCERNS **or** `HOLISTIC_VERDICT` = FAIL → sub-step 7.
    - **Else** → **Failure Path**.
-8. Route on the holistic fix rounds of this run:
+7. Route on the holistic fix rounds of this run:
    ```bash
    "{BKIT}" counters route --name=HOLISTIC_ATTEMPT --of=build-plan-gaps-remediate-holistic:next --file="{STATUS}" --workflow=build --point=build.holistic --continue=within-limit --exceeded=failure-path
    ```
@@ -969,14 +960,14 @@ This step checks the whole feature against the plan after the last group, and ag
    Route — first match wins:
    - **If** exit 1 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — `build.holistic.maxAttempts` is used up.
    - **If** exit 0 **and** `GATE_VERDICT` != FAIL **and** `HOLISTIC_FIXABLE` = false → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause**.
-   - **If** exit 0 → sub-step 9, for a round that fixes the fixable gaps and the gate. Gate failures are always fixed, never asked.
+   - **If** exit 0 → sub-step 8, for a round that fixes the fixable gaps and the gate. Gate failures are always fixed, never asked.
    - **Else** → **Failure Path**.
-9. **Run only if** sub-step 8 **or** the **Decision Pause** routed here. Read status.jsonl and derive the next `STRATEGY`:
+8. **Run only if** sub-step 7 **or** the **Decision Pause** routed here. Read status.jsonl and derive the next `STRATEGY`:
    ```bash
    "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-gaps-remediate-holistic --require=strategy
    ```
    Hold `nextStrategy` as `STRATEGY` and `repeatTests` as `REPEAT_TESTS`.
-   - **If** `HOLISTIC_ATTEMPT` is not held (resumed into this sub-step) → read the last holistic round's attempt back with sub-step 5's `counters derive` block.
+   - **If** `HOLISTIC_ATTEMPT` is not held (resumed into this sub-step) → read the last holistic round's attempt back with sub-step 4's `counters derive` block.
    - **If** `GATE_VERDICT` is not held (resumed into this sub-step) → read the holistic gate's verdict back:
      - **If** `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` does not exist → `GATE_VERDICT` = SKIPPED.
      - **Else** → read the holistic gate's verdict:
@@ -984,33 +975,32 @@ This step checks the whole feature against the plan after the last group, and ag
        "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-holistic-gate --require=verdict
        ```
        Hold `verdict` as `GATE_VERDICT`.
-10. **Subagent:** Invoke `/bkit-build-plan-gaps-remediate` using `subagent` tool:
-    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-    Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
-    Update: Source files.
-    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
-11. Finish. The command records the header's `Strategy`:
+9. **Subagent:** Invoke `/bkit-build-plan-gaps-remediate` using `subagent` tool:
+   Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+   With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
+   Update: Source files.
+   Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
+10. Finish. The command records the header's `Strategy`:
     ```bash
     "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
     ```
     **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
     Hold `fields.Fixed` as `HOLISTIC_FIXED`. `verdict` goes only on the row; sub-step 1 judges the fixes. A later PASS holistic verify resolves a gaps-fix FAIL in the summary.
-12. Check that the attempt changed source files or the plan:
+11. Check that the attempt changed source files or the plan:
     ```bash
     cd "{WORKTREE_PATH}" || exit 2
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
-    R=$?; [ "$R" -ne 1 ] && exit "$R"
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+    R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null || R=$?
+    if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
     ```
     Exit 1 means neither changed.
     Route — first match wins:
+    - **If** exit >= 2 → **Failure Path**.
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question.
+      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`.
       - Go to **Decision Pause**.
-    - **If** exit 0 → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
-    - **Else** → **Failure Path**.
+    - **Else** → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
 
 ### 🔒 Gate 10 — Plan Verify Holistic
 
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 12e0c8cf9..804ae717e 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -1194,9 +1194,9 @@ export const decisionsCommand = {
                         subStep: target === "build-plan-tasks"
                             ? 1
                             : g.rerunFrom === "verify"
-                                ? 8
+                                ? 7
                                 : g.rerunFrom === "holistic"
-                                    ? 5
+                                    ? 4
                                     : 1,
                         gateRerun: true,
                         rerunFrom: g.rerunFrom,
@@ -1256,10 +1256,10 @@ export const decisionsCommand = {
                 if (route === "retry" && rerun.gateRerun && rerun.rerunFrom !== null) {
                     target = resolveDecisionTarget("build", rerun.rerunFrom, undefined, { openTakeover });
                     if (target !== "build-plan-tasks")
-                        subStep = rerun.rerunFrom === "verify" ? 8 : rerun.rerunFrom === "holistic" ? 5 : 1;
+                        subStep = rerun.rerunFrom === "verify" ? 7 : rerun.rerunFrom === "holistic" ? 4 : 1;
                 }
                 else if (target === "build-plan-gaps-remediate-holistic")
-                    subStep = 9;
+                    subStep = 8;
                 if (target === undefined)
                     return refuse(`no step follows route ${route} from a ${from || "headerless"} pause`);
                 let granted = false;
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index 4fc4f992f..8b32cc854 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -33,7 +33,7 @@ import { EXIT_NO_STATUS, FILE_FLAG, GROUP_FLAG, STEP_FLAG, WORKFLOW_FLAG, extraF
 import { COMMENT_FILE_OUTPUT, POST_FLAG, TRACKER_OUTPUT, commentFileOf, postForVerb, } from "./tracker.js";
 import { ANY_SPAN, codeSpan, nextFence, parsePlanBlocks } from "./plan-blocks.js";
 import { PLAN_TASKS_STEP, isGitObjectSha, managedActiveWorkflowRows, planCaps, readTestFirst, resolveGate, runPlanPath, sameTestName, touchedTests, doneTasks, } from "./tests.js";
-import { addTakeoverTasks } from "./tasks.js";
+import { addTakeoverTasks, preparePlanTick, } from "./tasks.js";
 import { addAllButCopied } from "./worktrees.js";
 /** The recorded file blob an agent can inspect while restoring one locked test. */
 function recordedTestBaseline(test) {
@@ -1749,6 +1749,25 @@ async function finish(ctx) {
             return EXIT_OUTSIDE_DOCS;
         }
     }
+    const greenFlag = str(f.green);
+    const isVerifyTickStep = workflow === "build" && (step === "build-plan-verify" || step === "build-plan-verify-holistic");
+    if (greenFlag !== undefined && !isVerifyTickStep)
+        throw new CommandError(EXIT.USAGE, "--green is only valid on build-plan-verify");
+    if (greenFlag !== undefined && str(f.plan) === undefined)
+        throw new CommandError(EXIT.USAGE, "--green requires --plan");
+    let planTick;
+    if (isVerifyTickStep && str(f.plan) !== undefined) {
+        if (fields.Tasks === undefined)
+            throw new CommandError(EXIT.USAGE, `--plan on ${step} requires a Tasks header field`);
+        planTick = preparePlanTick({
+            cwd: ctx.cwd,
+            planArg: str(f.plan),
+            group: step === "build-plan-verify" ? group : undefined,
+            tasks: [fields.Tasks],
+            greenArg: greenFlag === undefined ? undefined : fill(greenFlag, attempt),
+            allowCrossGroup: step === "build-plan-verify-holistic",
+        });
+    }
     let message = str(f.message);
     if (message !== undefined) {
         message = fill(message, attempt);
@@ -1823,6 +1842,8 @@ async function finish(ctx) {
                 : "routine",
         });
     }
+    if (planTick !== undefined && planTick.ticked.length > 0)
+        fs.writeFileSync(planTick.planFile, planTick.nextText);
     const written = writeStepRow(ctx.cwd, {
         file,
         workflow,
@@ -1838,6 +1859,12 @@ async function finish(ctx) {
         commit: commit,
         message,
     }, ctx.log);
+    if (written.code !== EXIT.OK && planTick !== undefined && planTick.ticked.length > 0)
+        fs.writeFileSync(planTick.planFile, planTick.originalText);
+    if (written.code === EXIT.OK && planTick !== undefined) {
+        for (const n of planTick.ticked)
+            ctx.log(`ticked TASK ${n}`);
+    }
     const checks = gateChecks(ctx.cwd, {
         file,
         workflow,
@@ -1862,6 +1889,7 @@ async function finish(ctx) {
         parentSha: written.row.parentSha,
         commit: written.commit,
         ...(written.progressLine === undefined ? {} : { progressLine: written.progressLine }),
+        ...(planTick === undefined ? {} : { ticked: planTick.ticked }),
         pass,
         generate,
         ...(addedWorkflowKeys.length > 0 ? { generatedWorkflows: addedWorkflowKeys } : {}),
@@ -2110,7 +2138,12 @@ export const stepsCommand = {
                 {
                     name: "plan",
                     type: "string",
-                    help: `${PLAN_TESTS_STEP}: the plan file whose TEST FIRST lines bound the step's commit (required there); the code steps: the plan whose TEST FIRST lines name the planned tests the lock checks (default: the plan beside the status file)`,
+                    help: `${PLAN_TESTS_STEP}: the plan file whose TEST FIRST lines bound the step's commit (required there); build-plan-verify / build-plan-verify-holistic: the plan file whose verified tasks are ticked before the commit; the code steps: the plan whose TEST FIRST lines name the planned tests the lock checks (default: the plan beside the status file)`,
+                },
+                {
+                    name: "green",
+                    type: "string",
+                    help: `build-plan-verify: a \`bkit tests green\` report whose gapped tasks stay unticked (${ATTEMPT_TOKEN} becomes the attempt)`,
                 },
                 ...COMMIT_FLAGS.map((c) => c.name === "message"
                     ? {
@@ -2169,6 +2202,7 @@ export const stepsCommand = {
                 generate: "a build code step's `bkit:generate`: ran, undeclared, failed (the step still lands; its last 20 lines are logged and a friction row is appended), or null (not a code step, or --commit=none)",
                 pass: "every gate check passed",
                 progressLine: "the exact chat progress line after a successful numbered completion",
+                ticked: "[task numbers] ticked in --plan before the verify commit (build-plan-verify / build-plan-verify-holistic with --plan only)",
                 checks: "[{check, ok, detail}] per gate check",
                 comment: "the step's tracker comment body (with --number), else null",
                 commentFile: COMMENT_FILE_OUTPUT,
diff --git a/dist/commands/workflow/tasks.js b/dist/commands/workflow/tasks.js
index c1b3a63ec..6f0c36c1d 100644
--- a/dist/commands/workflow/tasks.js
+++ b/dist/commands/workflow/tasks.js
@@ -454,6 +454,88 @@ export function addTakeoverTasks(cwd, planFile, statusPath, entries, log, capsOv
     }
     return entryToUnique.map((index) => allocated.get(index));
 }
+/**
+ * Validate and compute the `[ ]` -> `[x]` plan edits without writing disk, so callers can
+ * fail before side effects (tracker comments, commits) and roll back cleanly on failure.
+ */
+export function preparePlanTick(opts) {
+    const { cwd, planArg, group, tasks: tasksFlag, greenArg, decisionArg, allowCrossGroup } = opts;
+    if (greenArg === "")
+        throw new CommandError(EXIT.USAGE, "--green must be non-empty");
+    if (decisionArg === "")
+        throw new CommandError(EXIT.USAGE, "--decision must be non-empty");
+    if (tasksFlag === undefined && greenArg === undefined && decisionArg === undefined)
+        throw new CommandError(EXIT.USAGE, "give one of --tasks, --green and --decision");
+    let decisionFile;
+    const readDecision = (p) => (fs.existsSync(p) ? fs.readFileSync(p, "utf-8") : null);
+    if (decisionArg !== undefined) {
+        decisionFile = path.resolve(cwd, decisionArg);
+        if (fs.statSync(decisionFile, { throwIfNoEntry: false })?.isFile() !== true)
+            throw new CommandError(EXIT.USAGE, `--decision ${decisionArg} does not exist`);
+    }
+    // Only a holistic decision alone (or an explicit cross-group verify tick) may leave out --group.
+    const holisticOnly = decisionFile !== undefined &&
+        decisionFileHeader(readDecision, decisionFile).From === "holistic" &&
+        tasksFlag === undefined &&
+        greenArg === undefined;
+    if (group === undefined && !holisticOnly && allowCrossGroup !== true)
+        throw new CommandError(EXIT.USAGE, "missing required flag --group");
+    const plan = readPlan(cwd, planArg);
+    const candidates = group === undefined ? plan.tasks : groupTasks(plan, planArg, group);
+    let named = tasksFlag === undefined ? undefined : taskNumbers(tasksFlag, "tasks");
+    for (const n of named ?? []) {
+        const task = plan.tasks.find((t) => t.task === n);
+        if (task === undefined)
+            throw new CommandError(EXIT.USAGE, `${planArg} has no TASK ${n}`);
+        if (group !== undefined && task.group !== group)
+            throw new CommandError(EXIT.USAGE, `TASK ${n} is in group ${task.group}, not group ${group}`);
+    }
+    if (decisionFile !== undefined) {
+        const problem = decisionProblem(decisionFileHeader(readDecision, decisionFile), group);
+        if (problem !== null)
+            throw new CommandError(EXIT.USAGE, `--decision ${decisionArg}: ${problem}, so nothing is ticked`);
+        const accepted = acceptedTaskNumbers(readDecision, decisionFile);
+        named = [...(named ?? []), ...accepted.filter((n) => candidates.some((t) => t.task === n))];
+    }
+    const gapped = new Set();
+    if (greenArg !== undefined) {
+        const greenFile = path.resolve(cwd, greenArg);
+        if (fs.statSync(greenFile, { throwIfNoEntry: false })?.isFile() !== true)
+            throw new CommandError(EXIT.USAGE, `--green ${greenArg} does not exist`);
+        const greenText = fs.readFileSync(greenFile, "utf-8");
+        const gaps = gappedTasks(greenText);
+        if (gaps === null)
+            throw new CommandError(EXIT.USAGE, `--green ${greenArg}: report has no Gaps section, so nothing is ticked`);
+        const shortfall = gapsShortfall(greenText);
+        if (shortfall !== null)
+            throw new CommandError(EXIT.USAGE, `--green ${greenArg}: ${shortfall}, so nothing is ticked`);
+        for (const n of gaps)
+            gapped.add(n);
+    }
+    const wanted = named ?? candidates.map((t) => t.task);
+    const lines = plan.text.split(/\r?\n/);
+    const eol = plan.text.includes("\r\n") ? "\r\n" : "\n";
+    const ticked = [];
+    for (const n of wanted) {
+        if (gapped.has(n))
+            continue;
+        const task = candidates.find((t) => t.task === n);
+        if (task === undefined)
+            continue;
+        const head = headBox(lines, task);
+        if (head === null || head.ticked)
+            continue;
+        lines[head.index] = lines[head.index].replace(/^(\s*)- \[ \] /, "$1- [x] ");
+        ticked.push(n);
+    }
+    return {
+        planFile: plan.file,
+        group: group ?? null,
+        ticked,
+        originalText: plan.text,
+        nextText: lines.join(eol),
+    };
+}
 export const tasksCommand = {
     noun: "tasks",
     summary: "Tick a plan's task boxes, from the tasks a verify judged satisfied.",
@@ -497,89 +579,22 @@ export const tasksCommand = {
             },
             run: (ctx) => {
                 const planArg = String(ctx.flags.plan);
-                const group = positiveInt(ctx.flags.group, "group");
-                const tasksFlag = ctx.flags.tasks;
-                const greenArg = str(ctx.flags.green);
-                if (greenArg === "")
-                    throw new CommandError(EXIT.USAGE, "--green must be non-empty");
-                const decisionArg = str(ctx.flags.decision);
-                if (decisionArg === "")
-                    throw new CommandError(EXIT.USAGE, "--decision must be non-empty");
-                if (tasksFlag === undefined && greenArg === undefined && decisionArg === undefined)
-                    throw new CommandError(EXIT.USAGE, "give one of --tasks, --green and --decision");
-                let decisionFile;
-                const readDecision = (p) => (fs.existsSync(p) ? fs.readFileSync(p, "utf-8") : null);
-                if (decisionArg !== undefined) {
-                    decisionFile = path.resolve(ctx.cwd, decisionArg);
-                    if (fs.statSync(decisionFile, { throwIfNoEntry: false })?.isFile() !== true)
-                        throw new CommandError(EXIT.USAGE, `--decision ${decisionArg} does not exist`);
-                }
-                // Only a holistic decision alone may leave out --group: its accepted tasks span groups.
-                const holisticOnly = decisionFile !== undefined &&
-                    decisionFileHeader(readDecision, decisionFile).From === "holistic" &&
-                    tasksFlag === undefined &&
-                    greenArg === undefined;
-                if (group === undefined && !holisticOnly)
-                    throw new CommandError(EXIT.USAGE, "missing required flag --group");
-                const plan = readPlan(ctx.cwd, planArg);
-                const candidates = group === undefined ? plan.tasks : groupTasks(plan, planArg, group);
-                let named = tasksFlag === undefined ? undefined : taskNumbers(tasksFlag, "tasks");
-                for (const n of named ?? []) {
-                    const task = plan.tasks.find((t) => t.task === n);
-                    if (task === undefined)
-                        throw new CommandError(EXIT.USAGE, `${planArg} has no TASK ${n}`);
-                    if (task.group !== group)
-                        throw new CommandError(EXIT.USAGE, `TASK ${n} is in group ${task.group}, not group ${group}`);
-                }
-                if (decisionFile !== undefined) {
-                    const problem = decisionProblem(decisionFileHeader(readDecision, decisionFile), group);
-                    if (problem !== null)
-                        throw new CommandError(EXIT.USAGE, `--decision ${decisionArg}: ${problem}, so nothing is ticked`);
-                    const accepted = acceptedTaskNumbers(readDecision, decisionFile);
-                    named = [
-                        ...(named ?? []),
-                        ...accepted.filter((n) => candidates.some((t) => t.task === n)),
-                    ];
-                }
-                const gapped = new Set();
-                if (greenArg !== undefined) {
-                    const greenFile = path.resolve(ctx.cwd, greenArg);
-                    if (fs.statSync(greenFile, { throwIfNoEntry: false })?.isFile() !== true)
-                        throw new CommandError(EXIT.USAGE, `--green ${greenArg} does not exist`);
-                    const greenText = fs.readFileSync(greenFile, "utf-8");
-                    const gaps = gappedTasks(greenText);
-                    if (gaps === null)
-                        throw new CommandError(EXIT.USAGE, `--green ${greenArg}: report has no Gaps section, so nothing is ticked`);
-                    const shortfall = gapsShortfall(greenText);
-                    if (shortfall !== null)
-                        throw new CommandError(EXIT.USAGE, `--green ${greenArg}: ${shortfall}, so nothing is ticked`);
-                    for (const n of gaps)
-                        gapped.add(n);
-                }
-                const wanted = named ?? candidates.map((t) => t.task);
-                const lines = plan.text.split(/\r?\n/);
-                const eol = plan.text.includes("\r\n") ? "\r\n" : "\n";
-                const ticked = [];
-                for (const n of wanted) {
-                    if (gapped.has(n))
-                        continue;
-                    const task = candidates.find((t) => t.task === n);
-                    if (task === undefined)
-                        continue;
-                    const head = headBox(lines, task);
-                    if (head === null || head.ticked)
-                        continue;
-                    lines[head.index] = lines[head.index].replace(/^(\s*)- \[ \] /, "$1- [x] ");
-                    ticked.push(n);
-                }
-                if (ticked.length > 0)
-                    fs.writeFileSync(plan.file, lines.join(eol));
-                for (const n of ticked)
+                const prepared = preparePlanTick({
+                    cwd: ctx.cwd,
+                    planArg,
+                    group: positiveInt(ctx.flags.group, "group"),
+                    tasks: ctx.flags.tasks,
+                    greenArg: str(ctx.flags.green),
+                    decisionArg: str(ctx.flags.decision),
+                });
+                if (prepared.ticked.length > 0)
+                    fs.writeFileSync(prepared.planFile, prepared.nextText);
+                for (const n of prepared.ticked)
                     ctx.log(`ticked TASK ${n}`);
                 ctx.emit({
                     plan: planArg,
-                    group: group ?? null,
-                    ticked,
+                    group: prepared.group,
+                    ticked: prepared.ticked,
                 });
                 return EXIT.OK;
             },
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 3f87dc33a..3e052eba3 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -469,6 +469,7 @@ flowchart LR
   n_bkit_core_engine_commands_install_uninstall -->|11| n_bkit_core_engine_install_write
   n_bkit_core_engine_commands_workflow_ledgers -->|11| n_bkit_core_engine_commands_workflow_audit_report
   n_bkit_core_engine_commands_workflow_locks -->|11| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_tasks -->|11| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests -->|11| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tracker -->|11| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_workflows -->|11| n_bkit_core_engine_commands_workflow_branches
@@ -486,7 +487,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_runtime -->|10| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|10| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_steps -->|10| n_bkit_core_engine_ledgers_journal
-  n_bkit_core_engine_commands_workflow_tasks -->|10| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|10| n_bkit_core_engine_checks_status_holes
   n_bkit_core_engine_install_modules_antigravity -->|10| n_bkit_core_engine_install_modules_core
   n_bkit_core_engine_install_modules_claude -->|10| n_bkit_core_engine_install_modules_core
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index a08780e8c..6bb5f1e4c 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -4,7 +4,7 @@
     "reason": "885 landing: 885 own growth already raised on its branch (prompts +443, workflows +49) plus the owner's 11 Dec Decision order and Smallest change wording (prompts +127), on top of dev's 1180 limits"
   },
   "workflows": {
-    "ceiling": 56337,
+    "ceiling": 56293,
     "reason": "885 landing: 885 own growth already raised on its branch (prompts +443, workflows +49) plus the owner's 11 Dec Decision order and Smallest change wording (prompts +127), on top of dev's 1180 limits"
   }
 }
