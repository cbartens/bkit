diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
index 62ca17bae..ff3ffcba8 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
@@ -108,8 +108,8 @@ tools:
 9. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass. **If** changed source exists and Context names a group gate or a holistic gate → run that command after each fix until it exits 0:
    - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static-unit --who="{HELPER_WHO}"` instead.
    - With no source change, return to the workflow for repeat gates.
-   - **If** the group gate or the holistic gate exits 81 → another run holds the machine-wide tests lock: run the same command again. Count the wait as no gap and no reason to edit code.
-   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
+   - **If** the group gate or the holistic gate exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the same command again. Count the wait as no gap and no reason to edit code.
+   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - Treat each later stage failure as another gap.
    - Before fixing a failure, find every test and source sharing its assumption.
    - Fix them together.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
index 795db7819..df04622e6 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
@@ -121,7 +121,7 @@ tools:
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
 10. Run `bkit tests changed --fallback=bkit:gate:static`. Every local lint and typecheck must pass.
     - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static --who="{HELPER_WHO}"` instead.
-    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
+    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
 11. **If** the tasks are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 12. Set `Verdict` in **Create** with `Edit`:
     - `bkit steps finish` derives the attempt number, and records `Strategy` and the summed `Failures` on the step's row when the header holds them. Write no attempt number, timestamp, invocation id or model name into the log or the header.
diff --git a/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md b/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
index a943073d9..8ce0b0d98 100644
--- a/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
+++ b/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
@@ -89,7 +89,7 @@ tools:
    - Task-runner / build config → merge both sides' task definitions.
    - Ordered database migrations → resequence them so each new file sorts after every migration already applied upstream.
 8. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
-   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
+   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
 9. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
 10. **If** the remediations are verified (the tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
diff --git a/.agents/plugins/bkit/agents/bkit-debug-failure-soak.md b/.agents/plugins/bkit/agents/bkit-debug-failure-soak.md
index 798d86dc2..bb51afd50 100644
--- a/.agents/plugins/bkit/agents/bkit-debug-failure-soak.md
+++ b/.agents/plugins/bkit/agents/bkit-debug-failure-soak.md
@@ -96,7 +96,7 @@ tools:
 6. **If** this iteration applied a fix:
    - Verify that `git grep --untracked -F '[DEBUG-OBSERVE]'` over the source returns nothing.
    - Run `bkit tests changed --fallback=bkit:gate:static-unit`, and record pass or fail in the log entry.
-   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
+   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
 7. Log the step: append the entry at EOF with Bash `echo {log entry} >> {output}`.
    - **If** the entry spans several lines → append it with a heredoc instead.
    - On success → `DONE — {instrument|fix}: {what} — {evidence / expected effect}`.
diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 7ac820da8..79ffd3a2c 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -686,6 +686,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **If** exit 3 → the repo declares no `bkit:test:file` script; test-first is not enforced → step 7.
    - **If** exit 1 **and** `WRITE_RETRIED` is not held for `GROUP` → a planned test passes, is absent from its report, fails lint or is missing: `WRITE_RETRIED` = `GROUP`, `RED_REPORT` = `docs/plans/{YYYYMM}/logs/{FID}/build-tests-red-{GROUP}-{RED_ATTEMPT}.md` → step 3.
    - **If** exit 1 → the gaps stand and the run goes on; `tests green` lists each as `unproven`, and the owner answers them once, at Step 15 → step 7.
+   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 7. **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-build-plan-tasks.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):
    Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls). Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
@@ -737,6 +738,7 @@ Run § Pending takeovers first.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --group={GROUP} --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
    ```
+   **If** exit 81 → end turn, re-run this block.
    **If** exit >= 2 → **Failure Path**.
 3. Cut the group's own diff, from the commit it started at:
    ```bash
@@ -859,6 +861,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
       ```
    4. Route — first match wins:
       - **If** exit 0, 1 or 3 → re-run Step 8: the next verify round judges the restored diff, and a test the restore left unproven waits for Step 15 like any other.
+      - **If** exit 81 → end turn, re-run this block.
       - **Else** → **Failure Path**.
 3. **If** `GROUP_BASE` is not held (a Decision Pause re-run or a resume) → re-derive it first:
    ```bash
@@ -1218,6 +1221,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
+   **If** exit 81 → end turn, re-run this block.
    **If** exit >= 2 → **Failure Path**. Hold `unproven` as `UNPROVEN_TESTS`.
    Route:
    - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index a97680256..899f9fcb4 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -687,6 +687,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **If** exit 3 → the repo declares no `bkit:test:file` script; test-first is not enforced → step 7.
    - **If** exit 1 **and** `WRITE_RETRIED` is not held for `GROUP` → a planned test passes, is absent from its report, fails lint or is missing: `WRITE_RETRIED` = `GROUP`, `RED_REPORT` = `docs/plans/{YYYYMM}/logs/{FID}/build-tests-red-{GROUP}-{RED_ATTEMPT}.md` → step 3.
    - **If** exit 1 → the gaps stand and the run goes on; `tests green` lists each as `unproven`, and the owner answers them once, at Step 15 → step 7.
+   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 7. **Subagent:** Invoke `@bkit-build-plan-tasks` using `spawn_agent` tool (`fork_turns: "none"`):
    Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
@@ -738,6 +739,7 @@ Run § Pending takeovers first.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --group={GROUP} --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
    ```
+   **If** exit 81 → end turn, re-run this block.
    **If** exit >= 2 → **Failure Path**.
 3. Cut the group's own diff, from the commit it started at:
    ```bash
@@ -860,6 +862,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
       ```
    4. Route — first match wins:
       - **If** exit 0, 1 or 3 → re-run Step 8: the next verify round judges the restored diff, and a test the restore left unproven waits for Step 15 like any other.
+      - **If** exit 81 → end turn, re-run this block.
       - **Else** → **Failure Path**.
 3. **If** `GROUP_BASE` is not held (a Decision Pause re-run or a resume) → re-derive it first:
    ```bash
@@ -1219,6 +1222,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
+   **If** exit 81 → end turn, re-run this block.
    **If** exit >= 2 → **Failure Path**. Hold `unproven` as `UNPROVEN_TESTS`.
    Route:
    - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
diff --git a/.bkit/cli.md b/.bkit/cli.md
index 88d96a364..9c1060ad0 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -22,7 +22,7 @@ Mechanical step work runs as `bkit <noun> <verb> --flag=value` (also `--flag val
 | stdout | one output object as text: `key: value` lines, nested keys indented two spaces under their parent, a list of flat rows as a markdown table; a string that would read as another type (`"null"`, `"5"`) is quoted. `--json` prints the same object as one JSON line for scripts. Keys camelCase, matching `status.jsonl` (`parentSha`, `group`). A verb's `textOmit` keys (the written ledger `row`, a `clamp` record) appear under `--json` only. |
 | stderr | Human log lines, tagged `[bkit-<noun>]`. |
 | Flags | kebab-case; same name for the same thing everywhere: `--workflow --step --fid --month --group --attempt --verdict --artifact` (repeatable). |
-| Exit `0` / `1` / `2` | ok / the answer is no (gate failed, max attempts) / usage error or missing dependency. A held workflow lock is exit 8 of `locks acquire` / `workflows start`; a held tests lock is the exit 81 wait. |
+| Exit `0` / `1` / `2` | ok / the answer is no (gate failed, max attempts) / usage error or missing dependency. A held workflow lock is exit 8 of `locks acquire` / `workflows start`; a held tests lock or a load wait that ran out is the exit 81 wait. |
 | Exit `3`-`79` | Command-specific; listed in that verb's `--help`. |
 | Exit `80` / `81` / `82` | Do it via MCP (`runtimeGithubCli=false`) / hand the wait back to the agent turn loop / needs a human. |
 | Month | `YYYYMM` in UTC. |
@@ -400,8 +400,8 @@ Run the deepest declared local gate, or one test file to record a red and audit
 | `jump` | by hand | **`--run`** `--checkout` | Move the waiting run named <run> to the front of the tests line; the holder keeps the lock. Every use needs the human's approval, so ask them to approve it; exit 0 moved, 1 no single run matched, 3 the lock script failed. |
 | `progress` | by hand | **`--who`** **`--checkout`** **`--invocation`** **`--budget-ms`** **`--snapshot`** | Observe one helper and charge its fallback budget, excluding only continuously verified tests-lock waits. |
 | `run` | by hand | `--who` **`--gate`** **`--log`** `--tail` `--lock-wait-s` `--artifact` `--fid` `--step` `--attempt` `--file` `--workflow` `--changed-since` `--since-pass-of` `--ci-run` `--ci-url` | Run the first declared --gate, or with --changed-since only the files changed since that commit, writing exclusive execution output before admission and with --file binding localEvidence onto the test-run row before publishing compatibility views; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held or machine load stayed at or above its limit (read from the lock status file, never from the exit code alone). |
-| `red` | workflow | **`--file`** **`--workflow`** **`--group`** **`--plan`** **`--log`** `--writer-log` | Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 2 no unconsumed build-plan-tests row for the group in an active run, 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run. |
-| `green` | workflow | **`--file`** **`--workflow`** `--group` **`--plan`** **`--log`** | Audit a plan's test-first evidence (each TEST FIRST test red at its group's tests step, by the build-tests-red row, or accepted there as passing before any task code; the named test passing now); a taken-over test is listed under takenOver with its diff since the earlier task's red, never as a gap or unproven; exit 0 no gaps, 1 gaps or a plan with no task markers. |
+| `red` | workflow | **`--file`** **`--workflow`** **`--group`** **`--plan`** **`--log`** `--writer-log` | Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 2 no unconsumed build-plan-tests row for the group in an active run, 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run, 81 tests lock held or machine load stayed at or above its limit (nothing written). |
+| `green` | workflow | **`--file`** **`--workflow`** `--group` **`--plan`** **`--log`** | Audit a plan's test-first evidence (each TEST FIRST test red at its group's tests step, by the build-tests-red row, or accepted there as passing before any task code; the named test passing now); a taken-over test is listed under takenOver with its diff since the earlier task's red, never as a gap or unproven; exit 0 no gaps, 1 gaps or a plan with no task markers, 4 a script could not run, 81 tests lock held or machine load stayed at or above its limit (nothing written). |
 | `plan-check` | by hand | **`--plan`** `--existence` **`--log`** `--ledger-rows` `--no-packing` | Check a plan's group and task blocks: the block format, DONE WHEN and TEST FIRST on every task, DEPENDS ON order, the caps from package.json `bkit.workflows.tasks` (defaults: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task), a Reuse Inventory NEW row per CREATE file, a Supersession Inventory row per DELETE, a `Task` on every Derived Test Matrix row and a row per test-bearing task, and that each READ / UPDATE / DELETE file and symbol exists; lists each later task's TEST FIRST test an earlier task also names under takeovers, reported only; exit 0 no problems, 1 refused. |
 
 ### `workflows`
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index eea1b4851..f45be5e02 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -22,7 +22,7 @@ Mechanical step work runs as `bkit <noun> <verb> --flag=value` (also `--flag val
 | stdout | one output object as text: `key: value` lines, nested keys indented two spaces under their parent, a list of flat rows as a markdown table; a string that would read as another type (`"null"`, `"5"`) is quoted. `--json` prints the same object as one JSON line for scripts. Keys camelCase, matching `status.jsonl` (`parentSha`, `group`). A verb's `textOmit` keys (the written ledger `row`, a `clamp` record) appear under `--json` only. |
 | stderr | Human log lines, tagged `[bkit-<noun>]`. |
 | Flags | kebab-case; same name for the same thing everywhere: `--workflow --step --fid --month --group --attempt --verdict --artifact` (repeatable). |
-| Exit `0` / `1` / `2` | ok / the answer is no (gate failed, max attempts) / usage error or missing dependency. A held workflow lock is exit 8 of `locks acquire` / `workflows start`; a held tests lock is the exit 81 wait. |
+| Exit `0` / `1` / `2` | ok / the answer is no (gate failed, max attempts) / usage error or missing dependency. A held workflow lock is exit 8 of `locks acquire` / `workflows start`; a held tests lock or a load wait that ran out is the exit 81 wait. |
 | Exit `3`-`79` | Command-specific; listed in that verb's `--help`. |
 | Exit `80` / `81` / `82` | Do it via MCP (`runtimeGithubCli=false`) / hand the wait back to the agent turn loop / needs a human. |
 | Month | `YYYYMM` in UTC. |
@@ -400,8 +400,8 @@ Run the deepest declared local gate, or one test file to record a red and audit
 | `jump` | by hand | **`--run`** `--checkout` | Move the waiting run named <run> to the front of the tests line; the holder keeps the lock. Every use needs the human's approval, so ask them to approve it; exit 0 moved, 1 no single run matched, 3 the lock script failed. |
 | `progress` | by hand | **`--who`** **`--checkout`** **`--invocation`** **`--budget-ms`** **`--snapshot`** | Observe one helper and charge its fallback budget, excluding only continuously verified tests-lock waits. |
 | `run` | by hand | `--who` **`--gate`** **`--log`** `--tail` `--lock-wait-s` `--artifact` `--fid` `--step` `--attempt` `--file` `--workflow` `--changed-since` `--since-pass-of` `--ci-run` `--ci-url` | Run the first declared --gate, or with --changed-since only the files changed since that commit, writing exclusive execution output before admission and with --file binding localEvidence onto the test-run row before publishing compatibility views; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held or machine load stayed at or above its limit (read from the lock status file, never from the exit code alone). |
-| `red` | workflow | **`--file`** **`--workflow`** **`--group`** **`--plan`** **`--log`** `--writer-log` | Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 2 no unconsumed build-plan-tests row for the group in an active run, 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run. |
-| `green` | workflow | **`--file`** **`--workflow`** `--group` **`--plan`** **`--log`** | Audit a plan's test-first evidence (each TEST FIRST test red at its group's tests step, by the build-tests-red row, or accepted there as passing before any task code; the named test passing now); a taken-over test is listed under takenOver with its diff since the earlier task's red, never as a gap or unproven; exit 0 no gaps, 1 gaps or a plan with no task markers. |
+| `red` | workflow | **`--file`** **`--workflow`** **`--group`** **`--plan`** **`--log`** `--writer-log` | Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 2 no unconsumed build-plan-tests row for the group in an active run, 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run, 81 tests lock held or machine load stayed at or above its limit (nothing written). |
+| `green` | workflow | **`--file`** **`--workflow`** `--group` **`--plan`** **`--log`** | Audit a plan's test-first evidence (each TEST FIRST test red at its group's tests step, by the build-tests-red row, or accepted there as passing before any task code; the named test passing now); a taken-over test is listed under takenOver with its diff since the earlier task's red, never as a gap or unproven; exit 0 no gaps, 1 gaps or a plan with no task markers, 4 a script could not run, 81 tests lock held or machine load stayed at or above its limit (nothing written). |
 | `plan-check` | by hand | **`--plan`** `--existence` **`--log`** `--ledger-rows` `--no-packing` | Check a plan's group and task blocks: the block format, DONE WHEN and TEST FIRST on every task, DEPENDS ON order, the caps from package.json `bkit.workflows.tasks` (defaults: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task), a Reuse Inventory NEW row per CREATE file, a Supersession Inventory row per DELETE, a `Task` on every Derived Test Matrix row and a row per test-bearing task, and that each READ / UPDATE / DELETE file and symbol exists; lists each later task's TEST FIRST test an earlier task also names under takeovers, reported only; exit 0 no problems, 1 refused. |
 
 ### `workflows`
