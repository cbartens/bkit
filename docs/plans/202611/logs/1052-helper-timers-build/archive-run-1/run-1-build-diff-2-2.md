diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
index 8376faa21..b38484d39 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
@@ -101,12 +101,14 @@ tools:
    - Append the gap's `DONE` or `BLOCKED` line before you take the next gap.
 8. **If** `package.json` declares a `bkit:generate` script → run `pnpm bkit:generate` once, after your last code edit. It rewrites the generated files and saved baselines from your code, so the caller commits them with it.
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
-9. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass. **If** Context names a group gate or a holistic gate → run that command after the fixes, and again after each further fix, until it exits 0:
+9. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass. **If** changed source exists and Context names a group gate or a holistic gate → run that command after each fix until it exits 0:
+   - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static-unit --who="{HELPER_WHO}"` instead.
+   - With no source change, return to the workflow for repeat gates.
    - **If** the group gate or the holistic gate exits 81 → another run holds the machine-wide tests lock: run the same command again. Count the wait as no gap and no reason to edit code.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
-   - The gate stops at its first failing stage, so treat each new failure that a later run shows as another gap of this round.
-   - Before you fix a failure, search for every other test and source file built on the same failing assumption.
-   - Fix those files in the same pass as the failure.
+   - Treat each later stage failure as another gap.
+   - Before fixing a failure, find every test and source sharing its assumption.
+   - Fix them together.
    - **If** the gate exits 0 → append `DONE — Group gate: exit 0 ({log path})` for a group gate, or `DONE — Holistic gate: exit 0 ({log path})` for a holistic gate.
    - **If** it cannot reach exit 0 → append `BLOCKED — Group gate: {reason}` for a group gate, or `BLOCKED — Holistic gate: {reason}` for a holistic gate.
    - Never end on `PASS` from targeted test runs alone.
@@ -115,7 +117,7 @@ tools:
 11. **If** the remediations are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing the `key` of any existing entry for the same item.
 12. Set `Fixed` via `Edit` = the count of `DONE — Gap` lines in **Create**, then set `Verdict` in **Create** with `Edit`:
     - `bkit steps finish` derives the attempt number, and records `Strategy` and the summed `Failures` on the step's row when the header holds them. Write no attempt number, timestamp, invocation id or model name into the log or the header.
-    - `PASS` = every in-scope gap has a `DONE` line across the logs, the local tests pass, when Context names a group gate or a holistic gate the log holds its `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0` line, no test passed only on a rerun, and no warning needs a follow-up.
+    - `PASS` = every in-scope gap is `DONE`, local tests pass, each supplied gate required after source changes has its `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0` line, and no flake or warning needs follow-up.
     - `FAIL` = `Strategy` is missing, **or** you cannot remediate, **or** any in-scope gap ends `BLOCKED` with no later `DONE`, **or** the log holds a `BLOCKED — bkit:generate` line, **or** the last local test run fails. A flake that still fails on its last run counts here.
     - `CONCERNS` = no `FAIL` condition holds, but a test passed only on a rerun with no code change (a flake), **or** a warning that does not block needs a follow-up.
 
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
index 4b9a8efcc..19835e110 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
@@ -117,6 +117,7 @@ tools:
 9. **If** `package.json` declares a `bkit:generate` script → run `pnpm bkit:generate` once, after your last code edit. It rewrites the generated files and saved baselines from your code, so the caller commits them with it.
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
 10. Run `bkit tests changed --fallback=bkit:gate:static`. Every local lint and typecheck must pass.
+    - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static --who="{HELPER_WHO}"` instead.
     - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
 11. **If** the tasks are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing the `key` of any existing entry for the same item.
 12. Set `Verdict` in **Create** with `Edit`:
diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 7cd3d4ba9..fdc08933e 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -106,6 +106,20 @@ description: "Build Feature — Autonomous implementation"
 
 ---
 
+## Helper fallback accounting
+
+**If** the host provides a fallback budget:
+
+- Set fresh `HELPER_WHO` and `HELPER_INVOCATION`, configured `HELPER_BUDGET_MS` and private session `HELPER_SNAPSHOT`.
+- Before dispatch and during each helper wait, run:
+  ```bash
+  "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
+  ```
+  Expire at `remainingMs` zero, retaining retries. Unknown, held, running and ambiguous intervals consume budget.
+- At final verdict, end the wait and remove its snapshot.
+
+An unconfigured host keeps its wait mechanism.
+
 ## 🤖 Failure Path
 
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
@@ -152,11 +166,13 @@ description: "Build Feature — Autonomous implementation"
 2. Check a red gate against the base commit, before the file exists. **If** `PAUSE_QUESTION` = `TESTS_LOOP` **or** `GATE_VERDICT` = FAIL → `GATE_LOG` = `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log` for `TESTS_LOOP`; `{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log` when `PAUSE_STEP` = 10; else `{OUTBOX}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.log`:
 
    ```bash
-   "{BKIT}" tests base --log="{GATE_LOG}" --file="{STATUS}" --workflow=build --out="{OUTBOX}/base-check.json"
+   "{BKIT}" tests base --log="{GATE_LOG}" --file="{STATUS}" --workflow=build --out="{OUTBOX}/base-check.json" --diagnose
    ```
 
    **If** `tests base` exits non-zero → **Failure Path**; every verdict, `unknown` included, exits 0.
 
+   The original red gate retains its routing after diagnostic success. Keep assertion, elapsed-bound, subprocess-timeout and lock-wait evidence. Cause remains unknown.
+
    Write the decision file `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md` with the file tool:
    - Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
    - One question per item, in item order, from `Q2` when the pause has a loop (`PAUSE_LOOP` set, or `TESTS_LOOP`), else from `Q1`:
@@ -655,7 +671,7 @@ A takeover task rewrites an earlier task's planned test that a later change cont
 
 ## Group Loop — Steps 7-9
 
-Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs the first group with an open task, writes its planned tests, records them red, then writes its code; Step 8 verifies that group's own diff, and Step 9 closes its gaps. Attempt budgets count per group (`--group`). Per-group files are named `{step}-{GROUP}-{ATTEMPT}.md`. When no group is left open → Step 10.
+Run Steps 7-9 for each open group: brief, red tests, code, verification, then fixes. Budgets use `--group`, files `{step}-{GROUP}-{ATTEMPT}.md`. No open group → Step 10.
 
 ---
 
@@ -710,7 +726,8 @@ Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs th
    - **If** exit 1 → the gaps stand and the run goes on; `tests green` lists each as `unproven`, and the owner answers them once, at Step 15 → step 7.
    - **Else** → **Failure Path**.
 7. **Subagent:** Invoke `view_file` `.agents/plugins/bkit/agents/bkit-build-plan-tasks.md` using `view_file` tool:
-   Context: You are a subagent in the Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from the brief `{BRIEF}`; append to the existing log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. The group's `TEST FIRST` tests are written and recorded red; make them pass without editing them.
+   Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Run `cd "{WORKTREE_PATH}"` and `pwd`. Use that directory throughout. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
+   With configured fallback, add Helper identity: `{HELPER_WHO}`.
    Read: `{BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when executing plan; do not revise plan), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md`.
@@ -774,7 +791,7 @@ Run § Pending takeovers first.
    "{BKIT}" steps finish --workflow=build --step=build-plan-verify --file="{STATUS}" --attempt-of=build-plan-verify:next --group={GROUP} --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-<attempt>.md" --number=8 --post --title="Plan Verify" --message="chore({FID}): plan-verify group {GROUP} attempt <attempt>"
    ```
    Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`, `fields.Loosened` as `VERIFY_LOOSENED`.
-6. Tick the satisfied tasks in the plan. A task that the test-first report lists as a gap stays open:
+6. Tick satisfied tasks. Keep test-first gaps open:
    ```bash
    "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
    ```
@@ -789,7 +806,7 @@ Run § Pending takeovers first.
      - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 8.
      - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
    - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
-8. Run the group gate on the files changed since the newest passing run of the gate or its fix run, from `GROUP_BASE` when there is none: the static checks and the unit tier for them. The whole unit tier and the integration tier run once, at Step 12. **If** `GROUP_BASE` is not held (a Decision Pause re-run or a resume) → re-derive it first:
+8. Run static and unit checks for changes since the newest passing group gate or fix, falling back to `GROUP_BASE`. Step 12 runs the whole unit and integration tiers once. **If** `GROUP_BASE` is not held → re-derive it:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
    ```
@@ -888,8 +905,9 @@ Run § Pending takeovers first.
    ```
    Hold `parentSha` as `GROUP_BASE`. **If** `GROUP_BASE` = null → **Failure Path**.
    **Subagent:** Invoke `view_file` `.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md` using `view_file` tool:
-   Context: You are a subagent in the Build phase. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Group gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP}-fix --attempt={VERIFY_ATTEMPT}`. **If** `VERIFY_VERDICT` = FAIL → add `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+   Context: Build phase. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Group gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP}-fix --attempt={VERIFY_ATTEMPT}`. **If** `VERIFY_VERDICT` = FAIL → add `Scope`: `fixable only`. Run `cd "{WORKTREE_PATH}"` and `pwd`. Use that directory throughout.
    Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
+   With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`.
 4. Finish. The command records the header's `Strategy`:
@@ -996,7 +1014,8 @@ This step checks the whole feature against the plan after the last group, and ag
        ```
        Hold `verdict` as `GATE_VERDICT`.
 10. **Subagent:** Invoke `view_file` `.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md` using `view_file` tool:
-    Context: You are a subagent in the Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Run `cd "{WORKTREE_PATH}"` and `pwd`. Use that directory throughout.
+    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
     Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
     Update: Source files.
     Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 95b15e80e..c1d4f02e8 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -106,6 +106,20 @@ description: "Build Feature — Autonomous implementation"
 
 ---
 
+## Helper fallback accounting
+
+**If** the host provides a fallback budget:
+
+- Set fresh `HELPER_WHO` and `HELPER_INVOCATION`, configured `HELPER_BUDGET_MS` and private session `HELPER_SNAPSHOT`.
+- Before dispatch and during each helper wait, run:
+  ```bash
+  "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
+  ```
+  Expire at `remainingMs` zero, retaining retries. Unknown, held, running and ambiguous intervals consume budget.
+- At final verdict, end the wait and remove its snapshot.
+
+An unconfigured host keeps its wait mechanism.
+
 ## 🤖 Failure Path
 
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
@@ -152,11 +166,13 @@ description: "Build Feature — Autonomous implementation"
 2. Check a red gate against the base commit, before the file exists. **If** `PAUSE_QUESTION` = `TESTS_LOOP` **or** `GATE_VERDICT` = FAIL → `GATE_LOG` = `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log` for `TESTS_LOOP`; `{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log` when `PAUSE_STEP` = 10; else `{OUTBOX}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.log`:
 
    ```bash
-   "{BKIT}" tests base --log="{GATE_LOG}" --file="{STATUS}" --workflow=build --out="{OUTBOX}/base-check.json"
+   "{BKIT}" tests base --log="{GATE_LOG}" --file="{STATUS}" --workflow=build --out="{OUTBOX}/base-check.json" --diagnose
    ```
 
    **If** `tests base` exits non-zero → **Failure Path**; every verdict, `unknown` included, exits 0.
 
+   The original red gate retains its routing after diagnostic success. Keep assertion, elapsed-bound, subprocess-timeout and lock-wait evidence. Cause remains unknown.
+
    Write the decision file `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md` with the file tool:
    - Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
    - One question per item, in item order, from `Q2` when the pause has a loop (`PAUSE_LOOP` set, or `TESTS_LOOP`), else from `Q1`:
@@ -655,7 +671,7 @@ A takeover task rewrites an earlier task's planned test that a later change cont
 
 ## Group Loop — Steps 7-9
 
-Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs the first group with an open task, writes its planned tests, records them red, then writes its code; Step 8 verifies that group's own diff, and Step 9 closes its gaps. Attempt budgets count per group (`--group`). Per-group files are named `{step}-{GROUP}-{ATTEMPT}.md`. When no group is left open → Step 10.
+Run Steps 7-9 for each open group: brief, red tests, code, verification, then fixes. Budgets use `--group`, files `{step}-{GROUP}-{ATTEMPT}.md`. No open group → Step 10.
 
 ---
 
@@ -710,7 +726,8 @@ Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs th
    - **If** exit 1 → the gaps stand and the run goes on; `tests green` lists each as `unproven`, and the owner answers them once, at Step 15 → step 7.
    - **Else** → **Failure Path**.
 7. **Subagent:** Invoke `@bkit-build-plan-tasks` using `Agent` tool:
-   Context: You are a subagent in the Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from the brief `{BRIEF}`; append to the existing log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. The group's `TEST FIRST` tests are written and recorded red; make them pass without editing them.
+   Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Run `cd "{WORKTREE_PATH}"` and `pwd`. Use that directory throughout. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
+   With configured fallback, add Helper identity: `{HELPER_WHO}`.
    Read: `{BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when executing plan; do not revise plan), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md`.
@@ -774,7 +791,7 @@ Run § Pending takeovers first.
    "{BKIT}" steps finish --workflow=build --step=build-plan-verify --file="{STATUS}" --attempt-of=build-plan-verify:next --group={GROUP} --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-<attempt>.md" --number=8 --post --title="Plan Verify" --message="chore({FID}): plan-verify group {GROUP} attempt <attempt>"
    ```
    Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`, `fields.Loosened` as `VERIFY_LOOSENED`.
-6. Tick the satisfied tasks in the plan. A task that the test-first report lists as a gap stays open:
+6. Tick satisfied tasks. Keep test-first gaps open:
    ```bash
    "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
    ```
@@ -789,7 +806,7 @@ Run § Pending takeovers first.
      - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 8.
      - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
    - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
-8. Run the group gate on the files changed since the newest passing run of the gate or its fix run, from `GROUP_BASE` when there is none: the static checks and the unit tier for them. The whole unit tier and the integration tier run once, at Step 12. **If** `GROUP_BASE` is not held (a Decision Pause re-run or a resume) → re-derive it first:
+8. Run static and unit checks for changes since the newest passing group gate or fix, falling back to `GROUP_BASE`. Step 12 runs the whole unit and integration tiers once. **If** `GROUP_BASE` is not held → re-derive it:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
    ```
@@ -888,8 +905,9 @@ Run § Pending takeovers first.
    ```
    Hold `parentSha` as `GROUP_BASE`. **If** `GROUP_BASE` = null → **Failure Path**.
    **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
-   Context: You are a subagent in the Build phase. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Group gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP}-fix --attempt={VERIFY_ATTEMPT}`. **If** `VERIFY_VERDICT` = FAIL → add `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+   Context: Build phase. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Group gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP}-fix --attempt={VERIFY_ATTEMPT}`. **If** `VERIFY_VERDICT` = FAIL → add `Scope`: `fixable only`. Run `cd "{WORKTREE_PATH}"` and `pwd`. Use that directory throughout.
    Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
+   With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`.
 4. Finish. The command records the header's `Strategy`:
@@ -996,7 +1014,8 @@ This step checks the whole feature against the plan after the last group, and ag
        ```
        Hold `verdict` as `GATE_VERDICT`.
 10. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
-    Context: You are a subagent in the Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Run `cd "{WORKTREE_PATH}"` and `pwd`. Use that directory throughout.
+    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
     Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
     Update: Source files.
     Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
diff --git a/.bkit/cli.md b/.bkit/cli.md
index 49188f2af..aa03f464e 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -383,7 +383,7 @@ Run the deepest declared local gate, or one test file to record a red and audit
 <!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
-| `base` | workflow | `--log` `--file` `--workflow` `--out` | Check whether the failing tests of a red gate also fail on the commit the branch started from; exit 0 for every verdict. |
+| `base` | workflow | `--log` `--file` `--workflow` `--out` `--diagnose` | Check whether the failing tests of a red gate also fail on the commit the branch started from; exit 0 for every verdict. |
 | `changed` | by hand | `--who` `--lock-wait-s` `--base` `--fallback` | Check only the files changed since --base: run `bkit:gate:changed` with them as arguments, else the --fallback gate; exit 0 PASS or nothing changed, 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone). |
 | `jump` | by hand | **`--run`** `--checkout` | Move the waiting run named <run> to the front of the tests line; the holder keeps the lock. Every use needs the human's approval, so ask them to approve it; exit 0 moved, 1 no single run matched, 3 the lock script failed. |
 | `progress` | by hand | **`--who`** **`--checkout`** **`--invocation`** **`--budget-ms`** **`--snapshot`** | Observe one helper and charge its fallback budget, excluding only continuously verified tests-lock waits. |
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index f83f78228..5a49844e1 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -383,7 +383,7 @@ Run the deepest declared local gate, or one test file to record a red and audit
 <!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