diff --git a/.bkit/core/.bkit/templates.md b/.bkit/core/.bkit/templates.md
index 9648e4ade..8f9c6d6c2 100644
--- a/.bkit/core/.bkit/templates.md
+++ b/.bkit/core/.bkit/templates.md
@@ -1086,5 +1086,5 @@ cp .bkit/templates/scripts/ci/bkit-machine-lock.sh .bkit/templates/scripts/ci/bk
   - `bkit tests jump <run>` asks the template's copy of the script (`jump --lock tests`) to move one waiting run to the front of the `tests` line by writing a `<ms>.jump` marker in `tests.queue/`; it exits 3 when the script cannot read the queue or write the marker. The holder keeps the lock, the newest jump goes first, and the marker goes when that run takes the lock or no waiting run matches it. `--checkout <path>` picks one when several runs share the name. Every use needs the human's approval (a host `ask`; denied on Codex, which cannot ask), so an agent cannot approve its own jump.
   - `bkit upgrade` replaces an unedited copy of `scripts/ci/bkit-machine-lock.sh` from a shipped release with the current template. It leaves an edited copy alone and warns to merge the template by hand when the copy has no queue, never names `LOCAL_STACK_LOCK_STATUS_FILE` or has no `LOCAL_STACK_LOCK_HOLD_S` hold limit; until merged, a wait that gives up reads as a gate failure (exit 1) instead of exit 81, and a hung run holds the lock until someone stops it. Beside such a lock copy it writes a missing `scripts/ci/bkit-test-awake.mjs` from the template and replaces an unedited shipped copy; it leaves an edited copy without `--hold-s` alone and warns to merge the template by hand, and until then every `run` that holds the tests lock is refused with exit 73.
 - `CI=true` / `CI=1` makes every lock a no-op.
-- `bkit tests run` and `bkit tests changed` pass `--lock-wait-s`, their run name and a fresh `LOCAL_STACK_LOCK_STATUS_FILE` to a wrapped gate; exit 75 with `lock=tests` and `outcome=gave-up` in that file maps to 81 with `lockHolder` from `holder=`, and exit 73 with `outcome=refused` or exit 124 with `outcome=held-too-long` maps to 4 (could not run: a `test-run` row with a null verdict, never `FAIL`). Without that file, a 75, 73 or 124 is a gate failure (exit 1). A lock wait writes no `test-run` status row. Light runs (`red`, `green`, `bkit:test:file`) take no tests lock. Nested wraps reuse their live parent's tests lock. See `.bkit/workflows.md` § Test and release mechanics for host wait budgets.
+- `bkit tests run` and `bkit tests changed` pass `--lock-wait-s`, their run name and a fresh `LOCAL_STACK_LOCK_STATUS_FILE` to a wrapped gate; exit 75 with `lock=tests` and `outcome=gave-up` or the engine's `outcome=load-high` in that file maps to 81 with `lockHolder` from `holder=`, and exit 73 with `outcome=refused` or exit 124 with `outcome=held-too-long` maps to 4 (could not run: a `test-run` row with a null verdict, never `FAIL`). Without that file, a 75, 73 or 124 is a gate failure (exit 1). A lock or load wait writes no `test-run` status row. Light runs (`red`, `green`, `bkit:test:file`) take no tests lock, but wait for the machine's 1-minute load to fall below its limit. Nested wraps reuse their live parent's tests lock. See `.bkit/workflows.md` § Test and release mechanics for host wait budgets.
 - Fix hints and docs name the locked scripts, never the raw command (`supabase db reset`, `docker compose down`), because the raw command skips the lock. See `.agents/rules.md` § Shared local stack.
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 74fd070fb..921e0d5f4 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -110,7 +110,7 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 **Rationale for the workflow files** (kept here, not in them, per `.bkit/authoring.md` § Prompts and Workflows):
 
 - **Recovery precedes failure routing:** All six workflows allow one permitted host-approved retry for a sandbox denial, or one corrected retry for an agent-authored, read-only inspection helper's logic error. Helper recovery requires both operations to read existing inputs and print to stdout, with the same inputs and intended read on retry. Verified exit status and complete output resume the interrupted sub-step without failure bookkeeping. Rewriting a helper or changing tools does not reset its retry limit. Writes, other side effects, uncertain effects, repository code, bkit commands, tests and gates keep their explicit recovery or failure routes. Pending sandbox approval pauses the operation; denied or unavailable approval retains its failure route.
-- **Tests-lock wait:** `bkit tests run` and `bkit branches push` exit 81 when the machine-wide tests lock stays held past the host's wait budget (`--lock-wait-s` for `tests run`; `BKIT_LOCK_WAIT_S` for both commands). Design, plan, build, debug and ship end the turn and re-run every test or push block on 81, and a subagent handed a group gate command runs the same command again. A holder that keeps the lock too long is stopped by the lock script at its hold limit (§ Tests lock).
+- **Tests-lock wait:** `bkit tests run`, `bkit tests red`, `bkit tests green` and `bkit branches push` exit 81 when the machine-wide tests lock stays held or the machine's 1-minute load stays at or above its limit past the host's wait budget (`--lock-wait-s` for `tests run`; `BKIT_LOCK_WAIT_S` for every command). Design, plan, build, debug and ship end the turn and re-run every test (`tests run`, `tests red`, `tests green`) or push block on 81, and a subagent handed a group gate command runs the same command again. A holder that keeps the lock too long is stopped by the lock script at its hold limit (§ Tests lock).
 
 - **`bkit branches push` leases a personal branch:** Step 2's rebase onto `origin/dev` rewrites SHAs, so a plain push is non-fast-forward. `--mode=feature` / `--mode=abort` push with `--force-with-lease`. `dev` / `main` push plain and are never forced. Each call makes exactly one `git push`. This mirrors `rules.md` § Force push.
 - **`BKIT_VER` reads `pinnedVersion`, not `version`:** the fallback is `[ -z … ] &&`, not a piped one. A pipeline's status is the last command's, so a `| tr … || echo` fallback never fires when the grep fails.
@@ -1257,6 +1257,7 @@ Wrap each test-running `bkit:gate:*` script with the adopted machine lock (`.bki
 - The lock script's `run` writes the status file when it exits 75 (the wait gave up), 73 (the lock could not be taken) or 124 (the hold limit stopped the gate): `lock=<name>`, `outcome=gave-up`, `outcome=refused` or `outcome=held-too-long`, and `holder=<who and checkout>`. It writes `held-too-long` only when its supervisor reports the stop; a gate's own exit 124 writes no file. A nested wrapper never writes it. The outcome comes from the exit code and this file, never from the lines the script prints.
 - Exit 75 with `lock=tests` and `outcome=gave-up` becomes exit 81 with `lockHolder` from `holder=`. Exit 73 with `lock=tests` and `outcome=refused`, or exit 124 with `lock=tests` and `outcome=held-too-long`, becomes exit 4: the gate could not run or finish, its `test-run` row has a null verdict, never `FAIL`, and no fix round starts. A lock wait writes no `test-run` status row. Any other result is a gate failure (exit 1): exit 75, 73 or 124 with no file, an empty file or a file for another lock. A raw gate caller sees exit 75 and the printed holder line.
 - Light runs (`bkit tests red`, `green` and `bkit:test:file`) take no tests lock. Nested wraps reuse the live parent's tests lock. `CI=true` / `CI=1` bypasses locking.
+- **Machine load limit:** Before starting any gate, `bkit:lint:file` or `bkit:test:file` command, the engine checks the machine's 1-minute load against `bkit.workflows.maxLoadPerCore × os.availableParallelism()` (`package.json`, seeded default `1`; `0` turns the check off; invalid values fall back to `1`). While the load is at or above the limit, the runner polls every 5 seconds and logs a waiting note once a minute, sharing the host wait budget (`--lock-wait-s`, else `LOCAL_STACK_LOCK_WAIT_S`, else `BKIT_LOCK_WAIT_S`, else 60 s) with the tests-lock wait that follows. When the budget runs out, nothing starts: the runner writes the give-up line to its log and `outcome=load-high` with `holder=1-minute load …` to the tests-lock status file, and exits 75, which maps to exit 81 (`lockHolder` holds the load reading; `bkit tests base` gives verdict `unknown` with `not run: {holder}`, and `--diagnose` gives that file a null verdict). Runs off the `LOCAL` runtime (CI and cloud sessions), landing gates (`checkLanding`, `gateMerged`) and nested calls carrying `BKIT_LOAD_CHECKED=1` (set by every test verb on the command it starts) skip the check.
 - `BKIT_TEST_SLOTS` sets the number of tests slots. The default is 2 slots on 8 or more cores for a local run, else 1; every other runtime defaults to 1 slot. A run is not local when `BKIT_RUNTIME` is set to anything but `LOCAL`; with it unset, when `.bkit/.runtime-cursor` exists in the main checkout or `CLAUDE_CODE_REMOTE` is truthy. An invalid value falls back to that default. Set it per machine, never per repo. The value is per process: set it in every place runs start from (the shell profile and each host's user-level settings) or nowhere, because runs that read different values can hold `tests` slots at once. The lock exports `BKIT_TEST_WORKERS`, which follows the chosen slot count, for the consumer to pass to its runner.
 - The CLI wait defaults to `BKIT_LOCK_WAIT_S`, else 60 seconds; `--lock-wait-s=0` tries once. Claude Code ships `BKIT_LOCK_WAIT_S=1200`; other hosts use the shorter wait and re-run on exit 81 (`.bkit/providers.md` § Long-running shell commands).
 - The script defaults to 60 seconds without a TTY when no wait is set. Waiting notes name the holders and their checkouts' earlier run times.
diff --git a/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts b/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts
index b0e73eaa3..0c399c3b7 100644
--- a/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts
+++ b/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts
@@ -92,6 +92,18 @@ function expectWaitRoute(route: string, site: string): void {
   ).toBe(true);
 }
 
+function expectExit81Route(route: string, site: string): void {
+  const wait = route.split("\n").find((line) => /exit\s+`?81\b/i.test(line));
+  expect(wait, site).toBeDefined();
+  expect(wait, site).toMatch(/end (?:the )?turn/i);
+  expect(wait, site).toMatch(/re-run (?:this |the )?block/i);
+  const waitIdx = route.indexOf(wait ?? "");
+  const otherwise = route.indexOf("**Else**");
+  expect(otherwise < 0 || waitIdx < otherwise, `${site}: wait precedes Else`).toBe(true);
+  const failure = route.indexOf("**Failure Path**");
+  expect(failure < 0 || waitIdx < failure, `${site}: wait precedes Failure Path`).toBe(true);
+}
+
 /** Canonical files that contain a banned pattern without an exemption for it. */
 function unexemptedHits(pattern: string): string[] {
   return canonicalFiles()
@@ -397,6 +409,21 @@ describe("bkit-local-gate-audit (#437)", () => {
     );
   });
 