-| `base` | workflow | `--log` `--file` `--workflow` `--out` | Check whether the failing tests of a red gate also fail on the commit the branch started from; exit 0 for every verdict. |
+| `base` | workflow | `--log` `--file` `--workflow` `--out` `--diagnose` | Check whether the failing tests of a red gate also fail on the commit the branch started from; exit 0 for every verdict. |
 | `changed` | by hand | `--who` `--lock-wait-s` `--base` `--fallback` | Check only the files changed since --base: run `bkit:gate:changed` with them as arguments, else the --fallback gate; exit 0 PASS or nothing changed, 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone). |
 | `jump` | by hand | **`--run`** `--checkout` | Move the waiting run named <run> to the front of the tests line; the holder keeps the lock. Every use needs the human's approval, so ask them to approve it; exit 0 moved, 1 no single run matched, 3 the lock script failed. |
 | `progress` | by hand | **`--who`** **`--checkout`** **`--invocation`** **`--budget-ms`** **`--snapshot`** | Observe one helper and charge its fallback budget, excluding only continuously verified tests-lock waits. |
diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index 92a7c5f90..db221b222 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -326,6 +326,8 @@ Cursor Cloud automation uses `composer-2.5` for metadata / API plumbing, and the
 
 ## Build Phase
 
+The task executor and gap remediator pass a supplied helper identity to their local changed-files check. The remediator also retains that identity on supplied group and holistic gate commands. Both complete checks before their final verdict and end there. A remediator with no source fix returns to the caller, which owns repeat formal gates.
+
 <!-- prettier-ignore -->
 | Agent | Scope |
 | --- | --- |
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index d1789d297..93df24285 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -40,6 +40,10 @@ Skill selection and activation within every workflow follow `.agents/skills.md`
 | `/bkit-ship` | yes | yes | Squash-merged PR; plans canonical at `docs/plans/{YYYYMM}/` (no archive move — `{YYYYMM}` = creation month); worktree gone |
 | `/bkit-auto` | args `{PHASE} {ARG}` (`{ARG}` = PR number **or** FID slug for ship / debug, issue for design/plan/build) | n/a (dispatches into the matching `/bkit-{phase}`) | Phase-routed; debug receives the exact held run reference; the same session continues into the dispatched skill |
 
+## Helper fallback accounting
+
+A host with a helper fallback budget initializes `tests progress` before dispatch and consumes its `remainingMs` while waiting. The dispatch, local check and supplied group or holistic remediation gate share one unique name through `--who`. Only continuous verified waiting for that invocation's tests lock excludes time. A final report ends the helper. Hosts without a configured fallback keep their own wait mechanism. A red build gate also gets one optional failed-file diagnostic through `tests base --diagnose`. Its results retain the original red routing.
+
 ## Tracker reporting
 
 Every phase carries its explicit repo-info session into fileless reports and workflow start. The engine binds that session to the exact run, and records the run's link on its `workflow-started` row, so later step reports retain the same invocation. Auto and its dispatched phase keep separate invocations. A resumed exact run keeps its original association; an unrelated run never supplies one.
diff --git a/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts b/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts
index 2602a4c46..23c62bb38 100644
--- a/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts
+++ b/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts
@@ -145,7 +145,127 @@ const GATE_CALLERS: ReadonlyArray<readonly [string, string]> = [
   // candidate itself. The PROBES block below covers them.
 ];
 