+  it("bkit-local-gate-audit (#437) every tests red and tests green call site routes exit 81 to a re-run of its block", () => {
+    const all = canonicalFiles().filter(({ rel }) => rel.startsWith(".bkit/core/workflows/"));
+    const sites = all.flatMap(({ rel, body }) =>
+      commandRoutes(body, /\btests (?:red|green)\b/).map((r) => ({ rel, ...r })),
+    );
+    expect(sites).toHaveLength(4);
+    for (const { rel, block, route } of sites) {
+      const cmd = block
+        .trim()
+        .split("\n")
+        .find((line) => /\btests (?:red|green)\b/.test(line));
+      expectExit81Route(route, `${rel}: ${cmd}`);
+    }
+  });
+
   it("every branches push call site routes exit 81 to a re-run of its block", () => {
     const pushProbes = [
       { workflow: "bkit-design.md", sites: 0 },
diff --git a/.bkit/core/engine/commands/workflow/junit.ts b/.bkit/core/engine/commands/workflow/junit.ts
index 8b40678e3..7968c9271 100644
--- a/.bkit/core/engine/commands/workflow/junit.ts
+++ b/.bkit/core/engine/commands/workflow/junit.ts
@@ -607,11 +607,15 @@ export function parseJunit(xml: string): JunitCase[] {
   return cases;
 }
 
-/** Run one test file through `bkit:test:file`; the report is read and removed. */
+/**
+ * Run one test file through `bkit:test:file`; the report is read and removed. Waits for the
+ * machine's 1-minute load to fall below the configured limit before starting the command.
+ */
 export function runTestFile(
   top: string,
   test: string,
   log: string,
+  opts: { base?: NodeJS.ProcessEnv; note?: (line: string) => void } = {},
 ): {
   command: string[];
   exitCode: number;
@@ -622,10 +626,31 @@ export function runTestFile(
   const report = path.join(dir, "junit.xml");
   const statusFile = path.join(dir, "lock-status");
   const command = [...scriptCommand(BKIT_TEST_FILE_SCRIPT), test];
-  const exitCode = runToLog(command, top, log, {
-    [REPORT_ENV]: report,
-    [LOCK_STATUS_FILE_ENV]: statusFile,
-  });
+  const effective = { ...(opts.base ?? process.env) };
+  const room = waitForRoom({ cwd: top, env: effective, note: opts.note });
+  let exitCode: number;
+  if (!room.ok) {
+    const line = `${room.message} — not started\n`;
+    fs.mkdirSync(path.dirname(log), { recursive: true });
+    fs.writeFileSync(log, line, "utf-8");
+    writeLockStatus(statusFile, {
+      lock: "tests",
+      outcome: "load-high",
+      holder: room.message!,
+    });
+    exitCode = 75;
+  } else {
+    const nextEnv: Record<string, string> = {
+      [REPORT_ENV]: report,
+      [LOCK_STATUS_FILE_ENV]: statusFile,
+      [BKIT_LOAD_CHECKED]: "1",
+    };
+    if (room.waitedS > 0) {
+      const budgetS = resolveLoadBudgetS(effective);
+      nextEnv.LOCAL_STACK_LOCK_WAIT_S = String(Math.max(0, budgetS - room.waitedS));
+    }
+    exitCode = runToLog(command, top, log, nextEnv, opts.base);
+  }
   const lockStatus = readLockStatus(statusFile);
   const cases = fs.existsSync(report) ? parseJunit(fs.readFileSync(report, "utf-8")) : null;
   fs.rmSync(dir, { recursive: true, force: true });
diff --git a/.bkit/core/engine/commands/workflow/tests-base.test.ts b/.bkit/core/engine/commands/workflow/tests-base.test.ts
index f24371d89..1112564bd 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.test.ts
@@ -762,3 +762,140 @@ describe("tests base — --out under a linked folder", () => {
     expect(atRoot.err).toMatch(/refusing to/);
   });
 });
+
+describe("tests base — load limit", () => {
+  async function loadLimitFixture() {
+    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-base-load-")));
+    tempDirs.push(root);
+    const cwd = path.join(root, "repo");
+    const bin = path.join(root, "bin");
+    const markerFile = path.join(root, "test-file-ran");
+    fs.mkdirSync(path.join(cwd, "tests"), { recursive: true });
+    fs.mkdirSync(bin, { recursive: true });
+    fs.writeFileSync(path.join(cwd, "tests", "a.test.ts"), "// test\n");
+    fs.writeFileSync(
+      path.join(cwd, "package.json"),
+      JSON.stringify({
+        scripts: { "bkit:gate:static-unit": "true", "bkit:test:file": "true" },
+        bkit: { workflows: { maxLoadPerCore: 0.000001 } },
+      }),
+    );
+    fs.writeFileSync(
+      path.join(bin, PACKAGE_RUNNER),
+      [
+        "#!/usr/bin/env node",
+        'const fs = require("node:fs"), path = require("node:path");',
+        'if (process.argv[2] === "install") process.exit(0);',
+        'if (process.argv[2] === "bkit:gate:static-unit") {',
+        '  fs.writeFileSync(path.join(process.env.BKIT_TEST_REPORT_DIR, "r.xml"), \'<testsuite><testcase file="tests/a.test.ts" classname="S" name="c"><failure message="f"/></testcase></testsuite>\');',
+        "  process.exit(1);",
+        "}",
+        'if (process.argv[2] === "bkit:test:file") {',
+        '  fs.writeFileSync(process.env.UNIT_FILE_MARKER, "ran\\n");',
+        '  fs.writeFileSync(process.env.BKIT_TEST_REPORT, \'<testsuite><testcase file="tests/a.test.ts" classname="S" name="c"/></testsuite>\');',
+        "  process.exit(0);",
+        "}",
+        "process.exit(1);",
+      ].join("\n"),
+      { mode: 0o755 },
+    );
+
+    const gitArgs = ["-c", "user.email=t@t", "-c", "user.name=t", "-c", "commit.gpgsign=false"];
+    expect(spawnSync("git", [...gitArgs, "init", "-q", "-b", "feat"], { cwd }).status).toBe(0);
+    expect(spawnSync("git", [...gitArgs, "add", "-A"], { cwd }).status).toBe(0);
+    expect(spawnSync("git", [...gitArgs, "commit", "-q", "-m", "base"], { cwd }).status).toBe(0);
+    const head = spawnSync("git", ["rev-parse", "HEAD"], { cwd, encoding: "utf-8" }).stdout.trim();
+    expect(spawnSync("git", ["update-ref", "refs/remotes/origin/dev", head], { cwd }).status).toBe(
+      0,
+    );
+
+    const status = path.join(root, "status.jsonl");
+    const log = path.join(root, "gate.log");
+    fs.writeFileSync(
+      status,
+      `${[
+        JSON.stringify({
+          type: "runtime-resolved",
+          workflow: "build",
+          at: "2026-11-09T00:00:00Z",
+          runtime: "LOCAL",
+          runtimeWorktrees: true,
+          baseSha: head,
+        }),
+        JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-09T00:00:01Z" }),
+      ].join("\n")}\n`,
+    );
+
+    vi.stubEnv("PATH", [bin, process.env.PATH].filter(Boolean).join(path.delimiter));
+    vi.stubEnv("UNIT_FILE_MARKER", markerFile);
+    vi.stubEnv("BKIT_LOAD_CHECKED", "1");
+
+    const invoke = async (argv: string[]) => {
+      const stderr: string[] = [];
+      const stdout: string[] = [];
+      const code = await runCommand(["tests", ...argv, "--json"], [testsCommand], {
+        classicVerbs: new Set(),
+        cwd,
+        io: { stdout: (t) => stdout.push(t), stderr: (t) => stderr.push(t) },
+      });
+      return {
+        code,
+        json: stdout.length > 0 ? (JSON.parse(stdout.join("")) as Record<string, unknown>) : null,
+        err: stderr.join(""),
+      };
+    };
+
+    const gate = await invoke([
+      "run",
+      "--gate=bkit:gate:static-unit",
+      "--workflow=build",
+      "--step=build-group-gate-1",
+      `--file=${status}`,
+      `--log=${log}`,
+    ]);
+    expect(gate.code).toBe(1);
+
+    vi.stubEnv("BKIT_LOAD_CHECKED", undefined);
+    vi.stubEnv("CI", undefined);
+    vi.stubEnv("BKIT_RUNTIME", "LOCAL");
+    vi.stubEnv("BKIT_LOCK_WAIT_S", "0");
+
+    return { invoke, status, log, markerFile };
+  }
+
+  it("tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0", async () => {
+    const { invoke, status, log, markerFile } = await loadLimitFixture();
+    const res = await invoke([
+      "base",
+      `--log=${log}`,
+      `--file=${status}`,
+      "--workflow=build",
+      "--diagnose",
+    ]);
+    expect(res.code).toBe(0);
+    expect(fs.existsSync(markerFile)).toBe(false);
+    expect(res.json).toMatchObject({
+      diagnostic: {
+        files: [
+          {
+            file: "tests/a.test.ts",
+            verdict: null,
+            exitCode: 75,
+            lockOutcome: "load-high",
+          },
+        ],
+      },
+    });
+  });
+
+  it("tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason", async () => {
+    const { invoke, status, log, markerFile } = await loadLimitFixture();
+    const res = await invoke(["base", `--log=${log}`, `--file=${status}`, "--workflow=build"]);
+    expect(res.code).toBe(0);
+    expect(fs.existsSync(markerFile)).toBe(false);
+    expect(res.json).toMatchObject({
+      verdict: "unknown",
+      reason: expect.stringMatching(/^not run: .*1-minute load/),
+    });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/tests-base.ts b/.bkit/core/engine/commands/workflow/tests-base.ts
index 5039a4610..ca77ebfcf 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.ts
@@ -713,7 +713,7 @@ function diagnoseFailures(
       (original.file === null || safeRelative(original.file) === file) &&
       (candidate.file === null ? original.file === null : safeRelative(candidate.file) === file);
     const output = path.join(dir, `${index}.log`);
-    const ran = runTestFile(top, file, output);
+    const ran = runTestFile(top, file, output, { note: warn });
     const lock = classifyLockOutcome(ran.exitCode, ran.lockStatus);
     const cases = ran.cases;
     const claimed = new Set<JunitCase>();
@@ -998,15 +998,19 @@ export const testsBaseVerb: VerbSpec = {
         return { ...result, reason: `${BKIT_TEST_FILE_SCRIPT} not declared at the base commit` };
       const status = install(tmp, ctx.log, { preferOffline: true });
       if (status !== 0) return { ...result, reason: `base install failed (exit ${status})` };
-      files.forEach((f, n) => {
-        if (!fs.existsSync(path.join(tmp, f))) return;
+      for (const [n, f] of files.entries()) {
+        if (!fs.existsSync(path.join(tmp, f))) continue;
         const targetLog = path.join(logDir, `${n}.log`);
         refuseUnsafeTarget(top, logDir, "dir", logDir);
         refuseUnsafeTarget(top, targetLog, "file", targetLog);
-        const ran = runTestFile(tmp, f, targetLog);
+        const ran = runTestFile(tmp, f, targetLog, { note: ctx.log });
+        if (classifyLockOutcome(ran.exitCode, ran.lockStatus) === "lock-wait") {
+          const holder = ran.lockStatus?.holder ?? "tests lock held";
+          return { ...result, reason: `not run: ${holder}` };
+        }
         result.files.set(f, ran.cases);
         result.exits.set(f, ran.exitCode);
-      });
+      }
       return result;
     };
     const run = await withCleanup(baseRun, () => dropLandTree(top, tmp));
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index 1a6fb7442..60400bb2e 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -6544,6 +6544,59 @@ describe("bkit tests red / green", () => {
     expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-same-second-failed.md"))).toBe(false);
     expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(failedSnapshot);
   });
+
+  it("bkit tests red / green red exits 81 on a load give-up, runs no lint or test file and writes no red row", async () => {
+    fs.writeFileSync(
+      path.join(cwd, "package.json"),
+      JSON.stringify({
+        scripts: { [BKIT_TEST_FILE_SCRIPT]: "runner", [BKIT_LINT_FILE_SCRIPT]: "linter" },
+        bkit: { workflows: { maxLoadPerCore: 0.000001 } },
+      }),
+    );
+    const argsLog = path.join(tmp("bkit-red-load-args-"), "args.log");
+    vi.stubEnv("FAKE_ARGS_LOG", argsLog);
+    vi.stubEnv("FAKE_EXIT", "1");
+    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
+    vi.stubEnv("BKIT_LOAD_CHECKED", undefined);
+    vi.stubEnv("CI", undefined);
+    vi.stubEnv("BKIT_RUNTIME", "LOCAL");
+    vi.stubEnv("BKIT_LOCK_WAIT_S", "0");
+
+    const r = await red();
+    expect(r.code).toBe(81);
+    expect(fs.existsSync(argsLog)).toBe(false);
+    expect(fs.existsSync(path.join(cwd, STATUS))).toBe(false);
+    expect(r.err).toContain("waiting for room");
+  });
+
+  it("bkit tests red / green green exits 81 on a load give-up and writes no audit row", async () => {
+    vi.stubEnv("FAKE_EXIT", "1");
+    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
+    const first = await red();
+    expect(first.code).toBe(0);
+    const beforeRows = rows();
+
+    fs.writeFileSync(
+      path.join(cwd, "package.json"),
+      JSON.stringify({
+        scripts: { [BKIT_TEST_FILE_SCRIPT]: "runner" },
+        bkit: { workflows: { maxLoadPerCore: 0.000001 } },
+      }),
+    );
+    const argsLog = path.join(tmp("bkit-green-load-args-"), "args.log");
+    vi.stubEnv("FAKE_ARGS_LOG", argsLog);
+    vi.stubEnv("BKIT_LOAD_CHECKED", undefined);
+    vi.stubEnv("CI", undefined);
+    vi.stubEnv("BKIT_RUNTIME", "LOCAL");
+    vi.stubEnv("BKIT_LOCK_WAIT_S", "0");
+
+    const r = await green();
+    expect(r.code).toBe(81);
+    expect(fs.existsSync(argsLog)).toBe(false);
+    expect(fs.existsSync(path.join(cwd, "logs/green.md"))).toBe(false);
+    expect(rows()).toEqual(beforeRows);
+    expect(r.err).toContain("waiting for room");
+  });
 });
 
 describe("bkit tests run — status lock and compatibility publication", () => {
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index 1777ead98..48c15ba4f 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -41,6 +41,7 @@ import {
 import {
   CommandError,
   EXIT,
+  classifyLockOutcome,
   git,
   outboxRel,
   outboxRoot,
@@ -79,6 +80,7 @@ import { PLAN_TESTS_STEP, writeStepRow } from "./steps.js";
 import { activeRunStart } from "./counters.js";
 import { resolveGroupStartSha } from "./open-decision.js";
 import {
+  BKIT_LOAD_CHECKED,
   FAILED_TESTS_CAP,
   REPORT_ENV,
   caseLabel,
@@ -88,10 +90,12 @@ import {
   inventoryJunitReports,
   reportFailures,
   publishTargetProblem,
+  resolveLoadBudgetS,
   resolvePreservingLeaf,
   runGateUnderLock,
   runTestFile,
   runToLog,
+  waitForRoom,
   type InventoryReport,
   type JunitCase,
   type LocalGateManifest,
@@ -3705,7 +3709,7 @@ export const testsCommand: CommandSpec = {
     },
     red: {
       summary:
-        "Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 2 no unconsumed build-plan-tests row for the group in an active run, 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run.",
+        "Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 2 no unconsumed build-plan-tests row for the group in an active run, 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run, 81 tests lock held or machine load stayed at or above its limit (nothing written).",
       use: "workflow",
       flags: [
         FILE_FLAG,
@@ -3899,7 +3903,22 @@ export const testsCommand: CommandSpec = {
             if (!enforced) continue;
             const runLog = path.join(dir, "run.log");
             if (lint) {
-              const linted = runToLog([...scriptCommand(BKIT_LINT_FILE_SCRIPT), file], top, runLog);
+              const room = waitForRoom({ cwd: top, env: process.env, note: ctx.log });
+              if (!room.ok) {
+                ctx.log(`${room.message} — not started`);
+                return EXIT.AGENT_WAIT;
+              }
+              const lintEnv: Record<string, string> = { [BKIT_LOAD_CHECKED]: "1" };
+              if (room.waitedS > 0) {
+                const budgetS = resolveLoadBudgetS(process.env);
+                lintEnv.LOCAL_STACK_LOCK_WAIT_S = String(Math.max(0, budgetS - room.waitedS));
+              }
+              const linted = runToLog(
+                [...scriptCommand(BKIT_LINT_FILE_SCRIPT), file],
+                top,
+                runLog,
+                lintEnv,
+              );
               outputs.push({
                 title: `Lint output — \`${file}\``,
                 text: fs.readFileSync(runLog, "utf-8"),
@@ -3919,11 +3938,16 @@ export const testsCommand: CommandSpec = {
                 continue;
               }
             }
-            const { exitCode, cases } = runTestFile(top, file, runLog);
+            const ran = runTestFile(top, file, runLog, { note: ctx.log });
+            const { exitCode, cases } = ran;
             outputs.push({
               title: `Runner output — \`${file}\``,
               text: fs.readFileSync(runLog, "utf-8"),
             });
+            if (classifyLockOutcome(exitCode, ran.lockStatus) === "lock-wait") {
+              if (ran.lockStatus?.holder) ctx.log(`${ran.lockStatus.holder} — not started`);
+              return EXIT.AGENT_WAIT;
+            }
             if (COULD_NOT_RUN_EXIT_CODES.has(exitCode)) {
               ctx.log(couldNotRun(BKIT_TEST_FILE_SCRIPT, exitCode));
               return EXIT_COULD_NOT_RUN;
@@ -4034,7 +4058,7 @@ export const testsCommand: CommandSpec = {
     },
     green: {
       summary:
-        "Audit a plan's test-first evidence (each TEST FIRST test red at its group's tests step, by the build-tests-red row, or accepted there as passing before any task code; the named test passing now); a taken-over test is listed under takenOver with its diff since the earlier task's red, never as a gap or unproven; exit 0 no gaps, 1 gaps or a plan with no task markers.",
+        "Audit a plan's test-first evidence (each TEST FIRST test red at its group's tests step, by the build-tests-red row, or accepted there as passing before any task code; the named test passing now); a taken-over test is listed under takenOver with its diff since the earlier task's red, never as a gap or unproven; exit 0 no gaps, 1 gaps or a plan with no task markers, 4 a script could not run, 81 tests lock held or machine load stayed at or above its limit (nothing written).",
       use: "workflow",
       flags: [
         FILE_FLAG,
@@ -4146,20 +4170,26 @@ export const testsCommand: CommandSpec = {
         const rows: AuditRow[] = [];
         const outputs: Array<{ test: string; tail: string }> = [];
         const greens = new Map<string, { cases: JunitCase[] | null; tail: string }>();
-        /** One run per test file; null when the script could not run. */
-        const greenRun = (test: string) => {
+        /** One run per test file; "could-not-run" or "lock-wait" when the script did not run. */
+        const greenRun = (
+          test: string,
+        ): { cases: JunitCase[] | null; tail: string } | "could-not-run" | "lock-wait" => {
           const cached = greens.get(test);
           if (cached !== undefined) return cached;
           const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-test-green-"));
           const runLog = path.join(dir, "output.log");
-          const { exitCode, cases } = runTestFile(top, test, runLog);
+          const ran = runTestFile(top, test, runLog, { note: ctx.log });
           const tail = tailLines(runLog, DEFAULT_TAIL).join("\n");
           fs.rmSync(dir, { recursive: true, force: true });
-          if (COULD_NOT_RUN_EXIT_CODES.has(exitCode)) {
-            ctx.log(couldNotRunMessage(exitCode));
-            return null;
+          if (classifyLockOutcome(ran.exitCode, ran.lockStatus) === "lock-wait") {
+            if (ran.lockStatus?.holder) ctx.log(`${ran.lockStatus.holder} — not started`);
+            return "lock-wait";
+          }
+          if (COULD_NOT_RUN_EXIT_CODES.has(ran.exitCode)) {
+            ctx.log(couldNotRunMessage(ran.exitCode));
+            return "could-not-run";
           }
-          const run = { cases, tail };
+          const run = { cases: ran.cases, tail };
           greens.set(test, run);
           return run;
         };
@@ -4269,7 +4299,8 @@ export const testsCommand: CommandSpec = {
               continue;
             }
             const green = greenRun(t.test);
-            if (green === null) return EXIT_COULD_NOT_RUN;
+            if (green === "lock-wait") return EXIT.AGENT_WAIT;
+            if (green === "could-not-run") return EXIT_COULD_NOT_RUN;
             const why = judgeGreen(green.cases, t.name);
             row.green = why === null ? "passed" : "not passed";
             if (why !== null) {
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index cd42878ea..cd98bc1b8 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -639,6 +639,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **If** exit 3 → the repo declares no `bkit:test:file` script; test-first is not enforced → step 7.
    - **If** exit 1 **and** `WRITE_RETRIED` is not held for `GROUP` → a planned test passes, is absent from its report, fails lint or is missing: `WRITE_RETRIED` = `GROUP`, `RED_REPORT` = `docs/plans/{YYYYMM}/logs/{FID}/build-tests-red-{GROUP}-{RED_ATTEMPT}.md` → step 3.
    - **If** exit 1 → the gaps stand and the run goes on; `tests green` lists each as `unproven`, and the owner answers them once, at Step 15 → step 7.
+   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 7. **Subagent:** Invoke `@bkit-build-plan-tasks` using `Agent` tool:
    Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
@@ -690,6 +691,7 @@ Run § Pending takeovers first.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --group={GROUP} --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
    ```
+   **If** exit 81 → end turn, re-run this block.
    **If** exit >= 2 → **Failure Path**.
 3. Cut the group's own diff, from the commit it started at:
    ```bash
@@ -812,6 +814,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
       ```
    4. Route — first match wins:
       - **If** exit 0, 1 or 3 → re-run Step 8: the next verify round judges the restored diff, and a test the restore left unproven waits for Step 15 like any other.
+      - **If** exit 81 → end turn, re-run this block.
       - **Else** → **Failure Path**.
 3. **If** `GROUP_BASE` is not held (a Decision Pause re-run or a resume) → re-derive it first:
    ```bash
@@ -1171,6 +1174,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
+   **If** exit 81 → end turn, re-run this block.
    **If** exit >= 2 → **Failure Path**. Hold `unproven` as `UNPROVEN_TESTS`.
    Route:
    - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
diff --git a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
index 949697a42..9fbd3aec0 100644
--- a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
+++ b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
@@ -110,8 +110,8 @@ autoCompactWindow: 300000
 9. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass. **If** changed source exists and Context names a group gate or a holistic gate → run that command after each fix until it exits 0:
    - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static-unit --who="{HELPER_WHO}"` instead.
    - With no source change, return to the workflow for repeat gates.
-   - **If** the group gate or the holistic gate exits 81 → another run holds the machine-wide tests lock: run the same command again. Count the wait as no gap and no reason to edit code.
-   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
+   - **If** the group gate or the holistic gate exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the same command again. Count the wait as no gap and no reason to edit code.
+   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - Treat each later stage failure as another gap.
    - Before fixing a failure, find every test and source sharing its assumption.
    - Fix them together.
diff --git a/.bkit/core/prompts/bkit-build-plan-tasks.md b/.bkit/core/prompts/bkit-build-plan-tasks.md
index 72bb86da0..c4a5d5ee7 100644
--- a/.bkit/core/prompts/bkit-build-plan-tasks.md
+++ b/.bkit/core/prompts/bkit-build-plan-tasks.md
@@ -123,7 +123,7 @@ autoCompactWindow: 300000
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
 10. Run `bkit tests changed --fallback=bkit:gate:static`. Every local lint and typecheck must pass.
     - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static --who="{HELPER_WHO}"` instead.
-    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
+    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
 11. **If** the tasks are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 12. Set `Verdict` in **Create** with `Edit`:
     - `bkit steps finish` derives the attempt number, and records `Strategy` and the summed `Failures` on the step's row when the header holds them. Write no attempt number, timestamp, invocation id or model name into the log or the header.
diff --git a/.bkit/core/prompts/bkit-debug-failure-remediate.md b/.bkit/core/prompts/bkit-debug-failure-remediate.md
index 8a206863d..90a2785b8 100644
--- a/.bkit/core/prompts/bkit-debug-failure-remediate.md
+++ b/.bkit/core/prompts/bkit-debug-failure-remediate.md
@@ -91,7 +91,7 @@ autoCompactWindow: 300000
    - Task-runner / build config → merge both sides' task definitions.
    - Ordered database migrations → resequence them so each new file sorts after every migration already applied upstream.
 8. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
-   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
+   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
 9. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
 10. **If** the remediations are verified (the tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
diff --git a/.bkit/core/prompts/bkit-debug-failure-soak.md b/.bkit/core/prompts/bkit-debug-failure-soak.md
index c782f5c25..3196df5ba 100644
--- a/.bkit/core/prompts/bkit-debug-failure-soak.md
+++ b/.bkit/core/prompts/bkit-debug-failure-soak.md
@@ -98,7 +98,7 @@ autoCompactWindow: 300000
 6. **If** this iteration applied a fix:
    - Verify that `git grep --untracked -F '[DEBUG-OBSERVE]'` over the source returns nothing.
    - Run `bkit tests changed --fallback=bkit:gate:static-unit`, and record pass or fail in the log entry.
-   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
+   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
 7. Log the step: append the entry at EOF with Bash `echo {log entry} >> {output}`.
    - **If** the entry spans several lines → append it with a heredoc instead.
    - On success → `DONE — {instrument|fix}: {what} — {evidence / expected effect}`.
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index c8a8bdeeb..3d57ca104 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -725,6 +725,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **If** exit 3 → the repo declares no `bkit:test:file` script; test-first is not enforced → step 7.
    - **If** exit 1 **and** `WRITE_RETRIED` is not held for `GROUP` → a planned test passes, is absent from its report, fails lint or is missing: `WRITE_RETRIED` = `GROUP`, `RED_REPORT` = `docs/plans/{YYYYMM}/logs/{FID}/build-tests-red-{GROUP}-{RED_ATTEMPT}.md` → step 3.
    - **If** exit 1 → the gaps stand and the run goes on; `tests green` lists each as `unproven`, and the owner answers them once, at Step 15 → step 7.
+   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 7. **Subagent:** Invoke `@bkit-build-plan-tasks` using `Agent` tool:
    Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
@@ -776,6 +777,7 @@ Run § Pending takeovers first.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --group={GROUP} --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
    ```
+   **If** exit 81 → end turn, re-run this block.
    **If** exit >= 2 → **Failure Path**.
 3. Cut the group's own diff, from the commit it started at:
    ```bash
@@ -898,6 +900,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
       ```
    4. Route — first match wins:
       - **If** exit 0, 1 or 3 → re-run Step 8: the next verify round judges the restored diff, and a test the restore left unproven waits for Step 15 like any other.
+      - **If** exit 81 → end turn, re-run this block.
       - **Else** → **Failure Path**.
 3. **If** `GROUP_BASE` is not held (a Decision Pause re-run or a resume) → re-derive it first:
    ```bash
@@ -1257,6 +1260,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
+   **If** exit 81 → end turn, re-run this block.
    **If** exit >= 2 → **Failure Path**. Hold `unproven` as `UNPROVEN_TESTS`.
    Route:
    - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 31a5addd9..b1b05bb87 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -4712,6 +4712,10 @@ Run `pnpm bkit:gate:static-unit`. Every local test must pass.
 - carriers: prompt `bkit-build-plan-gaps-remediate`, `bkit-build-plan-tasks`, `bkit-debug-failure-remediate`, `bkit-debug-failure-soak`
 
 ```text
+**If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
+```
+
+```retired
 **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
 ```
 
@@ -11877,7 +11881,7 @@ Fix the gaps in `priority` order. For each gap:
 Apply a targeted fix by editing or creating source.
 Check that the gap's acceptance criteria hold.
 Append the gap's `DONE` or `BLOCKED` line before you take the next gap.
-**If** the group gate or the holistic gate exits 81 → another run holds the machine-wide tests lock: run the same command again. Count the wait as no gap and no reason to edit code.
+**If** the group gate or the holistic gate exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the same command again. Count the wait as no gap and no reason to edit code.
 Treat each later stage failure as another gap.
 Before fixing a failure, find every test and source sharing its assumption.
 Fix them together.
diff --git a/.bkit/templates.md b/.bkit/templates.md
index 9c15a39aa..729547249 100644
--- a/.bkit/templates.md
+++ b/.bkit/templates.md
@@ -1086,5 +1086,5 @@ cp .bkit/templates/scripts/ci/bkit-machine-lock.sh .bkit/templates/scripts/ci/bk
   - `bkit tests jump <run>` asks the template's copy of the script (`jump --lock tests`) to move one waiting run to the front of the `tests` line by writing a `<ms>.jump` marker in `tests.queue/`; it exits 3 when the script cannot read the queue or write the marker. The holder keeps the lock, the newest jump goes first, and the marker goes when that run takes the lock or no waiting run matches it. `--checkout <path>` picks one when several runs share the name. Every use needs the human's approval (a host `ask`; denied on Codex, which cannot ask), so an agent cannot approve its own jump.
   - `bkit upgrade` replaces an unedited copy of `scripts/ci/bkit-machine-lock.sh` from a shipped release with the current template. It leaves an edited copy alone and warns to merge the template by hand when the copy has no queue, never names `LOCAL_STACK_LOCK_STATUS_FILE` or has no `LOCAL_STACK_LOCK_HOLD_S` hold limit; until merged, a wait that gives up reads as a gate failure (exit 1) instead of exit 81, and a hung run holds the lock until someone stops it. Beside such a lock copy it writes a missing `scripts/ci/bkit-test-awake.mjs` from the template and replaces an unedited shipped copy; it leaves an edited copy without `--hold-s` alone and warns to merge the template by hand, and until then every `run` that holds the tests lock is refused with exit 73.
 - `CI=true` / `CI=1` makes every lock a no-op.
-- `bkit tests run` and `bkit tests changed` pass `--lock-wait-s`, their run name and a fresh `LOCAL_STACK_LOCK_STATUS_FILE` to a wrapped gate; exit 75 with `lock=tests` and `outcome=gave-up` in that file maps to 81 with `lockHolder` from `holder=`, and exit 73 with `outcome=refused` or exit 124 with `outcome=held-too-long` maps to 4 (could not run: a `test-run` row with a null verdict, never `FAIL`). Without that file, a 75, 73 or 124 is a gate failure (exit 1). A lock wait writes no `test-run` status row. Light runs (`red`, `green`, `bkit:test:file`) take no tests lock. Nested wraps reuse their live parent's tests lock. See `.bkit/workflows.md` § Test and release mechanics for host wait budgets.
+- `bkit tests run` and `bkit tests changed` pass `--lock-wait-s`, their run name and a fresh `LOCAL_STACK_LOCK_STATUS_FILE` to a wrapped gate; exit 75 with `lock=tests` and `outcome=gave-up` or the engine's `outcome=load-high` in that file maps to 81 with `lockHolder` from `holder=`, and exit 73 with `outcome=refused` or exit 124 with `outcome=held-too-long` maps to 4 (could not run: a `test-run` row with a null verdict, never `FAIL`). Without that file, a 75, 73 or 124 is a gate failure (exit 1). A lock or load wait writes no `test-run` status row. Light runs (`red`, `green`, `bkit:test:file`) take no tests lock, but wait for the machine's 1-minute load to fall below its limit. Nested wraps reuse their live parent's tests lock. See `.bkit/workflows.md` § Test and release mechanics for host wait budgets.
 - Fix hints and docs name the locked scripts, never the raw command (`supabase db reset`, `docker compose down`), because the raw command skips the lock. See `.agents/rules.md` § Shared local stack.
diff --git a/.bkit/version b/.bkit/version
index 4def56bfd..34c0a34a7 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "f302f9b80b0e246372dda0a9fdab43061bd435ebf8a7cab2e9bf6e68134813d1",
     ".claude/commands/bkit-auto.md": "2c300fbc7535e789c855bf65f0732c98362257f19052137b5dfd6311f1af7127",
-    ".claude/commands/bkit-build.md": "71121b3d04f6f13ff82c9a02d3be18ba48165033b1d1601738e3b622bd462f98",
+    ".claude/commands/bkit-build.md": "e143ce6e5e5ed99a987165e12027477508e1edd2e006925507c29af7edd04968",
     ".claude/commands/bkit-debug.md": "a4beb9a61c0e8ae7918dcf79a9f1e7b3b720bb712fac0c3ae837dc0df7455948",
     ".claude/commands/bkit-design.md": "c4de419175bf91b5d7d1528fbd5093301b4c63a69fd0c9b3556a490ca2fa954a",
     ".claude/commands/bkit-plan.md": "0812d5cbbd6fb9fa95dfda1d2f3f184fb128d88ba36d180da53e7dbb4192491a",
@@ -20,12 +20,12 @@
     ".claude/agents/bkit-build-challenge-1.md": "800768ac13cb26be235ca5f9a932cd9072c879a929776ee171dd82b483cb7709",
     ".claude/agents/bkit-build-challenge-2.md": "2512c68e28fed0c5f9dd7e623570c1b09800585a16490085ed1973634239eaa5",
     ".claude/agents/bkit-build-install-skills.md": "68ba8b4919c8c6a021a9a36f10675532c9bd9f24c0910bac2fae060ec778616c",
-    ".claude/agents/bkit-build-plan-gaps-remediate.md": "fa904207992738587ebf3512f3393d54ac69a101a9633e428f99debb56ccc435",
+    ".claude/agents/bkit-build-plan-gaps-remediate.md": "ed493b9b3a6894ecea91f7c6e33bd5d2f7332aa6b75674606289278e4edf5e34",
     ".claude/agents/bkit-build-plan-verify.md": "27901c0dd76b8597405e2a938463876ae8f59f47e568e64f113bbdb05d3e6c49",
     ".claude/agents/bkit-debug-abort-handover.md": "41290d660abf1af6d4ed3f92911a76ecf2c493d247462acef0589cd2de4b1a1a",
     ".claude/agents/bkit-debug-failure-diagnose.md": "afec54cb0180bb77489c0be0d42a89510eb5c5f4da6f865abfa37f67d233870d",
-    ".claude/agents/bkit-debug-failure-remediate.md": "58c63015437327bfbfcee01f4c198b5c88d0e464bd6bad0198aa9934ab8d11cd",
-    ".claude/agents/bkit-debug-failure-soak.md": "119c9d34a31e1f60da15a97fec690b68eec865c95ff61c0d03f57727c2b4cd40",
+    ".claude/agents/bkit-debug-failure-remediate.md": "4932ea6f07e9496f587c404d9a68f820f5d4077f0cf9981f45e864eaf554c37c",
+    ".claude/agents/bkit-debug-failure-soak.md": "c713feefaa97af8429bb2dfdbd1b2ff33b210914076bc1b6f0bd7cdbd5cf760b",
     ".claude/agents/bkit-design-brainstorm-ideate-1.md": "57ed62758268d126118312511ca5ffa546d0d230056bd4c3db11b00cf4f25971",
     ".claude/agents/bkit-design-brainstorm-ideate-2.md": "677c8d1e0fa1886ab3f676b0a247d5b755967f0e0a79b5cb9c0c27f118cb2b2d",
     ".claude/agents/bkit-design-brainstorm-ideate-3.md": "638545c118487cb43371e46027a70478460b6bf5709d6d612153a4ac4529699d",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "4166fcc15da448a7ffabf3fe766cdad79533ae5237b8f762259320a0b23c4d03",
     ".claude/agents/bkit-utility-update-documentation.md": "c9f22ed8ab44d95b75a27b81fbc665a768b3a037fef4b52b52c0df54b41e7955",
     ".cursor/commands/bkit-auto.md": "3f060dd5776b5bb7ba87cd6dd070a454baad42d8b75726aed456d4206272106b",
-    ".cursor/commands/bkit-build.md": "06dcb2f23fd19ced0c65604b3cd6f7721554320d65c6dd6358e123fae2e83e86",
+    ".cursor/commands/bkit-build.md": "e88c6455d21b53a62110d3a0ebebe303f39d9f5f5967340e4682da56870d07c4",
     ".cursor/commands/bkit-debug.md": "1b490fe60a2e6583ca7ecf110740b3d5e1c3a09f3d1fd7470c063b2941791f0c",
     ".cursor/commands/bkit-design.md": "2ac0dac1e100859089b6b864d9ae3f8bab60fdfd33d355d6150f4906b39865ec",
     ".cursor/commands/bkit-plan.md": "8fd1abbca32f0b18c8789511b71c0ad032daa2582e9292ad1a9ff0311ce78f53",
@@ -52,12 +52,12 @@
     ".cursor/agents/bkit-build-challenge-1.md": "22af18e2aa9b5134c3cf12d8bd5d4ba978b12db311da2ed65d660592b302b2de",
     ".cursor/agents/bkit-build-challenge-2.md": "c84e4c1059f99b9a4475e4c4c61ac69ce50ee0f4f93aa8075a4cf694f2420c1a",
     ".cursor/agents/bkit-build-install-skills.md": "ddcda6288687b0559cddebd0a01753feb411778b4e3262194dbb627f5123c9b8",
-    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "2dd9a4684e85999a040df0cf81be0c08d2d33c848f11b7308680fe898462cd10",
+    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "671b1b8900d44af9c70030e5b30a3b7d25affafb15c7b8623851fcd687d0924a",
     ".cursor/agents/bkit-build-plan-verify.md": "19dc74f9172d1d7add07d6bd2b5aa7a251f2a246466d6dc0afd4a5a373fddecf",
     ".cursor/agents/bkit-debug-abort-handover.md": "f121e816cf473e2ffc5cd15be88232d7320826e50f9ca32bc70c0d9c83700178",
     ".cursor/agents/bkit-debug-failure-diagnose.md": "67a2eeaf23495ad9114a9bd0b71a1402768de0989480c6d964e89257cf495951",
-    ".cursor/agents/bkit-debug-failure-remediate.md": "35a5ec36bb296b93950408f3ef9b780940dd015526544fcf4114392428c8bb47",
-    ".cursor/agents/bkit-debug-failure-soak.md": "9f9f49914fac33cfa852e6aa8346d4817b1cbbee754f8e4a3fd7bacae7cbad81",
+    ".cursor/agents/bkit-debug-failure-remediate.md": "e750fad120a1b826274bb5bfaf8c3aadc7801b8e6845f6c57216c0d5112bd516",
+    ".cursor/agents/bkit-debug-failure-soak.md": "849a25ffb49067f0b3dfe8c0a6f3eb21c88fee215d5a15379dc7229e0a98f920",
     ".cursor/agents/bkit-design-brainstorm-ideate-1.md": "820b2164e38e2fc2b9f2c036a2331b80037190cac58d49d917740e1e146f87fb",
     ".cursor/agents/bkit-design-brainstorm-ideate-2.md": "ae446b856f6719785348b74431a3879d89c0983f77daf65c1a727f3a0ded24ac",
     ".cursor/agents/bkit-design-brainstorm-ideate-3.md": "a6f7b0f2096ad2bc359f7af22b8f1b6b8428fcadf2e56107a9cb69ec262807b2",
@@ -78,12 +78,12 @@
     ".opencode/agents/bkit-build-challenge-1.md": "b4e0469459e83cfba254d05912c946e661b00a29528fb20968b06ec6a8a815ce",
     ".opencode/agents/bkit-build-challenge-2.md": "efb311c27af98553d83b6d8472018f2ee1f9479ebd2245b9395d88f18ece0d70",
     ".opencode/agents/bkit-build-install-skills.md": "0708da65441cd8554bf20b19bdcdb7dd81efd95346ec9a8721b52a33d4b2378a",
-    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "45cd5a59ca3b272a7c2c54c2ebf3fead4ea8a5365ffa50bb8978b64c7b1a82b7",
+    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "b66fa8b013f86d2638c7a58c8da66ec9f7cc79160ab6784fb8319e202d4e3420",
     ".opencode/agents/bkit-build-plan-verify.md": "dd5c269059c37ac55d6094fa7fc8249c26542b4ecfa80b50814d0fcb8042c375",
     ".opencode/agents/bkit-debug-abort-handover.md": "1292bda556da8b149b173a08fcc0033c7f309a160f596331c75185da08e74a3c",
     ".opencode/agents/bkit-debug-failure-diagnose.md": "d5ce258727e22b8f186d39be0fd7a9cad00ca1a6a44b276c5686c44e56f8b726",
-    ".opencode/agents/bkit-debug-failure-remediate.md": "df880cc17ce864db4a709faef591e1d2433c346d288084dd0289791c8177583d",
-    ".opencode/agents/bkit-debug-failure-soak.md": "fe9656ea617e2e5fdebe8eb0555e9048fdcf2c1fa30067916dcf18c3bf404ed0",
+    ".opencode/agents/bkit-debug-failure-remediate.md": "9f8d12ba1646bc4ce303218f05562e558d01df0f9a22b80e4fcee5e56ac253b8",
+    ".opencode/agents/bkit-debug-failure-soak.md": "93e6c72cc56e6a6e9f1812c5a00b6992c5d4e9c4f019f7d4464239cc0e4b6d71",
     ".opencode/agents/bkit-design-brainstorm-ideate-1.md": "e338f8529b446b0ace1f4d202bcdce814f0facf0a458f0bc0f3a80382d2f3942",
     ".opencode/agents/bkit-design-brainstorm-ideate-2.md": "af8bedbb6d5246c11f0eda0a461200fcf5352a6175af7592355a55dc56c29f1f",
     ".opencode/agents/bkit-design-brainstorm-ideate-3.md": "08391209d40eec6f23aea35ce2da797388cc7a13f024a444fbb061989a03eba7",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "7d0f6969f0265445abf4ed67f512f2ef834d713e45210c8b4e20eebbe44766b1",
     ".opencode/agents/bkit-utility-update-documentation.md": "b8f988c3799f957eb310afc2eed7426af440779ff0a3fa617361353fd2ee8922",
     ".opencode/commands/bkit-auto.md": "77965a2b31df89e1a9fbd1b49dfbe3586dc2c1d4f1cf6fa5391172f78372cebf",
-    ".opencode/commands/bkit-build.md": "87cc52a4f50ad046dd7680cc727c3dda6d854065ebc4fd969faa30af7ed51a46",
+    ".opencode/commands/bkit-build.md": "a3f348664dc2c0bfb8129602c376b1c9b586b46691f85588a500da25bbb7b8db",
     ".opencode/commands/bkit-debug.md": "f7e2bc4afff68db80d5b17ee58a9ed36a3a8465de52e76461e5b6f57045405b2",
     ".opencode/commands/bkit-design.md": "e4410c449804165eecb0624ad57b51ffd3377df91d7f90b2d37d9060f866cc3b",
     ".opencode/commands/bkit-plan.md": "7dc117fb50fe3f28a88252c3d86aeb0a86d89797a094c74e54752d7db03b02e1",
@@ -118,12 +118,12 @@
     ".codex/agents/bkit-build-challenge-2.toml": "a5b364d194c70d0eb75ab070bd9ead935a87f45e58969bd5513bb3cfd064a4ee",
     ".codex/agents/bkit-build-install-skills.toml": "4176cd2aae9844d1f43075cc8d5bd3a43f92504409234c393233d2a36ff6a57d",
     ".codex/agents/bkit-build-plan-current.toml": "c85145d717ee2a5f39d472714a4807179563bac4d44c28f9cea268b556753724",
-    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "630c3e354d0371e33d4aefc2dd031905f2fa184cc5f44b66cde3f900070772c3",
+    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "fc9f8e81f0c822a227765ae3cb8a484853fc941b8bf61506e0c421ab7fbc2fe4",
     ".codex/agents/bkit-build-plan-verify.toml": "351ab9ebe74255984231a52084925d844c6c519ba25f71e69391cd0ab83747d8",
     ".codex/agents/bkit-debug-abort-handover.toml": "b4615a7e65b82f16e8dc7b24b569f475ee6704ccd8fc6e415d25dd6f938a9df0",
     ".codex/agents/bkit-debug-failure-diagnose.toml": "e88971c5cf936188e70af4f2ba226964711309224c37ffa94c515da5d68662b9",
-    ".codex/agents/bkit-debug-failure-remediate.toml": "30092bd1c3cb3cca7fbed86ca1387d369cbfdb7cabcbbb5f4c0046219e5eda5b",
-    ".codex/agents/bkit-debug-failure-soak.toml": "1df62efc4c54f2b29a61745a775efc841c9d24883546c756eaf8d5cf2ae63f88",
+    ".codex/agents/bkit-debug-failure-remediate.toml": "94bd6b93cb20a80c1e21a374c4fa78cdb7dd4eb78793ebdde318fbfc7c47ce53",
+    ".codex/agents/bkit-debug-failure-soak.toml": "b0c5a397c5add3fdc8a9bb1ce2761e858a7a1dbcef22059b5f49bb1efd09d9a8",
     ".codex/agents/bkit-design-brainstorm-ideate-1.toml": "60e0e11d0a6b3dab492ad811a2b0239060537201092bbd392d80ac9904e2e4ae",
     ".codex/agents/bkit-design-brainstorm-ideate-2.toml": "45f4f84b0ac159fe0537b09b061bbfc4ad8c4129fe05894d2e6c141cbae70917",
     ".codex/agents/bkit-design-brainstorm-ideate-3.toml": "96cbdb1409feb2ce2300f145628c3a385a6eef48323d3bb26084f69ed2eb515e",
@@ -202,7 +202,7 @@
     ".cursor/agents/bkit-utility-update-roadmap.md": "e6b20c85c7d1a931a95c814aa4e6d9e63ada9e7fac264b063bc64bf016c084d6",
     "docs/templates/bkit-audit-agents.md": "e5d7c836eeac4c9964bab8f0469701bbddfd8683169b1c08825b1cce15e704f0",
     "docs/templates/bkit-audit-prompts.md": "4127166431ad4af926e4838d29fa7b36ace88e24a4a4c288a024143994f009d8",
-    ".bkit/templates.md": "113106b05ff2cf4559de2a44b3311ade61f79a9cc4fc960efeb2250c578687af",
+    ".bkit/templates.md": "144a60dd53c7074636c1a2ae0d1fb2eb4bedb1312e929ec4fec64fa229d89de8",
     "docs/templates/bkit-audit-adoption.md": "bffde57fde4c0bf901bcff6ecf3fb6727d4bf37b282133286cea89a4c52438b2",
     ".bkit/cloud.md": "4634b5dcf0e52589f06e814bb3f7436485f22a1140e725d71c3753c64f1381a1",
     ".bkit/comparison.md": "149345a19264864aa9b214f72591bfefba730d3d1ef2745a70354032a16e43ac",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "fd001b78edfdb5c5bd3bfdb8e27f3737f055e8e63e16f4701e75f7fdff582e12",
     ".bkit/prompts.md": "e477c8f77aa9769394abbfa763bb6a4c58051bf406a17c4fb373b59d7aa5ed00",
     ".bkit/trackers.md": "fc5e4dfd2328c855ee14f9608c7f09110accd4308fbf4ed8139ccab8f5922ee4",
-    ".bkit/workflows.md": "b7b1c0931903596b7c0ce70585be72d85f8c6274097e34efe7fe486e7451347d",
+    ".bkit/workflows.md": "119c3e1e4293f2de24a8917ebf0d5140911e424ebe9e326dcd776d5094db4e1c",
     ".bkit/README.md": "8c07b62f9bab1bf0e28e21ddb52f6930bfd212ffa396f6b9a3d77b7d7cbf585b",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "5978964cd303076f8ae49e8be4cb0f19084159cf70a5b555925d247cd9d0372f",
@@ -251,15 +251,15 @@
     ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
     ".opencode/plugin/bkit-rules.js": "7b86e2f97ae16d1e6354ae94b16bad10e65b7758148d23331c20bf053e86949c",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "9c8787f950a1e91cfec0b72c87c110b290a0ed69428099d8a743d15a219e8fb5",
+    ".bkit/cli.md": "ce28e344652043759caca54649e9edf0a358302f4b19bed7d4e453fa27e61194",
     ".claude/agents/bkit-build-plan-tests.md": "bf418b62506ac6d2d1f68b70a0d684f896be36975f7aa9100a703cd42ec702ea",
     ".cursor/agents/bkit-build-plan-tests.md": "7ce5eb1625525a7559b09815757c8ff99fdf390d89282ebc9c13a772f6b43bdc",
     ".opencode/agents/bkit-build-plan-tests.md": "f4a08c8bc06a42fc80c172c4375a6d9809095e6b75971bdd609962ee8db6a005",
     ".codex/agents/bkit-build-plan-tests.toml": "1f005a6e46f6ca4fa3c45cb99b3623ad86d84a9aeabef620a727d192d771f9f3",
-    ".claude/agents/bkit-build-plan-tasks.md": "00d8652fb9e5b6c7163c0e321409c6aa1244d5a7c7b458c96a6fbedc0dd2bec7",
-    ".cursor/agents/bkit-build-plan-tasks.md": "a8945ade786c9f861f26c9ec3ff29fdab3cd24a14a8e7adc35a785502cd3b6f9",
-    ".opencode/agents/bkit-build-plan-tasks.md": "1520ede4b06250626c00d7a3a49c440cc1a344f7ff7e7e8e1049bc9b20a5f218",
-    ".codex/agents/bkit-build-plan-tasks.toml": "31c2314d2426698a4a2230cc5d65ec80bca85ad3838d2743cd4d2e1ef7c78d61",
+    ".claude/agents/bkit-build-plan-tasks.md": "7613bd534988b70eb6bfe74d3fc8cafcd5c1d590e67525007e7593163f8f53f6",
+    ".cursor/agents/bkit-build-plan-tasks.md": "722592e83f33324e3d2d442d6da39bee86a44fa67bbb29bc1d01d1e4f16adaa6",
+    ".opencode/agents/bkit-build-plan-tasks.md": "bd5b7faaf1df35cccc80ea3d22910119ed7b603591756960332f0f081038b116",
+    ".codex/agents/bkit-build-plan-tasks.toml": "8ead6ab270c283c6c87be4f261eecb5a5e78496d01e55b3b0eb55aae41e33d69",
     ".opencode/plugin/bkit-guardrails.js": "bc064fed735b3a00afa63c29752a546cfd5c160277dc2aedb9ec1788de3240de",
     ".codex/rules/bkit.rules": "b571626bab5ea63a25f86295fac70c8ec7a872ae13a25a9b6e1fc2a3c4e44526"
   },
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 6981f6412..cc95828da 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -110,7 +110,7 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 **Rationale for the workflow files** (kept here, not in them, per `.bkit/authoring.md` § Prompts and Workflows):
 
 - **Recovery precedes failure routing:** All six workflows allow one permitted host-approved retry for a sandbox denial, or one corrected retry for an agent-authored, read-only inspection helper's logic error. Helper recovery requires both operations to read existing inputs and print to stdout, with the same inputs and intended read on retry. Verified exit status and complete output resume the interrupted sub-step without failure bookkeeping. Rewriting a helper or changing tools does not reset its retry limit. Writes, other side effects, uncertain effects, repository code, bkit commands, tests and gates keep their explicit recovery or failure routes. Pending sandbox approval pauses the operation; denied or unavailable approval retains its failure route.
-- **Tests-lock wait:** `bkit tests run` and `bkit branches push` exit 81 when the machine-wide tests lock stays held past the host's wait budget (`--lock-wait-s` for `tests run`; `BKIT_LOCK_WAIT_S` for both commands). Design, plan, build, debug and ship end the turn and re-run every test or push block on 81, and a subagent handed a group gate command runs the same command again. A holder that keeps the lock too long is stopped by the lock script at its hold limit (§ Tests lock).
+- **Tests-lock wait:** `bkit tests run`, `bkit tests red`, `bkit tests green` and `bkit branches push` exit 81 when the machine-wide tests lock stays held or the machine's 1-minute load stays at or above its limit past the host's wait budget (`--lock-wait-s` for `tests run`; `BKIT_LOCK_WAIT_S` for every command). Design, plan, build, debug and ship end the turn and re-run every test (`tests run`, `tests red`, `tests green`) or push block on 81, and a subagent handed a group gate command runs the same command again. A holder that keeps the lock too long is stopped by the lock script at its hold limit (§ Tests lock).
 
 - **`bkit branches push` leases a personal branch:** Step 2's rebase onto `origin/dev` rewrites SHAs, so a plain push is non-fast-forward. `--mode=feature` / `--mode=abort` push with `--force-with-lease`. `dev` / `main` push plain and are never forced. Each call makes exactly one `git push`. This mirrors `rules.md` § Force push.
 - **`BKIT_VER` reads `pinnedVersion`, not `version`:** the fallback is `[ -z … ] &&`, not a piped one. A pipeline's status is the last command's, so a `| tr … || echo` fallback never fires when the grep fails.
@@ -1257,6 +1257,7 @@ Wrap each test-running `bkit:gate:*` script with the adopted machine lock (`.bki
 - The lock script's `run` writes the status file when it exits 75 (the wait gave up), 73 (the lock could not be taken) or 124 (the hold limit stopped the gate): `lock=<name>`, `outcome=gave-up`, `outcome=refused` or `outcome=held-too-long`, and `holder=<who and checkout>`. It writes `held-too-long` only when its supervisor reports the stop; a gate's own exit 124 writes no file. A nested wrapper never writes it. The outcome comes from the exit code and this file, never from the lines the script prints.
 - Exit 75 with `lock=tests` and `outcome=gave-up` becomes exit 81 with `lockHolder` from `holder=`. Exit 73 with `lock=tests` and `outcome=refused`, or exit 124 with `lock=tests` and `outcome=held-too-long`, becomes exit 4: the gate could not run or finish, its `test-run` row has a null verdict, never `FAIL`, and no fix round starts. A lock wait writes no `test-run` status row. Any other result is a gate failure (exit 1): exit 75, 73 or 124 with no file, an empty file or a file for another lock. A raw gate caller sees exit 75 and the printed holder line.
 - Light runs (`bkit tests red`, `green` and `bkit:test:file`) take no tests lock. Nested wraps reuse the live parent's tests lock. `CI=true` / `CI=1` bypasses locking.
+- **Machine load limit:** Before starting any gate, `bkit:lint:file` or `bkit:test:file` command, the engine checks the machine's 1-minute load against `bkit.workflows.maxLoadPerCore × os.availableParallelism()` (`package.json`, seeded default `1`; `0` turns the check off; invalid values fall back to `1`). While the load is at or above the limit, the runner polls every 5 seconds and logs a waiting note once a minute, sharing the host wait budget (`--lock-wait-s`, else `LOCAL_STACK_LOCK_WAIT_S`, else `BKIT_LOCK_WAIT_S`, else 60 s) with the tests-lock wait that follows. When the budget runs out, nothing starts: the runner writes the give-up line to its log and `outcome=load-high` with `holder=1-minute load …` to the tests-lock status file, and exits 75, which maps to exit 81 (`lockHolder` holds the load reading; `bkit tests base` gives verdict `unknown` with `not run: {holder}`, and `--diagnose` gives that file a null verdict). Runs off the `LOCAL` runtime (CI and cloud sessions), landing gates (`checkLanding`, `gateMerged`) and nested calls carrying `BKIT_LOAD_CHECKED=1` (set by every test verb on the command it starts) skip the check.
 - `BKIT_TEST_SLOTS` sets the number of tests slots. The default is 2 slots on 8 or more cores for a local run, else 1; every other runtime defaults to 1 slot. A run is not local when `BKIT_RUNTIME` is set to anything but `LOCAL`; with it unset, when `.bkit/.runtime-cursor` exists in the main checkout or `CLAUDE_CODE_REMOTE` is truthy. An invalid value falls back to that default. Set it per machine, never per repo. The value is per process: set it in every place runs start from (the shell profile and each host's user-level settings) or nowhere, because runs that read different values can hold `tests` slots at once. The lock exports `BKIT_TEST_WORKERS`, which follows the chosen slot count, for the consumer to pass to its runner.
 - The CLI wait defaults to `BKIT_LOCK_WAIT_S`, else 60 seconds; `--lock-wait-s=0` tries once. Claude Code ships `BKIT_LOCK_WAIT_S=1200`; other hosts use the shorter wait and re-run on exit 81 (`.bkit/providers.md` § Long-running shell commands).
 - The script defaults to 60 seconds without a TTY when no wait is set. Waiting notes name the holders and their checkouts' earlier run times.
diff --git a/.claude/agents/bkit-build-plan-gaps-remediate.md b/.claude/agents/bkit-build-plan-gaps-remediate.md
index fc75ad167..afd513b3b 100644
--- a/.claude/agents/bkit-build-plan-gaps-remediate.md
+++ b/.claude/agents/bkit-build-plan-gaps-remediate.md
@@ -111,8 +111,8 @@ autoCompactWindow: 300000
 9. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass. **If** changed source exists and Context names a group gate or a holistic gate → run that command after each fix until it exits 0:
    - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static-unit --who="{HELPER_WHO}"` instead.
    - With no source change, return to the workflow for repeat gates.
-   - **If** the group gate or the holistic gate exits 81 → another run holds the machine-wide tests lock: run the same command again. Count the wait as no gap and no reason to edit code.
-   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
+   - **If** the group gate or the holistic gate exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the same command again. Count the wait as no gap and no reason to edit code.
+   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - Treat each later stage failure as another gap.
    - Before fixing a failure, find every test and source sharing its assumption.
    - Fix them together.
diff --git a/.claude/agents/bkit-build-plan-tasks.md b/.claude/agents/bkit-build-plan-tasks.md
index 8572900a3..35d98c138 100644
--- a/.claude/agents/bkit-build-plan-tasks.md
+++ b/.claude/agents/bkit-build-plan-tasks.md
@@ -124,7 +124,7 @@ autoCompactWindow: 300000
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
 10. Run `bkit tests changed --fallback=bkit:gate:static`. Every local lint and typecheck must pass.
     - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static --who="{HELPER_WHO}"` instead.
-    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
+    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
 11. **If** the tasks are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 12. Set `Verdict` in **Create** with `Edit`:
     - `bkit steps finish` derives the attempt number, and records `Strategy` and the summed `Failures` on the step's row when the header holds them. Write no attempt number, timestamp, invocation id or model name into the log or the header.
diff --git a/.claude/agents/bkit-debug-failure-remediate.md b/.claude/agents/bkit-debug-failure-remediate.md
index 5371844bd..5ed829380 100644
--- a/.claude/agents/bkit-debug-failure-remediate.md
+++ b/.claude/agents/bkit-debug-failure-remediate.md
@@ -92,7 +92,7 @@ autoCompactWindow: 300000
    - Task-runner / build config → merge both sides' task definitions.
    - Ordered database migrations → resequence them so each new file sorts after every migration already applied upstream.
 8. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
-   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
+   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
 9. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
 10. **If** the remediations are verified (the tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
diff --git a/.claude/agents/bkit-debug-failure-soak.md b/.claude/agents/bkit-debug-failure-soak.md
index 6a9a813e4..f5ea09281 100644
--- a/.claude/agents/bkit-debug-failure-soak.md
+++ b/.claude/agents/bkit-debug-failure-soak.md
@@ -99,7 +99,7 @@ autoCompactWindow: 300000
 6. **If** this iteration applied a fix:
    - Verify that `git grep --untracked -F '[DEBUG-OBSERVE]'` over the source returns nothing.
    - Run `bkit tests changed --fallback=bkit:gate:static-unit`, and record pass or fail in the log entry.
-   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
+   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
 7. Log the step: append the entry at EOF with Bash `echo {log entry} >> {output}`.
    - **If** the entry spans several lines → append it with a heredoc instead.
    - On success → `DONE — {instrument|fix}: {what} — {evidence / expected effect}`.
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 6556c2636..73d24e875 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -683,6 +683,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **If** exit 3 → the repo declares no `bkit:test:file` script; test-first is not enforced → step 7.
    - **If** exit 1 **and** `WRITE_RETRIED` is not held for `GROUP` → a planned test passes, is absent from its report, fails lint or is missing: `WRITE_RETRIED` = `GROUP`, `RED_REPORT` = `docs/plans/{YYYYMM}/logs/{FID}/build-tests-red-{GROUP}-{RED_ATTEMPT}.md` → step 3.
    - **If** exit 1 → the gaps stand and the run goes on; `tests green` lists each as `unproven`, and the owner answers them once, at Step 15 → step 7.
+   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 7. **Subagent:** Invoke `@bkit-build-plan-tasks` using `Agent` tool:
    Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
@@ -734,6 +735,7 @@ Run § Pending takeovers first.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --group={GROUP} --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
    ```
+   **If** exit 81 → end turn, re-run this block.
    **If** exit >= 2 → **Failure Path**.
 3. Cut the group's own diff, from the commit it started at:
    ```bash
@@ -856,6 +858,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
       ```
    4. Route — first match wins:
       - **If** exit 0, 1 or 3 → re-run Step 8: the next verify round judges the restored diff, and a test the restore left unproven waits for Step 15 like any other.
+      - **If** exit 81 → end turn, re-run this block.
       - **Else** → **Failure Path**.
 3. **If** `GROUP_BASE` is not held (a Decision Pause re-run or a resume) → re-derive it first:
    ```bash
@@ -1215,6 +1218,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
+   **If** exit 81 → end turn, re-run this block.
    **If** exit >= 2 → **Failure Path**. Hold `unproven` as `UNPROVEN_TESTS`.
    Route:
    - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
diff --git a/.codex/agents/bkit-build-plan-gaps-remediate.toml b/.codex/agents/bkit-build-plan-gaps-remediate.toml
index ba662286e..f22443606 100644
--- a/.codex/agents/bkit-build-plan-gaps-remediate.toml
+++ b/.codex/agents/bkit-build-plan-gaps-remediate.toml
@@ -98,8 +98,8 @@ developer_instructions = """
 9. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass. **If** changed source exists and Context names a group gate or a holistic gate → run that command after each fix until it exits 0:
    - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static-unit --who="{HELPER_WHO}"` instead.
    - With no source change, return to the workflow for repeat gates.
-   - **If** the group gate or the holistic gate exits 81 → another run holds the machine-wide tests lock: run the same command again. Count the wait as no gap and no reason to edit code.
-   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
+   - **If** the group gate or the holistic gate exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the same command again. Count the wait as no gap and no reason to edit code.
+   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - Treat each later stage failure as another gap.
    - Before fixing a failure, find every test and source sharing its assumption.
    - Fix them together.
diff --git a/.codex/agents/bkit-build-plan-tasks.toml b/.codex/agents/bkit-build-plan-tasks.toml
index fa1b4d3e8..638141c62 100644
--- a/.codex/agents/bkit-build-plan-tasks.toml
+++ b/.codex/agents/bkit-build-plan-tasks.toml
@@ -111,7 +111,7 @@ developer_instructions = """
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
 10. Run `bkit tests changed --fallback=bkit:gate:static`. Every local lint and typecheck must pass.
     - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static --who="{HELPER_WHO}"` instead.
-    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
+    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
 11. **If** the tasks are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 12. Set `Verdict` in **Create** with `Edit`:
     - `bkit steps finish` derives the attempt number, and records `Strategy` and the summed `Failures` on the step's row when the header holds them. Write no attempt number, timestamp, invocation id or model name into the log or the header.
diff --git a/.codex/agents/bkit-debug-failure-remediate.toml b/.codex/agents/bkit-debug-failure-remediate.toml
index e499d85da..338e7898a 100644
--- a/.codex/agents/bkit-debug-failure-remediate.toml
+++ b/.codex/agents/bkit-debug-failure-remediate.toml
@@ -79,7 +79,7 @@ developer_instructions = """
    - Task-runner / build config → merge both sides' task definitions.
    - Ordered database migrations → resequence them so each new file sorts after every migration already applied upstream.
 8. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
-   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
+   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
 9. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
 10. **If** the remediations are verified (the tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
diff --git a/.codex/agents/bkit-debug-failure-soak.toml b/.codex/agents/bkit-debug-failure-soak.toml
index 373928739..5416ae9f8 100644
--- a/.codex/agents/bkit-debug-failure-soak.toml
+++ b/.codex/agents/bkit-debug-failure-soak.toml
@@ -84,7 +84,7 @@ developer_instructions = """
 6. **If** this iteration applied a fix:
    - Verify that `git grep --untracked -F '[DEBUG-OBSERVE]'` over the source returns nothing.
    - Run `bkit tests changed --fallback=bkit:gate:static-unit`, and record pass or fail in the log entry.
-   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
+   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
 7. Log the step: append the entry at EOF with Bash `echo {log entry} >> {output}`.
    - **If** the entry spans several lines → append it with a heredoc instead.
    - On success → `DONE — {instrument|fix}: {what} — {evidence / expected effect}`.
diff --git a/.cursor/agents/bkit-build-plan-gaps-remediate.md b/.cursor/agents/bkit-build-plan-gaps-remediate.md
index 71c8f4cad..5c92e8263 100644
--- a/.cursor/agents/bkit-build-plan-gaps-remediate.md
+++ b/.cursor/agents/bkit-build-plan-gaps-remediate.md
@@ -108,8 +108,8 @@ tools:
 9. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass. **If** changed source exists and Context names a group gate or a holistic gate → run that command after each fix until it exits 0:
    - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static-unit --who="{HELPER_WHO}"` instead.
    - With no source change, return to the workflow for repeat gates.
-   - **If** the group gate or the holistic gate exits 81 → another run holds the machine-wide tests lock: run the same command again. Count the wait as no gap and no reason to edit code.
-   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
+   - **If** the group gate or the holistic gate exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the same command again. Count the wait as no gap and no reason to edit code.
+   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - Treat each later stage failure as another gap.
    - Before fixing a failure, find every test and source sharing its assumption.
    - Fix them together.
diff --git a/.cursor/agents/bkit-build-plan-tasks.md b/.cursor/agents/bkit-build-plan-tasks.md
index 7f49dcc2e..c034a24a6 100644
--- a/.cursor/agents/bkit-build-plan-tasks.md
+++ b/.cursor/agents/bkit-build-plan-tasks.md
@@ -121,7 +121,7 @@ tools:
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
 10. Run `bkit tests changed --fallback=bkit:gate:static`. Every local lint and typecheck must pass.
     - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static --who="{HELPER_WHO}"` instead.
-    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
+    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
 11. **If** the tasks are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 12. Set `Verdict` in **Create** with `Edit`:
     - `bkit steps finish` derives the attempt number, and records `Strategy` and the summed `Failures` on the step's row when the header holds them. Write no attempt number, timestamp, invocation id or model name into the log or the header.
diff --git a/.cursor/agents/bkit-debug-failure-remediate.md b/.cursor/agents/bkit-debug-failure-remediate.md
index b74f8471f..9a6221e18 100644
--- a/.cursor/agents/bkit-debug-failure-remediate.md
+++ b/.cursor/agents/bkit-debug-failure-remediate.md
@@ -89,7 +89,7 @@ tools:
    - Task-runner / build config → merge both sides' task definitions.
    - Ordered database migrations → resequence them so each new file sorts after every migration already applied upstream.
 8. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
-   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
+   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
 9. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
 10. **If** the remediations are verified (the tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
diff --git a/.cursor/agents/bkit-debug-failure-soak.md b/.cursor/agents/bkit-debug-failure-soak.md
index d2d23fba6..baa90fcf2 100644
--- a/.cursor/agents/bkit-debug-failure-soak.md
+++ b/.cursor/agents/bkit-debug-failure-soak.md
@@ -96,7 +96,7 @@ tools:
 6. **If** this iteration applied a fix:
    - Verify that `git grep --untracked -F '[DEBUG-OBSERVE]'` over the source returns nothing.
    - Run `bkit tests changed --fallback=bkit:gate:static-unit`, and record pass or fail in the log entry.
-   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
+   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
 7. Log the step: append the entry at EOF with Bash `echo {log entry} >> {output}`.
    - **If** the entry spans several lines → append it with a heredoc instead.
    - On success → `DONE — {instrument|fix}: {what} — {evidence / expected effect}`.
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 35e95c831..3c764d26a 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -682,6 +682,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **If** exit 3 → the repo declares no `bkit:test:file` script; test-first is not enforced → step 7.
    - **If** exit 1 **and** `WRITE_RETRIED` is not held for `GROUP` → a planned test passes, is absent from its report, fails lint or is missing: `WRITE_RETRIED` = `GROUP`, `RED_REPORT` = `docs/plans/{YYYYMM}/logs/{FID}/build-tests-red-{GROUP}-{RED_ATTEMPT}.md` → step 3.
    - **If** exit 1 → the gaps stand and the run goes on; `tests green` lists each as `unproven`, and the owner answers them once, at Step 15 → step 7.
+   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 7. **Subagent:** Invoke `/bkit-build-plan-tasks` using `Task` tool:
    Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
@@ -733,6 +734,7 @@ Run § Pending takeovers first.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --group={GROUP} --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
    ```
+   **If** exit 81 → end turn, re-run this block.
    **If** exit >= 2 → **Failure Path**.
 3. Cut the group's own diff, from the commit it started at:
    ```bash
@@ -855,6 +857,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
       ```
    4. Route — first match wins:
       - **If** exit 0, 1 or 3 → re-run Step 8: the next verify round judges the restored diff, and a test the restore left unproven waits for Step 15 like any other.
+      - **If** exit 81 → end turn, re-run this block.
       - **Else** → **Failure Path**.
 3. **If** `GROUP_BASE` is not held (a Decision Pause re-run or a resume) → re-derive it first:
    ```bash
@@ -1214,6 +1217,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
+   **If** exit 81 → end turn, re-run this block.
    **If** exit >= 2 → **Failure Path**. Hold `unproven` as `UNPROVEN_TESTS`.
    Route:
    - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
diff --git a/.opencode/agents/bkit-build-plan-gaps-remediate.md b/.opencode/agents/bkit-build-plan-gaps-remediate.md
index ab19c94e7..e892e16ad 100644
--- a/.opencode/agents/bkit-build-plan-gaps-remediate.md
+++ b/.opencode/agents/bkit-build-plan-gaps-remediate.md
@@ -109,8 +109,8 @@ tools:
 9. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass. **If** changed source exists and Context names a group gate or a holistic gate → run that command after each fix until it exits 0:
    - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static-unit --who="{HELPER_WHO}"` instead.
    - With no source change, return to the workflow for repeat gates.
-   - **If** the group gate or the holistic gate exits 81 → another run holds the machine-wide tests lock: run the same command again. Count the wait as no gap and no reason to edit code.
-   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
+   - **If** the group gate or the holistic gate exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the same command again. Count the wait as no gap and no reason to edit code.
+   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - Treat each later stage failure as another gap.
    - Before fixing a failure, find every test and source sharing its assumption.
    - Fix them together.
diff --git a/.opencode/agents/bkit-build-plan-tasks.md b/.opencode/agents/bkit-build-plan-tasks.md
index ffb5affd4..73e921e46 100644
--- a/.opencode/agents/bkit-build-plan-tasks.md
+++ b/.opencode/agents/bkit-build-plan-tasks.md
@@ -122,7 +122,7 @@ tools:
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
 10. Run `bkit tests changed --fallback=bkit:gate:static`. Every local lint and typecheck must pass.
     - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static --who="{HELPER_WHO}"` instead.
-    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
+    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
 11. **If** the tasks are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 12. Set `Verdict` in **Create** with `Edit`:
     - `bkit steps finish` derives the attempt number, and records `Strategy` and the summed `Failures` on the step's row when the header holds them. Write no attempt number, timestamp, invocation id or model name into the log or the header.
diff --git a/.opencode/agents/bkit-debug-failure-remediate.md b/.opencode/agents/bkit-debug-failure-remediate.md
index 303a7f3e0..00d906718 100644
--- a/.opencode/agents/bkit-debug-failure-remediate.md
+++ b/.opencode/agents/bkit-debug-failure-remediate.md
@@ -90,7 +90,7 @@ tools:
    - Task-runner / build config → merge both sides' task definitions.
    - Ordered database migrations → resequence them so each new file sorts after every migration already applied upstream.
 8. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
-   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
+   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
 9. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
 10. **If** the remediations are verified (the tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
diff --git a/.opencode/agents/bkit-debug-failure-soak.md b/.opencode/agents/bkit-debug-failure-soak.md
index 5e166bb79..cc4f68d78 100644
--- a/.opencode/agents/bkit-debug-failure-soak.md
+++ b/.opencode/agents/bkit-debug-failure-soak.md
@@ -97,7 +97,7 @@ tools:
 6. **If** this iteration applied a fix:
    - Verify that `git grep --untracked -F '[DEBUG-OBSERVE]'` over the source returns nothing.
    - Run `bkit tests changed --fallback=bkit:gate:static-unit`, and record pass or fail in the log entry.
-   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock: run the command again. A wait is not a failure or a reason to edit code.
+   - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
 7. Log the step: append the entry at EOF with Bash `echo {log entry} >> {output}`.
    - **If** the entry spans several lines → append it with a heredoc instead.
    - On success → `DONE — {instrument|fix}: {what} — {evidence / expected effect}`.
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 60a57cce1..ad9f13d0e 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -686,6 +686,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **If** exit 3 → the repo declares no `bkit:test:file` script; test-first is not enforced → step 7.
    - **If** exit 1 **and** `WRITE_RETRIED` is not held for `GROUP` → a planned test passes, is absent from its report, fails lint or is missing: `WRITE_RETRIED` = `GROUP`, `RED_REPORT` = `docs/plans/{YYYYMM}/logs/{FID}/build-tests-red-{GROUP}-{RED_ATTEMPT}.md` → step 3.
    - **If** exit 1 → the gaps stand and the run goes on; `tests green` lists each as `unproven`, and the owner answers them once, at Step 15 → step 7.
+   - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
 7. **Subagent:** Invoke `/bkit-build-plan-tasks` using `subagent` tool:
    Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
@@ -737,6 +738,7 @@ Run § Pending takeovers first.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --group={GROUP} --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
    ```
+   **If** exit 81 → end turn, re-run this block.
    **If** exit >= 2 → **Failure Path**.
 3. Cut the group's own diff, from the commit it started at:
    ```bash
@@ -859,6 +861,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
       ```
    4. Route — first match wins:
       - **If** exit 0, 1 or 3 → re-run Step 8: the next verify round judges the restored diff, and a test the restore left unproven waits for Step 15 like any other.
+      - **If** exit 81 → end turn, re-run this block.
       - **Else** → **Failure Path**.
 3. **If** `GROUP_BASE` is not held (a Decision Pause re-run or a resume) → re-derive it first:
    ```bash
@@ -1218,6 +1221,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```bash
    "{BKIT}" tests green --file="{STATUS}" --workflow=build --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-final.md"
    ```
+   **If** exit 81 → end turn, re-run this block.
    **If** exit >= 2 → **Failure Path**. Hold `unproven` as `UNPROVEN_TESTS`.
    Route:
    - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
diff --git a/DETAILS.md b/DETAILS.md
index 4bddc977e..1b343b97c 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>352 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2496 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2506 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>518 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>272 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -356,7 +356,7 @@ flowchart LR
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
   n_bkit_core_engine_commands -->|570| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|474| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|478| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|160| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/junit.js b/dist/commands/workflow/junit.js
index f156833ee..475532e6c 100644
--- a/dist/commands/workflow/junit.js
+++ b/dist/commands/workflow/junit.js
@@ -429,16 +429,41 @@ export function parseJunit(xml) {
     }
     return cases;
 }
-/** Run one test file through `bkit:test:file`; the report is read and removed. */
-export function runTestFile(top, test, log) {
+/**
+ * Run one test file through `bkit:test:file`; the report is read and removed. Waits for the
+ * machine's 1-minute load to fall below the configured limit before starting the command.
+ */
+export function runTestFile(top, test, log, opts = {}) {
     const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-test-report-"));
     const report = path.join(dir, "junit.xml");
     const statusFile = path.join(dir, "lock-status");
     const command = [...scriptCommand(BKIT_TEST_FILE_SCRIPT), test];
-    const exitCode = runToLog(command, top, log, {
-        [REPORT_ENV]: report,
-        [LOCK_STATUS_FILE_ENV]: statusFile,
-    });
+    const effective = { ...(opts.base ?? process.env) };
+    const room = waitForRoom({ cwd: top, env: effective, note: opts.note });
+    let exitCode;
+    if (!room.ok) {
+        const line = `${room.message} — not started\n`;
+        fs.mkdirSync(path.dirname(log), { recursive: true });
+        fs.writeFileSync(log, line, "utf-8");
+        writeLockStatus(statusFile, {
+            lock: "tests",
+            outcome: "load-high",
+            holder: room.message,
+        });
+        exitCode = 75;
+    }
+    else {
+        const nextEnv = {
+            [REPORT_ENV]: report,
+            [LOCK_STATUS_FILE_ENV]: statusFile,
+            [BKIT_LOAD_CHECKED]: "1",
+        };
+        if (room.waitedS > 0) {
+            const budgetS = resolveLoadBudgetS(effective);
+            nextEnv.LOCAL_STACK_LOCK_WAIT_S = String(Math.max(0, budgetS - room.waitedS));
+        }
+        exitCode = runToLog(command, top, log, nextEnv, opts.base);
+    }
     const lockStatus = readLockStatus(statusFile);
     const cases = fs.existsSync(report) ? parseJunit(fs.readFileSync(report, "utf-8")) : null;
     fs.rmSync(dir, { recursive: true, force: true });
diff --git a/dist/commands/workflow/tests-base.js b/dist/commands/workflow/tests-base.js
index 015831c29..4cb811f49 100644
--- a/dist/commands/workflow/tests-base.js
+++ b/dist/commands/workflow/tests-base.js
@@ -563,7 +563,7 @@ function diagnoseFailures(top, cwd, workflow, gateLog, statusPath, outbox, warn)
             (original.file === null || safeRelative(original.file) === file) &&
             (candidate.file === null ? original.file === null : safeRelative(candidate.file) === file);
         const output = path.join(dir, `${index}.log`);
-        const ran = runTestFile(top, file, output);
+        const ran = runTestFile(top, file, output, { note: warn });
         const lock = classifyLockOutcome(ran.exitCode, ran.lockStatus);
         const cases = ran.cases;
         const claimed = new Set();
@@ -808,16 +808,20 @@ export const testsBaseVerb = {
             const status = install(tmp, ctx.log, { preferOffline: true });
             if (status !== 0)
                 return { ...result, reason: `base install failed (exit ${status})` };
-            files.forEach((f, n) => {
+            for (const [n, f] of files.entries()) {
                 if (!fs.existsSync(path.join(tmp, f)))
-                    return;
+                    continue;
                 const targetLog = path.join(logDir, `${n}.log`);
                 refuseUnsafeTarget(top, logDir, "dir", logDir);
                 refuseUnsafeTarget(top, targetLog, "file", targetLog);
-                const ran = runTestFile(tmp, f, targetLog);
+                const ran = runTestFile(tmp, f, targetLog, { note: ctx.log });
+                if (classifyLockOutcome(ran.exitCode, ran.lockStatus) === "lock-wait") {
+                    const holder = ran.lockStatus?.holder ?? "tests lock held";
+                    return { ...result, reason: `not run: ${holder}` };
+                }
                 result.files.set(f, ran.cases);
                 result.exits.set(f, ran.exitCode);
-            });
+            }
             return result;
         };
         const run = await withCleanup(baseRun, () => dropLandTree(top, tmp));
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index 84cc58b78..e0edb4b92 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -25,7 +25,7 @@ import { clampLogPath } from "../../ledgers/clamp-log.js";
 import { COMPACT_LEDGERS } from "../../ledgers/compact.js";
 import { fold, normalizeEvent } from "../../ledgers/telemetry.js";
 import { appendLine, createExclusive, statusTimestamp, validateCiSelection, testRunProblem, } from "../../ledgers/status.js";
-import { CommandError, EXIT, git, outboxRel, outboxRoot, runGit, wholeNumber, } from "../lib.js";
+import { CommandError, EXIT, classifyLockOutcome, git, outboxRel, outboxRoot, runGit, wholeNumber, } from "../lib.js";
 import { parseJson } from "../../shared/json.js";
 import { oneLine } from "../../shared/text.js";
 import { readPackageJson } from "../../shared/package-json.js";
@@ -36,7 +36,7 @@ import { CODE_SPAN, NO_MARKERS_REASON, derivedTestMatrix, fenceNeverClosed, isEn
 import { PLAN_TESTS_STEP, writeStepRow } from "./steps.js";
 import { activeRunStart } from "./counters.js";
 import { resolveGroupStartSha } from "./open-decision.js";
-import { FAILED_TESTS_CAP, REPORT_ENV, caseLabel, checkoutRelPath, failedTestsField, fileHash, inventoryJunitReports, reportFailures, publishTargetProblem, resolvePreservingLeaf, runGateUnderLock, runTestFile, runToLog, } from "./junit.js";
+import { BKIT_LOAD_CHECKED, FAILED_TESTS_CAP, REPORT_ENV, caseLabel, checkoutRelPath, failedTestsField, fileHash, inventoryJunitReports, reportFailures, publishTargetProblem, resolveLoadBudgetS, resolvePreservingLeaf, runGateUnderLock, runTestFile, runToLog, waitForRoom, } from "./junit.js";
 import { clampFile } from "./context.js";
 import { minPushPathspecs } from "../ci/ci.js";
 import { requiredPushGate, runWithReceipt } from "../ci/push-gate.js";
@@ -2893,7 +2893,7 @@ export const testsCommand = {
             },
         },
         red: {
-            summary: "Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 2 no unconsumed build-plan-tests row for the group in an active run, 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run.",
+            summary: "Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 2 no unconsumed build-plan-tests row for the group in an active run, 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run, 81 tests lock held or machine load stayed at or above its limit (nothing written).",
             use: "workflow",
             flags: [
                 FILE_FLAG,
@@ -3085,7 +3085,17 @@ export const testsCommand = {
                             continue;
                         const runLog = path.join(dir, "run.log");
                         if (lint) {
-                            const linted = runToLog([...scriptCommand(BKIT_LINT_FILE_SCRIPT), file], top, runLog);
+                            const room = waitForRoom({ cwd: top, env: process.env, note: ctx.log });
+                            if (!room.ok) {
+                                ctx.log(`${room.message} — not started`);
+                                return EXIT.AGENT_WAIT;
+                            }
+                            const lintEnv = { [BKIT_LOAD_CHECKED]: "1" };
+                            if (room.waitedS > 0) {
+                                const budgetS = resolveLoadBudgetS(process.env);
+                                lintEnv.LOCAL_STACK_LOCK_WAIT_S = String(Math.max(0, budgetS - room.waitedS));
+                            }
+                            const linted = runToLog([...scriptCommand(BKIT_LINT_FILE_SCRIPT), file], top, runLog, lintEnv);
                             outputs.push({
                                 title: `Lint output — \`${file}\``,
                                 text: fs.readFileSync(runLog, "utf-8"),
@@ -3102,11 +3112,17 @@ export const testsCommand = {
                                 continue;
                             }
                         }
-                        const { exitCode, cases } = runTestFile(top, file, runLog);
+                        const ran = runTestFile(top, file, runLog, { note: ctx.log });
+                        const { exitCode, cases } = ran;
                         outputs.push({
                             title: `Runner output — \`${file}\``,
                             text: fs.readFileSync(runLog, "utf-8"),
                         });
+                        if (classifyLockOutcome(exitCode, ran.lockStatus) === "lock-wait") {
+                            if (ran.lockStatus?.holder)
+                                ctx.log(`${ran.lockStatus.holder} — not started`);
+                            return EXIT.AGENT_WAIT;
+                        }
                         if (COULD_NOT_RUN_EXIT_CODES.has(exitCode)) {
                             ctx.log(couldNotRun(BKIT_TEST_FILE_SCRIPT, exitCode));
                             return EXIT_COULD_NOT_RUN;
@@ -3202,7 +3218,7 @@ export const testsCommand = {
             },
         },
         green: {
-            summary: "Audit a plan's test-first evidence (each TEST FIRST test red at its group's tests step, by the build-tests-red row, or accepted there as passing before any task code; the named test passing now); a taken-over test is listed under takenOver with its diff since the earlier task's red, never as a gap or unproven; exit 0 no gaps, 1 gaps or a plan with no task markers.",
+            summary: "Audit a plan's test-first evidence (each TEST FIRST test red at its group's tests step, by the build-tests-red row, or accepted there as passing before any task code; the named test passing now); a taken-over test is listed under takenOver with its diff since the earlier task's red, never as a gap or unproven; exit 0 no gaps, 1 gaps or a plan with no task markers, 4 a script could not run, 81 tests lock held or machine load stayed at or above its limit (nothing written).",
             use: "workflow",
             flags: [
                 FILE_FLAG,
@@ -3308,21 +3324,26 @@ export const testsCommand = {
                 const rows = [];
                 const outputs = [];
                 const greens = new Map();
-                /** One run per test file; null when the script could not run. */
+                /** One run per test file; "could-not-run" or "lock-wait" when the script did not run. */
                 const greenRun = (test) => {
                     const cached = greens.get(test);
                     if (cached !== undefined)
                         return cached;
                     const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-test-green-"));
                     const runLog = path.join(dir, "output.log");
-                    const { exitCode, cases } = runTestFile(top, test, runLog);
+                    const ran = runTestFile(top, test, runLog, { note: ctx.log });
                     const tail = tailLines(runLog, DEFAULT_TAIL).join("\n");
                     fs.rmSync(dir, { recursive: true, force: true });
-                    if (COULD_NOT_RUN_EXIT_CODES.has(exitCode)) {
-                        ctx.log(couldNotRunMessage(exitCode));
-                        return null;
+                    if (classifyLockOutcome(ran.exitCode, ran.lockStatus) === "lock-wait") {
+                        if (ran.lockStatus?.holder)
+                            ctx.log(`${ran.lockStatus.holder} — not started`);
+                        return "lock-wait";
+                    }
+                    if (COULD_NOT_RUN_EXIT_CODES.has(ran.exitCode)) {
+                        ctx.log(couldNotRunMessage(ran.exitCode));
+                        return "could-not-run";
                     }
-                    const run = { cases, tail };
+                    const run = { cases: ran.cases, tail };
                     greens.set(test, run);
                     return run;
                 };
@@ -3407,7 +3428,9 @@ export const testsCommand = {
                             continue;
                         }
                         const green = greenRun(t.test);
-                        if (green === null)
+                        if (green === "lock-wait")
+                            return EXIT.AGENT_WAIT;
+                        if (green === "could-not-run")
                             return EXIT_COULD_NOT_RUN;
                         const why = judgeGreen(green.cases, t.name);
                         row.green = why === null ? "passed" : "not passed";
diff --git a/docs/capabilities.md b/docs/capabilities.md
index fe7eb0ae7..4f95087d6 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>352 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2496 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2506 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>518 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>272 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -135,7 +135,7 @@ flowchart LR
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
   n_bkit_core_engine_commands -->|570| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|474| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|478| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|160| n_bkit_core_engine_shared
@@ -272,7 +272,7 @@ flowchart LR
       end
       n_bkit_core_engine_commands_install_doctor[".bkit/core/engine/commands/install/doctor<br/>8 symbols · 1 files"]
       n_bkit_core_engine_commands_land["land<br/>17 symbols · 1 files"]
-      n_bkit_core_engine_commands_lib["lib<br/>98 symbols · 1 files"]
+      n_bkit_core_engine_commands_lib["lib<br/>99 symbols · 1 files"]
       n_bkit_core_engine_commands_setup_setup[".bkit/core/engine/commands/setup/setup<br/>11 symbols · 1 files"]
       subgraph gn_bkit_core_engine_commands_workflow[".bkit/core/engine/commands/workflow"]
         n_bkit_core_engine_commands_workflow_audit_report["audit-report<br/>27 symbols · 1 files"]
@@ -286,7 +286,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_fids["fids<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_guard["guard<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_issues["issues<br/>50 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_junit["junit<br/>34 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_junit["junit<br/>43 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_ledgers["ledgers<br/>148 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_locks["locks<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loops["loops<br/>8 symbols · 1 files"]
@@ -376,6 +376,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_counters -->|28| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_counters -->|28| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_status -->|28| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_tests -->|26| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_context -->|25| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|25| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests -->|24| n_bkit_core_engine_commands_workflow_plan_blocks
@@ -384,10 +385,9 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_worktrees -->|24| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_checks_after_tools -->|23| n_bkit_core_engine_install_project_docs
   n_bkit_core_engine_commands_workflow_summary_findings -->|23| n_bkit_core_engine_commands_workflow_challenge
-  n_bkit_core_engine_commands_workflow_tests -->|23| n_bkit_core_engine_commands_workflow_junit
+  n_bkit_core_engine_commands_workflow_tests -->|22| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_tools_instructions -->|22| n_bkit_core_engine_tools_instructions_sources
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
-  n_bkit_core_engine_commands_workflow_tests -->|21| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_checks_tips_catalogue -->|20| n_bkit_core_engine_checks_tips_detect
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_land
@@ -399,6 +399,7 @@ flowchart LR
   n_bkit_core_engine_commands_analysis -->|19| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_lib -->|19| n_bkit_core_engine_ledgers_journal
   n_bkit_core_engine_commands_workflow_decisions -->|19| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_junit -->|19| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|19| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_tasks -->|19| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_tracker -->|19| n_bkit_core_engine_ledgers_status
@@ -448,7 +449,6 @@ flowchart LR
   n_bkit_core_engine_commands_ci_push_gate -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_context -->|13| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_decisions -->|13| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_junit -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_tasks -->|13| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_tracker -->|13| n_bkit_core_engine_shared_json
@@ -827,7 +827,7 @@ flowchart LR
   linkStyle 88 stroke:#59636e,stroke-width:6px
   linkStyle 89 stroke:#59636e,stroke-width:6px
   linkStyle 90 stroke:#59636e,stroke-width:6px
-  linkStyle 91 stroke:#59636eb3,stroke-width:3px
+  linkStyle 91 stroke:#59636e,stroke-width:6px
   linkStyle 92 stroke:#59636eb3,stroke-width:3px
   linkStyle 93 stroke:#59636eb3,stroke-width:3px
   linkStyle 94 stroke:#59636eb3,stroke-width:3px
diff --git a/docs/testing.md b/docs/testing.md
index 42fae4755..a9b55292a 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -697,6 +697,7 @@ Wrap each test-running `bkit:gate:*` script with the adopted machine lock (`.bki
 - Exit 75 with `lock=tests` and `outcome=gave-up` becomes exit 81 with `lockHolder` from `holder=`. Exit 73 with `lock=tests` and `outcome=refused`, or exit 124 with `lock=tests` and `outcome=held-too-long`, becomes exit 4: a `test-run` row with a null verdict, never `FAIL`. A lock wait writes no `test-run` status row. Any other result is a gate failure (exit 1): exit 75, 73 or 124 with no file, an empty file or a file for another lock. A raw gate caller sees exit 75 and the printed holder line. A consumer copy of the script that never writes the file therefore reads a give-up as a gate failure.
 - Agents' own runs, before a commit and while working, name each test file (`Local tests` in `.agents/rules.md`); a `/bkit-*` step's named command is the only wider run, so only those commands queue for the lock.
 - Light runs (`bkit tests red`, `green` and `bkit:test:file`) take no tests lock. Nested wraps reuse the live parent's tests lock. `CI=true` / `CI=1` bypasses locking.
+- **Machine load limit:** Before starting any gate, `bkit:lint:file` or `bkit:test:file` command, the engine checks the machine's 1-minute load against `bkit.workflows.maxLoadPerCore × os.availableParallelism()` (`package.json`, seeded default `1`; `0` turns the check off; invalid values fall back to `1`). While the load is at or above the limit, the runner polls every 5 seconds and logs a waiting note once a minute, sharing the host wait budget (`--lock-wait-s`, else `LOCAL_STACK_LOCK_WAIT_S`, else `BKIT_LOCK_WAIT_S`, else 60 s) with the tests-lock wait that follows. When the budget runs out, nothing starts: the runner writes the give-up line to its log and `outcome=load-high` with `holder=1-minute load …` to the tests-lock status file, and exits 75, which maps to exit 81 (`lockHolder` holds the load reading; `bkit tests base` gives verdict `unknown` with `not run: {holder}`, and `--diagnose` gives that file a null verdict). Runs off the `LOCAL` runtime (CI and cloud sessions), landing gates (`checkLanding`, `gateMerged`) and nested calls carrying `BKIT_LOAD_CHECKED=1` (set by every test verb on the command it starts) skip the check. In this repo's own Vitest suite, `vitest.setup.ts` sets `BKIT_LOAD_CHECKED=1` in every worker so fixture CLI calls never wait on the machine's real load (tests of the check clear it explicitly).
 - `BKIT_TEST_SLOTS` sets the number of tests slots. The default is 2 slots on 8 or more cores for a local run, else 1; every other runtime defaults to 1 slot. A run is not local when `BKIT_RUNTIME` is set to anything but `LOCAL`; with it unset, when `.bkit/.runtime-cursor` exists in the main checkout or `CLAUDE_CODE_REMOTE` is truthy. An invalid value falls back to that default. Set it per machine, never per repo. The value is per process: set it in every place runs start from (the shell profile and each host's user-level settings) or nowhere, because runs that read different values can hold `tests` slots at once. The lock exports `BKIT_TEST_WORKERS`, which follows the chosen slot count, for the consumer to pass to its runner. Live load never decides the count.
 - `bash scripts/ci/bkit-machine-lock.sh slots` prints `slots=N workers=N` from that same rule without taking a lock, so anything that must size itself before it takes the lock asks the script.
 - The CLI wait defaults to `BKIT_LOCK_WAIT_S`, else 60 seconds; `--lock-wait-s=0` tries once. Claude Code ships `BKIT_LOCK_WAIT_S=1200`; other hosts use the shorter wait and re-run on exit 81 (`.bkit/providers.md` § Long-running shell commands); a re-run within 120 seconds keeps its place in line.
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 37b735dad..52214728c 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -1,10 +1,10 @@
 {
   "prompts": {
-    "ceiling": 84100,
-    "reason": "885 landing: 885 own growth already raised on its branch (prompts +443, workflows +49) plus the owner's 11 Dec Decision order and Smallest change wording (prompts +127), on top of dev's 1180 limits"
+    "ceiling": 84150,
+    "reason": "1225: Q8 A exit-81 routes in bkit-build.md and load-wait wording in prompts"
   },
   "workflows": {
-    "ceiling": 56204,
-    "reason": "885 landing: 885 own growth already raised on its branch (prompts +443, workflows +49) plus the owner's 11 Dec Decision order and Smallest change wording (prompts +127), on top of dev's 1180 limits"
+    "ceiling": 56242,
+    "reason": "1225: Q8 A exit-81 routes in bkit-build.md and load-wait wording in prompts"
   }
 }
diff --git a/vitest.setup.ts b/vitest.setup.ts
index 3f36de45f..ae6342e04 100644
--- a/vitest.setup.ts
+++ b/vitest.setup.ts
@@ -85,9 +85,11 @@ delete process.env.ANTIGRAVITY_APP_DATA_DIR;
 // write into the live run. A test of the journal sets `BKIT_ENGINE_JOURNAL` itself.
 process.env.BKIT_ENGINE_JOURNAL = "off";
 
-// Fixture CLI calls never wait on the machine's real 1-minute load (`commands/workflow/junit.ts`).
+// Fixture CLI calls never wait on the machine's real 1-minute load (`commands/workflow/junit.ts`),
+// and never inherit an outer gate's `LOCAL_STACK_LOCK_WAIT_S` over a test's own `BKIT_LOCK_WAIT_S`.
 // Tests of the load check delete `BKIT_LOAD_CHECKED` or pass an explicit environment without it.
 process.env.BKIT_LOAD_CHECKED = "1";
+delete process.env.LOCAL_STACK_LOCK_WAIT_S;
 
 // Corepack resolves its cache under `XDG_CACHE_HOME` when `COREPACK_HOME` is unset, so pin
 // `COREPACK_HOME` before redirecting `XDG_CACHE_HOME` to reuse the host's cached pnpm across