+const validTimer = (text: string) => {
+  const observations = commandRoutes(text, /\btests progress\b/);
+  return (
+    observations.some(
+      ({ block, route }) =>
+        ["--who=", "--checkout=", "--invocation=", "--budget-ms=", "--snapshot="].every((flag) =>
+          block.includes(flag),
+        ) &&
+        /remainingMs/.test(route) &&
+        /(?:expir|fallback)/i.test(route),
+    ) &&
+    /(?:configured|provides|has)[^\n]*(?:fallback|timer|budget)/i.test(text) &&
+    /(?:unknown|unverified)[^\n]*(?:charg|consum|expir)/i.test(text) &&
+    /(?:unconfigured|no (?:fallback|timer)|without (?:a )?(?:fallback|timer))[^\n]*(?:wait|host)/i.test(
+      text,
+    )
+  );
+};
+
+const ordered = (body: string) => {
+  const process = body.slice(body.indexOf("**Process:**"));
+  const checks = process.indexOf("tests changed");
+  const final = [...process.matchAll(/set `Verdict`/gi)].at(-1)?.index ?? -1;
+  const stop = process.lastIndexOf("STOP");
+  return (
+    checks >= 0 &&
+    final > checks &&
+    stop > final &&
+    !/tests (?:run|changed)|pnpm [^\n]*gate/.test(process.slice(final))
+  );
+};
+
+const noFixReturns = (body: string) =>
+  /(?:no (?:source |code )?change|no.fix|Fixed[^\n]*0)[^\n]*(?:return|caller|workflow)/i.test(
+    body,
+  ) &&
+  /(?:changed source|source changed|code changed|made (?:a )?fix)[^\n]*(?:group gate|holistic gate)/i.test(
+    body,
+  );
+
 describe("bkit-local-gate-audit (#437)", () => {
+  it("configured helper fallback consumes exact wait accounting and preserves unverified expiry", () => {
+    const body = fs.readFileSync(path.join(WORKFLOWS_DIR, "bkit-build.md"), "utf8");
+    expect(validTimer(body)).toBe(true);
+    expect(validTimer(body.replaceAll("tests progress", "tests jump"))).toBe(false);
+    expect(validTimer(body.replaceAll("remainingMs", "elapsedMs"))).toBe(false);
+    expect(validTimer(body.replaceAll("--invocation=", "--unused="))).toBe(false);
+    const helperDispatch = body
+      .split(/\n(?=\d+\. )/)
+      .filter((part) => /Invoke `@bkit-build-plan-(?:tasks|gaps-remediate)`/.test(part));
+    expect(helperDispatch.length).toBeGreaterThanOrEqual(2);
+    const observedName = commandRoutes(body, /\btests progress\b/)[0]?.block.match(
+      /--who="?(\{[A-Z_]+\})/,
+    )?.[1];
+    expect(observedName).toBeDefined();
+    for (const dispatch of helperDispatch) {
+      expect(dispatch).toMatch(/(?:Helper|helper)[^\n]*(?:identity|who|name)/);
+      expect(dispatch).toContain(observedName);
+    }
+    for (const prompt of ["bkit-build-plan-tasks.md", "bkit-build-plan-gaps-remediate.md"]) {
+      const source = fs.readFileSync(path.join(PROMPTS_DIR, prompt), "utf8");
+      expect(source, prompt).toMatch(/tests changed[^\n]*--who=/);
+      expect(source.match(/tests changed[^\n]*--who="?(\{[A-Z_]+\})/)?.[1], prompt).toBe(
+        observedName,
+      );
+      expect(source, prompt).toMatch(/(?:supplied|Context)[^\n]*(?:identity|who|name)/);
+    }
+  });
+
+  it("build helpers complete required checks before finalizing and stop after verdict", () => {
+    for (const prompt of ["bkit-build-plan-tasks.md", "bkit-build-plan-gaps-remediate.md"]) {
+      const source = fs.readFileSync(path.join(PROMPTS_DIR, prompt), "utf8");
+      expect(ordered(source), prompt).toBe(true);
+      expect(
+        ordered(
+          source
+            .replace(/set `Verdict`/gi, "Write `Verdict`")
+            .replace("**Process:**", "**Process:**\nSet `Verdict` now."),
+        ),
+        prompt,
+      ).toBe(false);
+      expect(
+        ordered(source.replace(/(?=> ⛔ \*\*STOP\*\*)/, "Run bkit tests changed.\n\n")),
+        prompt,
+      ).toBe(false);
+      expect(ordered(`${source}\nRun bkit tests changed.`), prompt).toBe(false);
+      expect(source, prompt).toMatch(
+        /(?:after|once)[^\n]*(?:final|Verdict)[^\n]*(?:stop|end)|(?:stop|end)[^\n]*(?:after|once)[^\n]*(?:final|Verdict)/i,
+      );
+    }
+  });
+
+  it("no-fix remediation returns to workflow-owned gates and diagnostic passes retain red routing", () => {
+    const build = fs.readFileSync(path.join(WORKFLOWS_DIR, "bkit-build.md"), "utf8");
+    const fix = fs.readFileSync(
+      path.join(PROMPTS_DIR, "bkit-build-plan-gaps-remediate.md"),
+      "utf8",
+    );
+    expect(noFixReturns(fix)).toBe(true);
+    expect(
+      noFixReturns(fix.replace(/(?:no (?:source |code )?change|no.fix|Fixed[^\n]*0)/gi, "nothing")),
+    ).toBe(false);
+    const base = commandRoutes(build, /\btests base\b/);
+    expect(base).toHaveLength(1);
+    expect(base[0]!.block).toContain("--diagnose");
+    expect(build).toMatch(
+      /diagnostic[^\n]*(?:original|red)[^\n]*(?:retain|remain|preserv)|(?:original|red)[^\n]*(?:retain|remain|preserv)[^\n]*diagnostic/i,
+    );
+    expect(
+      commandRoutes(build, /\btests run\b/).some(({ block }) =>
+        block.includes("build-group-gate-"),
+      ),
+    ).toBe(true);
+    expect(
+      commandRoutes(build, /\btests run\b/).some(({ block }) =>
+        block.includes("build-holistic-gate"),
+      ),
+    ).toBe(true);
+    expect(build).toContain("VERIFY_GAPS");
+  });
+
   it("a build close push retry does not repeat workflow close or lose its outputs", () => {
     const body = fs.readFileSync(path.join(WORKFLOWS_DIR, "bkit-build.md"), "utf-8");
     const closeBlocks = commandRoutes(body, /\bworkflows close\b/).filter(
diff --git a/.bkit/core/engine/commands/workflow/junit.ts b/.bkit/core/engine/commands/workflow/junit.ts
index 24f45f95a..8cd264684 100644
--- a/.bkit/core/engine/commands/workflow/junit.ts
+++ b/.bkit/core/engine/commands/workflow/junit.ts
@@ -192,13 +192,16 @@ export function runTestFile(
   top: string,
   test: string,
   log: string,
-): { exitCode: number; cases: JunitCase[] | null } {
+): { exitCode: number; cases: JunitCase[] | null; lockStatus: LockStatus | null } {
   const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-test-report-"));
   const report = path.join(dir, "junit.xml");
+  const statusFile = path.join(dir, "lock-status");
   const exitCode = runToLog([...scriptCommand(BKIT_TEST_FILE_SCRIPT), test], top, log, {
     [REPORT_ENV]: report,
+    [LOCK_STATUS_FILE_ENV]: statusFile,
   });
+  const lockStatus = readLockStatus(statusFile);
   const cases = fs.existsSync(report) ? parseJunit(fs.readFileSync(report, "utf-8")) : null;
   fs.rmSync(dir, { recursive: true, force: true });
-  return { exitCode, cases };
+  return { exitCode, cases, lockStatus };
 }
diff --git a/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts b/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts
index b03efd9d7..b0c71abc5 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.integration.test.ts
@@ -244,6 +244,138 @@ const redOnBase = {
   "tests/a.test.ts": spec({ x: "fail" }),
 };
 
+/** Run the optional unchanged-checkout comparison beside the existing base check. */
+const diagnose = (f: Fixture) =>
+  bkit(
+    f.cwd,
+    "tests",
+    "base",
+    `--log=${f.log}`,
+    `--file=${f.status}`,
+    "--workflow=build",
+    `--out=${f.out}`,
+    "--diagnose",
+  );
+
+function diagnosticFixture(files: Record<string, string>) {
+  const f = fixture({ baseFiles: files });
+  // Only the working checkout records these calls; the committed base runner stays ordinary.
+  write(
+    f.cwd,
+    "runner.mjs",
+    RUNNER.replace(
+      "const out =",
+      'fs.appendFileSync("diagnostic-runs.jsonl", JSON.stringify(process.argv.slice(2)) + "\\n");\nconst out =',
+    ),
+  );
+  return f;
+}
+
+describe("unchanged failed-file diagnosis", () => {
+  it("diagnostic comparison runs each unchanged failed file once", async () => {
+    const f = diagnosticFixture({
+      "tests/a.test.ts": spec({ x: "pass", y: "pass" }),
+      "tests/b.test.ts": spec({ z: "pass" }),
+      "tests/unrelated.test.ts": spec({ quiet: "pass" }),
+    });
+    gateReport(f, [
+      ["tests/a.test.ts", "x"],
+      ["tests/a.test.ts", "y"],
+      ["tests/b.test.ts", "z"],
+    ]);
+    const r = await diagnose(f);
+    expect(r.code).toBe(0);
+    expect(r.json.diagnostic.verdict).toBe("PASS");
+    const calls = fs
+      .readFileSync(path.join(f.cwd, "diagnostic-runs.jsonl"), "utf8")
+      .trim()
+      .split("\n")
+      .map((line) => JSON.parse(line));
+    expect(calls).toEqual([["tests/a.test.ts"], ["tests/b.test.ts"]]);
+    expect(r.json.diagnostic.files.map((row: { file: string }) => row.file)).toEqual([
+      "tests/a.test.ts",
+      "tests/b.test.ts",
+    ]);
+  });
+
+  it("diagnostic comparison retains original reports beside its own outcomes", async () => {
+    const f = diagnosticFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
+    gateReport(f, [["tests/a.test.ts", "x"]]);
+    const report = path.join(`${f.log}.reports`, "gate.xml");
+    const originalLog = fs.readFileSync(f.log);
+    const originalReport = fs.readFileSync(report);
+    const r = await diagnose(f);
+    expect(r.code).toBe(0);
+    expect(fs.readFileSync(f.log)).toEqual(originalLog);
+    expect(fs.readFileSync(report)).toEqual(originalReport);
+    expect(r.json).toMatchObject({ verdict: "none", baseRed: 0, branch: 1 });
+    const row = r.json.diagnostic.files[0];
+    expect(row).toMatchObject({ file: "tests/a.test.ts", verdict: "PASS", exitCode: 0 });
+    expect(path.resolve(row.log)).not.toBe(path.resolve(f.log));
+    expect(fs.existsSync(row.log)).toBe(true);
+    expect(JSON.parse(fs.readFileSync(f.out, "utf8")).diagnostic).toEqual(r.json.diagnostic);
+  });
+
+  it("diagnostic comparison keeps missing reports setup failures and unresolved paths unknown", async () => {
+    const missing = diagnosticFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
+    const noReport = await diagnose(missing);
+    expect(noReport.code).toBe(0);
+    expect(noReport.json.diagnostic.verdict).toBe("unknown");
+    const setup = diagnosticFixture({ "tests/a.test.ts": spec({ __no_report: "yes" }) });
+    gateReport(setup, [["tests/a.test.ts", "x"]]);
+    const failed = await diagnose(setup);
+    expect(failed.code).toBe(0);
+    expect(failed.json.diagnostic).toMatchObject({ verdict: "unknown" });
+    expect(failed.json.diagnostic.files[0]).toMatchObject({ verdict: "unknown", exitCode: 1 });
+    const unresolved = diagnosticFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
+    gateReport(unresolved, [["tests/missing.test.ts", "x"]]);
+    const absent = await diagnose(unresolved);
+    expect(absent.code).toBe(0);
+    expect(absent.json.diagnostic.verdict).toBe("unknown");
+    expect(fs.existsSync(path.join(unresolved.cwd, "diagnostic-runs.jsonl"))).toBe(false);
+  });
+
+  it("diagnostic assertion messages cannot establish a process timeout or machine-load cause", async () => {
+    const f = diagnosticFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
+    gateReport(f, [["tests/a.test.ts", "x"]]);
+    const report = path.join(`${f.log}.reports`, "gate.xml");
+    fs.writeFileSync(
+      report,
+      fs.readFileSync(report, "utf8").replace("boom", "expected timeout under load"),
+    );
+    const r = await diagnose(f);
+    expect(r.code).toBe(0);
+    expect(r.json.diagnostic).toMatchObject({ verdict: "PASS", cause: "unknown" });
+    expect(r.json.diagnostic.files[0]).toMatchObject({ verdict: "PASS", exitCode: 0 });
+    expect(fs.readFileSync(report, "utf8")).toContain('message="expected timeout under load"');
+  });
+
+  it("diagnostic comparison preserves a verified lock wait without a test verdict", async () => {
+    const f = diagnosticFixture({ "tests/a.test.ts": spec({ x: "pass" }) });
+    gateReport(f, [["tests/a.test.ts", "x"]]);
+    // A recorded wrapper terminal outcome exercises classification without taking another lock.
+    write(
+      f.cwd,
+      "runner.mjs",
+      `import fs from "node:fs";
+if (process.env.LOCAL_STACK_LOCK_STATUS_FILE) {
+  fs.writeFileSync(process.env.LOCAL_STACK_LOCK_STATUS_FILE, "lock=tests\\noutcome=gave-up\\nholder=benign fixture\\n");
+}
+process.exit(75);
+`,
+    );
+    const r = await diagnose(f);
+    expect(r.code).toBe(0);
+    expect(r.json.diagnostic.verdict).toBe("unknown");
+    expect(r.json.diagnostic.files[0]).toMatchObject({
+      file: "tests/a.test.ts",
+      verdict: null,
+      exitCode: 75,
+      lockOutcome: "gave-up",
+    });
+  });
+});
+
 describe("bkit tests base", () => {
   it("reports all from a local run at the merge-base", async () => {
     const f = fixture({
diff --git a/.bkit/core/engine/commands/workflow/tests-base.ts b/.bkit/core/engine/commands/workflow/tests-base.ts
index 57c411085..ebb333ce3 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.ts
@@ -19,7 +19,16 @@ import { readBkitConfig } from "../../shared/settings.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { withCleanup } from "../ci/ci.js";
 import { dropLandTree } from "../land.js";
-import { CommandError, EXIT, git, mainCheckoutRoot, runGh, runGit, type VerbSpec } from "../lib.js";
+import {
+  classifyLockOutcome,
+  CommandError,
+  EXIT,
+  git,
+  mainCheckoutRoot,
+  runGh,
+  runGit,
+  type VerbSpec,
+} from "../lib.js";
 import { reportFailures, runTestFile, type JunitCase } from "./junit.js";
 import { latestRuntimeRow } from "./runtime.js";
 import { resolveOwnerRepo } from "./repo.js";
@@ -113,6 +122,76 @@ interface Output extends BaseVerdict {
   source: "ci" | "local" | null;
   adopt: boolean;
   cases: CaseRow[];
+  diagnostic?: Diagnostic;
+}
+
+interface Diagnostic {
+  verdict: "PASS" | "FAIL" | "unknown";
+  cause: "unknown";
+  files: {
+    file: string;
+    verdict: "PASS" | "FAIL" | "unknown" | null;
+    exitCode: number;
+    log: string;
+    cases: JunitCase[] | null;
+    lockOutcome?: string;
+  }[];
+}
+
+/** One comparison per resolved failed file, with a fresh evidence directory for each call. */
+function diagnoseFailures(top: string, log: string, failures: JunitCase[] | null): Diagnostic {
+  const diagnostic: Diagnostic = { verdict: "unknown", cause: "unknown", files: [] };
+  if (failures === null || failures.length === 0) return diagnostic;
+  const tracked = (git(top, ["ls-files", "-z"]) ?? "").split("\0").filter(Boolean);
+  const resolved = failures.map((c) => caseFile(c, tracked));
+  const files = [...new Set(resolved.filter((f): f is string => f !== null))].filter((file) => {
+    if (!fs.statSync(path.join(top, file), { throwIfNoEntry: false })?.isFile()) return false;
+    const relative = path.relative(fs.realpathSync(top), fs.realpathSync(path.join(top, file)));
+    return relative !== ".." && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
+  });
+  if (files.length === 0) return diagnostic;
+  fs.mkdirSync(path.dirname(log), { recursive: true });
+  const dir = fs.mkdtempSync(`${log}.diagnostic-`);
+  for (const [index, file] of files.entries()) {
+    const output = path.join(dir, `${index}.log`);
+    const ran = runTestFile(top, file, output);
+    const lock = classifyLockOutcome(ran.exitCode, ran.lockStatus);
+    const cases = ran.cases;
+    const verdict =
+      lock !== "gate"
+        ? null
+        : cases === null || cases.length === 0
+          ? "unknown"
+          : cases.some((c) => c.state === "failure" || c.state === "error")
+            ? "FAIL"
+            : ran.exitCode === 0 &&
+                cases.every((c) => c.state === "passed") &&
+                failures.every(
+                  (original, i) =>
+                    resolved[i] !== file ||
+                    cases.some((c) => c.name === original.name && c.state === "passed"),
+                )
+              ? "PASS"
+              : "unknown";
+    diagnostic.files.push({
+      file,
+      verdict,
+      exitCode: ran.exitCode,
+      log: output,
+      cases,
+      ...(lock !== "gate" && ran.lockStatus !== null
+        ? { lockOutcome: ran.lockStatus.outcome }
+        : {}),
+    });
+  }
+  if (diagnostic.files.some((f) => f.verdict === "FAIL")) diagnostic.verdict = "FAIL";
+  else if (
+    resolved.every((f) => f !== null && files.includes(f)) &&
+    diagnostic.files.every((f) => f.verdict === "PASS")
+  )
+    diagnostic.verdict = "PASS";
+  fs.writeFileSync(path.join(dir, "result.json"), JSON.stringify(diagnostic, null, 2) + "\n");
+  return diagnostic;
 }
 
 const str = (v: unknown): string | undefined => (typeof v === "string" && v !== "" ? v : undefined);
@@ -139,6 +218,11 @@ export const testsBaseVerb: VerbSpec = {
     { name: "file", type: "string", help: "the run's status.jsonl" },
     { name: "workflow", type: "string", help: "the workflow whose runtime row sets `adopt`" },
     { name: "out", type: "string", help: "also write the output JSON to this path" },
+    {
+      name: "diagnose",
+      type: "boolean",
+      help: "also compare each resolvable failed file once in the unchanged checkout, retaining separate evidence",
+    },
   ],
   output: {
     verdict: "all / some / none / unknown",
@@ -152,6 +236,8 @@ export const testsBaseVerb: VerbSpec = {
     undetermined: "of those, how many could not be checked",
     adopt: "true when the run has no worktrees (runtimeWorktrees false)",
     cases: "each failing case: {name, file, atBase: red / pass / absent / unknown}",
+    diagnostic:
+      "optional separate failed-file comparison, with per-file logs and cases; cause stays unknown",
   },
   run: async (ctx) => {
     const log = str(ctx.flags.log);
@@ -167,9 +253,17 @@ export const testsBaseVerb: VerbSpec = {
     const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
     const runtime = latestRuntimeRow(readRows(file!), workflow);
     const adopt = runtime?.runtimeWorktrees === false;
+    const diagnostic =
+      ctx.flags.diagnose === true
+        ? diagnoseFailures(
+            top,
+            log!,
+            fs.existsSync(`${log}.reports`) ? reportFailures(`${log}.reports`) : null,
+          )
+        : undefined;
 
     const finish = (r: Omit<Output, "adopt">): number => {
-      const output: Output = { ...r, adopt };
+      const output: Output = { ...r, adopt, ...(diagnostic === undefined ? {} : { diagnostic }) };
       if (out) {
         fs.mkdirSync(path.dirname(out), { recursive: true });
         fs.writeFileSync(out, `${JSON.stringify(output, null, 2)}\n`);
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index 9b7e6a043..c482b09d9 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -115,6 +115,94 @@ async function run(argv: string[], at = cwd, verb = "run") {
 const BUILD = [...BKIT_BUILD_GATES.map((g) => `--gate=${g}`), "--log=logs/test.md"];
 const readLog = () => fs.readFileSync(path.join(cwd, "logs/test.md"), "utf-8");
 
+it("a passing diagnostic leaves the original gate failed and its counts unchanged", async () => {
+  fs.writeFileSync(path.join(cwd, "tests.test.ts"), "fixture\n");
+  fs.writeFileSync(
+    path.join(cwd, "package.json"),
+    scripts({ [SHALLOW]: "x", "bkit:test:file": "x" }),
+  );
+  spawnSync(
+    "git",
+    [
+      "-c",
+      "user.name=test",
+      "-c",
+      "user.email=test@example.invalid",
+      "-c",
+      "commit.gpgsign=false",
+      "add",
+      "-A",
+    ],
+    { cwd },
+  );
+  const committed = spawnSync(
+    "git",
+    [
+      "-c",
+      "user.name=test",
+      "-c",
+      "user.email=test@example.invalid",
+      "-c",
+      "commit.gpgsign=false",
+      "commit",
+      "-qm",
+      "fixture",
+    ],
+    { cwd },
+  );
+  expect(committed.status).toBe(0);
+  const base = spawnSync("git", ["rev-parse", "HEAD"], { cwd, encoding: "utf8" }).stdout.trim();
+  expect(spawnSync("git", ["update-ref", "refs/remotes/origin/dev", base], { cwd }).status).toBe(0);
+  const status = path.join(cwd, "status.jsonl");
+  const original = {
+    type: "test-run",
+    workflow: "build",
+    step: "build-group-gate-1",
+    verdict: "FAIL",
+    failures: 2,
+    exitCode: 1,
+    log: path.join(cwd, "gate.log"),
+  };
+  fs.writeFileSync(
+    status,
+    `${JSON.stringify({
+      type: "runtime-resolved",
+      workflow: "build",
+      runtime: "LOCAL",
+      runtimeWorktrees: true,
+      baseSha: base,
+    })}\n${JSON.stringify(original)}\n`,
+  );
+  const bytes = fs.readFileSync(status);
+  fs.writeFileSync(path.join(cwd, "gate.log"), "original red\n");
+  fs.mkdirSync(path.join(cwd, "gate.log.reports"));
+  fs.writeFileSync(
+    path.join(cwd, "gate.log.reports", "junit.xml"),
+    '<testsuite><testcase file="tests.test.ts" name="one"><failure/></testcase>' +
+      '<testcase file="tests.test.ts" name="two"><failure/></testcase></testsuite>',
+  );
+  vi.stubEnv(
+    "FAKE_JUNIT",
+    '<testsuite><testcase file="tests.test.ts" name="one"/>' +
+      '<testcase file="tests.test.ts" name="two"/></testsuite>',
+  );
+  const result = await run(
+    [`--log=${path.join(cwd, "gate.log")}`, `--file=${status}`, "--workflow=build", "--diagnose"],
+    cwd,
+    "base",
+  );
+  expect(result.code).toBe(0);
+  expect(result.json.diagnostic.verdict).toBe("PASS");
+  expect(fs.readFileSync(status, "utf8")).toContain(bytes.toString("utf8"));
+  const testRows = fs
+    .readFileSync(status, "utf8")
+    .trim()
+    .split("\n")
+    .map((line) => JSON.parse(line))
+    .filter((row) => row.type === "test-run");
+  expect(testRows).toEqual([original]);
+});
+
 describe("helper fallback accounting", () => {
   const identity = {
     who: "bkit tests changed helper-1",
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index f2d1c7b3f..9cb2ddb72 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -97,6 +97,20 @@ _No tracker connected, skip step._
 
 ---
 
+## Helper fallback accounting
+
+**If** the host provides a fallback budget:
+
+- Set fresh `HELPER_WHO` and `HELPER_INVOCATION`, configured `HELPER_BUDGET_MS` and private session `HELPER_SNAPSHOT`.
+- Before dispatch and during each helper wait, run:
+  ```bash
+  "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
+  ```
+  Expire at `remainingMs` zero, retaining retries. Unknown, held, running and ambiguous intervals consume budget.
+- At final verdict, end the wait and remove its snapshot.
+
+An unconfigured host keeps its wait mechanism.
+
 ## 🤖 Failure Path
 
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
@@ -143,11 +157,13 @@ _No tracker connected, skip step._
 2. Check a red gate against the base commit, before the file exists. **If** `PAUSE_QUESTION` = `TESTS_LOOP` **or** `GATE_VERDICT` = FAIL → `GATE_LOG` = `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log` for `TESTS_LOOP`; `{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log` when `PAUSE_STEP` = 10; else `{OUTBOX}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.log`:
 
    ```bash
-   "{BKIT}" tests base --log="{GATE_LOG}" --file="{STATUS}" --workflow=build --out="{OUTBOX}/base-check.json"
+   "{BKIT}" tests base --log="{GATE_LOG}" --file="{STATUS}" --workflow=build --out="{OUTBOX}/base-check.json" --diagnose
    ```
 
    **If** `tests base` exits non-zero → **Failure Path**; every verdict, `unknown` included, exits 0.
 
+   The original red gate retains its routing after diagnostic success. Keep assertion, elapsed-bound, subprocess-timeout and lock-wait evidence. Cause remains unknown.
+
    Write the decision file `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md` with the file tool:
    - Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
    - One question per item, in item order, from `Q2` when the pause has a loop (`PAUSE_LOOP` set, or `TESTS_LOOP`), else from `Q1`:
@@ -611,7 +627,7 @@ A takeover task rewrites an earlier task's planned test that a later change cont
 
 ## Group Loop — Steps 7-9
 
-Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs the first group with an open task, writes its planned tests, records them red, then writes its code; Step 8 verifies that group's own diff, and Step 9 closes its gaps. Attempt budgets count per group (`--group`). Per-group files are named `{step}-{GROUP}-{ATTEMPT}.md`. When no group is left open → Step 10.
+Run Steps 7-9 for each open group: brief, red tests, code, verification, then fixes. Budgets use `--group`, files `{step}-{GROUP}-{ATTEMPT}.md`. No open group → Step 10.
 
 ---
 
@@ -666,7 +682,8 @@ Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs th
    - **If** exit 1 → the gaps stand and the run goes on; `tests green` lists each as `unproven`, and the owner answers them once, at Step 15 → step 7.
    - **Else** → **Failure Path**.
 7. **Subagent:** Invoke `@bkit-build-plan-tasks` using `Agent` tool:
-   Context: You are a subagent in the Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from the brief `{BRIEF}`; append to the existing log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. The group's `TEST FIRST` tests are written and recorded red; make them pass without editing them.
+   Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Run `cd "{WORKTREE_PATH}"` and `pwd`. Use that directory throughout. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
+   With configured fallback, add Helper identity: `{HELPER_WHO}`.
    Read: `{BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when executing plan; do not revise plan), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md`.
@@ -730,7 +747,7 @@ Run § Pending takeovers first.
    "{BKIT}" steps finish --workflow=build --step=build-plan-verify --file="{STATUS}" --attempt-of=build-plan-verify:next --group={GROUP} --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-<attempt>.md" --number=8 --post --title="Plan Verify" --message="chore({FID}): plan-verify group {GROUP} attempt <attempt>"
    ```
    Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`, `fields.Loosened` as `VERIFY_LOOSENED`.
-6. Tick the satisfied tasks in the plan. A task that the test-first report lists as a gap stays open:
+6. Tick satisfied tasks. Keep test-first gaps open:
    ```bash
    "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
    ```
@@ -745,7 +762,7 @@ Run § Pending takeovers first.
      - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 8.
      - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
    - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
-8. Run the group gate on the files changed since the newest passing run of the gate or its fix run, from `GROUP_BASE` when there is none: the static checks and the unit tier for them. The whole unit tier and the integration tier run once, at Step 12. **If** `GROUP_BASE` is not held (a Decision Pause re-run or a resume) → re-derive it first:
+8. Run static and unit checks for changes since the newest passing group gate or fix, falling back to `GROUP_BASE`. Step 12 runs the whole unit and integration tiers once. **If** `GROUP_BASE` is not held → re-derive it:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
    ```
@@ -844,8 +861,9 @@ Run § Pending takeovers first.
    ```
    Hold `parentSha` as `GROUP_BASE`. **If** `GROUP_BASE` = null → **Failure Path**.
    **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
-   Context: You are a subagent in the Build phase. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Group gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP}-fix --attempt={VERIFY_ATTEMPT}`. **If** `VERIFY_VERDICT` = FAIL → add `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+   Context: Build phase. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Group gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP}-fix --attempt={VERIFY_ATTEMPT}`. **If** `VERIFY_VERDICT` = FAIL → add `Scope`: `fixable only`. Run `cd "{WORKTREE_PATH}"` and `pwd`. Use that directory throughout.
    Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
+   With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`.
 4. Finish. The command records the header's `Strategy`:
@@ -952,7 +970,8 @@ This step checks the whole feature against the plan after the last group, and ag
        ```
        Hold `verdict` as `GATE_VERDICT`.
 10. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
-    Context: You are a subagent in the Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Run `cd "{WORKTREE_PATH}"` and `pwd`. Use that directory throughout.
+    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
     Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
     Update: Source files.
     Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
diff --git a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
index c8b18a756..718750c96 100644
--- a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
+++ b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
@@ -103,12 +103,14 @@ autoCompactWindow: 300000
    - Append the gap's `DONE` or `BLOCKED` line before you take the next gap.
 8. **If** `package.json` declares a `bkit:generate` script → run `pnpm bkit:generate` once, after your last code edit. It rewrites the generated files and saved baselines from your code, so the caller commits them with it.
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
-9. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass. **If** Context names a group gate or a holistic gate → run that command after the fixes, and again after each further fix, until it exits 0:
+9. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass. **If** changed source exists and Context names a group gate or a holistic gate → run that command after each fix until it exits 0:
+   - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static-unit --who="{HELPER_WHO}"` instead.
+   - With no source change, return to the workflow for repeat gates.
    - **If** the group gate or the holistic gate exits 81 → another run holds the machine-wide tests lock: run the same command again. Count the wait as no gap and no reason to edit code.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
-   - The gate stops at its first failing stage, so treat each new failure that a later run shows as another gap of this round.
-   - Before you fix a failure, search for every other test and source file built on the same failing assumption.
-   - Fix those files in the same pass as the failure.
+   - Treat each later stage failure as another gap.
+   - Before fixing a failure, find every test and source sharing its assumption.
+   - Fix them together.
    - **If** the gate exits 0 → append `DONE — Group gate: exit 0 ({log path})` for a group gate, or `DONE — Holistic gate: exit 0 ({log path})` for a holistic gate.
    - **If** it cannot reach exit 0 → append `BLOCKED — Group gate: {reason}` for a group gate, or `BLOCKED — Holistic gate: {reason}` for a holistic gate.
    - Never end on `PASS` from targeted test runs alone.
@@ -117,7 +119,7 @@ autoCompactWindow: 300000
 11. **If** the remediations are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing the `key` of any existing entry for the same item.
 12. Set `Fixed` via `Edit` = the count of `DONE — Gap` lines in **Create**, then set `Verdict` in **Create** with `Edit`:
     - `bkit steps finish` derives the attempt number, and records `Strategy` and the summed `Failures` on the step's row when the header holds them. Write no attempt number, timestamp, invocation id or model name into the log or the header.
-    - `PASS` = every in-scope gap has a `DONE` line across the logs, the local tests pass, when Context names a group gate or a holistic gate the log holds its `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0` line, no test passed only on a rerun, and no warning needs a follow-up.
+    - `PASS` = every in-scope gap is `DONE`, local tests pass, each supplied gate required after source changes has its `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0` line, and no flake or warning needs follow-up.
     - `FAIL` = `Strategy` is missing, **or** you cannot remediate, **or** any in-scope gap ends `BLOCKED` with no later `DONE`, **or** the log holds a `BLOCKED — bkit:generate` line, **or** the last local test run fails. A flake that still fails on its last run counts here.
     - `CONCERNS` = no `FAIL` condition holds, but a test passed only on a rerun with no code change (a flake), **or** a warning that does not block needs a follow-up.
 
diff --git a/.bkit/core/prompts/bkit-build-plan-tasks.md b/.bkit/core/prompts/bkit-build-plan-tasks.md
index a9f07affe..3c2597ae6 100644
--- a/.bkit/core/prompts/bkit-build-plan-tasks.md
+++ b/.bkit/core/prompts/bkit-build-plan-tasks.md
@@ -119,6 +119,7 @@ autoCompactWindow: 300000
 9. **If** `package.json` declares a `bkit:generate` script → run `pnpm bkit:generate` once, after your last code edit. It rewrites the generated files and saved baselines from your code, so the caller commits them with it.
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
 10. Run `bkit tests changed --fallback=bkit:gate:static`. Every local lint and typecheck must pass.
+    - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static --who="{HELPER_WHO}"` instead.
     - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
 11. **If** the tasks are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing the `key` of any existing entry for the same item.
 12. Set `Verdict` in **Create** with `Edit`:
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index dcf874004..2be33e9b7 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -122,6 +122,20 @@ description: "Build Feature — Autonomous implementation"
 
 ---
 
+## Helper fallback accounting
+
+**If** the host provides a fallback budget:
+
+- Set fresh `HELPER_WHO` and `HELPER_INVOCATION`, configured `HELPER_BUDGET_MS` and private session `HELPER_SNAPSHOT`.
+- Before dispatch and during each helper wait, run:
+  ```bash
+  "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
+  ```
+  Expire at `remainingMs` zero, retaining retries. Unknown, held, running and ambiguous intervals consume budget.
+- At final verdict, end the wait and remove its snapshot.
+
+An unconfigured host keeps its wait mechanism.
+
 ## 🤖 Failure Path
 
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
@@ -170,11 +184,13 @@ description: "Build Feature — Autonomous implementation"
 2. Check a red gate against the base commit, before the file exists. **If** `PAUSE_QUESTION` = `TESTS_LOOP` **or** `GATE_VERDICT` = FAIL → `GATE_LOG` = `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log` for `TESTS_LOOP`; `{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log` when `PAUSE_STEP` = 10; else `{OUTBOX}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.log`:
 
    ```bash
-   "{BKIT}" tests base --log="{GATE_LOG}" --file="{STATUS}" --workflow=build --out="{OUTBOX}/base-check.json"
+   "{BKIT}" tests base --log="{GATE_LOG}" --file="{STATUS}" --workflow=build --out="{OUTBOX}/base-check.json" --diagnose
    ```
 
    **If** `tests base` exits non-zero → **Failure Path**; every verdict, `unknown` included, exits 0.
 
+   The original red gate retains its routing after diagnostic success. Keep assertion, elapsed-bound, subprocess-timeout and lock-wait evidence. Cause remains unknown.
+
    Write the decision file `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md` with the file tool:
    - Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
    - One question per item, in item order, from `Q2` when the pause has a loop (`PAUSE_LOOP` set, or `TESTS_LOOP`), else from `Q1`:
@@ -696,7 +712,7 @@ A takeover task rewrites an earlier task's planned test that a later change cont
 
 ## Group Loop — Steps 7-9
 
-Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs the first group with an open task, writes its planned tests, records them red, then writes its code; Step 8 verifies that group's own diff, and Step 9 closes its gaps. Attempt budgets count per group (`--group`). Per-group files are named `{step}-{GROUP}-{ATTEMPT}.md`. When no group is left open → Step 10.
+Run Steps 7-9 for each open group: brief, red tests, code, verification, then fixes. Budgets use `--group`, files `{step}-{GROUP}-{ATTEMPT}.md`. No open group → Step 10.
 
 ---
 
@@ -751,7 +767,8 @@ Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs th
    - **If** exit 1 → the gaps stand and the run goes on; `tests green` lists each as `unproven`, and the owner answers them once, at Step 15 → step 7.
    - **Else** → **Failure Path**.
 7. **Subagent:** Invoke `@bkit-build-plan-tasks` using `Agent` tool:
-   Context: You are a subagent in the Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from the brief `{BRIEF}`; append to the existing log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. The group's `TEST FIRST` tests are written and recorded red; make them pass without editing them.
+   Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Run `cd "{WORKTREE_PATH}"` and `pwd`. Use that directory throughout. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
+   With configured fallback, add Helper identity: `{HELPER_WHO}`.
    Read: `{BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when executing plan; do not revise plan), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md`.
@@ -815,7 +832,7 @@ Run § Pending takeovers first.
    "{BKIT}" steps finish --workflow=build --step=build-plan-verify --file="{STATUS}" --attempt-of=build-plan-verify:next --group={GROUP} --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-<attempt>.md" --number=8 --post --title="Plan Verify" --message="chore({FID}): plan-verify group {GROUP} attempt <attempt>"
    ```
    Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`, `fields.Loosened` as `VERIFY_LOOSENED`.
-6. Tick the satisfied tasks in the plan. A task that the test-first report lists as a gap stays open:
+6. Tick satisfied tasks. Keep test-first gaps open:
    ```bash
    "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
    ```
@@ -830,7 +847,7 @@ Run § Pending takeovers first.
      - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 8.
      - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
    - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
-8. Run the group gate on the files changed since the newest passing run of the gate or its fix run, from `GROUP_BASE` when there is none: the static checks and the unit tier for them. The whole unit tier and the integration tier run once, at Step 12. **If** `GROUP_BASE` is not held (a Decision Pause re-run or a resume) → re-derive it first:
+8. Run static and unit checks for changes since the newest passing group gate or fix, falling back to `GROUP_BASE`. Step 12 runs the whole unit and integration tiers once. **If** `GROUP_BASE` is not held → re-derive it:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
    ```
@@ -929,8 +946,9 @@ Run § Pending takeovers first.
    ```
    Hold `parentSha` as `GROUP_BASE`. **If** `GROUP_BASE` = null → **Failure Path**.
    **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
-   Context: You are a subagent in the Build phase. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Group gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP}-fix --attempt={VERIFY_ATTEMPT}`. **If** `VERIFY_VERDICT` = FAIL → add `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+   Context: Build phase. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Group gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP}-fix --attempt={VERIFY_ATTEMPT}`. **If** `VERIFY_VERDICT` = FAIL → add `Scope`: `fixable only`. Run `cd "{WORKTREE_PATH}"` and `pwd`. Use that directory throughout.
    Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
+   With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`.
 4. Finish. The command records the header's `Strategy`:
@@ -1037,7 +1055,8 @@ This step checks the whole feature against the plan after the last group, and ag
        ```
        Hold `verdict` as `GATE_VERDICT`.
 10. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
-    Context: You are a subagent in the Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Run `cd "{WORKTREE_PATH}"` and `pwd`. Use that directory throughout.
+    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
     Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
     Update: Source files.
     Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index c77f2d8ff..e40a9c0b0 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1148,7 +1148,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-adoption`, `bkit-audit-dependencies`, `bkit-audit-usability`
 - drift:
-  - `bkit-build:518`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commits` says ONLY commit files you touched, named explicitly
+  - `bkit-build:534`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commits` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
   - `bkit-design:208`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commits` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
@@ -4527,6 +4527,15 @@ Run `pnpm bkit:gate:static-unit` — all local tests MUST pass.
 Run `pnpm bkit:gate:static-unit`. Every local test must pass.
 ```
 
+### helper-check-identity
+
+- prompt: where-used
+- carriers: prompt `bkit-build-plan-gaps-remediate`, `bkit-build-plan-tasks`
+
+```text
+**If** Context supplies helper identity → select `bkit tests changed --fallback={{gate}} --who="{HELPER_WHO}"` instead.
+```
+
 ### tests-changed-lock-wait
 
 - prompt: where-used
@@ -10165,6 +10174,9 @@ Orchestrator exits and the dispatched skill owns the session
 - source: `.bkit/core/workflows/bkit-build.md`
 
 ```text
+Set fresh `HELPER_WHO` and `HELPER_INVOCATION`, configured `HELPER_BUDGET_MS` and private session `HELPER_SNAPSHOT`.
+Before dispatch and during each helper wait, run:
+At final verdict, end the wait and remove its snapshot.
 **Scope:** Build the feature and open a PR to the default integration branch.
 Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
 **If** `group` non-null → hold it as `GROUP`.
@@ -10368,7 +10380,7 @@ Base commit resolved, or the missing anchor named as the skip
 Plan not revised
 Plan-currency advisory emitted where needed
 New skills installed
-Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs the first group with an open task, writes its planned tests, records them red, then writes its code; Step 8 verifies that group's own diff, and Step 9 closes its gaps. Attempt budgets count per group (`--group`). Per-group files are named `{step}-{GROUP}-{ATTEMPT}.md`. When no group is left open → Step 10.
+Run Steps 7-9 for each open group: brief, red tests, code, verification, then fixes. Budgets use `--group`, files `{step}-{GROUP}-{ATTEMPT}.md`. No open group → Step 10.
 Brief the first group with an open task. An open task is one neither ticked `[x]` nor logged `DONE` in a `build-plan-tasks-*-log.md`.
 Once per run, first: **If** the session prompt (`{SESSION_DIR}/prompt.md`) carries run instructions beyond naming the issue, such as a redo, a resume or a constraint → write them word for word to `{SESSION_DIR}/brief-note.md`.
 Hold `artifact` as `BRIEF`, `group` as `GROUP` and `tasks` as `GROUP_TASKS`. **If** `GROUP` = null → Step 10.
@@ -10396,12 +10408,12 @@ Derive the attempt the verify artifact is named for:
 [reproduce-first] Audit the group's test-first reds:
 Cut the group's own diff, from the commit it started at:
 Hold `parentSha` as `GROUP_BASE`. **If** `GROUP_BASE` = null → **Failure Path**.
-Tick the satisfied tasks in the plan. A task that the test-first report lists as a gap stays open:
+Tick satisfied tasks. Keep test-first gaps open:
 **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
 **If** `CONVERT_RETRY` is not held **and** exit 1 with a `matrix` or `supersession` problem → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
 **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 8.
 **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
-Run the group gate on the files changed since the newest passing run of the gate or its fix run, from `GROUP_BASE` when there is none: the static checks and the unit tier for them. The whole unit tier and the integration tier run once, at Step 12. **If** `GROUP_BASE` is not held (a Decision Pause re-run or a resume) → re-derive it first:
+Run static and unit checks for changes since the newest passing group gate or fix, falling back to `GROUP_BASE`. Step 12 runs the whole unit and integration tiers once. **If** `GROUP_BASE` is not held → re-derive it:
 Hold `parentSha` as `GROUP_BASE`. **If** `GROUP_BASE` = null → **Failure Path**. The gate writes the trimmed log to the artifact:
 **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT` and `scope` as `TEST_SCOPE` → sub-step 9.
 **If** `VERIFY_VERDICT` = PASS **and** `GATE_VERDICT` != FAIL → Step 7 without asking, which briefs the next group or goes to Step 10 when none is open.
@@ -11258,6 +11270,7 @@ Honour the brief's `Reuse Inventory rows` and `Architecture entries`:
 - source: `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`
 
 ```text
+With no source change, return to the workflow for repeat gates.
 **Role:** Senior engineer closing specific verification gaps with surgical, scope-disciplined fixes.
 Read the inputs, and find where to resume:
 **If** Context `Mode` = `Holistic` → read the holistic verify report and every log. Each line of its `Identified Gaps Log` is one gap. Read the plan's task block of each task a gap names, and the holistic gate log when one is supplied. Each failure in the holistic gate log is one gap.
@@ -11272,13 +11285,13 @@ Apply a targeted fix by editing or creating source.
 Check that the gap's acceptance criteria hold.
 Append the gap's `DONE` or `BLOCKED` line before you take the next gap.
 **If** the group gate or the holistic gate exits 81 → another run holds the machine-wide tests lock: run the same command again. Count the wait as no gap and no reason to edit code.
-The gate stops at its first failing stage, so treat each new failure that a later run shows as another gap of this round.
-Before you fix a failure, search for every other test and source file built on the same failing assumption.
-Fix those files in the same pass as the failure.
+Treat each later stage failure as another gap.
+Before fixing a failure, find every test and source sharing its assumption.
+Fix them together.
 **If** the gate exits 0 → append `DONE — Group gate: exit 0 ({log path})` for a group gate, or `DONE — Holistic gate: exit 0 ({log path})` for a holistic gate.
 **If** it cannot reach exit 0 → append `BLOCKED — Group gate: {reason}` for a group gate, or `BLOCKED — Holistic gate: {reason}` for a holistic gate.
 Never end on `PASS` from targeted test runs alone.
-`PASS` = every in-scope gap has a `DONE` line across the logs, the local tests pass, when Context names a group gate or a holistic gate the log holds its `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0` line, no test passed only on a rerun, and no warning needs a follow-up.
+`PASS` = every in-scope gap is `DONE`, local tests pass, each supplied gate required after source changes has its `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0` line, and no flake or warning needs follow-up.
 ```
 
 #### bkit-build-plan-tests
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index 6455c7a54..746769359 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -326,6 +326,8 @@ Cursor Cloud automation uses `composer-2.5` for metadata / API plumbing, and the
 
 ## Build Phase
 
+The task executor and gap remediator pass a supplied helper identity to their local changed-files check. The remediator also retains that identity on supplied group and holistic gate commands. Both complete checks before their final verdict and end there. A remediator with no source fix returns to the caller, which owns repeat formal gates.
+
 <!-- prettier-ignore -->
 | Agent | Scope |
 | --- | --- |
diff --git a/.bkit/version b/.bkit/version
index bcb291519..67b94e22b 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "6bf0e90fae894711f951811a122424eb8eaec00bcc0c0bfdafcc2750927b4daf",
     ".opencode/opencode.json": "37a299e11dd7e9d28fd3a212fdf3ac990ba656998263d47731285d30192f0397",
     ".claude/commands/bkit-auto.md": "d074784271489ba95a856a166fde72352cd2833513ef4e86afe43d97ef95bc9e",
-    ".claude/commands/bkit-build.md": "c81d504036467bb8939800ce649fa7c923fb3d95577edbff04e663b87bfd7e1b",
+    ".claude/commands/bkit-build.md": "3c70441895f2a17c955ec1d7008659407c8b1c44cf44efd96c46207294ba5e58",
     ".claude/commands/bkit-debug.md": "4d7e28b0798f1cb718027584f93b6830e5ed537299916f7d78ebbf0312a46279",
     ".claude/commands/bkit-design.md": "f2290e45d4804c966b1b55c0081da0dc8f3906cb1f6fc9e66726d47eab025204",
     ".claude/commands/bkit-plan.md": "cde575759c0f36af0fc789acb32f019224bcf0a2c2c2ca2ddadb65df6630ca0f",
@@ -20,7 +20,7 @@
     ".claude/agents/bkit-build-challenge-1.md": "7e835f8452fcba3b539261381ba0454676be4474bed5751c59599b19bab5e681",
     ".claude/agents/bkit-build-challenge-2.md": "c5411d9b42a8f74f23671104d7041a857d310b47f829f3ad33cbc793a2b070e5",
     ".claude/agents/bkit-build-install-skills.md": "318b878acd9e0ba42cb6c467c3de143ff5b3343946f6afbb320814c3fb6fa3db",
-    ".claude/agents/bkit-build-plan-gaps-remediate.md": "132817c6126f603986c3e761342540475c720118e47372b87848019da49896c0",
+    ".claude/agents/bkit-build-plan-gaps-remediate.md": "90a4c166bcbed7c942595116659cd8bd57671b45961df0bea61141daad2a956a",
     ".claude/agents/bkit-build-plan-verify.md": "1345c47d24cdc25ccf63b2eb69b5b3f6f6ec1a71cf71e18c077d45b7374c4c03",
     ".claude/agents/bkit-debug-abort-handover.md": "31245474cb4fdf9cce8822c5d4e4f2102ad728a00bb7763d01a8a9b0a7199096",
     ".claude/agents/bkit-debug-failure-diagnose.md": "5e4286361e6ebdafebef1831357c7dc131bb16547c2024d69b4d2a64721e74a5",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "5113731129b6a2542782d25175ee464473319ecbd97c57ea911fc34c847b2a60",
     ".claude/agents/bkit-utility-update-documentation.md": "8d78a7657a2127a4e46ad5c33b450c358d6bd1147ad1aaa3471f8eba9633ef55",
     ".cursor/commands/bkit-auto.md": "706d0fa72905bdff02e30bb30e9fa223b1419a557f0eb0e17204d1dd80a8554d",
-    ".cursor/commands/bkit-build.md": "21ea61c06c1a3eb912d80950b83e48bced9694c509cc46a5b5d65332347d5070",
+    ".cursor/commands/bkit-build.md": "973db9c94128a851e061e389acec8e41f395545c2c5deece35d76c175203a1d5",
     ".cursor/commands/bkit-debug.md": "a79efe9dc0caf0fabd23619a46b2b374eff5e2fb3f42b9c29e70fc261233def7",
     ".cursor/commands/bkit-design.md": "0416015859ed69b8f788d2506dc7a5d033e7e11876ea6cf94a7fb2c5b20ca5b8",
     ".cursor/commands/bkit-plan.md": "656fcb7388420aea101006542cc849499a45f1e4061d11bb58b58c0bcd976602",
@@ -52,7 +52,7 @@
     ".cursor/agents/bkit-build-challenge-1.md": "907d920e70972592aa822252ac8c029c831636d9d52040f5c88bad64d235374a",
     ".cursor/agents/bkit-build-challenge-2.md": "ca906b889a925451c06b14c622207865b910d21ea4483536a0f921d0513361b0",
     ".cursor/agents/bkit-build-install-skills.md": "006fed481642f229996293a6e2647b064499a65901f768f8c792392961312ae9",
-    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "2d8673939e5994b58e87642ce1d87b1d314853a64af3c1f0ee9a4f377a575b8f",
+    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "97c6ac12c006e8f37e6ad773fe86d1ba0447b0f2bd6d34e0aa2d2561a0941eb7",
     ".cursor/agents/bkit-build-plan-verify.md": "b317f1635deb25f7e44ae04b5de3938cc5a0e903dfbc06d93d9fd7bfd8e36402",
     ".cursor/agents/bkit-debug-abort-handover.md": "b9964b41c2532ac3364c162ba1eb723b5c1c162c5578b81f15f62a2e44a81f14",
     ".cursor/agents/bkit-debug-failure-diagnose.md": "5eaf8d8c2773d6ccfe97fd4c62f06cd94f7299ea3c3b90dd9ae84c54181df626",
@@ -78,7 +78,7 @@
     ".opencode/agents/bkit-build-challenge-1.md": "92ddad9856866c57b95977d5393ca51fecadfb7d78f57cdedc007a151519da3a",
     ".opencode/agents/bkit-build-challenge-2.md": "a7fd66d987625795483d462cdcede5322504ae4fd1d6dce55b6dea3c2142dcf4",
     ".opencode/agents/bkit-build-install-skills.md": "5f16151d46b12c9bb4d0e14da668521d85567cf0fc3c3572c8155a64da6e67d0",
-    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "9fe9615fcc1dcd10abb541ad61074766da9ba96de0a11ad69ef18fce62853c94",
+    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "986222e561899731c2403a0d7be6fba6518feb018748b7a9a2cc236c6366a715",
     ".opencode/agents/bkit-build-plan-verify.md": "4f3f5fdfc200cac1c023eee0ffd41150f03b60dd038c914238b8b5c04bce6e0f",
     ".opencode/agents/bkit-debug-abort-handover.md": "6fff41653a382dd0111c4e663e31c9f36fa34e0e3d1b049185fe082731d9b23c",
     ".opencode/agents/bkit-debug-failure-diagnose.md": "6bb0992c6730423cd29db1668c192d2533d98c57159269c79474704dcbf1894b",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "56c75d6c1175937e00d11772a2c295eca2bf642b8adfdeb5c1d53f38ad96c077",
     ".opencode/agents/bkit-utility-update-documentation.md": "182385b3553a223a21a892ded032df18919c120811b99b423882e8a2aeef05ff",
     ".opencode/commands/bkit-auto.md": "62f367728a730682a233d0e1334743219e6793abf9b843114d381bc0c4600ec7",
-    ".opencode/commands/bkit-build.md": "8704e5d03fa091b6971e900eb3c09fd500e3ead468204f813614c91656a50fec",
+    ".opencode/commands/bkit-build.md": "96aa55d1b8198968ddc1258f203c0a51bb774b5ffbdaf24704142784ba2df737",
     ".opencode/commands/bkit-debug.md": "97718e70f0be2868f5d5497a0b690492f40703db18ef3c5f91a25d818e3c28f5",
     ".opencode/commands/bkit-design.md": "cd8bad71a37b9ee6d2fb7a4c0250789f7dbc103a382c837ee3dfa95a689b9514",
     ".opencode/commands/bkit-plan.md": "0b0dbcdd25e32ba3e241a4585626f39fdee10fc0abe408de5d6f230b0e87f274",
@@ -118,7 +118,7 @@
     ".codex/agents/bkit-build-challenge-2.toml": "5f0b943585dbbc6b3d0876dd6d23394ec03d445720da1fc29d1a6d742acb868a",
     ".codex/agents/bkit-build-install-skills.toml": "1ba88167fe3ac5f465365e15f85ab2a7b8aad26db3581f3c26be820e7418f795",
     ".codex/agents/bkit-build-plan-current.toml": "c66056d4791def6bf344db26b1d88057815064c0395c67be53c1337a0b3e0500",
-    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "c62503f61022608e4aa9b7ea272971eec9d6a227a731b8df9fd1fe53fdbf4d09",
+    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "fb2e83b69d930351a1228b1b0c722b4e9239e97d4dadf85a3a97c7648dfd5ea9",
     ".codex/agents/bkit-build-plan-verify.toml": "9004bcfdc4ee1e2a0836cd30ff6ebde37bccebf5d854c33969cff2d7d3935a4d",
     ".codex/agents/bkit-debug-abort-handover.toml": "6afdbff4bec1f394050b5f1f8ac402cc5105cce31854419c29ce88b2ff78d81b",
     ".codex/agents/bkit-debug-failure-diagnose.toml": "dffdf6d2fa03e771cdc3e550c80d6318256edfe20f7261ca57cef7e96511328e",
@@ -209,9 +209,9 @@
     ".bkit/install.md": "13157854cc2de92f31b1f535113b6ef563ea5e86536f547f8515540e3e58b8f5",
     ".bkit/jsonl.md": "aa9f286b55863d81a97d83096bf2d915382edd0d3b1e108fa1744bee1aa8f5d9",
     ".bkit/providers.md": "beb175bb3d2c95d53a292da7dc1d22b481d19820e5d73bce92d4ea8a99c7fb42",
-    ".bkit/prompts.md": "90c04829bd2427b22b1ea180e767cae7b4577088bac7d9ee3042758945ed4f5c",
+    ".bkit/prompts.md": "cc6e9df0c2d82eae77a47c20efa81a46ec3be2884a528b5557fadedd2b3afad4",
     ".bkit/trackers.md": "489175623dcfeb76714039dd334024797f1a3a22fd57be1ea2ca7c06f32f9623",
-    ".bkit/workflows.md": "a19cfdde3861438b09c5b90fffb3148b6f46cef4643c7b0e4937efad648d6cef",
+    ".bkit/workflows.md": "bfbc57728130423923ad15609c8d1c2ae1247981a0526b5433dc080b5a4b7f6a",
     ".bkit/README.md": "76da76193945362dbf7908c9ede6ffc456f783218c110e6ad98d0e737475d98a",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "ae6358523d8033cf3ccdb6bb306e91f3feaa702effd8b73ecd838c1ace04fa87",
@@ -251,15 +251,15 @@
     ".codex/hooks/bkit-rules.cjs": "65d998bd5f0299d1eaf33cd18110894f3c4cb95998698c9ccbfc63baec796df8",
     ".opencode/plugin/bkit-rules.js": "02bc8a76a4d1ec4f3fd23f299047270914c72662570964fa22894a7e0e0b04e8",
     ".bkit/router.md": "77538e88a48383850f5ebe0835bc4b80d3b33117c7fa72e49b98faba079d2ef5",
-    ".bkit/cli.md": "083bfd868754fe63508fc386f38db4a96a3804089a0094ba6c9a45bafb76a236",
+    ".bkit/cli.md": "d0b8a389d5f1ee344dcdcc40af5fce7ba651e0babae5cdb0dcbd0ff9ef8f3faf",
     ".claude/agents/bkit-build-plan-tests.md": "b3c3bb00dd77943ad5a0a4581308550a787ad53c98fd2b8e0dd8ff3ce9b9335e",
     ".cursor/agents/bkit-build-plan-tests.md": "f7e5256d9ce9a80787617345599710feb3980e9b3f9bb114a0a395c51bddf093",
     ".opencode/agents/bkit-build-plan-tests.md": "1c820a90a3b7b3b37d8a5b1fcd88228860b4c660fdbe225412a730baa2ef0bcb",
     ".codex/agents/bkit-build-plan-tests.toml": "301888ef82829f00b1446f48826a2b99aa64fe7243db5daa7bd047f38465e198",
-    ".claude/agents/bkit-build-plan-tasks.md": "4780bfc7398bcbea1ff07fb09156737021c28ffb9f52e25d61e948794efff7b7",
-    ".cursor/agents/bkit-build-plan-tasks.md": "67d17831377b3208723f74d7f4140f1130cd95d39ada6d96726204c0bfb42931",
-    ".opencode/agents/bkit-build-plan-tasks.md": "438646a5afc35fa05fd02a7bae235d2ab00df1a67a3863efd310beb0551537c3",
-    ".codex/agents/bkit-build-plan-tasks.toml": "accd1dc5649d07d10ae06f8e08aedc7bf49fbef408e5b8d91a306dff96c3b040",
+    ".claude/agents/bkit-build-plan-tasks.md": "0f80c08ab77ba6585ca484d813f1db85430c46d2641e93bdfed1aa707448ed9f",
+    ".cursor/agents/bkit-build-plan-tasks.md": "e07973e274edbce88897466d1bf43737096a28865732b587e1970aebf8dfbe0d",
+    ".opencode/agents/bkit-build-plan-tasks.md": "97eab2c027367cd47dcf61fed5ee51f2828d4443877eedf43e57e1b971de93e8",
+    ".codex/agents/bkit-build-plan-tasks.toml": "6c66fa226b6c92d25aaf0f630e61c3c991515a15efa2181d222bdb2d19914ece",
     ".opencode/plugin/bkit-guardrails.js": "fa2dcd0c2f23778b803fda2d5fed2b3c8a704c673ef5e02014880bac49e0492d"
   },
   "claudeAllowDerived": [
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index c22ad699e..4434fe8e1 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -40,6 +40,10 @@ Skill selection and activation within every workflow follow `.agents/skills.md`
 | `/bkit-ship` | yes | yes | Squash-merged PR; plans canonical at `docs/plans/{YYYYMM}/` (no archive move — `{YYYYMM}` = creation month); worktree gone |
 | `/bkit-auto` | args `{PHASE} {ARG}` (`{ARG}` = PR number **or** FID slug for ship / debug, issue for design/plan/build) | n/a (dispatches into the matching `/bkit-{phase}`) | Phase-routed; debug receives the exact held run reference; the same session continues into the dispatched skill |
 
+## Helper fallback accounting
+
+A host with a helper fallback budget initializes `tests progress` before dispatch and consumes its `remainingMs` while waiting. The dispatch, local check and supplied group or holistic remediation gate share one unique name through `--who`. Only continuous verified waiting for that invocation's tests lock excludes time. A final report ends the helper. Hosts without a configured fallback keep their own wait mechanism. A red build gate also gets one optional failed-file diagnostic through `tests base --diagnose`. Its results retain the original red routing.
+
 ## Tracker reporting
 
 Every phase carries its explicit repo-info session into fileless reports and workflow start. The engine binds that session to the exact run, and records the run's link on its `workflow-started` row, so later step reports retain the same invocation. Auto and its dispatched phase keep separate invocations. A resumed exact run keeps its original association; an unrelated run never supplies one.
diff --git a/.claude/agents/bkit-build-plan-gaps-remediate.md b/.claude/agents/bkit-build-plan-gaps-remediate.md
index 2710396c0..68cd7d0da 100644
--- a/.claude/agents/bkit-build-plan-gaps-remediate.md
+++ b/.claude/agents/bkit-build-plan-gaps-remediate.md
@@ -104,12 +104,14 @@ autoCompactWindow: 300000
    - Append the gap's `DONE` or `BLOCKED` line before you take the next gap.
 8. **If** `package.json` declares a `bkit:generate` script → run `pnpm bkit:generate` once, after your last code edit. It rewrites the generated files and saved baselines from your code, so the caller commits them with it.
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
-9. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass. **If** Context names a group gate or a holistic gate → run that command after the fixes, and again after each further fix, until it exits 0:
+9. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass. **If** changed source exists and Context names a group gate or a holistic gate → run that command after each fix until it exits 0:
+   - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static-unit --who="{HELPER_WHO}"` instead.
+   - With no source change, return to the workflow for repeat gates.
    - **If** the group gate or the holistic gate exits 81 → another run holds the machine-wide tests lock: run the same command again. Count the wait as no gap and no reason to edit code.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
-   - The gate stops at its first failing stage, so treat each new failure that a later run shows as another gap of this round.
-   - Before you fix a failure, search for every other test and source file built on the same failing assumption.
-   - Fix those files in the same pass as the failure.
+   - Treat each later stage failure as another gap.
+   - Before fixing a failure, find every test and source sharing its assumption.
+   - Fix them together.
    - **If** the gate exits 0 → append `DONE — Group gate: exit 0 ({log path})` for a group gate, or `DONE — Holistic gate: exit 0 ({log path})` for a holistic gate.
    - **If** it cannot reach exit 0 → append `BLOCKED — Group gate: {reason}` for a group gate, or `BLOCKED — Holistic gate: {reason}` for a holistic gate.
    - Never end on `PASS` from targeted test runs alone.
@@ -118,7 +120,7 @@ autoCompactWindow: 300000
 11. **If** the remediations are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing the `key` of any existing entry for the same item.
 12. Set `Fixed` via `Edit` = the count of `DONE — Gap` lines in **Create**, then set `Verdict` in **Create** with `Edit`:
     - `bkit steps finish` derives the attempt number, and records `Strategy` and the summed `Failures` on the step's row when the header holds them. Write no attempt number, timestamp, invocation id or model name into the log or the header.
-    - `PASS` = every in-scope gap has a `DONE` line across the logs, the local tests pass, when Context names a group gate or a holistic gate the log holds its `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0` line, no test passed only on a rerun, and no warning needs a follow-up.
+    - `PASS` = every in-scope gap is `DONE`, local tests pass, each supplied gate required after source changes has its `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0` line, and no flake or warning needs follow-up.
     - `FAIL` = `Strategy` is missing, **or** you cannot remediate, **or** any in-scope gap ends `BLOCKED` with no later `DONE`, **or** the log holds a `BLOCKED — bkit:generate` line, **or** the last local test run fails. A flake that still fails on its last run counts here.
     - `CONCERNS` = no `FAIL` condition holds, but a test passed only on a rerun with no code change (a flake), **or** a warning that does not block needs a follow-up.
 
diff --git a/.claude/agents/bkit-build-plan-tasks.md b/.claude/agents/bkit-build-plan-tasks.md
index b143c6862..2a2d3d59f 100644
--- a/.claude/agents/bkit-build-plan-tasks.md
+++ b/.claude/agents/bkit-build-plan-tasks.md
@@ -120,6 +120,7 @@ autoCompactWindow: 300000
 9. **If** `package.json` declares a `bkit:generate` script → run `pnpm bkit:generate` once, after your last code edit. It rewrites the generated files and saved baselines from your code, so the caller commits them with it.
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
 10. Run `bkit tests changed --fallback=bkit:gate:static`. Every local lint and typecheck must pass.
+    - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static --who="{HELPER_WHO}"` instead.
     - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
 11. **If** the tasks are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing the `key` of any existing entry for the same item.
 12. Set `Verdict` in **Create** with `Edit`:
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index e1e2ab88c..d5aa161fa 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -105,6 +105,20 @@ description: "Build Feature — Autonomous implementation"
 
 ---
 
+## Helper fallback accounting
+
+**If** the host provides a fallback budget:
+
+- Set fresh `HELPER_WHO` and `HELPER_INVOCATION`, configured `HELPER_BUDGET_MS` and private session `HELPER_SNAPSHOT`.
+- Before dispatch and during each helper wait, run:
+  ```bash
+  "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
+  ```
+  Expire at `remainingMs` zero, retaining retries. Unknown, held, running and ambiguous intervals consume budget.
+- At final verdict, end the wait and remove its snapshot.
+
+An unconfigured host keeps its wait mechanism.
+
 ## 🤖 Failure Path
 
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
@@ -151,11 +165,13 @@ description: "Build Feature — Autonomous implementation"
 2. Check a red gate against the base commit, before the file exists. **If** `PAUSE_QUESTION` = `TESTS_LOOP` **or** `GATE_VERDICT` = FAIL → `GATE_LOG` = `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log` for `TESTS_LOOP`; `{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log` when `PAUSE_STEP` = 10; else `{OUTBOX}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.log`:
 
    ```bash
-   "{BKIT}" tests base --log="{GATE_LOG}" --file="{STATUS}" --workflow=build --out="{OUTBOX}/base-check.json"
+   "{BKIT}" tests base --log="{GATE_LOG}" --file="{STATUS}" --workflow=build --out="{OUTBOX}/base-check.json" --diagnose
    ```
 
    **If** `tests base` exits non-zero → **Failure Path**; every verdict, `unknown` included, exits 0.
 
+   The original red gate retains its routing after diagnostic success. Keep assertion, elapsed-bound, subprocess-timeout and lock-wait evidence. Cause remains unknown.
+
    Write the decision file `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md` with the file tool:
    - Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
    - One question per item, in item order, from `Q2` when the pause has a loop (`PAUSE_LOOP` set, or `TESTS_LOOP`), else from `Q1`:
@@ -654,7 +670,7 @@ A takeover task rewrites an earlier task's planned test that a later change cont
 
 ## Group Loop — Steps 7-9
 
-Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs the first group with an open task, writes its planned tests, records them red, then writes its code; Step 8 verifies that group's own diff, and Step 9 closes its gaps. Attempt budgets count per group (`--group`). Per-group files are named `{step}-{GROUP}-{ATTEMPT}.md`. When no group is left open → Step 10.
+Run Steps 7-9 for each open group: brief, red tests, code, verification, then fixes. Budgets use `--group`, files `{step}-{GROUP}-{ATTEMPT}.md`. No open group → Step 10.
 
 ---
 
@@ -709,7 +725,8 @@ Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs th
    - **If** exit 1 → the gaps stand and the run goes on; `tests green` lists each as `unproven`, and the owner answers them once, at Step 15 → step 7.
    - **Else** → **Failure Path**.
 7. **Subagent:** Invoke `@bkit-build-plan-tasks` using `Agent` tool:
-   Context: You are a subagent in the Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from the brief `{BRIEF}`; append to the existing log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. The group's `TEST FIRST` tests are written and recorded red; make them pass without editing them.
+   Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Run `cd "{WORKTREE_PATH}"` and `pwd`. Use that directory throughout. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
+   With configured fallback, add Helper identity: `{HELPER_WHO}`.
    Read: `{BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when executing plan; do not revise plan), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md`.
@@ -773,7 +790,7 @@ Run § Pending takeovers first.
    "{BKIT}" steps finish --workflow=build --step=build-plan-verify --file="{STATUS}" --attempt-of=build-plan-verify:next --group={GROUP} --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-<attempt>.md" --number=8 --post --title="Plan Verify" --message="chore({FID}): plan-verify group {GROUP} attempt <attempt>"
    ```
    Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`, `fields.Loosened` as `VERIFY_LOOSENED`.
-6. Tick the satisfied tasks in the plan. A task that the test-first report lists as a gap stays open:
+6. Tick satisfied tasks. Keep test-first gaps open:
    ```bash
    "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
    ```
@@ -788,7 +805,7 @@ Run § Pending takeovers first.
      - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 8.
      - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
    - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
-8. Run the group gate on the files changed since the newest passing run of the gate or its fix run, from `GROUP_BASE` when there is none: the static checks and the unit tier for them. The whole unit tier and the integration tier run once, at Step 12. **If** `GROUP_BASE` is not held (a Decision Pause re-run or a resume) → re-derive it first:
+8. Run static and unit checks for changes since the newest passing group gate or fix, falling back to `GROUP_BASE`. Step 12 runs the whole unit and integration tiers once. **If** `GROUP_BASE` is not held → re-derive it:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
    ```
@@ -887,8 +904,9 @@ Run § Pending takeovers first.
    ```
    Hold `parentSha` as `GROUP_BASE`. **If** `GROUP_BASE` = null → **Failure Path**.
    **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
-   Context: You are a subagent in the Build phase. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Group gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP}-fix --attempt={VERIFY_ATTEMPT}`. **If** `VERIFY_VERDICT` = FAIL → add `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+   Context: Build phase. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Group gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP}-fix --attempt={VERIFY_ATTEMPT}`. **If** `VERIFY_VERDICT` = FAIL → add `Scope`: `fixable only`. Run `cd "{WORKTREE_PATH}"` and `pwd`. Use that directory throughout.
    Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
+   With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`.
 4. Finish. The command records the header's `Strategy`:
@@ -995,7 +1013,8 @@ This step checks the whole feature against the plan after the last group, and ag
        ```
        Hold `verdict` as `GATE_VERDICT`.
 10. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
-    Context: You are a subagent in the Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Run `cd "{WORKTREE_PATH}"` and `pwd`. Use that directory throughout.
+    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
     Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
     Update: Source files.
     Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
diff --git a/.codex/agents/bkit-build-plan-gaps-remediate.toml b/.codex/agents/bkit-build-plan-gaps-remediate.toml
index 3739a5d96..af6972dbe 100644
--- a/.codex/agents/bkit-build-plan-gaps-remediate.toml
+++ b/.codex/agents/bkit-build-plan-gaps-remediate.toml
@@ -91,12 +91,14 @@ developer_instructions = """
    - Append the gap's `DONE` or `BLOCKED` line before you take the next gap.
 8. **If** `package.json` declares a `bkit:generate` script → run `pnpm bkit:generate` once, after your last code edit. It rewrites the generated files and saved baselines from your code, so the caller commits them with it.
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
-9. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass. **If** Context names a group gate or a holistic gate → run that command after the fixes, and again after each further fix, until it exits 0:
+9. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass. **If** changed source exists and Context names a group gate or a holistic gate → run that command after each fix until it exits 0:
+   - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static-unit --who="{HELPER_WHO}"` instead.
+   - With no source change, return to the workflow for repeat gates.
    - **If** the group gate or the holistic gate exits 81 → another run holds the machine-wide tests lock: run the same command again. Count the wait as no gap and no reason to edit code.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
-   - The gate stops at its first failing stage, so treat each new failure that a later run shows as another gap of this round.
-   - Before you fix a failure, search for every other test and source file built on the same failing assumption.
-   - Fix those files in the same pass as the failure.
+   - Treat each later stage failure as another gap.
+   - Before fixing a failure, find every test and source sharing its assumption.
+   - Fix them together.
    - **If** the gate exits 0 → append `DONE — Group gate: exit 0 ({log path})` for a group gate, or `DONE — Holistic gate: exit 0 ({log path})` for a holistic gate.
    - **If** it cannot reach exit 0 → append `BLOCKED — Group gate: {reason}` for a group gate, or `BLOCKED — Holistic gate: {reason}` for a holistic gate.
    - Never end on `PASS` from targeted test runs alone.
@@ -105,7 +107,7 @@ developer_instructions = """
 11. **If** the remediations are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing the `key` of any existing entry for the same item.
 12. Set `Fixed` via `Edit` = the count of `DONE — Gap` lines in **Create**, then set `Verdict` in **Create** with `Edit`:
     - `bkit steps finish` derives the attempt number, and records `Strategy` and the summed `Failures` on the step's row when the header holds them. Write no attempt number, timestamp, invocation id or model name into the log or the header.
-    - `PASS` = every in-scope gap has a `DONE` line across the logs, the local tests pass, when Context names a group gate or a holistic gate the log holds its `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0` line, no test passed only on a rerun, and no warning needs a follow-up.
+    - `PASS` = every in-scope gap is `DONE`, local tests pass, each supplied gate required after source changes has its `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0` line, and no flake or warning needs follow-up.
     - `FAIL` = `Strategy` is missing, **or** you cannot remediate, **or** any in-scope gap ends `BLOCKED` with no later `DONE`, **or** the log holds a `BLOCKED — bkit:generate` line, **or** the last local test run fails. A flake that still fails on its last run counts here.
     - `CONCERNS` = no `FAIL` condition holds, but a test passed only on a rerun with no code change (a flake), **or** a warning that does not block needs a follow-up.
 
diff --git a/.codex/agents/bkit-build-plan-tasks.toml b/.codex/agents/bkit-build-plan-tasks.toml
index 9d20a8f4a..57e125ec9 100644
--- a/.codex/agents/bkit-build-plan-tasks.toml
+++ b/.codex/agents/bkit-build-plan-tasks.toml
@@ -107,6 +107,7 @@ developer_instructions = """
 9. **If** `package.json` declares a `bkit:generate` script → run `pnpm bkit:generate` once, after your last code edit. It rewrites the generated files and saved baselines from your code, so the caller commits them with it.
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
 10. Run `bkit tests changed --fallback=bkit:gate:static`. Every local lint and typecheck must pass.
+    - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static --who="{HELPER_WHO}"` instead.
     - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
 11. **If** the tasks are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing the `key` of any existing entry for the same item.
 12. Set `Verdict` in **Create** with `Edit`:
diff --git a/.cursor/agents/bkit-build-plan-gaps-remediate.md b/.cursor/agents/bkit-build-plan-gaps-remediate.md
index f890ce598..3f4c310ba 100644
--- a/.cursor/agents/bkit-build-plan-gaps-remediate.md
+++ b/.cursor/agents/bkit-build-plan-gaps-remediate.md
@@ -101,12 +101,14 @@ tools:
    - Append the gap's `DONE` or `BLOCKED` line before you take the next gap.
 8. **If** `package.json` declares a `bkit:generate` script → run `pnpm bkit:generate` once, after your last code edit. It rewrites the generated files and saved baselines from your code, so the caller commits them with it.
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
-9. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass. **If** Context names a group gate or a holistic gate → run that command after the fixes, and again after each further fix, until it exits 0:
+9. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass. **If** changed source exists and Context names a group gate or a holistic gate → run that command after each fix until it exits 0:
+   - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static-unit --who="{HELPER_WHO}"` instead.
+   - With no source change, return to the workflow for repeat gates.
    - **If** the group gate or the holistic gate exits 81 → another run holds the machine-wide tests lock: run the same command again. Count the wait as no gap and no reason to edit code.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
-   - The gate stops at its first failing stage, so treat each new failure that a later run shows as another gap of this round.
-   - Before you fix a failure, search for every other test and source file built on the same failing assumption.
-   - Fix those files in the same pass as the failure.
+   - Treat each later stage failure as another gap.
+   - Before fixing a failure, find every test and source sharing its assumption.
+   - Fix them together.
    - **If** the gate exits 0 → append `DONE — Group gate: exit 0 ({log path})` for a group gate, or `DONE — Holistic gate: exit 0 ({log path})` for a holistic gate.
    - **If** it cannot reach exit 0 → append `BLOCKED — Group gate: {reason}` for a group gate, or `BLOCKED — Holistic gate: {reason}` for a holistic gate.
    - Never end on `PASS` from targeted test runs alone.
@@ -115,7 +117,7 @@ tools:
 11. **If** the remediations are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing the `key` of any existing entry for the same item.
 12. Set `Fixed` via `Edit` = the count of `DONE — Gap` lines in **Create**, then set `Verdict` in **Create** with `Edit`:
     - `bkit steps finish` derives the attempt number, and records `Strategy` and the summed `Failures` on the step's row when the header holds them. Write no attempt number, timestamp, invocation id or model name into the log or the header.
-    - `PASS` = every in-scope gap has a `DONE` line across the logs, the local tests pass, when Context names a group gate or a holistic gate the log holds its `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0` line, no test passed only on a rerun, and no warning needs a follow-up.
+    - `PASS` = every in-scope gap is `DONE`, local tests pass, each supplied gate required after source changes has its `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0` line, and no flake or warning needs follow-up.
     - `FAIL` = `Strategy` is missing, **or** you cannot remediate, **or** any in-scope gap ends `BLOCKED` with no later `DONE`, **or** the log holds a `BLOCKED — bkit:generate` line, **or** the last local test run fails. A flake that still fails on its last run counts here.
     - `CONCERNS` = no `FAIL` condition holds, but a test passed only on a rerun with no code change (a flake), **or** a warning that does not block needs a follow-up.
 
diff --git a/.cursor/agents/bkit-build-plan-tasks.md b/.cursor/agents/bkit-build-plan-tasks.md
index 3706eb2de..3e2f4a9d3 100644
--- a/.cursor/agents/bkit-build-plan-tasks.md
+++ b/.cursor/agents/bkit-build-plan-tasks.md
@@ -117,6 +117,7 @@ tools:
 9. **If** `package.json` declares a `bkit:generate` script → run `pnpm bkit:generate` once, after your last code edit. It rewrites the generated files and saved baselines from your code, so the caller commits them with it.
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
 10. Run `bkit tests changed --fallback=bkit:gate:static`. Every local lint and typecheck must pass.
+    - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static --who="{HELPER_WHO}"` instead.
     - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
 11. **If** the tasks are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing the `key` of any existing entry for the same item.
 12. Set `Verdict` in **Create** with `Edit`:
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 774b36a50..a58b3b1a1 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -104,6 +104,20 @@ Build Feature — Autonomous implementation
 
 ---
 
+## Helper fallback accounting
+
+**If** the host provides a fallback budget:
+
+- Set fresh `HELPER_WHO` and `HELPER_INVOCATION`, configured `HELPER_BUDGET_MS` and private session `HELPER_SNAPSHOT`.
+- Before dispatch and during each helper wait, run:
+  ```bash
+  "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
+  ```
+  Expire at `remainingMs` zero, retaining retries. Unknown, held, running and ambiguous intervals consume budget.
+- At final verdict, end the wait and remove its snapshot.
+
+An unconfigured host keeps its wait mechanism.
+
 ## 🤖 Failure Path
 
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
@@ -150,11 +164,13 @@ Build Feature — Autonomous implementation
 2. Check a red gate against the base commit, before the file exists. **If** `PAUSE_QUESTION` = `TESTS_LOOP` **or** `GATE_VERDICT` = FAIL → `GATE_LOG` = `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log` for `TESTS_LOOP`; `{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log` when `PAUSE_STEP` = 10; else `{OUTBOX}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.log`:
 
    ```bash
-   "{BKIT}" tests base --log="{GATE_LOG}" --file="{STATUS}" --workflow=build --out="{OUTBOX}/base-check.json"
+   "{BKIT}" tests base --log="{GATE_LOG}" --file="{STATUS}" --workflow=build --out="{OUTBOX}/base-check.json" --diagnose
    ```
 
    **If** `tests base` exits non-zero → **Failure Path**; every verdict, `unknown` included, exits 0.
 
+   The original red gate retains its routing after diagnostic success. Keep assertion, elapsed-bound, subprocess-timeout and lock-wait evidence. Cause remains unknown.
+
    Write the decision file `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md` with the file tool:
    - Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
    - One question per item, in item order, from `Q2` when the pause has a loop (`PAUSE_LOOP` set, or `TESTS_LOOP`), else from `Q1`:
@@ -653,7 +669,7 @@ A takeover task rewrites an earlier task's planned test that a later change cont
 
 ## Group Loop — Steps 7-9
 
-Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs the first group with an open task, writes its planned tests, records them red, then writes its code; Step 8 verifies that group's own diff, and Step 9 closes its gaps. Attempt budgets count per group (`--group`). Per-group files are named `{step}-{GROUP}-{ATTEMPT}.md`. When no group is left open → Step 10.
+Run Steps 7-9 for each open group: brief, red tests, code, verification, then fixes. Budgets use `--group`, files `{step}-{GROUP}-{ATTEMPT}.md`. No open group → Step 10.
 
 ---
 
@@ -708,7 +724,8 @@ Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs th
    - **If** exit 1 → the gaps stand and the run goes on; `tests green` lists each as `unproven`, and the owner answers them once, at Step 15 → step 7.
    - **Else** → **Failure Path**.
 7. **Subagent:** Invoke `/bkit-build-plan-tasks` using `Task` tool:
-   Context: You are a subagent in the Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from the brief `{BRIEF}`; append to the existing log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. The group's `TEST FIRST` tests are written and recorded red; make them pass without editing them.
+   Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Run `cd "{WORKTREE_PATH}"` and `pwd`. Use that directory throughout. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
+   With configured fallback, add Helper identity: `{HELPER_WHO}`.
    Read: `{BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when executing plan; do not revise plan), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md`.
@@ -772,7 +789,7 @@ Run § Pending takeovers first.
    "{BKIT}" steps finish --workflow=build --step=build-plan-verify --file="{STATUS}" --attempt-of=build-plan-verify:next --group={GROUP} --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-<attempt>.md" --number=8 --post --title="Plan Verify" --message="chore({FID}): plan-verify group {GROUP} attempt <attempt>"
    ```
    Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`, `fields.Loosened` as `VERIFY_LOOSENED`.
-6. Tick the satisfied tasks in the plan. A task that the test-first report lists as a gap stays open:
+6. Tick satisfied tasks. Keep test-first gaps open:
    ```bash
    "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
    ```
@@ -787,7 +804,7 @@ Run § Pending takeovers first.
      - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 8.
      - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
    - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
-8. Run the group gate on the files changed since the newest passing run of the gate or its fix run, from `GROUP_BASE` when there is none: the static checks and the unit tier for them. The whole unit tier and the integration tier run once, at Step 12. **If** `GROUP_BASE` is not held (a Decision Pause re-run or a resume) → re-derive it first:
+8. Run static and unit checks for changes since the newest passing group gate or fix, falling back to `GROUP_BASE`. Step 12 runs the whole unit and integration tiers once. **If** `GROUP_BASE` is not held → re-derive it:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
    ```
@@ -886,8 +903,9 @@ Run § Pending takeovers first.
    ```
    Hold `parentSha` as `GROUP_BASE`. **If** `GROUP_BASE` = null → **Failure Path**.
    **Subagent:** Invoke `/bkit-build-plan-gaps-remediate` using `Task` tool:
-   Context: You are a subagent in the Build phase. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Group gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP}-fix --attempt={VERIFY_ATTEMPT}`. **If** `VERIFY_VERDICT` = FAIL → add `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+   Context: Build phase. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Group gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP}-fix --attempt={VERIFY_ATTEMPT}`. **If** `VERIFY_VERDICT` = FAIL → add `Scope`: `fixable only`. Run `cd "{WORKTREE_PATH}"` and `pwd`. Use that directory throughout.
    Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
+   With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`.
 4. Finish. The command records the header's `Strategy`:
@@ -994,7 +1012,8 @@ This step checks the whole feature against the plan after the last group, and ag
        ```
        Hold `verdict` as `GATE_VERDICT`.
 10. **Subagent:** Invoke `/bkit-build-plan-gaps-remediate` using `Task` tool:
-    Context: You are a subagent in the Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Run `cd "{WORKTREE_PATH}"` and `pwd`. Use that directory throughout.
+    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
     Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
     Update: Source files.
     Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
diff --git a/.opencode/agents/bkit-build-plan-gaps-remediate.md b/.opencode/agents/bkit-build-plan-gaps-remediate.md
index 74221b1f0..d9c26fa2e 100644
--- a/.opencode/agents/bkit-build-plan-gaps-remediate.md
+++ b/.opencode/agents/bkit-build-plan-gaps-remediate.md
@@ -102,12 +102,14 @@ tools:
    - Append the gap's `DONE` or `BLOCKED` line before you take the next gap.
 8. **If** `package.json` declares a `bkit:generate` script → run `pnpm bkit:generate` once, after your last code edit. It rewrites the generated files and saved baselines from your code, so the caller commits them with it.
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
-9. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass. **If** Context names a group gate or a holistic gate → run that command after the fixes, and again after each further fix, until it exits 0:
+9. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass. **If** changed source exists and Context names a group gate or a holistic gate → run that command after each fix until it exits 0:
+   - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static-unit --who="{HELPER_WHO}"` instead.
+   - With no source change, return to the workflow for repeat gates.
    - **If** the group gate or the holistic gate exits 81 → another run holds the machine-wide tests lock: run the same command again. Count the wait as no gap and no reason to edit code.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
-   - The gate stops at its first failing stage, so treat each new failure that a later run shows as another gap of this round.
-   - Before you fix a failure, search for every other test and source file built on the same failing assumption.
-   - Fix those files in the same pass as the failure.
+   - Treat each later stage failure as another gap.
+   - Before fixing a failure, find every test and source sharing its assumption.
+   - Fix them together.
    - **If** the gate exits 0 → append `DONE — Group gate: exit 0 ({log path})` for a group gate, or `DONE — Holistic gate: exit 0 ({log path})` for a holistic gate.
    - **If** it cannot reach exit 0 → append `BLOCKED — Group gate: {reason}` for a group gate, or `BLOCKED — Holistic gate: {reason}` for a holistic gate.
    - Never end on `PASS` from targeted test runs alone.
@@ -116,7 +118,7 @@ tools:
 11. **If** the remediations are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing the `key` of any existing entry for the same item.
 12. Set `Fixed` via `Edit` = the count of `DONE — Gap` lines in **Create**, then set `Verdict` in **Create** with `Edit`:
     - `bkit steps finish` derives the attempt number, and records `Strategy` and the summed `Failures` on the step's row when the header holds them. Write no attempt number, timestamp, invocation id or model name into the log or the header.
-    - `PASS` = every in-scope gap has a `DONE` line across the logs, the local tests pass, when Context names a group gate or a holistic gate the log holds its `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0` line, no test passed only on a rerun, and no warning needs a follow-up.
+    - `PASS` = every in-scope gap is `DONE`, local tests pass, each supplied gate required after source changes has its `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0` line, and no flake or warning needs follow-up.
     - `FAIL` = `Strategy` is missing, **or** you cannot remediate, **or** any in-scope gap ends `BLOCKED` with no later `DONE`, **or** the log holds a `BLOCKED — bkit:generate` line, **or** the last local test run fails. A flake that still fails on its last run counts here.
     - `CONCERNS` = no `FAIL` condition holds, but a test passed only on a rerun with no code change (a flake), **or** a warning that does not block needs a follow-up.
 
diff --git a/.opencode/agents/bkit-build-plan-tasks.md b/.opencode/agents/bkit-build-plan-tasks.md
index 6d71bb68e..3c5d58601 100644
--- a/.opencode/agents/bkit-build-plan-tasks.md
+++ b/.opencode/agents/bkit-build-plan-tasks.md
@@ -118,6 +118,7 @@ tools:
 9. **If** `package.json` declares a `bkit:generate` script → run `pnpm bkit:generate` once, after your last code edit. It rewrites the generated files and saved baselines from your code, so the caller commits them with it.
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
 10. Run `bkit tests changed --fallback=bkit:gate:static`. Every local lint and typecheck must pass.
+    - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static --who="{HELPER_WHO}"` instead.
     - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
 11. **If** the tasks are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing the `key` of any existing entry for the same item.
 12. Set `Verdict` in **Create** with `Edit`:
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index eca9b8c12..d7454721e 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -108,6 +108,20 @@ $ARGUMENTS
 
 ---
 
+## Helper fallback accounting
+
+**If** the host provides a fallback budget:
+
+- Set fresh `HELPER_WHO` and `HELPER_INVOCATION`, configured `HELPER_BUDGET_MS` and private session `HELPER_SNAPSHOT`.
+- Before dispatch and during each helper wait, run:
+  ```bash
+  "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
+  ```
+  Expire at `remainingMs` zero, retaining retries. Unknown, held, running and ambiguous intervals consume budget.
+- At final verdict, end the wait and remove its snapshot.
+
+An unconfigured host keeps its wait mechanism.
+
 ## 🤖 Failure Path
 
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
@@ -154,11 +168,13 @@ $ARGUMENTS
 2. Check a red gate against the base commit, before the file exists. **If** `PAUSE_QUESTION` = `TESTS_LOOP` **or** `GATE_VERDICT` = FAIL → `GATE_LOG` = `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log` for `TESTS_LOOP`; `{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log` when `PAUSE_STEP` = 10; else `{OUTBOX}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.log`:
 
    ```bash
-   "{BKIT}" tests base --log="{GATE_LOG}" --file="{STATUS}" --workflow=build --out="{OUTBOX}/base-check.json"
+   "{BKIT}" tests base --log="{GATE_LOG}" --file="{STATUS}" --workflow=build --out="{OUTBOX}/base-check.json" --diagnose
    ```
 
    **If** `tests base` exits non-zero → **Failure Path**; every verdict, `unknown` included, exits 0.
 
+   The original red gate retains its routing after diagnostic success. Keep assertion, elapsed-bound, subprocess-timeout and lock-wait evidence. Cause remains unknown.
+
    Write the decision file `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md` with the file tool:
    - Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
    - One question per item, in item order, from `Q2` when the pause has a loop (`PAUSE_LOOP` set, or `TESTS_LOOP`), else from `Q1`:
@@ -657,7 +673,7 @@ A takeover task rewrites an earlier task's planned test that a later change cont
 
 ## Group Loop — Steps 7-9
 
-Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs the first group with an open task, writes its planned tests, records them red, then writes its code; Step 8 verifies that group's own diff, and Step 9 closes its gaps. Attempt budgets count per group (`--group`). Per-group files are named `{step}-{GROUP}-{ATTEMPT}.md`. When no group is left open → Step 10.
+Run Steps 7-9 for each open group: brief, red tests, code, verification, then fixes. Budgets use `--group`, files `{step}-{GROUP}-{ATTEMPT}.md`. No open group → Step 10.
 
 ---
 
@@ -712,7 +728,8 @@ Each task group gets its own pass of Steps 7-9, in group order. Step 7 briefs th
    - **If** exit 1 → the gaps stand and the run goes on; `tests green` lists each as `unproven`, and the owner answers them once, at Step 15 → step 7.
    - **Else** → **Failure Path**.
 7. **Subagent:** Invoke `/bkit-build-plan-tasks` using `subagent` tool:
-   Context: You are a subagent in the Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from the brief `{BRIEF}`; append to the existing log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. The group's `TEST FIRST` tests are written and recorded red; make them pass without editing them.
+   Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Run `cd "{WORKTREE_PATH}"` and `pwd`. Use that directory throughout. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
+   With configured fallback, add Helper identity: `{HELPER_WHO}`.
    Read: `{BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when executing plan; do not revise plan), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md`.
@@ -776,7 +793,7 @@ Run § Pending takeovers first.
    "{BKIT}" steps finish --workflow=build --step=build-plan-verify --file="{STATUS}" --attempt-of=build-plan-verify:next --group={GROUP} --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-<attempt>.md" --number=8 --post --title="Plan Verify" --message="chore({FID}): plan-verify group {GROUP} attempt <attempt>"
    ```
    Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`, `fields.Loosened` as `VERIFY_LOOSENED`.
-6. Tick the satisfied tasks in the plan. A task that the test-first report lists as a gap stays open:
+6. Tick satisfied tasks. Keep test-first gaps open:
    ```bash
    "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
    ```
@@ -791,7 +808,7 @@ Run § Pending takeovers first.
      - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 8.
      - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
    - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
-8. Run the group gate on the files changed since the newest passing run of the gate or its fix run, from `GROUP_BASE` when there is none: the static checks and the unit tier for them. The whole unit tier and the integration tier run once, at Step 12. **If** `GROUP_BASE` is not held (a Decision Pause re-run or a resume) → re-derive it first:
+8. Run static and unit checks for changes since the newest passing group gate or fix, falling back to `GROUP_BASE`. Step 12 runs the whole unit and integration tiers once. **If** `GROUP_BASE` is not held → re-derive it:
    ```bash
    "{BKIT}" status route --step=build-group-start --group={GROUP} --file="{STATUS}" --workflow=build
    ```
@@ -890,8 +907,9 @@ Run § Pending takeovers first.
    ```
    Hold `parentSha` as `GROUP_BASE`. **If** `GROUP_BASE` = null → **Failure Path**.
    **Subagent:** Invoke `/bkit-build-plan-gaps-remediate` using `subagent` tool:
-   Context: You are a subagent in the Build phase. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Group gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP}-fix --attempt={VERIFY_ATTEMPT}`. **If** `VERIFY_VERDICT` = FAIL → add `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+   Context: Build phase. Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Group gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since={GROUP_BASE} --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix --log="{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-group-gate-{GROUP}-fix --attempt={VERIFY_ATTEMPT}`. **If** `VERIFY_VERDICT` = FAIL → add `Scope`: `fixable only`. Run `cd "{WORKTREE_PATH}"` and `pwd`. Use that directory throughout.
    Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
+   With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`.
 4. Finish. The command records the header's `Strategy`:
@@ -998,7 +1016,8 @@ This step checks the whole feature against the plan after the last group, and ag
        ```
        Hold `verdict` as `GATE_VERDICT`.
 10. **Subagent:** Invoke `/bkit-build-plan-gaps-remediate` using `subagent` tool:
-    Context: You are a subagent in the Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. `Strategy`: `{STRATEGY}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Run `cd "{WORKTREE_PATH}"` and `pwd`. Use that directory throughout.
+    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
     Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
     Update: Source files.
     Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
diff --git a/DETAILS.md b/DETAILS.md
index e5ab6d05b..c042cfe63 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>265 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2065 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2067 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>382 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>246 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>63 symbols · 4 files"]
diff --git a/dist/commands/workflow/junit.js b/dist/commands/workflow/junit.js
index 1ed06e949..b020ba145 100644
--- a/dist/commands/workflow/junit.js
+++ b/dist/commands/workflow/junit.js
@@ -128,10 +128,13 @@ export function parseJunit(xml) {
 export function runTestFile(top, test, log) {
     const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-test-report-"));
     const report = path.join(dir, "junit.xml");
+    const statusFile = path.join(dir, "lock-status");
     const exitCode = runToLog([...scriptCommand(BKIT_TEST_FILE_SCRIPT), test], top, log, {
         [REPORT_ENV]: report,
+        [LOCK_STATUS_FILE_ENV]: statusFile,
     });
+    const lockStatus = readLockStatus(statusFile);
     const cases = fs.existsSync(report) ? parseJunit(fs.readFileSync(report, "utf-8")) : null;
     fs.rmSync(dir, { recursive: true, force: true });
-    return { exitCode, cases };
+    return { exitCode, cases, lockStatus };
 }
diff --git a/dist/commands/workflow/tests-base.js b/dist/commands/workflow/tests-base.js
index 140299570..fa7aa7bbb 100644
--- a/dist/commands/workflow/tests-base.js
+++ b/dist/commands/workflow/tests-base.js
@@ -17,7 +17,7 @@ import { readBkitConfig } from "../../shared/settings.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { withCleanup } from "../ci/ci.js";
 import { dropLandTree } from "../land.js";
-import { CommandError, EXIT, git, mainCheckoutRoot, runGh, runGit } from "../lib.js";
+import { classifyLockOutcome, CommandError, EXIT, git, mainCheckoutRoot, runGh, runGit, } from "../lib.js";
 import { reportFailures, runTestFile } from "./junit.js";
 import { latestRuntimeRow } from "./runtime.js";
 import { resolveOwnerRepo } from "./repo.js";
@@ -82,6 +82,59 @@ export function baseVerdict(cases) {
         ...counts,
     };
 }
+/** One comparison per resolved failed file, with a fresh evidence directory for each call. */
+function diagnoseFailures(top, log, failures) {
+    const diagnostic = { verdict: "unknown", cause: "unknown", files: [] };
+    if (failures === null || failures.length === 0)
+        return diagnostic;
+    const tracked = (git(top, ["ls-files", "-z"]) ?? "").split("\0").filter(Boolean);
+    const resolved = failures.map((c) => caseFile(c, tracked));
+    const files = [...new Set(resolved.filter((f) => f !== null))].filter((file) => {
+        if (!fs.statSync(path.join(top, file), { throwIfNoEntry: false })?.isFile())
+            return false;
+        const relative = path.relative(fs.realpathSync(top), fs.realpathSync(path.join(top, file)));
+        return relative !== ".." && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
+    });
+    if (files.length === 0)
+        return diagnostic;
+    fs.mkdirSync(path.dirname(log), { recursive: true });
+    const dir = fs.mkdtempSync(`${log}.diagnostic-`);
+    for (const [index, file] of files.entries()) {
+        const output = path.join(dir, `${index}.log`);
+        const ran = runTestFile(top, file, output);
+        const lock = classifyLockOutcome(ran.exitCode, ran.lockStatus);
+        const cases = ran.cases;
+        const verdict = lock !== "gate"
+            ? null
+            : cases === null || cases.length === 0
+                ? "unknown"
+                : cases.some((c) => c.state === "failure" || c.state === "error")
+                    ? "FAIL"
+                    : ran.exitCode === 0 &&
+                        cases.every((c) => c.state === "passed") &&
+                        failures.every((original, i) => resolved[i] !== file ||
+                            cases.some((c) => c.name === original.name && c.state === "passed"))
+                        ? "PASS"
+                        : "unknown";
+        diagnostic.files.push({
+            file,
+            verdict,
+            exitCode: ran.exitCode,
+            log: output,
+            cases,
+            ...(lock !== "gate" && ran.lockStatus !== null
+                ? { lockOutcome: ran.lockStatus.outcome }
+                : {}),
+        });
+    }
+    if (diagnostic.files.some((f) => f.verdict === "FAIL"))
+        diagnostic.verdict = "FAIL";
+    else if (resolved.every((f) => f !== null && files.includes(f)) &&
+        diagnostic.files.every((f) => f.verdict === "PASS"))
+        diagnostic.verdict = "PASS";
+    fs.writeFileSync(path.join(dir, "result.json"), JSON.stringify(diagnostic, null, 2) + "\n");
+    return diagnostic;
+}
 const str = (v) => (typeof v === "string" && v !== "" ? v : undefined);
 function readRows(file) {
     if (!fs.existsSync(file))
@@ -105,6 +158,11 @@ export const testsBaseVerb = {
         { name: "file", type: "string", help: "the run's status.jsonl" },
         { name: "workflow", type: "string", help: "the workflow whose runtime row sets `adopt`" },
         { name: "out", type: "string", help: "also write the output JSON to this path" },
+        {
+            name: "diagnose",
+            type: "boolean",
+            help: "also compare each resolvable failed file once in the unchanged checkout, retaining separate evidence",
+        },
     ],
     output: {
         verdict: "all / some / none / unknown",
@@ -117,6 +175,7 @@ export const testsBaseVerb = {
         undetermined: "of those, how many could not be checked",
         adopt: "true when the run has no worktrees (runtimeWorktrees false)",
         cases: "each failing case: {name, file, atBase: red / pass / absent / unknown}",
+        diagnostic: "optional separate failed-file comparison, with per-file logs and cases; cause stays unknown",
     },
     run: async (ctx) => {
         const log = str(ctx.flags.log);
@@ -133,8 +192,11 @@ export const testsBaseVerb = {
         const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
         const runtime = latestRuntimeRow(readRows(file), workflow);
         const adopt = runtime?.runtimeWorktrees === false;
+        const diagnostic = ctx.flags.diagnose === true
+            ? diagnoseFailures(top, log, fs.existsSync(`${log}.reports`) ? reportFailures(`${log}.reports`) : null)
+            : undefined;
         const finish = (r) => {
-            const output = { ...r, adopt };
+            const output = { ...r, adopt, ...(diagnostic === undefined ? {} : { diagnostic }) };
             if (out) {
                 fs.mkdirSync(path.dirname(out), { recursive: true });
                 fs.writeFileSync(out, `${JSON.stringify(output, null, 2)}\n`);
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 99d873c0a..a8517309d 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>265 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2065 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2067 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>382 symbols · 21 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>246 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>63 symbols · 4 files"]
@@ -300,7 +300,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>23 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests["tests<br/>143 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>14 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>16 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>10 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>90 symbols · 1 files"]
@@ -425,6 +425,7 @@ flowchart LR
   n_bkit_core_engine_commands_ci_push_gate -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_challenge -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_context -->|13| n_bkit_core_engine_commands_workflow_status
+  n_bkit_core_engine_commands_workflow_junit -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_run_facts -->|13| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_tasks -->|13| n_bkit_core_engine_commands_workflow_tests
@@ -437,10 +438,10 @@ flowchart LR
   n_bkit_core_engine_render_hosts -->|13| n_bkit_core_engine_render_models
   n_bkit_core_engine_commands_install_upgrade -->|12| n_bkit_core_engine_render_models
   n_bkit_core_engine_commands_setup_setup -->|12| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_junit -->|12| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_repo -->|12| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_challenge
   n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_ledgers
+  n_bkit_core_engine_commands_workflow_tests_base -->|12| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|12| n_bkit_core_engine_commands_workflow_branches
   n_bkit_core_engine_commands_workflow_workflows -->|12| n_bkit_core_engine_commands_land
   n_bkit_core_engine_commands_analysis -->|11| n_bkit_core_engine_ledgers_telemetry
@@ -483,7 +484,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_summary -->|9| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_tasks -->|9| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_tests_base -->|9| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tracker -->|9| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_tracker -->|9| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_install_modules_antigravity -->|9| n_bkit_core_engine_shared_package_roots
@@ -537,6 +537,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_summary -->|7| n_bkit_core_engine_commands_workflow_plans
+  n_bkit_core_engine_commands_workflow_tests_base -->|7| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_summary
   n_bkit_core_engine_commands_workflow_worktrees -->|7| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_install_modules_core -->|7| n_bkit_core_engine_install_template_copies
@@ -787,7 +788,7 @@ flowchart LR
   linkStyle 89 stroke:#59636e,stroke-width:6px
   linkStyle 90 stroke:#59636e,stroke-width:6px
   linkStyle 91 stroke:#59636e,stroke-width:6px
-  linkStyle 92 stroke:#59636eb3,stroke-width:3px
+  linkStyle 92 stroke:#59636e,stroke-width:6px
   linkStyle 93 stroke:#59636eb3,stroke-width:3px
   linkStyle 94 stroke:#59636eb3,stroke-width:3px
   linkStyle 95 stroke:#59636eb3,stroke-width:3px
@@ -933,6 +934,7 @@ flowchart LR
   linkStyle 235 stroke:#59636e80,stroke-width:2px
   linkStyle 236 stroke:#59636e80,stroke-width:2px
   linkStyle 237 stroke:#59636e80,stroke-width:2px
+  linkStyle 238 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
diff --git a/docs/data-schema.md b/docs/data-schema.md
index 84f000547..d64c52d38 100644
--- a/docs/data-schema.md
+++ b/docs/data-schema.md
@@ -44,6 +44,10 @@ flowchart LR
 
 ## Private outbox records
 
+Helper progress snapshots are private per-dispatch files marked `kind: bkit-helper-progress`. Schema 1 binds `who`, `checkout`, `invocation`, `budgetMs`, host and monotonic clock domain to the latest state and process identity. It stores `startedMs`, `nowMs`, `creditedWaitMs`, `chargedMs` and `remainingMs`. Initialize before dispatch, poll during host waits and remove after the helper ends. A fresh invocation starts fresh accounting. Unknown or ambiguous identity cannot earn waiting credit.
+
+Optional failed-file diagnosis adds `diagnostic` to the existing base-check output. It carries a comparison verdict, `cause: unknown` and unique file rows with their own logs, exit codes, parsed JUnit cases and optional lock outcome. Evidence directories are fresh per invocation and preserve earlier generations.
+
 The engine places the outbox under Git's common directory. Linked worktrees share it.
 
 <!-- prettier-ignore -->
diff --git a/docs/observability.md b/docs/observability.md
index ea227f317..d4553fc45 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -51,6 +51,10 @@ flowchart LR
 
 ## Correlation
 
+Helper observations correlate the exact gate name, checkout, invocation, process start and queue ticket. The private snapshot records charged elapsed time, continuously verified waiting time and remaining budget. A final report ends monitoring. Uncertain observations continue charging time.
+
+Failed-file diagnostics retain each original failed gate and report generation. Each optional unchanged-checkout comparison writes a new evidence directory with per-file logs, parsed assertions, exit codes and wrapper lock outcomes. Its cause remains unknown. An assertion containing timeout wording supplies no terminal-process evidence.
+
 A feature ID selects the log directory in `docs/plans/`. Within that directory, workflow and run number distinguish attempts. The CI evidence receipt records the GitHub repository, run ID, run attempt and head commit. Match all four before attributing a CI failure to a local run.
 
 ## Error tracking
diff --git a/docs/testing.md b/docs/testing.md
index 380699e23..c4da11431 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -63,6 +63,10 @@
 
 ## Test data
 
+Helper fallback tests use a controlled monotonic clock and isolated benign lock contention. Verified consecutive observations of the same waiting process and ticket exclude time. Running, held, ambiguous, missing or incomplete identities consume the budget. Existing deadline assertions retain their configured values.
+
+`bkit tests base --diagnose` compares each resolvable failed file once through the existing one-file runner in the unchanged checkout. The original gate stays red with its original reports and counts. Fresh diagnostic logs and case results supplement the base comparison. Passing in isolation leaves causation unknown. Terminal wrapper status establishes a lock wait, while assertion text alone establishes neither a subprocess timeout nor machine load as its cause.
+
 > **Project slot:** Fixtures, isolation and seed state.
 
 <!-- prettier-ignore -->
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index a0de4549b..96eda1902 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -1,10 +1,10 @@
 {
   "prompts": {
-    "ceiling": 77987,
+    "ceiling": 77978,
     "reason": "initial baseline for #1028"
   },
   "workflows": {
-    "ceiling": 57703,
+    "ceiling": 57687,
     "reason": "initial baseline for #1028"
   }
 }
