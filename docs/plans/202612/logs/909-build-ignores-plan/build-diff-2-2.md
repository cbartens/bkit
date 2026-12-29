diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-convert.md b/.agents/plugins/bkit/agents/bkit-build-plan-convert.md
index af20593d0..17791adca 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-convert.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-convert.md
@@ -70,18 +70,19 @@ tools:
 3. Set up the plan file:
    - **If** the plan file exists → keep non-runbook sections as written, add or refresh `Documentation Consultation` from step 1, reset `Sensitive-file changes` to `None` unless `Breaking Changes confirmed` is ticked, and rewrite the runbook.
    - **Else** → create the plan with `# {title} Implementation Plan`, `## Context` (1-3 lines), `## Narrative`, `## Success Criteria`, `## Out of Scope` (verbatim from inputs), `## Breaking Changes & Naming Review` (`**Sensitive-file changes:** None`), `## Alternative Approaches & Recommendations`, `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
-   - **If** an input carries `Smallest fix`, `How it was found` or an earlier owner choice that the first `Alternative Approaches & Recommendations` entry lacks → add it there word for word, as a suggestion: the plan keeps the issue as written unless an owner choice picked it, never leaving out a safeguard, test or observability part.
-   - In both cases, carry over every end state and test that the inputs name, in their order. You may tighten them, but never weaken them.
+   - **If** an input carries `Smallest fix`, `How it was found` or an owner choice missing from the first `Alternative Approaches & Recommendations` entry → copy it verbatim as a suggestion. Keep the issue as written unless an owner choice picked it, keeping every safeguard, test and observability part.
+   - Carry over every input end state and test in order. Tighten them, never weaken them.
+   - Mark up to two riskiest assumptions, names, or revision `Dropped` items with `[check this first]` inline, leaving missing sections absent.
 4. Split the work into tasks, each one a testable change, and group the tasks in build order:
-   - Keep each group within the per-group plan caps that your Context names (`bkit.workflows.tasks`: tasks, and `TEST FIRST` tests in all).
-   - In each group, `DEPENDS ON` names only tasks in earlier groups or in the same group.
+   - Keep each group within the Context plan caps (`bkit.workflows.tasks`: tasks and total `TEST FIRST` tests).
+   - In each group, `DEPENDS ON` names only earlier or same-group tasks.
    - Number the tasks from 1 across the whole plan.
 5. Per task, the fields as sub-bullets: `CREATE` / `READ` / `UPDATE` / `DELETE` name only files you opened this session, one field line per reference; a symbol you did not find → name the file alone (`` `{file}`: {what} ``). `DONE WHEN` = a codebase-verifiable end state. `TEST FIRST` = one or more tests, within the per-task plan caps your Context names (tests, test files), or `n/a — {reason}` for no behaviour change. NEVER write `TEST EXCEPTION` of your own; copy each `TEST EXCEPTION` field an input writes into its task, word for word.
-6. For each `CREATE` file, add one `NEW` row to `Reuse Inventory` that records the search you ran and why nothing existing fits.
+6. For each `CREATE` file, add a `NEW` `Reuse Inventory` row recording your search and why nothing existing fits.
 7. Run the supplied check command, at most 3 times in all. Route each run — first match wins:
    - **If** it exits 0 → stop.
    - **If** it exits non-zero on the third run → stop, and leave the plan as it stands.
-   - **If** it exits non-zero → fix each problem its report lists, and run it again.
+   - **If** it exits non-zero → fix each reported problem and rerun.
 
 **Output format:**
 
diff --git a/.agents/plugins/bkit/agents/bkit-plan-generate.md b/.agents/plugins/bkit/agents/bkit-plan-generate.md
index fcc28f1af..4102d3d38 100644
--- a/.agents/plugins/bkit/agents/bkit-plan-generate.md
+++ b/.agents/plugins/bkit/agents/bkit-plan-generate.md
@@ -107,7 +107,7 @@ tools:
 4. Update **Create** — replace each `PENDING` via `Edit` as content becomes available.
    - Write each section group before reading for the next. Do not defer writing to a final pass.
    - **If** a section has nothing to hold → `None`.
-5. Fill the template sections in the dependency order below, not template order.
+5. Fill template sections in dependency order, not template order.
    - Take each section's shape from `docs/templates/bkit-plan.md` and every rule from this prompt.
    - Leave the human-confirmation boxes unchecked.
 6. Foundation — testable contract:
@@ -115,7 +115,7 @@ tools:
    - `Acceptance Scenario`.
    - `Derived Test Matrix`.
 7. Investigation & prerequisites:
-   - `Open Questions & Assumptions`.
+   - `Open Questions & Assumptions`: mark up to two riskiest assumptions or names `[check this first]`.
    - `Pre-Flight / Dependencies`.
    - `Documentation Consultation`, from step 3.
 8. Design:
diff --git a/.agents/plugins/bkit/agents/bkit-plan-update.md b/.agents/plugins/bkit/agents/bkit-plan-update.md
index 1405e6983..8260709a5 100644
--- a/.agents/plugins/bkit/agents/bkit-plan-update.md
+++ b/.agents/plugins/bkit/agents/bkit-plan-update.md
@@ -88,6 +88,7 @@ tools:
    - A critique may edit the task text around them.
    - A critique may change `DONE WHEN` and `TEST FIRST` only to make them more testable or more checkable in the codebase (`n/a` → named tests included). Never remove or weaken them.
 6. Keep each human-confirmation checkbox as you found it. NEVER tick or clear one.
+   - Preserve existing `[check this first]` markers.
 7. Apply every `CRITICAL` item. No consensus is required. **If** findings conflict → prefer the stricter wording.
 8. Apply each `OPTIONAL` item by `Decision order`. No consensus is required. **If** it conflicts with an applied `CRITICAL` item or expands scope → skip it.
 9. **If** an input carries `Suggested Scope Expansion` candidates → write them into the plan's `Suggested Scope Expansion`, per **Suggested Scope Expansion** above.
diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index f2804d30a..4516cfb9b 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -181,7 +181,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    The original red gate retains its routing after diagnostic success. Keep assertion, elapsed-bound, subprocess-timeout and lock-wait evidence. Cause remains unknown.
 
    Write the decision file `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md` with the file tool:
-   - Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
+   - Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary|plan}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
    - One question per item, in item order, from `Q2` when the pause has a loop (`PAUSE_LOOP` set, or `TESTS_LOOP`), else from `Q1`:
      ```
      **Q{n} — {title}:** {question}
@@ -211,6 +211,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → per unresolved `BLOCKED` line naming `Sensitive files: {file} not approved` in the latest `build-failure-remediate-*-log.md`, write one untasked `Sensitive files` item above plus option `Stop` (`Fix now` approves for Step 14); else write no items.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per `UNPROVEN_TESTS` entry, titled with task number and test name, for planned tests that never failed before their code existed. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
+   - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one item titled `Plan review` naming `[check this first]` points, options `Accept` and `Stop`, `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
@@ -270,7 +271,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
        - Give the field one sub-bullet per test, in `TEST FIRST` form, each ending `— {human's reason} (owner, {YYYY-MM-DD})`.
        - **If** the task has no `TEST FIRST` → the field holds `{human's reason} (owner, {YYYY-MM-DD})` alone.
        - The field replaces the task's existing `TEST EXCEPTION` field; NEVER add a second one.
-     - **Else**:
+     - **Else if** `From:` is not `plan`:
        - Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), passing `--invocation` from `status invocation --workflow=build --step={FROM_STEP} --file="{STATUS}"` (`FROM_STEP` per `From:`: `build-plan-verify[-holistic]`, `build-run-tests`, `build-challenge`) and no `by`. Name `{FID}`, step `{PAUSE_STEP}` and the gap or finding in `summary`, with `rationale` = `accepted by owner: {human's reason}`.
        - **If** the item is a challenge task → also tick it `[x]` in the plan and end its title with ` — accepted by owner`.
    - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship asks the owner to confirm it later.
@@ -537,7 +538,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```
    Route:
    - **If** exit 0 **and** `CONVERTED` is not held **and** `NEWER_COMMENTS` = 0 → sub-step 4.
-   - **If** exit 0 **and** `CONVERTED` is held → Step 5.
+   - **If** exit 0 **and** `CONVERTED` is held → sub-step 5.
    - **If** `CONVERTED` is not held **and** (exit 0 with `NEWER_COMMENTS` > 0, **or** exit 2 with no `docs/plans/{YYYYMM}/{FID}-plan.md`, **or** exit 1 with `markers`, `packing`, `matrix` or `supersession` problems) → sub-step 2.
    - **If** exit 1 **and** `CONVERTED` is held **and** `CONVERT_RETRY` is not held → `CONVERT_RETRY` = the printed `problems` → sub-step 2.
    - **Else** → **Failure Path** naming each problem in the report.
@@ -549,11 +550,29 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-convert --file="{STATUS}" --attempt-of=build-plan-convert:next --artifact=docs/plans/{YYYYMM}/{FID}-plan.md --optional-artifact=docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md --number=4 --post --title="Plan Convert" --message="chore({FID}): plan-convert attempt <attempt>"
    ```
-4. Plan already in task-block form: finish the step with no agent and no artifact, its comment naming the skip:
+4. Plan already in task-block form: finish with no agent or artifact, its comment naming the skip:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-convert --file="{STATUS}" --attempt=1 --number=4 --post --title="Plan Convert" --comment-field="Status=skipped (plan already in task-block form)" --message="chore({FID}): plan-convert skipped"
    ```
-   Every outcome → Step 5.
+   Every outcome → sub-step 5.
+5. Plan summary and review (`PAUSE_STEP` = 4, `PAUSE_POINT` = `build.plan`, `PAUSE_QUESTION` = `PLAN_REVIEW`):
+   ```bash
+   "{BKIT}" counters max --point=build.plan --file="{STATUS}" --workflow=build
+   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-decision --position=next
+   ```
+   Hold `value` as `DECISION`.
+   ```bash
+   "{BKIT}" plans summary --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --status="{STATUS}" --decision-file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
+   ```
+   Hold `commentFile` as `PLAN_SUMMARY_FILE`, `reviewed` as `PLAN_REVIEWED` and `checkFirst` as `CHECK_FIRST`.
+   **Skip if** `ISSUE_ID` empty. Post summary:
+   ```bash
+   "{BKIT}" issues comment --post --purpose=attention --workflow=build --step-number=4 --step-title="Plan Summary" --file="{STATUS}" --issue="{ISSUE_ID}" --body-file="{PLAN_SUMMARY_FILE}"
+   ```
+   **If** `tracker.done` = false → post its printed payload via the tracker MCP.
+   Route:
+   - **If** `PLAN_REVIEWED` = false → **Decision Pause** (`From: plan`, `Question: PLAN_REVIEW`).
+   - **Else** → Step 5.
 
 ### 🔒 Gate 4 — Plan Convert
 
@@ -575,7 +594,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** exit 12 → sub-step 2.
    - **If** exit 0 → hold `value` as `BASE_SHA`, `against` as `CURRENT_AGAINST` → sub-step 3.
    - **Else** → **Failure Path**.
-2. The plan has no anchor. Finish the step with no agent and no artifact, and let its comment name the skip:
+2. The plan has no anchor. Finish the step with no agent or artifact, naming the skip:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-current --file="{STATUS}" --attempt=1 --number=5 --post --title="Plan Current" --comment-field="Status=skipped (no plan anchor)" --message="chore({FID}): plan-current skipped"
    ```
@@ -624,7 +643,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 
 ## Pending takeovers
 
-A takeover task rewrites an earlier task's planned test that a later change contradicts. A code step's `steps finish` adds the task and its group to the plan on refusal. Step 8 and resumed gate re-runs run this section first, so each takeover group's tests are recorded before a verify or a gate reads the plan; Step 7 writes the group's code when the Group Loop reaches it.
+A takeover task rewrites an earlier planned test contradicted by a later change. `steps finish` adds the task and group on refusal. Step 8 and resumed gate re-runs run this section first to record takeover tests before verification; Step 7 writes their code in the Group Loop.
 
 1. Read the takeover group whose tests are not recorded yet:
    ```bash
@@ -632,10 +651,10 @@ A takeover task rewrites an earlier task's planned test that a later change cont
    ```
 2. **If** `pending` != null → record the group's tests now:
    - Hold `GROUP` as `TAKEOVER_RETURN`, then set `GROUP` = `pending.group`.
-   - Run Step 7 sub-steps 3-6 for that group. Where they route to step 7, come back here instead: the Group Loop writes the group's code later.
+   - Run Step 7 sub-steps 3-6 for that group, returning here where they route to step 7.
    - Set `GROUP` = `TAKEOVER_RETURN`.
    - Re-run from step 1.
-3. Go back to where this section was run from.
+3. Return to the caller.
 
 ---
 
@@ -649,9 +668,9 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-1. Brief the first group with an open task. An open task is one neither ticked `[x]` nor logged `DONE` in a `build-plan-tasks-*-log.md`.
-   Once per run, first: **If** the session prompt (`{SESSION_DIR}/prompt.md`) carries run instructions beyond naming the issue, such as a redo, a resume or a constraint → write them word for word to `{SESSION_DIR}/brief-note.md`.
-   Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
+1. Brief the first group with an open task (neither ticked `[x]` nor logged `DONE` in `build-plan-tasks-*-log.md`).
+   Once per run: **If** `{SESSION_DIR}/prompt.md` carries run instructions beyond the issue (redo, resume, constraint) → copy them verbatim to `{SESSION_DIR}/brief-note.md`.
+   Drop `--note-file` when `{SESSION_DIR}/brief-note.md` is absent:
    ```bash
    "{BKIT}" context brief --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --next --dir="docs/plans/{YYYYMM}/logs/{FID}" --file="{STATUS}" --note-file="{SESSION_DIR}/brief-note.md"
    ```
@@ -664,12 +683,11 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```bash
    "{BKIT}" steps done --workflow=build --step=build-group-start --file="{STATUS}" --group={GROUP} --commit=none >/dev/null || exit 1
    ```
-3. Brief the group's planned tests:
-   Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
+3. Brief the group's planned tests, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
    ```bash
    "{BKIT}" context brief --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tests-only --dir="docs/plans/{YYYYMM}/logs/{FID}" --file="{STATUS}" --note-file="{SESSION_DIR}/brief-note.md"
    ```
-   Hold `artifact` as `WRITE_BRIEF` and `tests` as `WRITE_LEFT`. The brief leaves out every test a `build-tests-red` row of the group already proved red. **If** `WRITE_LEFT` = 0 → step 7.
+   Hold `artifact` as `WRITE_BRIEF` and `tests` as `WRITE_LEFT` (tests already proved red are omitted). **If** `WRITE_LEFT` = 0 → step 7.
 4. **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-build-plan-tests.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):
    Context: You are a subagent in the Build phase. Write the planned tests of group `{GROUP}` from the brief `{WRITE_BRIEF}`; append to the existing log. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls). Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `RED_REPORT` is held → add `Your tests were run: read '{RED_REPORT}' and rewrite only the tests it lists as vacuous, missing, no-report or lint.`
    Read: `{WRITE_BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when writing tests; do not revise plan), `{RED_REPORT}` (if held), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
@@ -1340,7 +1358,7 @@ Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    - **If** exit 0 → `FORCE_BUILD` = true → sub-step 3.
    - **If** exit 1 → `FORCE_BUILD` = false → sub-step 3.
    - **Else** → **Failure Path**.
-3. Re-read the labels, then close the run once with the block below. The block mirrors the roadmap row to `dev`, closes the run (telemetry, report, artifact links) and commits it. Its commit subject carries ` bkit [auto route]` when the re-read labels hold `bkit:auto`. Retain its outputs before the push so a push retry preserves the original final return. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per re-read `LABELS` entry, empty when no tracker is wired or `ISSUE_ID` is empty:
+3. Re-read labels, mirror the roadmap row to `dev`, close the run and commit it. Its commit carries ` bkit [auto route]` when `bkit:auto` is set. Keep outputs before pushing so retries preserve the final return. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry, empty without a tracker or `ISSUE_ID`:
 
    **If** the no-issue warning was emitted → add `--warning="<that warning>"`.
 
@@ -1361,7 +1379,7 @@ Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    - **If** exit 0 → continue with the next instruction.
    - **Else** → **Failure Path**.
 
-   Hold the close's `commentFile` as `CLOSE_COMMENT_FILE` and `finalReturn` as `FINAL_RETURN`. The close prepares its report for the single completion comment in sub-step 7.
+   Hold `commentFile` as `CLOSE_COMMENT_FILE` and `finalReturn` as `FINAL_RETURN`.
 
    Push with the HEAD-Subject Assertion:
 
@@ -1413,8 +1431,7 @@ Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    ```bash
    "{BKIT}" steps done --workflow=build --step=build-create-pr --file="{STATUS}" --artifact={PR_URL} --commit=none
    ```
-6. Run the CI-Dispatch Gate. It records `build-close-workflow` with its `ciDispatch` verdict, cross-checks the transport and records the close transport.
-   Issue the invocation once and hold its `invocation` as `INVOCATION`:
+6. Run the CI-Dispatch Gate (records `build-close-workflow`, `ciDispatch` verdict and close transport). Issue once and hold `invocation` as `INVOCATION`:
    ```bash
    "{BKIT}" status invocation --workflow=build --step=build-close-workflow --file="{STATUS}"
    ```
@@ -1465,7 +1482,7 @@ Both paths:
 "{BKIT}" steps gate --workflow=build --step=build-create-pr --file="{STATUS}" --artifact={PR_URL}
 ```
 
-**If** `PUBLISH` = false → tick only the items for the close commit, the lock, the final return, the issue update and the artifact links, because the held close commits to the local branch and pushes nothing.
+**If** `PUBLISH` = false → tick only the local close-commit, lock, final-return, issue-update and artifact-link items.
 **Else** → tick every item.
 
 - [ ] Mechanical checks passed (`steps gate`)
diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index 7c7fbddd0..a18bb2a48 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -331,7 +331,7 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
 
 ## 🤖 Confirm Assumed Items
 
-1. List the build's assumed Accepts nobody has confirmed, and read the runtime:
+1. List the build's unreviewed plans and other assumed Accepts nobody has confirmed, and read the runtime:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}"
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=ship
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 0ebbe2f8f..cad6f0b32 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -182,7 +182,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    The original red gate retains its routing after diagnostic success. Keep assertion, elapsed-bound, subprocess-timeout and lock-wait evidence. Cause remains unknown.
 
    Write the decision file `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md` with the file tool:
-   - Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
+   - Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary|plan}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
    - One question per item, in item order, from `Q2` when the pause has a loop (`PAUSE_LOOP` set, or `TESTS_LOOP`), else from `Q1`:
      ```
      **Q{n} — {title}:** {question}
@@ -212,6 +212,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → per unresolved `BLOCKED` line naming `Sensitive files: {file} not approved` in the latest `build-failure-remediate-*-log.md`, write one untasked `Sensitive files` item above plus option `Stop` (`Fix now` approves for Step 14); else write no items.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per `UNPROVEN_TESTS` entry, titled with task number and test name, for planned tests that never failed before their code existed. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
+   - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one item titled `Plan review` naming `[check this first]` points, options `Accept` and `Stop`, `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
@@ -271,7 +272,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
        - Give the field one sub-bullet per test, in `TEST FIRST` form, each ending `— {human's reason} (owner, {YYYY-MM-DD})`.
        - **If** the task has no `TEST FIRST` → the field holds `{human's reason} (owner, {YYYY-MM-DD})` alone.
        - The field replaces the task's existing `TEST EXCEPTION` field; NEVER add a second one.
-     - **Else**:
+     - **Else if** `From:` is not `plan`:
        - Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), passing `--invocation` from `status invocation --workflow=build --step={FROM_STEP} --file="{STATUS}"` (`FROM_STEP` per `From:`: `build-plan-verify[-holistic]`, `build-run-tests`, `build-challenge`) and no `by`. Name `{FID}`, step `{PAUSE_STEP}` and the gap or finding in `summary`, with `rationale` = `accepted by owner: {human's reason}`.
        - **If** the item is a challenge task → also tick it `[x]` in the plan and end its title with ` — accepted by owner`.
    - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship asks the owner to confirm it later.
@@ -538,7 +539,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```
    Route:
    - **If** exit 0 **and** `CONVERTED` is not held **and** `NEWER_COMMENTS` = 0 → sub-step 4.
-   - **If** exit 0 **and** `CONVERTED` is held → Step 5.
+   - **If** exit 0 **and** `CONVERTED` is held → sub-step 5.
    - **If** `CONVERTED` is not held **and** (exit 0 with `NEWER_COMMENTS` > 0, **or** exit 2 with no `docs/plans/{YYYYMM}/{FID}-plan.md`, **or** exit 1 with `markers`, `packing`, `matrix` or `supersession` problems) → sub-step 2.
    - **If** exit 1 **and** `CONVERTED` is held **and** `CONVERT_RETRY` is not held → `CONVERT_RETRY` = the printed `problems` → sub-step 2.
    - **Else** → **Failure Path** naming each problem in the report.
@@ -550,11 +551,29 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-convert --file="{STATUS}" --attempt-of=build-plan-convert:next --artifact=docs/plans/{YYYYMM}/{FID}-plan.md --optional-artifact=docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md --number=4 --post --title="Plan Convert" --message="chore({FID}): plan-convert attempt <attempt>"
    ```
-4. Plan already in task-block form: finish the step with no agent and no artifact, its comment naming the skip:
+4. Plan already in task-block form: finish with no agent or artifact, its comment naming the skip:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-convert --file="{STATUS}" --attempt=1 --number=4 --post --title="Plan Convert" --comment-field="Status=skipped (plan already in task-block form)" --message="chore({FID}): plan-convert skipped"
    ```
-   Every outcome → Step 5.
+   Every outcome → sub-step 5.
+5. Plan summary and review (`PAUSE_STEP` = 4, `PAUSE_POINT` = `build.plan`, `PAUSE_QUESTION` = `PLAN_REVIEW`):
+   ```bash
+   "{BKIT}" counters max --point=build.plan --file="{STATUS}" --workflow=build
+   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-decision --position=next
+   ```
+   Hold `value` as `DECISION`.
+   ```bash
+   "{BKIT}" plans summary --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --status="{STATUS}" --decision-file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
+   ```
+   Hold `commentFile` as `PLAN_SUMMARY_FILE`, `reviewed` as `PLAN_REVIEWED` and `checkFirst` as `CHECK_FIRST`.
+   **Skip if** `ISSUE_ID` empty. Post summary:
+   ```bash
+   "{BKIT}" issues comment --post --purpose=attention --workflow=build --step-number=4 --step-title="Plan Summary" --file="{STATUS}" --issue="{ISSUE_ID}" --body-file="{PLAN_SUMMARY_FILE}"
+   ```
+   **If** `tracker.done` = false → post its printed payload via the tracker MCP.
+   Route:
+   - **If** `PLAN_REVIEWED` = false → **Decision Pause** (`From: plan`, `Question: PLAN_REVIEW`).
+   - **Else** → Step 5.
 
 ### 🔒 Gate 4 — Plan Convert
 
@@ -576,7 +595,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** exit 12 → sub-step 2.
    - **If** exit 0 → hold `value` as `BASE_SHA`, `against` as `CURRENT_AGAINST` → sub-step 3.
    - **Else** → **Failure Path**.
-2. The plan has no anchor. Finish the step with no agent and no artifact, and let its comment name the skip:
+2. The plan has no anchor. Finish the step with no agent or artifact, naming the skip:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-current --file="{STATUS}" --attempt=1 --number=5 --post --title="Plan Current" --comment-field="Status=skipped (no plan anchor)" --message="chore({FID}): plan-current skipped"
    ```
@@ -625,7 +644,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 
 ## Pending takeovers
 
-A takeover task rewrites an earlier task's planned test that a later change contradicts. A code step's `steps finish` adds the task and its group to the plan on refusal. Step 8 and resumed gate re-runs run this section first, so each takeover group's tests are recorded before a verify or a gate reads the plan; Step 7 writes the group's code when the Group Loop reaches it.
+A takeover task rewrites an earlier planned test contradicted by a later change. `steps finish` adds the task and group on refusal. Step 8 and resumed gate re-runs run this section first to record takeover tests before verification; Step 7 writes their code in the Group Loop.
 
 1. Read the takeover group whose tests are not recorded yet:
    ```bash
@@ -633,10 +652,10 @@ A takeover task rewrites an earlier task's planned test that a later change cont
    ```
 2. **If** `pending` != null → record the group's tests now:
    - Hold `GROUP` as `TAKEOVER_RETURN`, then set `GROUP` = `pending.group`.
-   - Run Step 7 sub-steps 3-6 for that group. Where they route to step 7, come back here instead: the Group Loop writes the group's code later.
+   - Run Step 7 sub-steps 3-6 for that group, returning here where they route to step 7.
    - Set `GROUP` = `TAKEOVER_RETURN`.
    - Re-run from step 1.
-3. Go back to where this section was run from.
+3. Return to the caller.
 
 ---
 
@@ -650,9 +669,9 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-1. Brief the first group with an open task. An open task is one neither ticked `[x]` nor logged `DONE` in a `build-plan-tasks-*-log.md`.
-   Once per run, first: **If** the session prompt (`{SESSION_DIR}/prompt.md`) carries run instructions beyond naming the issue, such as a redo, a resume or a constraint → write them word for word to `{SESSION_DIR}/brief-note.md`.
-   Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
+1. Brief the first group with an open task (neither ticked `[x]` nor logged `DONE` in `build-plan-tasks-*-log.md`).
+   Once per run: **If** `{SESSION_DIR}/prompt.md` carries run instructions beyond the issue (redo, resume, constraint) → copy them verbatim to `{SESSION_DIR}/brief-note.md`.
+   Drop `--note-file` when `{SESSION_DIR}/brief-note.md` is absent:
    ```bash
    "{BKIT}" context brief --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --next --dir="docs/plans/{YYYYMM}/logs/{FID}" --file="{STATUS}" --note-file="{SESSION_DIR}/brief-note.md"
    ```
@@ -665,12 +684,11 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```bash
    "{BKIT}" steps done --workflow=build --step=build-group-start --file="{STATUS}" --group={GROUP} --commit=none >/dev/null || exit 1
    ```
-3. Brief the group's planned tests:
-   Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
+3. Brief the group's planned tests, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
    ```bash
    "{BKIT}" context brief --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tests-only --dir="docs/plans/{YYYYMM}/logs/{FID}" --file="{STATUS}" --note-file="{SESSION_DIR}/brief-note.md"
    ```
-   Hold `artifact` as `WRITE_BRIEF` and `tests` as `WRITE_LEFT`. The brief leaves out every test a `build-tests-red` row of the group already proved red. **If** `WRITE_LEFT` = 0 → step 7.
+   Hold `artifact` as `WRITE_BRIEF` and `tests` as `WRITE_LEFT` (tests already proved red are omitted). **If** `WRITE_LEFT` = 0 → step 7.
 4. **Subagent:** Invoke `@bkit-build-plan-tests` using `spawn_agent` tool (`fork_turns: "none"`):
    Context: You are a subagent in the Build phase. Write the planned tests of group `{GROUP}` from the brief `{WRITE_BRIEF}`; append to the existing log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `RED_REPORT` is held → add `Your tests were run: read '{RED_REPORT}' and rewrite only the tests it lists as vacuous, missing, no-report or lint.`
    Read: `{WRITE_BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when writing tests; do not revise plan), `{RED_REPORT}` (if held), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
@@ -1341,7 +1359,7 @@ Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    - **If** exit 0 → `FORCE_BUILD` = true → sub-step 3.
    - **If** exit 1 → `FORCE_BUILD` = false → sub-step 3.
    - **Else** → **Failure Path**.
-3. Re-read the labels, then close the run once with the block below. The block mirrors the roadmap row to `dev`, closes the run (telemetry, report, artifact links) and commits it. Its commit subject carries ` bkit [auto route]` when the re-read labels hold `bkit:auto`. Retain its outputs before the push so a push retry preserves the original final return. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per re-read `LABELS` entry, empty when no tracker is wired or `ISSUE_ID` is empty:
+3. Re-read labels, mirror the roadmap row to `dev`, close the run and commit it. Its commit carries ` bkit [auto route]` when `bkit:auto` is set. Keep outputs before pushing so retries preserve the final return. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry, empty without a tracker or `ISSUE_ID`:
 
    **If** the no-issue warning was emitted → add `--warning="<that warning>"`.
 
@@ -1362,7 +1380,7 @@ Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    - **If** exit 0 → continue with the next instruction.
    - **Else** → **Failure Path**.
 
-   Hold the close's `commentFile` as `CLOSE_COMMENT_FILE` and `finalReturn` as `FINAL_RETURN`. The close prepares its report for the single completion comment in sub-step 7.
+   Hold `commentFile` as `CLOSE_COMMENT_FILE` and `finalReturn` as `FINAL_RETURN`.
 
    Push with the HEAD-Subject Assertion:
 
@@ -1414,8 +1432,7 @@ Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    ```bash
    "{BKIT}" steps done --workflow=build --step=build-create-pr --file="{STATUS}" --artifact={PR_URL} --commit=none
    ```
-6. Run the CI-Dispatch Gate. It records `build-close-workflow` with its `ciDispatch` verdict, cross-checks the transport and records the close transport.
-   Issue the invocation once and hold its `invocation` as `INVOCATION`:
+6. Run the CI-Dispatch Gate (records `build-close-workflow`, `ciDispatch` verdict and close transport). Issue once and hold `invocation` as `INVOCATION`:
    ```bash
    "{BKIT}" status invocation --workflow=build --step=build-close-workflow --file="{STATUS}"
    ```
@@ -1466,7 +1483,7 @@ Both paths:
 "{BKIT}" steps gate --workflow=build --step=build-create-pr --file="{STATUS}" --artifact={PR_URL}
 ```
 
-**If** `PUBLISH` = false → tick only the items for the close commit, the lock, the final return, the issue update and the artifact links, because the held close commits to the local branch and pushes nothing.
+**If** `PUBLISH` = false → tick only the local close-commit, lock, final-return, issue-update and artifact-link items.
 **Else** → tick every item.
 
 - [ ] Mechanical checks passed (`steps gate`)
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index c35805219..ce97c0e84 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -333,7 +333,7 @@ description: "Ship Feature — Autonomous merge and archive (Codex)"
 
 ## 🤖 Confirm Assumed Items
 
-1. List the build's assumed Accepts nobody has confirmed, and read the runtime:
+1. List the build's unreviewed plans and other assumed Accepts nobody has confirmed, and read the runtime:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}"
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=ship
diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index 5b3339a92..711aedb52 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -143,7 +143,7 @@ These blocks have the same name and the same shape on `outcome` and `run`:
 | `steps` | `{total:{n,totalMinutes,activeMinutes?}, byStep:{<step>:{n,totalMinutes,activeMinutes?}}}`; minutes since the previous status row, `session` / `owner-pause` / `owner-answer` rows skipped (they mark a chat or an owner wait, not a step); time before the first step only in `time.totalMinutes`. `activeMinutes` on `run` only. |
 | `ci` | `[{status,reason,attempts}]`, one per close-step CI dispatch (`status` e.g. `dispatched` / `unresolved`). |
 | `plan` | `{source:"file"\|"converted", total:{tasks,kb}, groups:[{tasks:[{tests,testFiles}]}]}`. `converted` = the build rewrote its input into `{FID}-plan.md` (a `build-plan-convert` status row). `total.tasks` = the sum over `groups`; `tests` / `testFiles` `null` = task has no `TEST FIRST`. `schema: 2` rows hold `source:"file"\|"brief"` (`brief` = no plan file, carries only `source`), `subPlans:[{kb, tasks}]` in place of `groups` and `complexity:{verdict,tasksChecked,reasons?}` — read as stored; the `workflowTelemetry` baseline counts `brief` as `converted`. |
-| `build` | `{verify:[{group,attempt,verdict,failures}], gapsRemediate:[{group,attempt,verdict,strategy}], holistic:{verdict,failures}\|null, challenge:{verdict, findings:{total,CRITICAL,HIGH,MEDIUM,LOW}\|null, gate?:{size,linesChanged,filesChanged,skipped}}\|null, redTests}`; `gate` = the run's latest `challenge-gate` status row (`bkit challenge gate`; `skipped` = challenge-1 left out on a small change), absent when the run has none; `findings` = plan tasks `bkit challenge merge` appended (by `**Severity:**`) plus its `LOW` deferral rows this run (`by.step` `build-challenge`); `redTests` = `build-tests-red` step rows. |
+| `build` | `{verify:[{group,attempt,verdict,failures}], gapsRemediate:[{group,attempt,verdict,strategy}], holistic:{verdict,failures}\|null, challenge:{verdict, findings:{total,CRITICAL,HIGH,MEDIUM,LOW}\|null, gate?:{size,linesChanged,filesChanged,skipped}}\|null, redTests, planReviewed?:boolean}`; `gate` = the run's latest `challenge-gate` status row (`bkit challenge gate`; `skipped` = challenge-1 left out on a small change), absent when the run has none; `findings` = plan tasks `bkit challenge merge` appended (by `**Severity:**`) plus its `LOW` deferral rows this run (`by.step` `build-challenge`); `redTests` = `build-tests-red` step rows; `planReviewed` = whether the run has an owner-confirmed `From: plan` / `Question: PLAN_REVIEW` decision row (omitted on legacy rows). |
 
 ## Per-Kind Fields
 
@@ -461,6 +461,7 @@ These are hand-written rows in a run's `status.jsonl` recording work the owner o
 
 - `decision-answer.by` also takes `headless` and `rerun`, which record how the answer was taken rather than who gave it.
 - `decision-answer.why` holds a fixed set (`ask:false|headless`).
+- Plan-review pauses use `From: plan` decision files and `decision-answer` rows with `point: "build.plan"`; only a folded row with `by: "owner"` and `assumed: false` counts as reviewed.
 - `ship-gate-override.assertedBy` names a source, not a person.
 
 **Checks in `bkit status row`:**
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index b4a7aa128..71d4bcc75 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -989,7 +989,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 1 — Start Workflow | — | Pre-flight: fetch `origin/dev`. Issue recovery as in design Step 1 (issue-less: tracker reads, labels, comments and the blocker check skipped). Set label `bkit:build`, `In Progress`. Check `relations.blocked_by` — any blocker not in `{Done, Cancelled}` → Failure Path with `Blocked by {BLOCKER_ID}`. Resolve `FID`, then lock (missing month bucket → current month). no commits on `dev` — `start-workflow` step entry deferred to Step 2 inside the worktree. |
 | 2 — Worktree Setup | — | `bkit worktrees setup` (create / resume / adopt; dependencies installed). No path moves — plan stays at canonical bucket from design close. `bkit workflows input` writes `build-input-{RUN}.md`: session prompt, issue text and the plan as it arrived — the whole plan again, so only `@bkit-build-plan-convert` reads it; it stays as the record of what the run was given. Every other build agent reads the plan or its group's brief, and run instructions in the session prompt (a redo, a resume, a constraint) reach the brief's `Deviations` section through `--note-file` (Step 7). |
 | 3 — Branch Sync | — | `bkit branches sync --merge-docs`: fetch `origin/dev`; when commits touching `docs/` or a ledger path (`LEDGERS`, `.bkit/core/engine/commands/workflow/branches.ts`) are behind, merge it — ledger conflicts union, other `docs/` conflicts take `dev`, a conflict outside `docs/` aborts the merge (exit 11 → Failure Path). A declared `bkit:generate` script then runs on a clean tree and its output is committed as `chore({FID}): regenerate after merging dev`; a failing script → exit 25 → Failure Path. |
-| 4 — Plan Convert | `@bkit-build-plan-convert`, run only when the plan is missing, has no task markers or is older than an issue comment | `bkit tests plan-check --existence=report` on `{FID}-plan.md` → `build-plan-check.md`. No plan (exit 2), a plan with no task markers (exit 1, problem `markers`) or with a `packing` / `matrix` / `supersession` problem, or a valid plan with issue comments posted after its last commit (`newerThanPlan` > 0 from Step 2's `workflows input`) → `@bkit-build-plan-convert` writes the plan in task-block form from `build-input-{RUN}.md` and the plan file, keeping any existing plan's other sections; where they disagree the newer text wins, so later comments change the plan before any code; convert copies each `TEST EXCEPTION` an input writes word for word and never writes its own; row `build-plan-convert`, then the check re-runs. Still failing → convert once more with the printed problems, then Failure Path. Any other problem (caps, a stray `TEST FIRST` line) → Failure Path before any code, naming each problem. A valid plan with no newer comments writes a no-agent skip row (`build-plan-convert`, `--attempt=1`, comment `Status=skipped (plan already in task-block form)`) and goes to Step 5. `bkit install` / `check` / `upgrade` list each `{FID}-plan.md` with no task markers whose FID has not shipped as advisory `plan-task-markers-missing`; nothing to do by hand, this step converts it. |
+| 4 — Plan Convert | `@bkit-build-plan-convert`, run only when the plan is missing, has no task markers or is older than an issue comment | `bkit tests plan-check --existence=report` on `{FID}-plan.md` → `build-plan-check.md`. No plan (exit 2), a plan with no task markers (exit 1, problem `markers`) or with a `packing` / `matrix` / `supersession` problem, or a valid plan with issue comments posted after its last commit (`newerThanPlan` > 0 from Step 2's `workflows input`) → `@bkit-build-plan-convert` writes the plan in task-block form from `build-input-{RUN}.md` and the plan file, keeping any existing plan's other sections; where they disagree the newer text wins, so later comments change the plan before any code; convert copies each `TEST EXCEPTION` an input writes word for word and never writes its own; row `build-plan-convert`, then the check re-runs. Still failing → convert once more with the printed problems, then Failure Path. Any other problem (caps, a stray `TEST FIRST` line) → Failure Path before any code, naming each problem. A valid plan with no newer comments writes a no-agent skip row (`build-plan-convert`, `--attempt=1`, comment `Status=skipped (plan already in task-block form)`). Both paths then run sub-step 5: `bkit counters max --point=build.plan` and `bkit plans summary` build an unstamped summary comment (posted via `bkit issues comment --post --purpose=attention` when `ISSUE_ID` is non-empty); when `reviewed` is false, build enters § Decision Pause (`From: plan`, `Question: PLAN_REVIEW`) to ask once in attended runs or record `Accept (assumed)` headless before continuing to Step 5. `bkit install` / `check` / `upgrade` list each `{FID}-plan.md` with no task markers whose FID has not shipped as advisory `plan-task-markers-missing`; nothing to do by hand, this step converts it. |
 | 5 — Plan Current | `@bkit-build-plan-current` (skipped when the mechanical trigger clears) | Orchestrator trigger `bkit branches anchor-read --field=baseSha --against-dev-base` reads the plan's `bkit:anchor` (§ Anchor Block) and exits 12 — skipping the judgement, no agent, no artifact, its own comment naming the skip — on any of: no plan, no anchor, `baseSha` unreachable in this clone, nothing landed since it on the `dev` the branch is based on (local `dev` while it is a fast-forward of `origin/dev`, so landings not yet pushed count; else `origin/dev`). Else it prints `value` (= `BASE_SHA`) and `against` (the ref it compared with), and the agent derives its own changed-path list from it, intersects that against the paths the plan's tasks depend on, and reads per-path diffs for the intersection only. `Executable` tasks are not findings; `Reword` / `Broken` are. Judges the plan against the codebase — the design doc is not an input, and `designPath` / `designBaseSha` have no consumer here. The step's `verdict` is advisory on every value — PASS / CONCERNS / FAIL all → Step 6; CONCERNS / FAIL are recorded, comment-posted with `Affected`, and echoed as a console advisory, never blocking. Findings carry into Step 7 as a Read for `@bkit-build-plan-tasks`; build never revises the plan, a re-run of `/bkit-plan` does. |
 | 6 — Install Skills | `@bkit-build-install-skills` (skip if input contains `[skills=false]`) | If new skills installed → commit `chore({FID}): install-skills`. |
 | 7 — Plan Execute | `@bkit-build-plan-tests`, then `@bkit-build-plan-tasks` | `bkit context brief --next` writes `build-brief-{GROUP}-{n}.md` — the group's open task blocks, the earlier tasks they depend on as context, and the plan's `Reuse Inventory` rows and `Architecture & Component Changes` entries naming the open tasks' `CREATE` / `UPDATE` / `DELETE` files (rows and entries past the 8 KB work cap are left out and counted; execute then reads the plan section) — and prints `group` (null → Step 10), `workBytes` and `workCap`. When the session prompt carries run instructions beyond naming the issue, the orchestrator writes them once to `{SESSION_DIR}/brief-note.md` and passes `--note-file`, so each brief ends with a `Deviations` section the agents apply to the tasks it names. A `build-group-start` row records the commit the group starts from, once per group. The orchestrator passes paths only; each agent reads its brief, not the plan and not `build-input-{RUN}.md`. Tests half (§ Test-first): `bkit context brief --group --tests-only --file` writes `build-brief-tests-{GROUP}-{n}.md`, the open task blocks with a planned test left, the `Derived Test Matrix` rows naming their test files, no `Reuse Inventory` or `Architecture` entries; `tests` = 0 → nothing written, the tests half is skipped. `@bkit-build-plan-tests` writes the group's planned tests and nothing else (`steps finish --step=build-plan-tests --plan` refuses a diff touching a file no `TEST FIRST` line of the group names: exit 15, `source`, one re-ask), log `build-plan-tests-{GROUP}-log.md` (`WROTE` / `PASSES` / `BLOCKED` / `SOURCE` lines). Then the orchestrator runs `bkit tests red --group` once for the group: exit 0 or 3 → code half; exit 1 → the tests agent is re-invoked once with the red report, the second red's gaps stand and reach `tests green` as `unproven`, answered once at Step 15. Code half: `@bkit-build-plan-tasks`, per group `build-plan-tasks-{GROUP}-log.md`, attempt-numbered rows (`--attempt-of=build-plan-tasks:next`), one log appended across attempts. Writes stub-first then incremental `DONE — TASK {N}` / `BLOCKED — TASK {N}` log entries via `Bash echo >>`; writes source and never a planned test case (`steps finish` exit 11, `tests` naming each recorded planned test whose own lines changed since its baseline and `contradicts` naming its takeover task, one re-ask; other tests in the same file are free). Does not modify the plan — ticking is verify's job (per-task `Edit`-tick phase after impl is done is a known timeout vector; verify absorbs recovery). `bkit tasks open --plan= --group= --log=` names each task with an unticked box and neither a `DONE` nor a `BLOCKED` line (a ticked task counts as done) and prints `handover`; `handover` = true (such a task is left — the agent stopped at its turn cap) → Step 7 re-runs once for that group as a handover, not a failed attempt, its briefs leaving out the `DONE` tasks and the tests already proved red; the tracker comment shows `HANDOVER`; after that the verify→remediate loop (Step 8 → Step 9, bounded by `build.verify.maxAttempts`) absorbs the recovery. Else → Step 8. |
@@ -1023,7 +1023,7 @@ One mechanism for every build question: verify gaps logged `Fixable: false`, a n
 - **Fix now:** a new task block with `DONE WHEN` + `TEST FIRST` and one `Derived Test Matrix` row per test in it, numbered above the plan's highest task. From verify: inside the paused group when it stays within `bkit.workflows.tasks.maxPerGroup` tasks and `bkit.workflows.tasks.maxTestsPerGroup` tests, else a new group straight after it, every later group renumbered and the gapped task ticked `[x]` ending ` — gaps carried by TASK {N}` (enforced deterministically by `decisions route` too, along with any accepted tasks in that group when the gate is not red). From holistic, tests or challenge: a new last group. The pause writes no test or fix code: Step 7 writes each test with `@bkit-build-plan-tests`, records its red with `tests red`, and only then writes the fix with `@bkit-build-plan-tasks`. Then `tests plan-check --no-packing` (non-zero → Failure Path) → Step 7, whose brief picks the group holding the open task → Step 8 → onward. Fix now on a challenge task rewrites that task in place to the owner's direction (its `DONE WHEN`, `TEST FIRST` and `Derived Test Matrix` rows, keeping its number, title, group and meta line), and a challenge-originated fix reaches the challenge reviewers again through Steps 10-11. Each `Fix now` item then gets its task recorded with `decisions apply --fix-task`, passed alone when the answer is already recorded, so the row keeps who answered; an item whose row already has a `fixTask` reuses that task. Step 5 records it right after the task block, before `tests plan-check`, so a run stopped between the two finds it on resume. Taken without asking → a `Fix now` row with `by` `headless`.
 - **Try again** (loop questions only): when `decisions counts` prints `gateRerun` = true for a verify or holistic pause, `decisions route` sends the run to that gate first (Step 8 sub-step 7 or Step 10 sub-step 4, or Step 7 while a takeover task is unticked). Session and resume retries keep `--since-pass-of` and the base fallback. A nonempty selection runs the gate and refreshes its evidence. A zero-file selection records PASS with `0 changed files` in the scope and attaches no artifact or clamp record to the step. A gate that remains red takes the fix round. Otherwise, run one more fix round on the same problems, leaving the items undecided. `From: verify` → Step 9, `From: holistic` → Step 10's fix round, `From: tests` → Step 13. The round counts against the same limit. A verify or holistic pause at its used-up limit asks the loop question too (`--loop=verify`, `--loop=holistic`); with `ask` false or headless the recommendation is taken.
 - **Allowance:** `decisions route` runs the grant for every route but Stop from a verify, holistic or tests pause, for that loop (holistic counts the run's fix rounds against `build.holistic`); it writes a row only when the limit is used up and `ask` is true.
-- **Then:** `steps finish --step=build-decision --field=route={fix|retry|verify|holistic|tests|summary|continue} --comment-body` (decision posted to the tracker) → the step `bkit decisions route --file=` prints. `DECISION_ROUTES` in `step-table.ts` is the one table of routes (`fix`, `retry`, `continue`, `verify`, `holistic`, `tests`, `summary`); the command reads it, ticks the accepted or carried-forward gaps' tasks once, grants the allowance and settles the challenge round, and prints `route`, `record` (the route to record: the re-run check for a gate re-run), `step`, `number`, `subStep`, `gateRerun`, `rerunFrom`, `pendingTakeovers`, `challengeRound`, `challengeDone` and `recovery`. A holistic route goes to Step 7 first while a takeover task is unticked, and to Step 10 otherwise. Missing verification evidence: `recovery` = true, or `status resume` `verificationRecovery` non-null, restarts the full group or whole-build verification at sub-step 1 with nothing granted or ticked, and the fresh verdict routes. A source change since a verification is a committed code file (the `branches scan-diff --code` set, minus the run's log folder) changed between the commit that holds the verify row (or the same verification's gate row, when one follows it) and `HEAD`. Untracked and uncommitted files never count. When no commit holding the row is found, the answer is unknown, which means recovery. The row's `route` is what `bkit status resume` reads to resume after a decision: `retry` resumes at Step 9 (`build-plan-gaps-remediate`) when the paused step was `build-plan-verify` or `build-group-gate`, at Step 10's fix round (`build-plan-gaps-remediate-holistic`) when it was `build-plan-verify-holistic` or `build-plan-gaps-remediate-holistic`, at Step 13 (`build-failure-diagnose`) when it was `build-run-tests`. A challenge decision with a fix to run → `fix`; one already in the last round also sets `CHALLENGE_DONE`, so the challenge goes on to Step 12.
+- **Then:** `steps finish --step=build-decision --field=route={fix|retry|verify|holistic|tests|summary|plan|continue} --comment-body` (decision posted to the tracker) → the step `bkit decisions route --file=` prints. `DECISION_ROUTES` in `step-table.ts` is the one table of routes (`fix`, `retry`, `continue`, `verify`, `holistic`, `tests`, `summary`, `plan`); the command reads it, ticks the accepted or carried-forward gaps' tasks once, grants the allowance and settles the challenge round, and prints `route`, `record` (the route to record: the re-run check for a gate re-run), `step`, `number`, `subStep`, `gateRerun`, `rerunFrom`, `pendingTakeovers`, `challengeRound`, `challengeDone` and `recovery`. A holistic route goes to Step 7 first while a takeover task is unticked, and to Step 10 otherwise. Missing verification evidence: `recovery` = true, or `status resume` `verificationRecovery` non-null, restarts the full group or whole-build verification at sub-step 1 with nothing granted or ticked, and the fresh verdict routes. A source change since a verification is a committed code file (the `branches scan-diff --code` set, minus the run's log folder) changed between the commit that holds the verify row (or the same verification's gate row, when one follows it) and `HEAD`. Untracked and uncommitted files never count. When no commit holding the row is found, the answer is unknown, which means recovery. The row's `route` is what `bkit status resume` reads to resume after a decision: `retry` resumes at Step 9 (`build-plan-gaps-remediate`) when the paused step was `build-plan-verify` or `build-group-gate`, at Step 10's fix round (`build-plan-gaps-remediate-holistic`) when it was `build-plan-verify-holistic` or `build-plan-gaps-remediate-holistic`, at Step 13 (`build-failure-diagnose`) when it was `build-run-tests`. A challenge decision with a fix to run → `fix`; one already in the last round also sets `CHALLENGE_DONE`, so the challenge goes on to Step 12.
 - **Fixer reads the answer:** Step 9 and Step 10's fix round (`@bkit-build-plan-gaps-remediate`) and Step 13 (`@bkit-debug-failure-diagnose`) read the newest `build-decision-{RUN}-*.md`: each runs `bkit decisions answers --file=<the decision file>` and follows its output plus the file's `Owner:` lines, so the owner's words reach the next round (an answer whose `by` is not `owner` is not the owner's). Step 7's agents read a `Fix now` direction from the task block in their brief, and Steps 8-10 run `decisions answers` the same way. No subagent learns an owner's answer from a paraphrase in its `Context` (the build's **Owner decisions** contract line). The `STANDARD → PIVOT → FINAL` ladder reads every run and is not reset by a decision: each further round moves up a rung, `FINAL` stays `FINAL`.
 - **Stop:** the owner says stop → `context diff` + `@bkit-debug-abort-handover` writes `build-handover.md` (opening with `PAUSE_SHOW` and the decision file, ending with the resume line) → `workflows handover --post` (comment posted, `--push` only when `PUBLISH` is true) → lock released in its own step → STOP with the run still `IN_PROGRESS`; no `workflows fail`, no `bkit:failed`. Next `/bkit-build` resumes at the open decision file and asks. The handover writes `owner-pause` too, so the wait until the resume counts as one owner stop; the resume's own `owner-pause` joins that open stop.
 
@@ -1037,6 +1037,7 @@ A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no sett

<!-- prettier-ignore -->
 | Point | Default | Counts | Asks |
 | --- | --- | --- | --- |
 | `design.grill` | `{ "ask": true, "maxTurns": 6 }` | Interview turns, the draft acceptance turn included | Each turn's questions (§ `/bkit-design`, Grill) |
+| `build.plan` | `{ "ask": true, "maxAttempts": 1 }` | One plan-review pause per build | Unreviewed plan summary (`From: plan`, `Question: PLAN_REVIEW`) at Step 4 before code is written; headless records `Accept (assumed)` and continues |
 | `build.verify` | `{ "ask": false, "maxAttempts": 2 }` | Verify rounds per group | Every gap item: unfixable, unchanged by a fix round, or left after the last round |
 | `build.holistic` | `{ "ask": false, "maxAttempts": 2 }` | Holistic fix rounds across the run, never reset after a clean check | Loop question before a further fix round once the limit is used up; every gap item: unfixable, unchanged by a fix round, or left after the last round |
 | `build.challenge` | `{ "ask": false, "maxAttempts": 2 }` | Challenge rounds | Every finding item |
@@ -1159,7 +1160,7 @@ The following table describes the local discovery route and shared step mechanic
 | --- | --- | --- |
 | 1 — Start Workflow | — | Resolve `FID` (issue recovery as in design Step 1; issue-less: tracker reads, labels and comments skipped); `bkit runtime detect` → `RUNTIME_WORKTREES`; `bkit locks acquire` (main checkout; missing month bucket → current UTC month); straight after the lock, before any tracker write, `bkit worktrees setup --workflow=ship [--branch=] [--issue=]` resolves `SHIP_BRANCH` (see Branch eligibility), creates / resumes (no rebase) / adopts, writes the `.worktree-owned` marker to the outbox only for a worktree it created, and prints `branchWarning`; in the worktree `bkit status path` → `BOOK_ROOT`, `bkit workflows start --branch={SHIP_BRANCH}` refuses a checkout on another branch (exit 15, before any row), clears the stale `.deferred-blocked` / `.rebase-failed` sentinels and opens the run (its log lives in the worktree), `bkit runtime row` — so every later failure has a book to keep its record in; create `{OUTBOX}`; preflight `actions: write` once; set label `Ship`, `In Progress`. no commits on `dev`. |
 | 2 — Verify PR (Worktree Setup + Regression Guard) | — | Reconcile through `branches sync --reconcile-feature` before PR lookup, then plain-push the reconciled CI-running head. Setup and each reconciliation candidate refuse inherited unpublished dev commits. `prs probe --ship-entry` qualifies open/merged PRs against fresh feature evidence; no PR or extra work beyond a merged PR opens a new PR into dev. Scoped MCP facts pass through the same engine classifier. Record `ENTRY_HEAD`, then check the PR's CI. A safely qualified merged PR records `ship-merged-on-entry` and goes to Step 11. |
-| Confirm Assumed Items | — | `bkit decisions pending` lists the build's assumed `Accept` items nobody confirmed. In a session (never headless; `ship.merge.ask` does not apply) the orchestrator asks `Confirm` / `Reject` per item; `bkit decisions apply --by=owner` writes the answer (confirm → the real acceptance, a `docs/decisions.jsonl` row). Then `pending --defer` writes one `needs-decision` deferral per item still unconfirmed, and ship carries on and merges; `bkit workflows summary` lists them in `## Decisions Taken Without You`. |
+| Confirm Assumed Items | — | `bkit decisions pending` lists the build's unreviewed plans and other assumed `Accept` items nobody confirmed. In a session (never headless; `ship.merge.ask` does not apply) the orchestrator asks `Confirm` / `Reject` per item; `bkit decisions apply --by=owner` writes the answer (confirm → the real acceptance, a `docs/decisions.jsonl` row). Then `pending --defer` writes one `needs-decision` deferral per item still unconfirmed, and ship carries on and merges; `bkit workflows summary` lists them in `## Decisions Taken Without You`. |
 | 3 — Base Check | — | Reconcile and plain-push again on every integration retry before selecting `basePath`: A → Step 5; B → Step 4. `branches sync --feature-state` computes merge-aware coverage, excluding proven automatic dev-only merges and bookkeeping. New local or imported feature work invalidates prior sweep/docs coverage. A pending feature merge passes the engine's actual target to Step 4 and returns here after resolution. |
 | 4 — Integrate (Path B only) | `@bkit-ship-conflict-resolve` (exit 24 only) | `branches sync --merge --target=<pinned target>` integrates dev locally, or continues the recorded feature merge. Existing mechanical settlement handles ledgers, lockfile, generated register, embedding docs and install record, then generation. Unresolved semantic paths remain in progress for the resolver, which verifies `MERGE_HEAD` equals the caller's target. Success plain-pushes, then returns to the recorded reconciliation step or Step 5. Other failures preserve/report the existing failure evidence. |
 | 5 — Deferred Sweep | `@bkit-ship-deferred-sweep` | Recompute feature coverage after integration, then compare the recorded successful `ship-feature-coverage` state and artifact before reuse; changed or missing state reruns the sweep. The sweep uses `branches scan-diff --disabled-tests` and `ledgers triage` for mechanical facts. PASS records the covered state; FAIL writes `.deferred-blocked` and stops before merge. Missing plans are warned and the ship input supplies intended outcomes. |
diff --git a/.bkit/core/docs/templates/bkit-plan.md b/.bkit/core/docs/templates/bkit-plan.md
index 340e7b99a..3135d7461 100644
--- a/.bkit/core/docs/templates/bkit-plan.md
+++ b/.bkit/core/docs/templates/bkit-plan.md
@@ -178,9 +178,9 @@ _e.g.,_ **WHEN** a user submits the form with a valid file **→ THEN** it is qu
 
 ### 🔒 Gate 1: Prerequisites Check
 
-- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
-- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
-- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
+- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build. Only a recorded owner `decision-answer` row counts as reviewed.
+- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build. Only a recorded owner `decision-answer` row counts as reviewed.
+- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build. Only a recorded owner `decision-answer` row counts as reviewed.
 - [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
 - [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
 - [ ] **Reuse reasons:** every `NEW` row cites its reason.
diff --git a/.bkit/core/engine/audits/templates/template-shape.test.ts b/.bkit/core/engine/audits/templates/template-shape.test.ts
index e7ed256d4..ed1dbed6e 100644
--- a/.bkit/core/engine/audits/templates/template-shape.test.ts
+++ b/.bkit/core/engine/audits/templates/template-shape.test.ts
@@ -320,4 +320,31 @@ describe("template shape", () => {
     const report = block.slice(block.indexOf("\n## Report\n"));
     expect(report).toMatch(/^### Bloat$/m);
   });
+
+  it("plan template Gate 1 states confirmation boxes record owner review and do not stop the build", () => {
+    const block = planTemplate();
+    const gateStart = block.indexOf("### 🔒 Gate 1: Prerequisites Check");
+    expect(gateStart, "Gate 1 heading").toBeGreaterThan(-1);
+    const gate = block.slice(gateStart).split(/\n## /)[0]!;
+    expect(gate).toContain("**Acceptance Scenario confirmed:**");
+    expect(gate).toContain("**Breaking Changes confirmed:**");
+    expect(gate).toContain("**Open Questions confirmed:**");
+    expect(gate).not.toMatch(/ticked by a human/i);
+    expect(gate).toMatch(/record.*owner review|owner review/i);
+    expect(gate).toMatch(/do not stop|does not stop|not stop the build/i);
+    expect(gate).toMatch(/decision-answer/);
+    expect(standingLines(gate)).toEqual([]);
+  });
+
+  it("plan-generate, plan-update, and build-plan-convert prompts include [check this first] marker guidance", () => {
+    const generate = fs.readFileSync(path.join(promptsDir(), "bkit-plan-generate.md"), "utf-8");
+    const update = fs.readFileSync(path.join(promptsDir(), "bkit-plan-update.md"), "utf-8");
+    const convert = fs.readFileSync(path.join(promptsDir(), "bkit-build-plan-convert.md"), "utf-8");
+    expect(generate).toContain("[check this first]");
+    expect(generate).toMatch(/\b(two|2)\b/i);
+    expect(update).toContain("[check this first]");
+    expect(update).toMatch(/preserve|keep/i);
+    expect(convert).toContain("[check this first]");
+    expect(convert).toMatch(/\b(two|2)\b/i);
+  });
 });
diff --git a/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts b/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts
index c26e18f09..76b9858d4 100644
--- a/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts
+++ b/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts
@@ -132,6 +132,10 @@ describe("every ask point records the choice it takes without asking", () => {
    */
   const RECORD_LINE: Record<(typeof ASK_POINTS)[number], { file: string; line: RegExp } | null> = {
     "design.grill": { file: "bkit-design.md", line: /decisions record .*--from-grill=/ },
+    "build.plan": {
+      file: "bkit-build.md",
+      line: /decisions apply --by=headless .*--point=\{PAUSE_POINT\}/,
+    },
     "build.verify": {
       file: "bkit-build.md",
       line: /decisions apply --by=headless .*--point=\{PAUSE_POINT\}/,
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index d4c06a624..655030162 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -1327,7 +1327,7 @@ describe("build", () => {
     expect(step4).toContain(
       "**If** exit 0 **and** `CONVERTED` is not held **and** `NEWER_COMMENTS` = 0 → sub-step 4.",
     );
-    expect(step4).toContain("**If** exit 0 **and** `CONVERTED` is held → Step 5.");
+    expect(step4).toContain("**If** exit 0 **and** `CONVERTED` is held → sub-step 5.");
     expect(step4).toMatch(
       /`CONVERTED` is not held \*\*and\*\* \(exit 0 with `NEWER_COMMENTS` > 0,/,
     );
@@ -1784,7 +1784,7 @@ describe("plan convert skip row", () => {
     expect(step4.body).toMatch(
       /exit 0 \*\*and\*\* `CONVERTED` is not held \*\*and\*\* `NEWER_COMMENTS` = 0 → sub-step 4/,
     );
-    expect(step4.body).toMatch(/exit 0 \*\*and\*\* `CONVERTED` is held → Step 5/);
+    expect(step4.body).toMatch(/exit 0 \*\*and\*\* `CONVERTED` is held → sub-step 5/);
   });
 });
 
@@ -3803,6 +3803,7 @@ describe("Decision Pause routing and Debug loop questions live in the engine", (
       "continue",
       "fix",
       "holistic",
+      "plan",
       "retry",
       "summary",
       "tests",
@@ -4212,3 +4213,34 @@ describe("owner Stop writes full handover", () => {
     expect(merge).toContain("NEVER run `workflows fail`");
   });
 });
+
+describe("Plan review workflow wiring", () => {
+  const bashBlocks = (text: string): string[] =>
+    [...text.matchAll(/```bash\n([\s\S]*?)```/g)].map((m) => m[1]!);
+
+  it("bkit-build wires plans summary and PLAN_REVIEW Decision Pause matching step-table routes", () => {
+    const build = workflow("build");
+    const step4 = stepBody(build, /Step 4 — Plan Convert/);
+    const pause = section(build, /Decision Pause/);
+    const step4Blocks = bashBlocks(step4);
+
+    expect(step4Blocks.some((b) => b.includes("--point=build.plan"))).toBe(true);
+    expect(step4Blocks.some((b) => b.includes("plans summary"))).toBe(true);
+    expect(step4Blocks.some((b) => /issues comment[^\n]*--purpose=attention/.test(b))).toBe(true);
+    expect(step4).toContain("PLAN_REVIEW");
+
+    expect(pause).toContain("PLAN_REVIEW");
+    expect(pause).toMatch(/From:[^\n]*\bplan\b/);
+    expect(DECISION_ROUTES.build?.routes.plan).toBe("build-plan-current");
+    expect(WORKFLOW_STEPS.build.some((s) => s.step === "build-plan-current")).toBe(true);
+  });
+
+  it("bkit-ship Confirm Assumed Items covers unreviewed plans alongside other assumed items", () => {
+    const confirm = section(workflow("ship"), /Confirm Assumed Items/);
+    expect(confirm).toContain("decisions pending");
+    expect(confirm).toContain("decisions apply --by=owner");
+    expect(confirm).toMatch(/decisions pending[^\n]*--defer/);
+    expect(confirm).toMatch(/merges either way/i);
+    expect(confirm).toMatch(/unreviewed plans?|plan reviews?/i);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/counters.test.ts b/.bkit/core/engine/commands/workflow/counters.test.ts
index 10a02d397..481160837 100644
--- a/.bkit/core/engine/commands/workflow/counters.test.ts
+++ b/.bkit/core/engine/commands/workflow/counters.test.ts
@@ -452,6 +452,7 @@ describe("bkit counters route --point", () => {
 
   const DEFAULT_MAX: Record<string, number> = {
     "design.grill": 6,
+    "build.plan": 1,
     "build.verify": 2,
     "build.holistic": 2,
     "build.challenge": 2,
@@ -460,13 +461,14 @@ describe("bkit counters route --point", () => {
     "debug.soak": 2,
     "ship.merge": 2,
   };
+  const DEFAULT_ASK = new Set<string>(["design.grill", "build.plan"]);
 
   it("route and max return ask false by default for non-grill points and true for design.grill", async () => {
     const cwd = pkgDir({});
     expect(Object.keys(DEFAULT_MAX)).toEqual([...ASK_POINTS]);
     for (const point of ASK_POINTS) {
       const max = DEFAULT_MAX[point]!;
-      const ask = point === "design.grill";
+      const ask = DEFAULT_ASK.has(point);
       expect((await route(String(max), point, cwd)).json).toEqual({
         value: max,
         exceeded: false,
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index b02424be1..7057ffe4a 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -5517,3 +5517,94 @@ describe("bkit decisions counts --loop for the debug fix and soak loops", () =>
     );
   });
 });
+
+describe("From: plan Decision Pause routing and deferral", () => {
+  function planReviewPause() {
+    const { root, logs } = checkout();
+    const out = path.join(logs, "build-decision-1-1.md");
+    fs.writeFileSync(
+      out,
+      [
+        "Question: PLAN_REVIEW",
+        "From: plan",
+        "",
+        "**Q1 — Plan review:** Review the implementation plan before building?",
+        "A) Accept — build from this plan",
+        "B) Stop — pause so you can edit the plan first",
+        "Recommended: A) Accept — step 5: build never blocks on a plan review",
+        "Default if unanswered: Accept (assumed) and continue",
+        "",
+      ].join("\n"),
+      "utf-8",
+    );
+    seedStatus(logs);
+    return { root, logs, out };
+  }
+
+  it("routes a settled From: plan pause to build-plan-current", async () => {
+    const { root, out } = planReviewPause();
+    expect((await run(["decisions", "counts", `--decision=${out}`], root)).code).toBe(0);
+    expect(
+      (
+        await run(
+          ["decisions", "apply", "--by=headless", "--point=build.plan", `--file=${out}`],
+          root,
+        )
+      ).code,
+    ).toBe(0);
+
+    const routed = await run(["decisions", "route", `--file=${out}`], root);
+    expect(routed.code).toBe(0);
+    expect(routed.json).toMatchObject({
+      route: "plan",
+      record: "plan",
+      step: "build-plan-current",
+      number: 5,
+      subStep: 1,
+    });
+  });
+
+  it("decisions pending --defer defers an unconfirmed From: plan assumed accept as needs-decision", async () => {
+    const { root, out } = planReviewPause();
+    expect((await run(["decisions", "counts", `--decision=${out}`], root)).code).toBe(0);
+    expect(
+      (
+        await run(
+          ["decisions", "apply", "--by=headless", "--point=build.plan", `--file=${out}`],
+          root,
+        )
+      ).code,
+    ).toBe(0);
+
+    const before = await run(["decisions", "pending", "--fid=7-x", "--month=202610"], root);
+    expect(before.code).toBe(0);
+    expect(before.json.count).toBe(1);
+    expect(before.json.items[0]).toMatchObject({
+      q: 1,
+      title: "Plan review",
+      state: "pending",
+    });
+
+    const deferred = await run(
+      ["decisions", "pending", "--fid=7-x", "--month=202610", "--defer"],
+      root,
+    );
+    expect(deferred.code).toBe(0);
+    expect(deferred.json.deferred).toHaveLength(1);
+    const rows = fs
+      .readFileSync(path.join(root, "docs/deferrals.jsonl"), "utf-8")
+      .trim()
+      .split("\n")
+      .map((line) => JSON.parse(line) as { kind: string; reason: string; status: string });
+    expect(rows).toHaveLength(1);
+    expect(rows[0]).toMatchObject({
+      kind: "deferral",
+      reason: "needs-decision",
+      status: "OPEN",
+    });
+
+    const after = await run(["decisions", "pending", "--fid=7-x", "--month=202610"], root);
+    expect(after.code).toBe(0);
+    expect(after.json.count).toBe(0);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 2fd781371..b4010ac84 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -183,7 +183,7 @@ function readBaseCheck(file: string): BaseCheck {
 export const EXIT_BAD_DECISION = 6;
 
 /** The `From` headers `decisions route` routes; any other exits 2. */
-const ROUTE_FROMS = ["verify", "holistic", "challenge", "tests", "summary"] as const;
+const ROUTE_FROMS = ["verify", "holistic", "challenge", "tests", "summary", "plan"] as const;
 
 /** A decision file's text, or null when the path is missing. */
 const readIf = (file: string): string | null =>
@@ -1525,7 +1525,8 @@ export const decisionsCommand: CommandSpec = {
         } else if (fixNow) route = "fix";
         else if (/^Try again\b/.test(loop?.decision ?? "")) route = "retry";
         else if (skipOk && live === false) route = "continue";
-        else if (from === "holistic" || from === "verify" || from === "summary") route = from;
+        else if (from === "holistic" || from === "verify" || from === "summary" || from === "plan")
+          route = from;
         else route = "tests";
 
         const rerun =
diff --git a/.bkit/core/engine/commands/workflow/step-table.test.ts b/.bkit/core/engine/commands/workflow/step-table.test.ts
index ae3856905..f51d213d6 100644
--- a/.bkit/core/engine/commands/workflow/step-table.test.ts
+++ b/.bkit/core/engine/commands/workflow/step-table.test.ts
@@ -796,4 +796,14 @@ describe("Decision Pause routing table", () => {
     });
     expect(point("continue", false)).toMatchObject({ step: "build-challenge", number: 11 });
   });
+
+  it("resolves build decision route plan to build-plan-current", () => {
+    expect(DECISION_ROUTES.build?.routes.plan).toBe("build-plan-current");
+    expect(resolveDecisionTarget("build", "plan", undefined)).toBe("build-plan-current");
+    expect(resolveDecisionTarget("build", "plan", "build-plan-convert")).toBe("build-plan-current");
+    expect(resumePoint(stepsOf("plan", "build-plan-convert"), "build")).toMatchObject({
+      step: "build-plan-current",
+      number: 5,
+    });
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/step-table.ts b/.bkit/core/engine/commands/workflow/step-table.ts
index c247ba8ed..e018f584b 100644
--- a/.bkit/core/engine/commands/workflow/step-table.ts
+++ b/.bkit/core/engine/commands/workflow/step-table.ts
@@ -226,6 +226,7 @@ export const DECISION_ROUTES: Readonly<
   build: {
     step: "build-decision",
     routes: {
+      plan: "build-plan-current",
       fix: "build-plan-tasks",
       verify: "build-plan-verify",
       holistic: "build-plan-verify-holistic",
diff --git a/.bkit/core/engine/commands/workflow/workflows.integration.test.ts b/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
index 0b1f578c8..6875c5d9d 100644
--- a/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
@@ -5,9 +5,12 @@ import * as path from "node:path";
 
 import { afterEach, describe, expect, it } from "vitest";
 
+import { requireTsx } from "../../../../../vitest.tsx-bin";
 import { runCommand } from "../lib";
 import { COMMANDS } from "../registry";
 
+const CLI = path.resolve(".bkit/core/engine/cli.ts");
+
 const FID = "864-doc-warnings";
 const MONTH = "202611";
 const LOG = `docs/plans/${MONTH}/logs/${FID}`;
@@ -244,3 +247,328 @@ describe("workflows summary documentation warnings", () => {
     expect(read(cwd, SUMMARY)).not.toContain("## Documentation Warnings");
   });
 });
+
+function cliEnv(home: string): NodeJS.ProcessEnv {
+  return {
+    ...Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith("GIT_"))),
+    HOME: home,
+    BKIT_ENGINE_JOURNAL: "off",
+  };
+}
+
+function runCli(cwd: string, home: string, args: string[]) {
+  const res = spawnSync(requireTsx(), [CLI, ...args], {
+    cwd,
+    env: cliEnv(home),
+    encoding: "utf-8",
+  });
+  return {
+    code: res.status ?? -1,
+    stdout: res.stdout,
+    stderr: res.stderr,
+  };
+}
+
+function runCliJson(cwd: string, home: string, args: string[]) {
+  const res = runCli(cwd, home, [...args, "--json"]);
+  return {
+    ...res,
+    json: res.stdout.trim() ? (JSON.parse(res.stdout) as Record<string, unknown>) : null,
+  };
+}
+
+function gitRepo(prefix: string) {
+  const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), prefix)));
+  const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), `${prefix}home-`)));
+  dirs.push(cwd, home);
+  const env = cliEnv(home);
+  const git = (...args: string[]) => {
+    const res = spawnSync(
+      "git",
+      ["-c", "user.name=Test", "-c", "user.email=test@example.invalid", ...args],
+      { cwd, env, encoding: "utf-8" },
+    );
+    if (res.status !== 0) throw new Error(`git ${args.join(" ")} failed: ${res.stderr}`);
+  };
+  git("init", "-q", "-b", "dev");
+  write(
+    cwd,
+    "package.json",
+    JSON.stringify({
+      name: "plan-review-fixture",
+      private: true,
+      bkit: { tracker: { default: "none" } },
+    }),
+  );
+  git("add", "package.json");
+  git("-c", "commit.gpgsign=false", "commit", "-q", "-m", "init");
+  return { cwd, home, git };
+}
+
+function planReviewPauseMarkdown(): string {
+  return [
+    "Question: PLAN_REVIEW",
+    "From: plan",
+    "",
+    "**Q1 — Plan review:** Review the implementation plan before building?",
+    "A) Accept — build from this plan",
+    "B) Stop — pause so you can edit the plan first",
+    "Recommended: A) Accept — step 5: build never blocks on a plan review",
+    "Default if unanswered: Accept (assumed) and continue",
+    "",
+  ].join("\n");
+}
+
+describe("plan review reminders real-CLI integration", () => {
+  it("bkit plans summary on a converted plan with missing sections emits not in this plan and review command", () => {
+    const { cwd, home } = gitRepo("bkit-plans-summary-");
+    const fid = "909-converted";
+    const month = "202612";
+    const planFile = `docs/plans/${month}/${fid}-plan.md`;
+    const logDir = `docs/plans/${month}/logs/${fid}`;
+    const statusFile = `${logDir}/status.jsonl`;
+    const decisionFile = `${logDir}/build-decision-1-1.md`;
+
+    write(
+      cwd,
+      planFile,
+      [
+        "# Converted Feature Plan",
+        "",
+        "### Narrative",
+        "Adds a small helper for converted plans.",
+        "- [check this first] Assumes converted plans omit review sections.",
+        "",
+        "## Agent Execution Runbook",
+        "<!-- bkit:group 1 start -->",
+        "### TASK GROUP 1: Core",
+        "<!-- bkit:task 1 start -->",
+        "- [ ] **TASK 1:** Add helper",
+        "<!-- bkit:task 1 end -->",
+        "<!-- bkit:group 1 end -->",
+        "",
+      ].join("\n"),
+    );
+    write(
+      cwd,
+      statusFile,
+      jsonl([{ type: "workflow-started", workflow: "build", at: at(), limits: {} }]),
+    );
+    write(cwd, decisionFile, planReviewPauseMarkdown());
+
+    const res = runCliJson(cwd, home, [
+      "plans",
+      "summary",
+      `--plan=${planFile}`,
+      `--status=${statusFile}`,
+      `--decision-file=${decisionFile}`,
+    ]);
+    expect(res.code, res.stderr).toBe(0);
+    expect(res.json?.reviewed).toBe(false);
+    expect(res.json?.checkFirst).toEqual(["Assumes converted plans omit review sections."]);
+    expect(res.json?.comment).toContain("not in this plan");
+    expect(res.json?.comment).toContain(`bkit decisions apply --by=owner --file="${decisionFile}"`);
+  });
+
+  it("headless PLAN_REVIEW pause appears in decisions pending and tips and clears after owner apply", () => {
+    const { cwd, home } = gitRepo("bkit-plans-headless-");
+    const fid = "909-headless";
+    const month = "202612";
+    const logDir = `docs/plans/${month}/logs/${fid}`;
+    const statusFile = `${logDir}/status.jsonl`;
+    const decisionFile = `${logDir}/build-decision-1-1.md`;
+    const reasonFile = `${logDir}/owner-reason.md`;
+
+    write(
+      cwd,
+      statusFile,
+      jsonl([{ type: "workflow-started", workflow: "build", at: at(), limits: {} }]),
+    );
+    write(cwd, decisionFile, planReviewPauseMarkdown());
+
+    const counted = runCliJson(cwd, home, ["decisions", "counts", `--decision=${decisionFile}`]);
+    expect(counted.code, counted.stderr).toBe(0);
+
+    const applied = runCliJson(cwd, home, [
+      "decisions",
+      "apply",
+      "--by=headless",
+      "--point=build.plan",
+      `--file=${decisionFile}`,
+    ]);
+    expect(applied.code, applied.stderr).toBe(0);
+    expect(applied.json?.status).toBe("ASSUMED");
+
+    const pendingBefore = runCliJson(cwd, home, [
+      "decisions",
+      "pending",
+      `--fid=${fid}`,
+      `--month=${month}`,
+    ]);
+    expect(pendingBefore.code, pendingBefore.stderr).toBe(0);
+    expect(pendingBefore.json?.count).toBe(1);
+
+    const tipsBefore = runCli(cwd, home, ["tips"]);
+    expect(tipsBefore.code, tipsBefore.stderr).toBe(0);
+    expect(tipsBefore.stdout).toContain("Plans waiting for your review: 1");
+    expect(tipsBefore.stdout).toContain("bkit plans unreviewed");
+
+    write(cwd, reasonFile, "Reviewed and confirmed by owner.\n");
+    const confirmed = runCliJson(cwd, home, [
+      "decisions",
+      "apply",
+      "--by=owner",
+      `--file=${decisionFile}`,
+      "--q=1",
+      "--confirm",
+      `--reason-file=${reasonFile}`,
+    ]);
+    expect(confirmed.code, confirmed.stderr).toBe(0);
+
+    const pendingAfter = runCliJson(cwd, home, [
+      "decisions",
+      "pending",
+      `--fid=${fid}`,
+      `--month=${month}`,
+    ]);
+    expect(pendingAfter.code, pendingAfter.stderr).toBe(0);
+    expect(pendingAfter.json?.count).toBe(0);
+
+    const tipsAfter = runCli(cwd, home, ["tips"]);
+    expect(tipsAfter.code, tipsAfter.stderr).toBe(0);
+    expect(tipsAfter.stdout).not.toContain("Plans waiting for your review:");
+  });
+
+  it("workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row", () => {
+    const { cwd, home } = gitRepo("bkit-plans-handtick-");
+    const fid = "909-handtick";
+    const month = "202612";
+    const planFile = `docs/plans/${month}/${fid}-plan.md`;
+    const logDir = `docs/plans/${month}/logs/${fid}`;
+    const statusFile = `${logDir}/status.jsonl`;
+    const summaryFile = `${logDir}/build-summary.md`;
+
+    write(
+      cwd,
+      planFile,
+      [
+        "# Hand-Ticked Plan",
+        "",
+        "## 👤 ⚠️ Acceptance Scenario",
+        "### 👤 ✅ Human Confirmation",
+        "- [x] **Acceptance Scenario confirmed**",
+        "",
+        "## 👤 ⚠️ Breaking Changes & Naming Review",
+        "### 👤 ✅ Human Confirmation",
+        "- [x] **Breaking Changes confirmed**",
+        "",
+        "## 👤 ⚠️ Open Questions & Assumptions",
+        "### 👤 ✅ Human Confirmation",
+        "- [x] **Open Questions confirmed**",
+        "",
+      ].join("\n"),
+    );
+    write(
+      cwd,
+      statusFile,
+      jsonl([
+        { type: "workflow-started", workflow: "build", at: at(), limits: {} },
+        {
+          type: "step-done",
+          workflow: "build",
+          step: "build-plan-convert",
+          status: "DONE",
+          verdict: "PASS",
+          at: at(),
+          artifacts: [planFile],
+        },
+        {
+          type: "step-done",
+          workflow: "build",
+          step: "build-run-tests",
+          status: "DONE",
+          verdict: "PASS",
+          at: at(),
+          artifacts: [],
+        },
+      ]),
+    );
+
+    const summarized = runCliJson(cwd, home, [
+      "workflows",
+      "summary",
+      "--workflow=build",
+      `--file=${statusFile}`,
+    ]);
+    expect(summarized.code, summarized.stderr).toBe(0);
+    expect(summarized.json?.verdict).toBe("CONCERNS");
+
+    const markdown = read(cwd, summaryFile);
+    expect(markdown).toContain("Verdict: CONCERNS");
+    expect(markdown).toContain("Built from a plan you haven't reviewed");
+    expect(markdown).toContain("## Decisions Taken Without You");
+  });
+
+  it("worktree build pending plan review surfaces in bkit tips and bkit plans unreviewed and clears after owner apply", () => {
+    const { cwd, home, git } = gitRepo("bkit-plans-wt-");
+    const wtRel = ".worktrees/909-wt";
+    const wtAbs = path.join(cwd, wtRel);
+    git("worktree", "add", "-q", "-b", "feat/909-wt", wtRel);
+
+    const fid = "909-wt";
+    const month = "202612";
+    const logDir = `docs/plans/${month}/logs/${fid}`;
+    const statusFile = `${logDir}/status.jsonl`;
+    const decisionFile = `${logDir}/build-decision-1-1.md`;
+    const reasonFile = `${logDir}/owner-reason.md`;
+
+    write(
+      wtAbs,
+      statusFile,
+      jsonl([{ type: "workflow-started", workflow: "build", at: at(), limits: {} }]),
+    );
+    write(wtAbs, decisionFile, planReviewPauseMarkdown());
+
+    const counted = runCliJson(wtAbs, home, ["decisions", "counts", `--decision=${decisionFile}`]);
+    expect(counted.code, counted.stderr).toBe(0);
+
+    const applied = runCliJson(wtAbs, home, [
+      "decisions",
+      "apply",
+      "--by=headless",
+      "--point=build.plan",
+      `--file=${decisionFile}`,
+    ]);
+    expect(applied.code, applied.stderr).toBe(0);
+
+    const unreviewedBefore = runCliJson(cwd, home, ["plans", "unreviewed"]);
+    expect(unreviewedBefore.code, unreviewedBefore.stderr).toBe(0);
+    expect(unreviewedBefore.json?.count).toBe(1);
+    const listed = unreviewedBefore.json?.plans as Array<{ fid: string; worktree: string | null }>;
+    expect(listed[0]?.fid).toBe(fid);
+
+    const tipsBefore = runCli(cwd, home, ["tips"]);
+    expect(tipsBefore.code, tipsBefore.stderr).toBe(0);
+    expect(tipsBefore.stdout).toContain("Plans waiting for your review: 1");
+
+    write(wtAbs, reasonFile, "Owner reviewed in worktree.\n");
+    const confirmed = runCliJson(wtAbs, home, [
+      "decisions",
+      "apply",
+      "--by=owner",
+      `--file=${decisionFile}`,
+      "--q=1",
+      "--confirm",
+      `--reason-file=${reasonFile}`,
+    ]);
+    expect(confirmed.code, confirmed.stderr).toBe(0);
+
+    const unreviewedAfter = runCliJson(cwd, home, ["plans", "unreviewed"]);
+    expect(unreviewedAfter.code, unreviewedAfter.stderr).toBe(0);
+    expect(unreviewedAfter.json?.count).toBe(0);
+
+    const tipsAfter = runCli(cwd, home, ["tips"]);
+    expect(tipsAfter.code, tipsAfter.stderr).toBe(0);
+    expect(tipsAfter.stdout).not.toContain("Plans waiting for your review:");
+  });
+});
diff --git a/.bkit/core/engine/install/modules/core.integration.test.ts b/.bkit/core/engine/install/modules/core.integration.test.ts
index f659be66d..5d046b92e 100644
--- a/.bkit/core/engine/install/modules/core.integration.test.ts
+++ b/.bkit/core/engine/install/modules/core.integration.test.ts
@@ -1215,6 +1215,7 @@ describe("seedBkitDefaults (via seedCorePackageJsonScripts)", () => {
         },
         design: { grill: { ask: true, maxTurns: 6 } },
         build: {
+          plan: { ask: true, maxAttempts: 1 },
           verify: { ask: false, maxAttempts: 2 },
           challenge: { ask: false, maxAttempts: 2 },
           tests: { ask: false, maxAttempts: 2 },
@@ -1309,6 +1310,7 @@ describe("seedBkitDefaults (via seedCorePackageJsonScripts)", () => {
     seed({});
     run();
     expect(JSON.parse(read()).bkit.workflows.build).toEqual({
+      plan: { ask: true, maxAttempts: 1 },
       verify: { ask: false, maxAttempts: 2 },
       challenge: { ask: false, maxAttempts: 2 },
       tests: { ask: false, maxAttempts: 2 },
@@ -1616,6 +1618,7 @@ describe("migrateBkitLayout (via seedCorePackageJsonScripts)", () => {
     const workflows = bkitKey().workflows as Record<string, Record<string, unknown>>;
     expect(bkitKey()).not.toHaveProperty("loopPause");
     expect(workflows.build).toEqual({
+      plan: { ask: false },
       verify: { ask: true, maxAttempts: 3 },
       holistic: { ask: false },
       challenge: { ask: false },
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index dc2c53890..18404d55b 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -169,7 +169,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    The original red gate retains its routing after diagnostic success. Keep assertion, elapsed-bound, subprocess-timeout and lock-wait evidence. Cause remains unknown.
 
    Write the decision file `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md` with the file tool:
-   - Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
+   - Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary|plan}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
    - One question per item, in item order, from `Q2` when the pause has a loop (`PAUSE_LOOP` set, or `TESTS_LOOP`), else from `Q1`:
      ```
      **Q{n} — {title}:** {question}
@@ -199,6 +199,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → per unresolved `BLOCKED` line naming `Sensitive files: {file} not approved` in the latest `build-failure-remediate-*-log.md`, write one untasked `Sensitive files` item above plus option `Stop` (`Fix now` approves for Step 14); else write no items.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per `UNPROVEN_TESTS` entry, titled with task number and test name, for planned tests that never failed before their code existed. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
+   - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one item titled `Plan review` naming `[check this first]` points, options `Accept` and `Stop`, `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
@@ -258,7 +259,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
        - Give the field one sub-bullet per test, in `TEST FIRST` form, each ending `— {human's reason} (owner, {YYYY-MM-DD})`.
        - **If** the task has no `TEST FIRST` → the field holds `{human's reason} (owner, {YYYY-MM-DD})` alone.
        - The field replaces the task's existing `TEST EXCEPTION` field; NEVER add a second one.
-     - **Else**:
+     - **Else if** `From:` is not `plan`:
        - Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), passing `--invocation` from `status invocation --workflow=build --step={FROM_STEP} --file="{STATUS}"` (`FROM_STEP` per `From:`: `build-plan-verify[-holistic]`, `build-run-tests`, `build-challenge`) and no `by`. Name `{FID}`, step `{PAUSE_STEP}` and the gap or finding in `summary`, with `rationale` = `accepted by owner: {human's reason}`.
        - **If** the item is a challenge task → also tick it `[x]` in the plan and end its title with ` — accepted by owner`.
    - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship asks the owner to confirm it later.
@@ -490,7 +491,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```
    Route:
    - **If** exit 0 **and** `CONVERTED` is not held **and** `NEWER_COMMENTS` = 0 → sub-step 4.
-   - **If** exit 0 **and** `CONVERTED` is held → Step 5.
+   - **If** exit 0 **and** `CONVERTED` is held → sub-step 5.
    - **If** `CONVERTED` is not held **and** (exit 0 with `NEWER_COMMENTS` > 0, **or** exit 2 with no `docs/plans/{YYYYMM}/{FID}-plan.md`, **or** exit 1 with `markers`, `packing`, `matrix` or `supersession` problems) → sub-step 2.
    - **If** exit 1 **and** `CONVERTED` is held **and** `CONVERT_RETRY` is not held → `CONVERT_RETRY` = the printed `problems` → sub-step 2.
    - **Else** → **Failure Path** naming each problem in the report.
@@ -502,11 +503,24 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-convert --file="{STATUS}" --attempt-of=build-plan-convert:next --artifact=docs/plans/{YYYYMM}/{FID}-plan.md --optional-artifact=docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md --number=4 --post --title="Plan Convert" --message="chore({FID}): plan-convert attempt <attempt>"
    ```
-4. Plan already in task-block form: finish the step with no agent and no artifact, its comment naming the skip:
+4. Plan already in task-block form: finish with no agent or artifact, its comment naming the skip:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-convert --file="{STATUS}" --attempt=1 --number=4 --post --title="Plan Convert" --comment-field="Status=skipped (plan already in task-block form)" --message="chore({FID}): plan-convert skipped"
    ```
-   Every outcome → Step 5.
+   Every outcome → sub-step 5.
+5. Plan summary and review (`PAUSE_STEP` = 4, `PAUSE_POINT` = `build.plan`, `PAUSE_QUESTION` = `PLAN_REVIEW`):
+   ```bash
+   "{BKIT}" counters max --point=build.plan --file="{STATUS}" --workflow=build
+   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-decision --position=next
+   ```
+   Hold `value` as `DECISION`.
+   ```bash
+   "{BKIT}" plans summary --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --status="{STATUS}" --decision-file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
+   ```
+   Hold `commentFile` as `PLAN_SUMMARY_FILE`, `reviewed` as `PLAN_REVIEWED` and `checkFirst` as `CHECK_FIRST`.
+   Route:
+   - **If** `PLAN_REVIEWED` = false → **Decision Pause** (`From: plan`, `Question: PLAN_REVIEW`).
+   - **Else** → Step 5.
 
 ### 🔒 Gate 4 — Plan Convert
 
@@ -528,7 +542,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** exit 12 → sub-step 2.
    - **If** exit 0 → hold `value` as `BASE_SHA`, `against` as `CURRENT_AGAINST` → sub-step 3.
    - **Else** → **Failure Path**.
-2. The plan has no anchor. Finish the step with no agent and no artifact, and let its comment name the skip:
+2. The plan has no anchor. Finish the step with no agent or artifact, naming the skip:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-current --file="{STATUS}" --attempt=1 --number=5 --post --title="Plan Current" --comment-field="Status=skipped (no plan anchor)" --message="chore({FID}): plan-current skipped"
    ```
@@ -577,7 +591,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 
 ## Pending takeovers
 
-A takeover task rewrites an earlier task's planned test that a later change contradicts. A code step's `steps finish` adds the task and its group to the plan on refusal. Step 8 and resumed gate re-runs run this section first, so each takeover group's tests are recorded before a verify or a gate reads the plan; Step 7 writes the group's code when the Group Loop reaches it.
+A takeover task rewrites an earlier planned test contradicted by a later change. `steps finish` adds the task and group on refusal. Step 8 and resumed gate re-runs run this section first to record takeover tests before verification; Step 7 writes their code in the Group Loop.
 
 1. Read the takeover group whose tests are not recorded yet:
    ```bash
@@ -585,10 +599,10 @@ A takeover task rewrites an earlier task's planned test that a later change cont
    ```
 2. **If** `pending` != null → record the group's tests now:
    - Hold `GROUP` as `TAKEOVER_RETURN`, then set `GROUP` = `pending.group`.
-   - Run Step 7 sub-steps 3-6 for that group. Where they route to step 7, come back here instead: the Group Loop writes the group's code later.
+   - Run Step 7 sub-steps 3-6 for that group, returning here where they route to step 7.
    - Set `GROUP` = `TAKEOVER_RETURN`.
    - Re-run from step 1.
-3. Go back to where this section was run from.
+3. Return to the caller.
 
 ---
 
@@ -602,9 +616,9 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-1. Brief the first group with an open task. An open task is one neither ticked `[x]` nor logged `DONE` in a `build-plan-tasks-*-log.md`.
-   Once per run, first: **If** the session prompt (`{SESSION_DIR}/prompt.md`) carries run instructions beyond naming the issue, such as a redo, a resume or a constraint → write them word for word to `{SESSION_DIR}/brief-note.md`.
-   Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
+1. Brief the first group with an open task (neither ticked `[x]` nor logged `DONE` in `build-plan-tasks-*-log.md`).
+   Once per run: **If** `{SESSION_DIR}/prompt.md` carries run instructions beyond the issue (redo, resume, constraint) → copy them verbatim to `{SESSION_DIR}/brief-note.md`.
+   Drop `--note-file` when `{SESSION_DIR}/brief-note.md` is absent:
    ```bash
    "{BKIT}" context brief --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --next --dir="docs/plans/{YYYYMM}/logs/{FID}" --file="{STATUS}" --note-file="{SESSION_DIR}/brief-note.md"
    ```
@@ -617,12 +631,11 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```bash
    "{BKIT}" steps done --workflow=build --step=build-group-start --file="{STATUS}" --group={GROUP} --commit=none >/dev/null || exit 1
    ```
-3. Brief the group's planned tests:
-   Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
+3. Brief the group's planned tests, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
    ```bash
    "{BKIT}" context brief --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tests-only --dir="docs/plans/{YYYYMM}/logs/{FID}" --file="{STATUS}" --note-file="{SESSION_DIR}/brief-note.md"
    ```
-   Hold `artifact` as `WRITE_BRIEF` and `tests` as `WRITE_LEFT`. The brief leaves out every test a `build-tests-red` row of the group already proved red. **If** `WRITE_LEFT` = 0 → step 7.
+   Hold `artifact` as `WRITE_BRIEF` and `tests` as `WRITE_LEFT` (tests already proved red are omitted). **If** `WRITE_LEFT` = 0 → step 7.
 4. **Subagent:** Invoke `@bkit-build-plan-tests` using `Agent` tool:
    Context: You are a subagent in the Build phase. Write the planned tests of group `{GROUP}` from the brief `{WRITE_BRIEF}`; append to the existing log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `RED_REPORT` is held → add `Your tests were run: read '{RED_REPORT}' and rewrite only the tests it lists as vacuous, missing, no-report or lint.`
    Read: `{WRITE_BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when writing tests; do not revise plan), `{RED_REPORT}` (if held), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
@@ -1276,7 +1289,7 @@ This block closes the run in the worktree only and releases the lock. It pushes
    - **If** exit 0 → `FORCE_BUILD` = true → sub-step 3.
    - **If** exit 1 → `FORCE_BUILD` = false → sub-step 3.
    - **Else** → **Failure Path**.
-3. Re-read the labels, then close the run once with the block below. The block mirrors the roadmap row to `dev`, closes the run (telemetry, report, artifact links) and commits it. Its commit subject carries ` bkit [auto route]` when the re-read labels hold `bkit:auto`. Retain its outputs before the push so a push retry preserves the original final return. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per re-read `LABELS` entry, empty when no tracker is wired:
+3. Re-read labels, mirror the roadmap row to `dev`, close the run and commit it. Its commit carries ` bkit [auto route]` when `bkit:auto` is set. Keep outputs before pushing so retries preserve the final return. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry, empty without a tracker:
 
    ```bash
    "{BKIT}" roadmap mirror --workflow=build --fid={FID} >/dev/null || exit 1
@@ -1287,7 +1300,7 @@ This block closes the run in the worktree only and releases the lock. It pushes
    - **If** exit 0 → continue with the next instruction.
    - **Else** → **Failure Path**.
 
-   Hold the close's `commentFile` as `CLOSE_COMMENT_FILE` and `finalReturn` as `FINAL_RETURN`. The close prepares its report for the single completion comment in sub-step 7.
+   Hold `commentFile` as `CLOSE_COMMENT_FILE` and `finalReturn` as `FINAL_RETURN`.
 
    Push with the HEAD-Subject Assertion:
 
@@ -1339,8 +1352,7 @@ This block closes the run in the worktree only and releases the lock. It pushes
    ```bash
    "{BKIT}" steps done --workflow=build --step=build-create-pr --file="{STATUS}" --artifact={PR_URL} --commit=none
    ```
-6. Run the CI-Dispatch Gate. It records `build-close-workflow` with its `ciDispatch` verdict, cross-checks the transport and records the close transport.
-   Issue the invocation once and hold its `invocation` as `INVOCATION`:
+6. Run the CI-Dispatch Gate (records `build-close-workflow`, `ciDispatch` verdict and close transport). Issue once and hold `invocation` as `INVOCATION`:
    ```bash
    "{BKIT}" status invocation --workflow=build --step=build-close-workflow --file="{STATUS}"
    ```
@@ -1372,7 +1384,7 @@ Both paths:
 "{BKIT}" steps gate --workflow=build --step=build-create-pr --file="{STATUS}" --artifact={PR_URL}
 ```
 
-**If** `PUBLISH` = false → tick only the items for the close commit, the lock, the final return, the issue update and the artifact links, because the held close commits to the local branch and pushes nothing.
+**If** `PUBLISH` = false → tick only the local close-commit, lock, final-return, issue-update and artifact-link items.
 **Else** → tick every item.
 
 - [ ] Mechanical checks passed (`steps gate`)
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
index 7128bad7e..ac376ca68 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
@@ -293,7 +293,7 @@ _No tracker connected, skip step._
 
 ## 🤖 Confirm Assumed Items
 
-1. List the build's assumed Accepts nobody has confirmed, and read the runtime:
+1. List the build's unreviewed plans and other assumed Accepts nobody has confirmed, and read the runtime:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}"
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=ship
diff --git a/.bkit/core/engine/shared/settings.test.ts b/.bkit/core/engine/shared/settings.test.ts
index cc4b2f80e..741f577b2 100644
--- a/.bkit/core/engine/shared/settings.test.ts
+++ b/.bkit/core/engine/shared/settings.test.ts
@@ -320,7 +320,9 @@ describe("readBkitConfig", () => {
     expect(Object.keys(asks)).toEqual([...ASK_POINTS]);
     expect(CONFIG_DEFAULTS.asks["design.grill"]).toEqual({ ask: true, max: 6 });
     expect(asks["design.grill"]).toEqual({ ask: true, max: 6 });
-    for (const p of ASK_POINTS.slice(1)) {
+    expect(CONFIG_DEFAULTS.asks["build.plan"]).toEqual({ ask: true, max: 1 });
+    expect(asks["build.plan"]).toEqual({ ask: true, max: 1 });
+    for (const p of ASK_POINTS.slice(2)) {
       expect(CONFIG_DEFAULTS.asks[p]).toEqual({ ask: false, max: 2 });
       expect(asks[p]).toEqual({ ask: false, max: 2 });
     }
@@ -332,12 +334,24 @@ describe("readBkitConfig", () => {
     expect(readBkitConfig(root()).asks["build.holistic"]).toEqual({ ask: false, max: 2 });
   });
 
+  it("includes build.plan in ASK_POINTS with ask true by default", () => {
+    const askPoints: readonly string[] = ASK_POINTS;
+    expect(askPoints).toContain("build.plan");
+    const defaultAsks: Readonly<Partial<Record<string, { ask: boolean; max: number }>>> =
+      CONFIG_DEFAULTS.asks;
+    const readAsks: Readonly<Partial<Record<string, { ask: boolean; max: number }>>> =
+      readBkitConfig(root()).asks;
+    expect(defaultAsks["build.plan"]).toEqual({ ask: true, max: 1 });
+    expect(readAsks["build.plan"]).toEqual({ ask: true, max: 1 });
+  });
+
   it("preserves explicit ask true on a non-grill point over the false default", () => {
     const asks = readBkitConfig(
       root(JSON.stringify({ bkit: { workflows: { build: { verify: { ask: true } } } } })),
     ).asks;
     expect(asks).toEqual({
       ...Object.fromEntries(ASK_POINTS.map((p) => [p, { ask: false, max: 2 }])),
+      "build.plan": { ask: true, max: 1 },
       "build.verify": { ask: true, max: 2 },
       "design.grill": { ask: true, max: 6 },
     });
diff --git a/.bkit/core/engine/shared/settings.ts b/.bkit/core/engine/shared/settings.ts
index 401e8201f..bdd3a71d7 100644
--- a/.bkit/core/engine/shared/settings.ts
+++ b/.bkit/core/engine/shared/settings.ts
@@ -87,6 +87,7 @@ export interface TaskCaps {
 /** Every point a workflow can stop and ask the owner at, as `<workflow>.<point>`. */
 export const ASK_POINTS = [
   "design.grill",
+  "build.plan",
   "build.verify",
   "build.holistic",
   "build.challenge",
@@ -220,6 +221,7 @@ export const CONFIG_DEFAULTS: Readonly<BkitConfig> = {
   // `.bkit/workflows.md` § Ask points.
   asks: {
     "design.grill": { ask: true, max: 6 },
+    "build.plan": { ask: true, max: 1 },
     "build.verify": { ask: false, max: 2 },
     "build.holistic": { ask: false, max: 2 },
     "build.challenge": { ask: false, max: 2 },
diff --git a/.bkit/core/prompts/bkit-build-plan-convert.md b/.bkit/core/prompts/bkit-build-plan-convert.md
index ff63dfb68..db9a63520 100644
--- a/.bkit/core/prompts/bkit-build-plan-convert.md
+++ b/.bkit/core/prompts/bkit-build-plan-convert.md
@@ -71,18 +71,19 @@ maxTurns: 50
 3. Set up the plan file:
    - **If** the plan file exists → keep non-runbook sections as written, add or refresh `Documentation Consultation` from step 1, reset `Sensitive-file changes` to `None` unless `Breaking Changes confirmed` is ticked, and rewrite the runbook.
    - **Else** → create the plan with `# {title} Implementation Plan`, `## Context` (1-3 lines), `## Narrative`, `## Success Criteria`, `## Out of Scope` (verbatim from inputs), `## Breaking Changes & Naming Review` (`**Sensitive-file changes:** None`), `## Alternative Approaches & Recommendations`, `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
-   - **If** an input carries `Smallest fix`, `How it was found` or an earlier owner choice that the first `Alternative Approaches & Recommendations` entry lacks → add it there word for word, as a suggestion: the plan keeps the issue as written unless an owner choice picked it, never leaving out a safeguard, test or observability part.
-   - In both cases, carry over every end state and test that the inputs name, in their order. You may tighten them, but never weaken them.
+   - **If** an input carries `Smallest fix`, `How it was found` or an owner choice missing from the first `Alternative Approaches & Recommendations` entry → copy it verbatim as a suggestion. Keep the issue as written unless an owner choice picked it, keeping every safeguard, test and observability part.
+   - Carry over every input end state and test in order. Tighten them, never weaken them.
+   - Mark up to two riskiest assumptions, names, or revision `Dropped` items with `[check this first]` inline, leaving missing sections absent.
 4. Split the work into tasks, each one a testable change, and group the tasks in build order:
-   - Keep each group within the per-group plan caps that your Context names (`bkit.workflows.tasks`: tasks, and `TEST FIRST` tests in all).
-   - In each group, `DEPENDS ON` names only tasks in earlier groups or in the same group.
+   - Keep each group within the Context plan caps (`bkit.workflows.tasks`: tasks and total `TEST FIRST` tests).
+   - In each group, `DEPENDS ON` names only earlier or same-group tasks.
    - Number the tasks from 1 across the whole plan.
 5. Per task, the fields as sub-bullets: `CREATE` / `READ` / `UPDATE` / `DELETE` name only files you opened this session, one field line per reference; a symbol you did not find → name the file alone (`` `{file}`: {what} ``). `DONE WHEN` = a codebase-verifiable end state. `TEST FIRST` = one or more tests, within the per-task plan caps your Context names (tests, test files), or `n/a — {reason}` for no behaviour change. NEVER write `TEST EXCEPTION` of your own; copy each `TEST EXCEPTION` field an input writes into its task, word for word.
-6. For each `CREATE` file, add one `NEW` row to `Reuse Inventory` that records the search you ran and why nothing existing fits.
+6. For each `CREATE` file, add a `NEW` `Reuse Inventory` row recording your search and why nothing existing fits.
 7. Run the supplied check command, at most 3 times in all. Route each run — first match wins:
    - **If** it exits 0 → stop.
    - **If** it exits non-zero on the third run → stop, and leave the plan as it stands.
-   - **If** it exits non-zero → fix each problem its report lists, and run it again.
+   - **If** it exits non-zero → fix each reported problem and rerun.
 
 **Output format:**
 
diff --git a/.bkit/core/prompts/bkit-plan-generate.md b/.bkit/core/prompts/bkit-plan-generate.md
index 09bda20a8..1544b09e7 100644
--- a/.bkit/core/prompts/bkit-plan-generate.md
+++ b/.bkit/core/prompts/bkit-plan-generate.md
@@ -108,7 +108,7 @@ maxTurns: 400
 4. Update **Create** — replace each `PENDING` via `Edit` as content becomes available.
    - Write each section group before reading for the next. Do not defer writing to a final pass.
    - **If** a section has nothing to hold → `None`.
-5. Fill the template sections in the dependency order below, not template order.
+5. Fill template sections in dependency order, not template order.
    - Take each section's shape from `docs/templates/bkit-plan.md` and every rule from this prompt.
    - Leave the human-confirmation boxes unchecked.
 6. Foundation — testable contract:
@@ -116,7 +116,7 @@ maxTurns: 400
    - `Acceptance Scenario`.
    - `Derived Test Matrix`.
 7. Investigation & prerequisites:
-   - `Open Questions & Assumptions`.
+   - `Open Questions & Assumptions`: mark up to two riskiest assumptions or names `[check this first]`.
    - `Pre-Flight / Dependencies`.
    - `Documentation Consultation`, from step 3.
 8. Design:
diff --git a/.bkit/core/prompts/bkit-plan-update.md b/.bkit/core/prompts/bkit-plan-update.md
index 713584341..0803ba829 100644
--- a/.bkit/core/prompts/bkit-plan-update.md
+++ b/.bkit/core/prompts/bkit-plan-update.md
@@ -89,6 +89,7 @@ maxTurns: 200
    - A critique may edit the task text around them.
    - A critique may change `DONE WHEN` and `TEST FIRST` only to make them more testable or more checkable in the codebase (`n/a` → named tests included). Never remove or weaken them.
 6. Keep each human-confirmation checkbox as you found it. NEVER tick or clear one.
+   - Preserve existing `[check this first]` markers.
 7. Apply every `CRITICAL` item. No consensus is required. **If** findings conflict → prefer the stricter wording.
 8. Apply each `OPTIONAL` item by `Decision order`. No consensus is required. **If** it conflicts with an applied `CRITICAL` item or expands scope → skip it.
 9. **If** an input carries `Suggested Scope Expansion` candidates → write them into the plan's `Suggested Scope Expansion`, per **Suggested Scope Expansion** above.
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index f5f5fd86d..b0ab91f10 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -197,7 +197,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    The original red gate retains its routing after diagnostic success. Keep assertion, elapsed-bound, subprocess-timeout and lock-wait evidence. Cause remains unknown.
 
    Write the decision file `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md` with the file tool:
-   - Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
+   - Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary|plan}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
    - One question per item, in item order, from `Q2` when the pause has a loop (`PAUSE_LOOP` set, or `TESTS_LOOP`), else from `Q1`:
      ```
      **Q{n} — {title}:** {question}
@@ -227,6 +227,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → per unresolved `BLOCKED` line naming `Sensitive files: {file} not approved` in the latest `build-failure-remediate-*-log.md`, write one untasked `Sensitive files` item above plus option `Stop` (`Fix now` approves for Step 14); else write no items.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per `UNPROVEN_TESTS` entry, titled with task number and test name, for planned tests that never failed before their code existed. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
+   - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one item titled `Plan review` naming `[check this first]` points, options `Accept` and `Stop`, `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
@@ -286,7 +287,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
        - Give the field one sub-bullet per test, in `TEST FIRST` form, each ending `— {human's reason} (owner, {YYYY-MM-DD})`.
        - **If** the task has no `TEST FIRST` → the field holds `{human's reason} (owner, {YYYY-MM-DD})` alone.
        - The field replaces the task's existing `TEST EXCEPTION` field; NEVER add a second one.
-     - **Else**:
+     - **Else if** `From:` is not `plan`:
        - Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), passing `--invocation` from `status invocation --workflow=build --step={FROM_STEP} --file="{STATUS}"` (`FROM_STEP` per `From:`: `build-plan-verify[-holistic]`, `build-run-tests`, `build-challenge`) and no `by`. Name `{FID}`, step `{PAUSE_STEP}` and the gap or finding in `summary`, with `rationale` = `accepted by owner: {human's reason}`.
        - **If** the item is a challenge task → also tick it `[x]` in the plan and end its title with ` — accepted by owner`.
    - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship asks the owner to confirm it later.
@@ -576,7 +577,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```
    Route:
    - **If** exit 0 **and** `CONVERTED` is not held **and** `NEWER_COMMENTS` = 0 → sub-step 4.
-   - **If** exit 0 **and** `CONVERTED` is held → Step 5.
+   - **If** exit 0 **and** `CONVERTED` is held → sub-step 5.
    - **If** `CONVERTED` is not held **and** (exit 0 with `NEWER_COMMENTS` > 0, **or** exit 2 with no `docs/plans/{YYYYMM}/{FID}-plan.md`, **or** exit 1 with `markers`, `packing`, `matrix` or `supersession` problems) → sub-step 2.
    - **If** exit 1 **and** `CONVERTED` is held **and** `CONVERT_RETRY` is not held → `CONVERT_RETRY` = the printed `problems` → sub-step 2.
    - **Else** → **Failure Path** naming each problem in the report.
@@ -588,11 +589,31 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-convert --file="{STATUS}" --attempt-of=build-plan-convert:next --artifact=docs/plans/{YYYYMM}/{FID}-plan.md --optional-artifact=docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md --number=4 --post --title="Plan Convert" --message="chore({FID}): plan-convert attempt <attempt>"
    ```
-4. Plan already in task-block form: finish the step with no agent and no artifact, its comment naming the skip:
+4. Plan already in task-block form: finish with no agent or artifact, its comment naming the skip:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-convert --file="{STATUS}" --attempt=1 --number=4 --post --title="Plan Convert" --comment-field="Status=skipped (plan already in task-block form)" --message="chore({FID}): plan-convert skipped"
    ```
-   Every outcome → Step 5.
+   Every outcome → sub-step 5.
+5. Plan summary and review (`PAUSE_STEP` = 4, `PAUSE_POINT` = `build.plan`, `PAUSE_QUESTION` = `PLAN_REVIEW`):
+   ```bash
+   "{BKIT}" counters max --point=build.plan --file="{STATUS}" --workflow=build
+   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-decision --position=next
+   ```
+   Hold `value` as `DECISION`.
+   ```bash
+   "{BKIT}" plans summary --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --status="{STATUS}" --decision-file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
+   ```
+   Hold `commentFile` as `PLAN_SUMMARY_FILE`, `reviewed` as `PLAN_REVIEWED` and `checkFirst` as `CHECK_FIRST`.
+   <!-- bkit:tracker true start -->
+   **Skip if** `ISSUE_ID` empty. Post summary:
+   ```bash
+   "{BKIT}" issues comment --post --purpose=attention --workflow=build --step-number=4 --step-title="Plan Summary" --file="{STATUS}" --issue="{ISSUE_ID}" --body-file="{PLAN_SUMMARY_FILE}"
+   ```
+   **If** `tracker.done` = false → post its printed payload via the tracker MCP.
+   <!-- bkit:tracker true end -->
+   Route:
+   - **If** `PLAN_REVIEWED` = false → **Decision Pause** (`From: plan`, `Question: PLAN_REVIEW`).
+   - **Else** → Step 5.
 
 ### 🔒 Gate 4 — Plan Convert
 
@@ -614,7 +635,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** exit 12 → sub-step 2.
    - **If** exit 0 → hold `value` as `BASE_SHA`, `against` as `CURRENT_AGAINST` → sub-step 3.
    - **Else** → **Failure Path**.
-2. The plan has no anchor. Finish the step with no agent and no artifact, and let its comment name the skip:
+2. The plan has no anchor. Finish the step with no agent or artifact, naming the skip:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-current --file="{STATUS}" --attempt=1 --number=5 --post --title="Plan Current" --comment-field="Status=skipped (no plan anchor)" --message="chore({FID}): plan-current skipped"
    ```
@@ -663,7 +684,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 
 ## Pending takeovers
 
-A takeover task rewrites an earlier task's planned test that a later change contradicts. A code step's `steps finish` adds the task and its group to the plan on refusal. Step 8 and resumed gate re-runs run this section first, so each takeover group's tests are recorded before a verify or a gate reads the plan; Step 7 writes the group's code when the Group Loop reaches it.
+A takeover task rewrites an earlier planned test contradicted by a later change. `steps finish` adds the task and group on refusal. Step 8 and resumed gate re-runs run this section first to record takeover tests before verification; Step 7 writes their code in the Group Loop.
 
 1. Read the takeover group whose tests are not recorded yet:
    ```bash
@@ -671,10 +692,10 @@ A takeover task rewrites an earlier task's planned test that a later change cont
    ```
 2. **If** `pending` != null → record the group's tests now:
    - Hold `GROUP` as `TAKEOVER_RETURN`, then set `GROUP` = `pending.group`.
-   - Run Step 7 sub-steps 3-6 for that group. Where they route to step 7, come back here instead: the Group Loop writes the group's code later.
+   - Run Step 7 sub-steps 3-6 for that group, returning here where they route to step 7.
    - Set `GROUP` = `TAKEOVER_RETURN`.
    - Re-run from step 1.
-3. Go back to where this section was run from.
+3. Return to the caller.
 
 ---
 
@@ -688,9 +709,9 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-1. Brief the first group with an open task. An open task is one neither ticked `[x]` nor logged `DONE` in a `build-plan-tasks-*-log.md`.
-   Once per run, first: **If** the session prompt (`{SESSION_DIR}/prompt.md`) carries run instructions beyond naming the issue, such as a redo, a resume or a constraint → write them word for word to `{SESSION_DIR}/brief-note.md`.
-   Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
+1. Brief the first group with an open task (neither ticked `[x]` nor logged `DONE` in `build-plan-tasks-*-log.md`).
+   Once per run: **If** `{SESSION_DIR}/prompt.md` carries run instructions beyond the issue (redo, resume, constraint) → copy them verbatim to `{SESSION_DIR}/brief-note.md`.
+   Drop `--note-file` when `{SESSION_DIR}/brief-note.md` is absent:
    ```bash
    "{BKIT}" context brief --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --next --dir="docs/plans/{YYYYMM}/logs/{FID}" --file="{STATUS}" --note-file="{SESSION_DIR}/brief-note.md"
    ```
@@ -703,12 +724,11 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```bash
    "{BKIT}" steps done --workflow=build --step=build-group-start --file="{STATUS}" --group={GROUP} --commit=none >/dev/null || exit 1
    ```
-3. Brief the group's planned tests:
-   Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
+3. Brief the group's planned tests, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
    ```bash
    "{BKIT}" context brief --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tests-only --dir="docs/plans/{YYYYMM}/logs/{FID}" --file="{STATUS}" --note-file="{SESSION_DIR}/brief-note.md"
    ```
-   Hold `artifact` as `WRITE_BRIEF` and `tests` as `WRITE_LEFT`. The brief leaves out every test a `build-tests-red` row of the group already proved red. **If** `WRITE_LEFT` = 0 → step 7.
+   Hold `artifact` as `WRITE_BRIEF` and `tests` as `WRITE_LEFT` (tests already proved red are omitted). **If** `WRITE_LEFT` = 0 → step 7.
 4. **Subagent:** Invoke `@bkit-build-plan-tests` using `Agent` tool:
    Context: You are a subagent in the Build phase. Write the planned tests of group `{GROUP}` from the brief `{WRITE_BRIEF}`; append to the existing log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `RED_REPORT` is held → add `Your tests were run: read '{RED_REPORT}' and rewrite only the tests it lists as vacuous, missing, no-report or lint.`
    Read: `{WRITE_BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when writing tests; do not revise plan), `{RED_REPORT}` (if held), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
@@ -1383,7 +1403,7 @@ Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    - **If** exit 0 → `FORCE_BUILD` = true → sub-step 3.
    - **If** exit 1 → `FORCE_BUILD` = false → sub-step 3.
    - **Else** → **Failure Path**.
-3. Re-read the labels, then close the run once with the block below. The block mirrors the roadmap row to `dev`, closes the run (telemetry, report, artifact links) and commits it. Its commit subject carries ` bkit [auto route]` when the re-read labels hold `bkit:auto`. Retain its outputs before the push so a push retry preserves the original final return. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per re-read `LABELS` entry, empty when no tracker is wired<!-- bkit:tracker true start --> or `ISSUE_ID` is empty<!-- bkit:tracker true end -->:
+3. Re-read labels, mirror the roadmap row to `dev`, close the run and commit it. Its commit carries ` bkit [auto route]` when `bkit:auto` is set. Keep outputs before pushing so retries preserve the final return. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry, empty without a tracker<!-- bkit:tracker true start --> or `ISSUE_ID`<!-- bkit:tracker true end -->:
    <!-- bkit:tracker true start -->
 
    **If** the no-issue warning was emitted → add `--warning="<that warning>"`.
@@ -1406,7 +1426,7 @@ Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    - **If** exit 0 → continue with the next instruction.
    - **Else** → **Failure Path**.
 
-   Hold the close's `commentFile` as `CLOSE_COMMENT_FILE` and `finalReturn` as `FINAL_RETURN`. The close prepares its report for the single completion comment in sub-step 7.
+   Hold `commentFile` as `CLOSE_COMMENT_FILE` and `finalReturn` as `FINAL_RETURN`.
 
    Push with the HEAD-Subject Assertion:
 
@@ -1458,8 +1478,7 @@ Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    ```bash
    "{BKIT}" steps done --workflow=build --step=build-create-pr --file="{STATUS}" --artifact={PR_URL} --commit=none
    ```
-6. Run the CI-Dispatch Gate. It records `build-close-workflow` with its `ciDispatch` verdict, cross-checks the transport and records the close transport.
-   Issue the invocation once and hold its `invocation` as `INVOCATION`:
+6. Run the CI-Dispatch Gate (records `build-close-workflow`, `ciDispatch` verdict and close transport). Issue once and hold `invocation` as `INVOCATION`:
    ```bash
    "{BKIT}" status invocation --workflow=build --step=build-close-workflow --file="{STATUS}"
    ```
@@ -1520,7 +1539,7 @@ Both paths:
 "{BKIT}" steps gate --workflow=build --step=build-create-pr --file="{STATUS}" --artifact={PR_URL}
 ```
 
-**If** `PUBLISH` = false → tick only the items for the close commit, the lock, the final return, the issue update and the artifact links, because the held close commits to the local branch and pushes nothing.
+**If** `PUBLISH` = false → tick only the local close-commit, lock, final-return, issue-update and artifact-link items.
 **Else** → tick every item.
 
 - [ ] Mechanical checks passed (`steps gate`)
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index 600f0d5a2..1d91ce331 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -374,7 +374,7 @@ description: "Ship Feature — Autonomous merge and archive"
 
 ## 🤖 Confirm Assumed Items
 
-1. List the build's assumed Accepts nobody has confirmed, and read the runtime:
+1. List the build's unreviewed plans and other assumed Accepts nobody has confirmed, and read the runtime:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}"
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=ship
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 7eab1bf1a..94d020462 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -156,3 +156,4 @@
 {"schema":3,"ts":1797214084425,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":13,"lastConfirmed":1797214084425}
 {"schema":3,"ts":1797244251569,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":21,"lastConfirmed":1797244251569}
 {"schema":3,"ts":1797319112919,"kind":"friction","key":"owner-pause/design.grill","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.grill","description":"The design workflow stopped and asked the owner (`owner-pause` at design.grill).","source":"orchestrator","status":"OPEN","run":{"parentSha":"9c312645ee48d85416dd0585e3a9a09cc76044eb"},"recurrenceCount":3,"lastConfirmed":1797319112919}
+{"schema":3,"ts":1797378602166,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":12,"lastConfirmed":1797378602166}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index bc1dbd1ec..d26d1c0c0 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1258,7 +1258,7 @@ Clause section lines:
 
 - rule: Universal Rules › Git, CI & Merges
 - drift:
-  - `bkit-build:502`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
+  - `bkit-build:503`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
   - `bkit-design:210`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
@@ -10601,7 +10601,8 @@ Route on `status resume`:
 **If** `counted` = false → run step 2's `decisions counts` block, `{COUNT_FLAGS}` empty.
 On success → **Decision Pause** step 2's final hold, then step 3.
 **Owner decisions:** A subagent learns the owner's answers by running `bkit decisions answers --file=<decision file>` on each decision file in its `Read`, plus that file's `Owner:` lines, and a `Fix now` direction from its task block. NEVER restate, summarise or paraphrase an owner's answer in a subagent's `Context`.
-Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
+Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary|plan}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
+**If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one item titled `Plan review` naming `[check this first]` points, options `Accept` and `Stop`, `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
 **If** the loop question is answered `Try again` → step 6. The items then need no decision.
 **If** any asked item still lacks a decision, a hard blocker answered `Fix now` with no direction included:
 Record the wait with the `owner-pause` block above.
@@ -10612,7 +10613,7 @@ Apply each decision:
 Give the field one sub-bullet per test, in `TEST FIRST` form, each ending `— {human's reason} (owner, {YYYY-MM-DD})`.
 **If** the task has no `TEST FIRST` → the field holds `{human's reason} (owner, {YYYY-MM-DD})` alone.
 The field replaces the task's existing `TEST EXCEPTION` field; NEVER add a second one.
-**Else**:
+**Else if** `From:` is not `plan`:
 **If** the item is a challenge task → also tick it `[x]` in the plan and end its title with ` — accepted by owner`.
 **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship asks the owner to confirm it later.
 **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
@@ -10674,19 +10675,22 @@ Merge `origin/dev` when the feature branch's `docs/` is behind it. The command r
 Docs synced (`branches sync`)
 Check that the plan is in task-block form and within the group caps:
 **If** exit 0 **and** `CONVERTED` is not held **and** `NEWER_COMMENTS` = 0 → sub-step 4.
-**If** exit 0 **and** `CONVERTED` is held → Step 5.
+**If** exit 0 **and** `CONVERTED` is held → sub-step 5.
 **If** `CONVERTED` is not held **and** (exit 0 with `NEWER_COMMENTS` > 0, **or** exit 2 with no `docs/plans/{YYYYMM}/{FID}-plan.md`, **or** exit 1 with `markers`, `packing`, `matrix` or `supersession` problems) → sub-step 2.
 **If** exit 1 **and** `CONVERTED` is held **and** `CONVERT_RETRY` is not held → `CONVERT_RETRY` = the printed `problems` → sub-step 2.
 **Else** → **Failure Path** naming each problem in the report.
 Finish, then re-run sub-step 1 with `CONVERTED` = true:
-Plan already in task-block form: finish the step with no agent and no artifact, its comment naming the skip:
-Every outcome → Step 5.
+Plan already in task-block form: finish with no agent or artifact, its comment naming the skip:
+Every outcome → sub-step 5.
+Plan summary and review (`PAUSE_STEP` = 4, `PAUSE_POINT` = `build.plan`, `PAUSE_QUESTION` = `PLAN_REVIEW`):
+**If** `tracker.done` = false → post its printed payload via the tracker MCP.
+**If** `PLAN_REVIEWED` = false → **Decision Pause** (`From: plan`, `Question: PLAN_REVIEW`).
 Plan checked (`tests plan-check`)
 Converted plan checked again (`tests plan-check`)
 Skip recorded (`steps finish`) when the plan needed no conversion
 Resolve the plan's base and the code landed since:
 **If** exit 12 → sub-step 2.
-The plan has no anchor. Finish the step with no agent and no artifact, and let its comment name the skip:
+The plan has no anchor. Finish the step with no agent or artifact, naming the skip:
 Every outcome → Step 6.
 **If** `verdict` = CONCERNS **or** FAIL → emit the plan-currency advisory `[bkit-build] plan currency {verdict} — {fields.Affected} affected task(s); build continues, findings carried into Step 7`.
 Every verdict → Step 6.
@@ -10695,13 +10699,13 @@ Plan not revised
 Plan-currency advisory emitted where needed
 New skills installed
 Run Steps 7-9 for each open group: brief, red tests, code, verification, then fixes. Budgets use `--group`, files `{step}-{GROUP}-{ATTEMPT}.md`. No open group → Step 10.
-Brief the first group with an open task. An open task is one neither ticked `[x]` nor logged `DONE` in a `build-plan-tasks-*-log.md`.
-Once per run, first: **If** the session prompt (`{SESSION_DIR}/prompt.md`) carries run instructions beyond naming the issue, such as a redo, a resume or a constraint → write them word for word to `{SESSION_DIR}/brief-note.md`.
+Brief the first group with an open task (neither ticked `[x]` nor logged `DONE` in `build-plan-tasks-*-log.md`).
+Once per run: **If** `{SESSION_DIR}/prompt.md` carries run instructions beyond the issue (redo, resume, constraint) → copy them verbatim to `{SESSION_DIR}/brief-note.md`.
 Hold `artifact` as `BRIEF`, `group` as `GROUP` and `tasks` as `GROUP_TASKS`. **If** `GROUP` = null → Step 10.
 Record the group's start commit, once per group:
 **If** `parentSha` = null → record the start:
-Brief the group's planned tests:
-Hold `artifact` as `WRITE_BRIEF` and `tests` as `WRITE_LEFT`. The brief leaves out every test a `build-tests-red` row of the group already proved red. **If** `WRITE_LEFT` = 0 → step 7.
+Brief the group's planned tests, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
+Hold `artifact` as `WRITE_BRIEF` and `tests` as `WRITE_LEFT` (tests already proved red are omitted). **If** `WRITE_LEFT` = 0 → step 7.
 **If** exit 15 → the diff changes a file no `TEST FIRST` line of the group names (`source`): invoke `@bkit-build-plan-tests` again with `"<problem> Undo your edits to each file in <source>: restore it to its committed content, or delete it when you created it. Write no source code."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
 **If** `WRITE_RESUMED` is not held for `GROUP` **and** `WRITE_VERDICT` = HANDOVER → the agent stopped at its turn cap. This is a handover, not a failed attempt: `WRITE_RESUMED` = `GROUP`, then re-run from step 3. Its brief leaves out the tests the log records `WROTE`.
 Record the reds, before any task code exists:
@@ -10810,17 +10814,17 @@ Open-PR probe ran
 Before creating the PR, probe for an open PR that already exists on `{BRANCH}`:
 Scan everything the push publishes for migrations, measured from `origin/dev`:
 **If** exit 1 → `FORCE_BUILD` = false → sub-step 3.
-[commits] Re-read the labels, then close the run once with the block below. The block mirrors the roadmap row to `dev`, closes the run (telemetry, report, artifact links) and commits it. Its commit subject carries ` bkit [auto route]` when the re-read labels hold `bkit:auto`. Retain its outputs before the push so a push retry preserves the original final return. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per re-read `LABELS` entry, empty when no tracker is wired<!-- bkit:tracker true start --> or `ISSUE_ID` is empty<!-- bkit:tracker true end -->:
+[commits] Re-read labels, mirror the roadmap row to `dev`, close the run and commit it. Its commit carries ` bkit [auto route]` when `bkit:auto` is set. Keep outputs before pushing so retries preserve the final return. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry, empty without a tracker<!-- bkit:tracker true start --> or `ISSUE_ID`<!-- bkit:tracker true end -->:
 [prs] Call `create_pull_request` with the printed `title`, `base` and `head`, and the content of the printed `bodyFile` as `body`.
 Hold its URL as `PR_URL` and its number as `PR_NUMBER`.
 **If** its base != dev → **Failure Path**.
 **If** exit 80 → append ` bkit [force build]` to the title with `update_pull_request`, then re-run the block with `--title-set`.
 Record `build-create-pr`:
-[mcp-fallback] Run the CI-Dispatch Gate. It records `build-close-workflow` with its `ciDispatch` verdict, cross-checks the transport and records the close transport.
+[mcp-fallback] Run the CI-Dispatch Gate (records `build-close-workflow`, `ciDispatch` verdict and close transport). Issue once and hold `invocation` as `INVOCATION`:
 **If** exit 80 **or** 81 → **CI wait turn-loop** → re-run this block.
 Re-read the issue's labels after the push, to report a removed `bkit:auto`:
 **If** `PUBLISH` = true → also run:
-**If** `PUBLISH` = false → tick only the items for the close commit, the lock, the final return, the issue update and the artifact links, because the held close commits to the local branch and pushes nothing.
+**If** `PUBLISH` = false → tick only the local close-commit, lock, final-return, issue-update and artifact-link items.
 **Else** → tick every item.
 Labels re-read before the close commit
 Lock released
@@ -10836,10 +10840,10 @@ Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`,
 Read the takeover group whose tests are not recorded yet:
 **If** `pending` != null → record the group's tests now:
 Hold `GROUP` as `TAKEOVER_RETURN`, then set `GROUP` = `pending.group`.
-Run Step 7 sub-steps 3-6 for that group. Where they route to step 7, come back here instead: the Group Loop writes the group's code later.
+Run Step 7 sub-steps 3-6 for that group, returning here where they route to step 7.
 Set `GROUP` = `TAKEOVER_RETURN`.
 Re-run from step 1.
-Go back to where this section was run from.
+Return to the caller.
 **If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
 Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
 Set `PAUSE_POINT` = `build.{from}`.
@@ -11197,7 +11201,7 @@ Run **Confirm Assumed Items** → Step 3.
 Mechanical checks passed (`steps gate`, `steps finish`)
 PR found or opened
 Entry head read, PR CI checked
-List the build's assumed Accepts nobody has confirmed, and read the runtime:
+List the build's unreviewed plans and other assumed Accepts nobody has confirmed, and read the runtime:
 **If** `ASSUMED_COUNT` = 0 → return to Step 2.
 **If** `RUNTIME_HEADLESS` = true → step 4, since there is no one to ask.
 For each entry of `ASSUMED_ITEMS`, in order, numbered from 1: `**Q{n} — {title}:** accepted without you during build ({reason}). Confirm it?`, then the option lines, each on its own line:
@@ -11529,19 +11533,20 @@ Write the **Create** output in the Output format.
 **Matrix shape:** The plan's `Derived Test Matrix` has exactly the header `Test description | Type | Target file | Task`, in that order, with no extra columns. Each `Task` cell in it names the one runbook task that lands that row's test.
 Read `docs/templates/bkit-plan.md` § `Agent Execution Runbook` for the shape of a group and of a task block, and fill them by the clauses above.
 Set up the plan file:
-In both cases, carry over every end state and test that the inputs name, in their order. You may tighten them, but never weaken them.
+Carry over every input end state and test in order. Tighten them, never weaken them.
+Mark up to two riskiest assumptions, names, or revision `Dropped` items with `[check this first]` inline, leaving missing sections absent.
 Split the work into tasks, each one a testable change, and group the tasks in build order:
-Keep each group within the per-group plan caps that your Context names (`bkit.workflows.tasks`: tasks, and `TEST FIRST` tests in all).
-In each group, `DEPENDS ON` names only tasks in earlier groups or in the same group.
+Keep each group within the Context plan caps (`bkit.workflows.tasks`: tasks and total `TEST FIRST` tests).
+In each group, `DEPENDS ON` names only earlier or same-group tasks.
 Number the tasks from 1 across the whole plan.
-For each `CREATE` file, add one `NEW` row to `Reuse Inventory` that records the search you ran and why nothing existing fits.
+For each `CREATE` file, add a `NEW` `Reuse Inventory` row recording your search and why nothing existing fits.
 **If** it exits 0 → stop.
 **If** it exits non-zero on the third run → stop, and leave the plan as it stands.
-**If** it exits non-zero → fix each problem its report lists, and run it again.
+**If** it exits non-zero → fix each reported problem and rerun.
 Put each `READ` / `UPDATE` line for these documents in the task that needs it.
 **If** the plan file exists → keep non-runbook sections as written, add or refresh `Documentation Consultation` from step 1, reset `Sensitive-file changes` to `None` unless `Breaking Changes confirmed` is ticked, and rewrite the runbook.
 **Else** → create the plan with `# {title} Implementation Plan`, `## Context` (1-3 lines), `## Narrative`, `## Success Criteria`, `## Out of Scope` (verbatim from inputs), `## Breaking Changes & Naming Review` (`**Sensitive-file changes:** None`), `## Alternative Approaches & Recommendations`, `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
-**If** an input carries `Smallest fix`, `How it was found` or an earlier owner choice that the first `Alternative Approaches & Recommendations` entry lacks → add it there word for word, as a suggestion: the plan keeps the issue as written unless an owner choice picked it, never leaving out a safeguard, test or observability part.
+**If** an input carries `Smallest fix`, `How it was found` or an owner choice missing from the first `Alternative Approaches & Recommendations` entry → copy it verbatim as a suggestion. Keep the issue as written unless an owner choice picked it, keeping every safeguard, test and observability part.
 ```
 
 #### bkit-build-plan-current
@@ -12127,14 +12132,14 @@ Treat the rest of the report as context only, not backlog.
 **Integration Shape:** Suggest PRs, commits or sequencing as advice, never as a gate. One PR for all tasks is fine, and name no merge method.
 Write each section group before reading for the next. Do not defer writing to a final pass.
 **If** a section has nothing to hold → `None`.
-Fill the template sections in the dependency order below, not template order.
+Fill template sections in dependency order, not template order.
 Leave the human-confirmation boxes unchecked.
 Foundation — testable contract:
 `Context`.
 `Acceptance Scenario`.
 `Derived Test Matrix`.
 Investigation & prerequisites:
-`Open Questions & Assumptions`.
+`Open Questions & Assumptions`: mark up to two riskiest assumptions or names `[check this first]`.
 `Pre-Flight / Dependencies`.
 Design:
 `Alternative Approaches & Recommendations`, each recommendation naming its `Decision order` step and goal.
@@ -12258,6 +12263,7 @@ Preserve every task, requirement, dependency, acceptance criterion and planned t
 A critique may edit the task text around them.
 A critique may change `DONE WHEN` and `TEST FIRST` only to make them more testable or more checkable in the codebase (`n/a` → named tests included). Never remove or weaken them.
 [major-changes] Keep each human-confirmation checkbox as you found it. NEVER tick or clear one.
+Preserve existing `[check this first]` markers.
 **If** an input carries `Suggested Scope Expansion` candidates → write them into the plan's `Suggested Scope Expansion`, per **Suggested Scope Expansion** above.
 Never append a `Suggested Scope Expansion` candidate to `docs/deferrals.jsonl`.
 **Sensitive-file changes:** Keep the `Sensitive-file changes` list in `Breaking Changes & Naming Review` in step with the runbook: one line per sensitive file a task changes, with what changes, else `None`.
@@ -15657,9 +15663,9 @@ Default if unanswered: [the plan assumes A | the plan stops at Gate 1 until you
 **Architecture & UI:** the topology is checked against `docs/architecture.md`, and any UI against `docs/design.md`.
 **Observability:** logs, audit tables and traces follow `docs/observability.md`.
 **Notifications:** the alert or toast tier follows the notifications doc.
-**Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
-**Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
-**Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
+**Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build. Only a recorded owner `decision-answer` row counts as reviewed.
+**Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build. Only a recorded owner `decision-answer` row counts as reviewed.
+**Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build. Only a recorded owner `decision-answer` row counts as reviewed.
 **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
 **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
 **Reuse reasons:** every `NEW` row cites its reason.
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index b7edf5666..f5dd6ef83 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -143,7 +143,7 @@ These blocks have the same name and the same shape on `outcome` and `run`:
 | `steps` | `{total:{n,totalMinutes,activeMinutes?}, byStep:{<step>:{n,totalMinutes,activeMinutes?}}}`; minutes since the previous status row, `session` / `owner-pause` / `owner-answer` rows skipped (they mark a chat or an owner wait, not a step); time before the first step only in `time.totalMinutes`. `activeMinutes` on `run` only. |
 | `ci` | `[{status,reason,attempts}]`, one per close-step CI dispatch (`status` e.g. `dispatched` / `unresolved`). |
 | `plan` | `{source:"file"\|"converted", total:{tasks,kb}, groups:[{tasks:[{tests,testFiles}]}]}`. `converted` = the build rewrote its input into `{FID}-plan.md` (a `build-plan-convert` status row). `total.tasks` = the sum over `groups`; `tests` / `testFiles` `null` = task has no `TEST FIRST`. `schema: 2` rows hold `source:"file"\|"brief"` (`brief` = no plan file, carries only `source`), `subPlans:[{kb, tasks}]` in place of `groups` and `complexity:{verdict,tasksChecked,reasons?}` — read as stored; the `workflowTelemetry` baseline counts `brief` as `converted`. |
-| `build` | `{verify:[{group,attempt,verdict,failures}], gapsRemediate:[{group,attempt,verdict,strategy}], holistic:{verdict,failures}\|null, challenge:{verdict, findings:{total,CRITICAL,HIGH,MEDIUM,LOW}\|null, gate?:{size,linesChanged,filesChanged,skipped}}\|null, redTests}`; `gate` = the run's latest `challenge-gate` status row (`bkit challenge gate`; `skipped` = challenge-1 left out on a small change), absent when the run has none; `findings` = plan tasks `bkit challenge merge` appended (by `**Severity:**`) plus its `LOW` deferral rows this run (`by.step` `build-challenge`); `redTests` = `build-tests-red` step rows. |
+| `build` | `{verify:[{group,attempt,verdict,failures}], gapsRemediate:[{group,attempt,verdict,strategy}], holistic:{verdict,failures}\|null, challenge:{verdict, findings:{total,CRITICAL,HIGH,MEDIUM,LOW}\|null, gate?:{size,linesChanged,filesChanged,skipped}}\|null, redTests, planReviewed?:boolean}`; `gate` = the run's latest `challenge-gate` status row (`bkit challenge gate`; `skipped` = challenge-1 left out on a small change), absent when the run has none; `findings` = plan tasks `bkit challenge merge` appended (by `**Severity:**`) plus its `LOW` deferral rows this run (`by.step` `build-challenge`); `redTests` = `build-tests-red` step rows; `planReviewed` = whether the run has an owner-confirmed `From: plan` / `Question: PLAN_REVIEW` decision row (omitted on legacy rows). |
 
 ## Per-Kind Fields
 
@@ -461,6 +461,7 @@ These are hand-written rows in a run's `status.jsonl` recording work the owner o
 
 - `decision-answer.by` also takes `headless` and `rerun`, which record how the answer was taken rather than who gave it.
 - `decision-answer.why` holds a fixed set (`ask:false|headless`).
+- Plan-review pauses use `From: plan` decision files and `decision-answer` rows with `point: "build.plan"`; only a folded row with `by: "owner"` and `assumed: false` counts as reviewed.
 - `ship-gate-override.assertedBy` names a source, not a person.
 
 **Checks in `bkit status row`:**
diff --git a/.bkit/version b/.bkit/version
index 97b06c5b8..c97ad07ec 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,11 +12,11 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "f302f9b80b0e246372dda0a9fdab43061bd435ebf8a7cab2e9bf6e68134813d1",
     ".claude/commands/bkit-auto.md": "2c300fbc7535e789c855bf65f0732c98362257f19052137b5dfd6311f1af7127",
-    ".claude/commands/bkit-build.md": "39b03c02fb33e69b77b4e0adc441100701109a1a0e59e2caef5dd48e9c23a57f",
+    ".claude/commands/bkit-build.md": "876eba65552f862cea62117dc87e33485a04c28c178131bb00187b336e98520c",
     ".claude/commands/bkit-debug.md": "60365db53075ef86011d8f65d6da5ef4401ac7873b5c33bcd681ca69eab04e74",
     ".claude/commands/bkit-design.md": "c65fbfb12c037667724db18f1690a7e7a8a645bc6a4f1a36b547937c450a66b5",
     ".claude/commands/bkit-plan.md": "4d80145dc2c8cff0323c54ccb14a964d022db9085254dba3a477d466a3dc98fa",
-    ".claude/commands/bkit-ship.md": "7bda52c94d670b75a5b83dbe663ae6ffbdfd95a23625608dcf2d4ca3aa62d1af",
+    ".claude/commands/bkit-ship.md": "25834c19cb93c661c6e2bdf5bf543fd966f949da82a231fc3543f0d1702ef7bb",
     ".claude/agents/bkit-build-challenge-1.md": "4ac63f52402cdbdd2a179bf0c9a5105b0d50a2bf9ae9ef0c784be2c672ef816a",
     ".claude/agents/bkit-build-challenge-2.md": "6a6014f77125017d4affe1e69e3f0b4341043da78f720897f3ff26dd2f7d9311",
     ".claude/agents/bkit-build-install-skills.md": "68ba8b4919c8c6a021a9a36f10675532c9bd9f24c0910bac2fae060ec778616c",
@@ -34,21 +34,21 @@
     ".claude/agents/bkit-design-review-1.md": "3fa006a49d08ee43076a5008d53c95fb22ce8c9cf5856d0ff673003ec7866335",
     ".claude/agents/bkit-design-review-2.md": "60028a6d2391a2bce14e89f8d1e4ed044af07c516c0a4e5d5a68afd125131f6c",
     ".claude/agents/bkit-design-update.md": "423ba1bdb32ee92e77fa3ec4914f94e3d90b7f5c2ed48b0ce0fff68f4aba6a96",
-    ".claude/agents/bkit-plan-generate.md": "dd642892494cc1d2b47965dfe46df29c45c91f01ab39d9acefd5ae9abc4bc7af",
+    ".claude/agents/bkit-plan-generate.md": "2db324312d1db5bfed81643edcd746a23149d804a886cc5c77d83d22d32c22c3",
     ".claude/agents/bkit-plan-review-1.md": "33cc78e15f7b893ee38f6519ae3ccf15aa65e776c2fac61013e8dc5ef0f1c1a3",
     ".claude/agents/bkit-plan-review-2.md": "a326b06fbdeda100d1495f01bca6f2f0fddf2c9438c98c60aac4199ea5202ccc",
-    ".claude/agents/bkit-plan-update.md": "cb5af2b67d8de2b97e1f9b07ebeae062f9d836e83ec566a4011d904396515e4b",
+    ".claude/agents/bkit-plan-update.md": "18d1cf56b766d6940d46b8a9e7f062e03d9950630feb080ef7c36161876debfb",
     ".claude/agents/bkit-ship-conflict-resolve.md": "e5919e305bc15ceea906c38c752d409791cc42e8cc07df979413327dc0669b73",
     ".claude/agents/bkit-ship-deferred-sweep.md": "8781c85958c0825d0d0f728470fd0f8d58fa0ccb625d055bde8a0fda6a297444",
     ".claude/agents/bkit-ship-update-docs.md": "3ec3532b529d6cc6a645d5a9fa34b7e8649226dbdad147f5531e28c795f45fd1",
     ".claude/agents/bkit-utility-compress-markdown.md": "4166fcc15da448a7ffabf3fe766cdad79533ae5237b8f762259320a0b23c4d03",
     ".claude/agents/bkit-utility-update-documentation.md": "c9f22ed8ab44d95b75a27b81fbc665a768b3a037fef4b52b52c0df54b41e7955",
     ".cursor/commands/bkit-auto.md": "3f060dd5776b5bb7ba87cd6dd070a454baad42d8b75726aed456d4206272106b",
-    ".cursor/commands/bkit-build.md": "8f7f9abc0a968793d70410a9b273d99d457b7d733e3e3d8b64208248182e716e",
+    ".cursor/commands/bkit-build.md": "8a291f4315a34940862cd8a74b0c0c34f99417a6dd58c4f98a69d785f0557a31",
     ".cursor/commands/bkit-debug.md": "1c303eeca180a9b03511a344884d2fd8805b367f8dcf7232db9b3049bd4ba518",
     ".cursor/commands/bkit-design.md": "f727271f92fa4c09d1886566dec804105dfcad7de97e160704c62bb3f26b83e8",
     ".cursor/commands/bkit-plan.md": "23d431c829319a86d8134e71b8b85cbee1436bb25f54c691ee2d4819e4ab1c3b",
-    ".cursor/commands/bkit-ship.md": "e613df5a04a89488aafa4eab07c5d745219892740841c67a4147128361f40a65",
+    ".cursor/commands/bkit-ship.md": "52cc67332a329ecdb9f9a830f4e1ec51cc0d99c483e29975ca481e3225b48c0a",
     ".cursor/agents/bkit-build-challenge-1.md": "2ff3ebbf85be59ad4c1ffda3ccc3c576c064e24f9314fd8d67e4676a43fd5d1e",
     ".cursor/agents/bkit-build-challenge-2.md": "4e54ba1da9af0c65cadd41005c2760f9041b93ce85f0aa1743f4de72a8da8bd8",
     ".cursor/agents/bkit-build-install-skills.md": "ddcda6288687b0559cddebd0a01753feb411778b4e3262194dbb627f5123c9b8",
@@ -66,10 +66,10 @@
     ".cursor/agents/bkit-design-review-1.md": "a97a9d02aab20df0360b168f824d4832ece0d6e065a27207493c73297a7099cd",
     ".cursor/agents/bkit-design-review-2.md": "5351d6e46a347a2c1f1875616ec3133966e769b0d3a0b6ec7889abc7609f88e7",
     ".cursor/agents/bkit-design-update.md": "4f95e75ba2eb5c5c9efe617840a7c560e63aa32e69220fc89b769f83bd00ece8",
-    ".cursor/agents/bkit-plan-generate.md": "bc1d900762a5c777190fbd5478955724271e75d5f15bfe7d8d15feb5c9898177",
+    ".cursor/agents/bkit-plan-generate.md": "bfd6faeb34dd4ced6d97fa99ee80385dcb8250970d1d1bb5fcef5e30aa74ea19",
     ".cursor/agents/bkit-plan-review-1.md": "0286dc5c657d859540b93e4ea21d772a6570591e8be91243a20fc69ee129d837",
     ".cursor/agents/bkit-plan-review-2.md": "7526ffe6b235f2be1d77f8abebe3323a97923392a6dae88fd653bf299a78f792",
-    ".cursor/agents/bkit-plan-update.md": "63bc613691f692775da23d95c1761205173e1771308ec40961a7bfcdc3d384a3",
+    ".cursor/agents/bkit-plan-update.md": "c011a001199c0fb424ef90160d7b35280d047f35a9aaf599dfa188e74f666ef4",
     ".cursor/agents/bkit-ship-conflict-resolve.md": "974ee70462aed13927857a088abe396a6d21aafa6cafc6e115afe3135d2e1da9",
     ".cursor/agents/bkit-ship-deferred-sweep.md": "6c2dd24ed2a24ede5a9cb2d7588ee0c5ee0a5bf49260c4a1d0d7066e1d177253",
     ".cursor/agents/bkit-ship-update-docs.md": "6cfce69fb5c31ed5a759540d19a2a969d091bcb666b7c56ab7196741e7aba734",
@@ -92,28 +92,28 @@
     ".opencode/agents/bkit-design-review-1.md": "04ed17a2dfc6722909e2ee03791477b40173e2036a45d02c5effbc6c4d8a19cc",
     ".opencode/agents/bkit-design-review-2.md": "0d337f08cedda012f502c1991d425a81b4b6fd6fbf9f4bc30222c5e825ef5b4a",
     ".opencode/agents/bkit-design-update.md": "23365fd1a07663a595f28291f598a9a1f8ba52040e4a1f262d560689290ef17b",
-    ".opencode/agents/bkit-plan-generate.md": "c5639b46b16c30bea5f1201e4aeb9fb3eeafd209e441f45791f004b6d8d2ac5d",
+    ".opencode/agents/bkit-plan-generate.md": "56386c746da214073dbb4dda324f8ad71f8ddccad27da4ffb4882ed5ab30c8ca",
     ".opencode/agents/bkit-plan-review-1.md": "0e6ac9574299fbbe50418bdd456bde7eea4a419c92cdd4b51565f9c484e1c4b7",
     ".opencode/agents/bkit-plan-review-2.md": "884c2dc06c23ec624ca6a0845a0ff5f1a17743adfce22be81dd21a7b76c82ab4",
-    ".opencode/agents/bkit-plan-update.md": "404e15d67fdaa09a0734066701cde0b893085742be754aee7783d461e64f826a",
+    ".opencode/agents/bkit-plan-update.md": "507684c41b4305a34ac310ca123699ef77a8a52f8df11f5401f86da115577840",
     ".opencode/agents/bkit-ship-conflict-resolve.md": "f6c1e6f293aaf59a82aab082eee9cd7a48f928ca18d77668576429beddee2be9",
     ".opencode/agents/bkit-ship-deferred-sweep.md": "8834b67681de38df063380ce2de0a3bee65399054cfbc7118b236e183ea2271f",
     ".opencode/agents/bkit-ship-update-docs.md": "6021c4c2ea84ae0076cc3c39549c60dd7778280beaa52d6aeb95034e73e297f3",
     ".opencode/agents/bkit-utility-compress-markdown.md": "7d0f6969f0265445abf4ed67f512f2ef834d713e45210c8b4e20eebbe44766b1",
     ".opencode/agents/bkit-utility-update-documentation.md": "b8f988c3799f957eb310afc2eed7426af440779ff0a3fa617361353fd2ee8922",
     ".opencode/commands/bkit-auto.md": "77965a2b31df89e1a9fbd1b49dfbe3586dc2c1d4f1cf6fa5391172f78372cebf",
-    ".opencode/commands/bkit-build.md": "00616a4c2878a4578ccb1857583bb6168d400678e4b76dcfe6d7cb6ee5217c5f",
+    ".opencode/commands/bkit-build.md": "7322c79c3cb03732ebbfa580efa0b78a58b471c70b856466131b298280533853",
     ".opencode/commands/bkit-debug.md": "51b8adec50f8158dc3f845ddcc77710fe29b1fa92bd44d6cca945bac284959e4",
     ".opencode/commands/bkit-design.md": "3875ab5922abc610e4872b0983cedf926d5944554bb9874720dbef326446386e",
     ".opencode/commands/bkit-plan.md": "335a083589d90051d294eee99914fbf6550f65ca53189a54676445d488ea3a0e",
-    ".opencode/commands/bkit-ship.md": "c9261b6ad2973d2049833e2fbb91efc7254db3052dfa23899809a26d4636e2fe",
+    ".opencode/commands/bkit-ship.md": "563da162167ac670ec49e0288470a9242a3f7ff040834704b406e60efc1edb1c",
     ".claude/agents/bkit-design-spike.md": "6acfabe57fef9612a88771edd8f67d1008e7845e33da44f4097d39af4296b7c2",
     ".cursor/agents/bkit-design-spike.md": "29ce7e3ea5335b3a2e3bdc90e977db80e918d879877bb12d989347a06d1588e8",
     ".opencode/agents/bkit-design-spike.md": "448f0549c2b7df3e046f76738bbcb65f6905df49d952944a85f111b44ab29388",
     ".claude/agents/bkit-build-plan-current.md": "b48763627fe80d43765bc372e009a7e9b908423db97e91ec92f8da4dfa0eb726",
     ".cursor/agents/bkit-build-plan-current.md": "07084679e94dabb3a141711356c7fd684a913f0b5c40966d5a8b834b29a0e6a3",
     ".opencode/agents/bkit-build-plan-current.md": "d5ceff3e24e270b9175111edfd0aae58ba3a0a9b4754100a2595d54ed0aaf51f",
-    "package.json": "a0cebac668584ed5f2f314a6de9c1304a20e0b4a505bd9119ab2489272a1dd2c",
+    "package.json": "ba2107df7a7b383d0d41059c2e27fd2f2a0aab1cc5e7092c3ff0e53de41f8a5c",
     ".codex/agents/bkit-build-challenge-1.toml": "7dc2d9852b5196dd5b348b8e2848945c4f6d254c3b352469007eb20a95c2b683",
     ".codex/agents/bkit-build-challenge-2.toml": "069cefc09b2b8f2a70b65feb961f322ccb1e53b9752e814494690eac7c3feaa8",
     ".codex/agents/bkit-build-install-skills.toml": "4176cd2aae9844d1f43075cc8d5bd3a43f92504409234c393233d2a36ff6a57d",
@@ -133,10 +133,10 @@
     ".codex/agents/bkit-design-review-2.toml": "e66915b258f32e5ed77d25f930ac365f3b713d271ff09f83e3ab317f232b221b",
     ".codex/agents/bkit-design-spike.toml": "856a702916a39623d5eb6d5d331eaa750a62710fec6d4f5decbcbe361dc6b792",
     ".codex/agents/bkit-design-update.toml": "245ba71003a0badca79a6b8212cf7ac2c05273528988164daaa5d42079cc9bfe",
-    ".codex/agents/bkit-plan-generate.toml": "a9bf2b65910d33843303c165eac8ce8e4f1e5ed1955beadd15708d7450cfa561",
+    ".codex/agents/bkit-plan-generate.toml": "9b59029a9a9785508372d9dd16442f3a8d7bafa747484a3a304ef577ba00922a",
     ".codex/agents/bkit-plan-review-1.toml": "b418a551351367b579607910a7afe388ec525d242a35045f9353021687e4fbce",
     ".codex/agents/bkit-plan-review-2.toml": "a0af2b2927373b32caba82c4a92f4a7e20fdb45b96af6536434d54585fc55cf7",
-    ".codex/agents/bkit-plan-update.toml": "fb28c69dfaade9355c54adcaa23805f5d611c82914d4949379401252399dc561",
+    ".codex/agents/bkit-plan-update.toml": "14cf006605e2b247f0f313094d78d168df14dab8fb58e977d6a78179acc10ad1",
     ".codex/agents/bkit-ship-conflict-resolve.toml": "8df7abf0d2cdb102aa4a594ec5340e45e50ca73c5cb3be1ad2565e7e349105d9",
     ".codex/agents/bkit-ship-deferred-sweep.toml": "335a3e8a5c8baf691b885aca40383b6ac89dc9bb60a2a4c066c661e440f619f7",
     ".codex/agents/bkit-ship-update-docs.toml": "e43a92569e48db3cc7090dc455937522c4815f581a4ab1fef2aa11487c08a299",
@@ -161,7 +161,7 @@
     ".cursor/agents/bkit-utility-update-knowledge.md": "6283eaf512e4088054dbe429fa2c0cdf9ccc9513fce48f4847856d2bddc7a5b9",
     ".opencode/agents/bkit-audit-generate.md": "58a31bacfb8756adea2c5c50350aa2c472315f42c0e4f616390898008c1033d7",
     ".codex/agents/bkit-audit-generate.toml": "f6abb1bc269827d2dd9ea0c25c04de8393b673b1ef1dc5f2307c9cce81fccc75",
-    "docs/templates/bkit-plan.md": "c5625ad3e70ed280816584988775f8da57e14262f5cf2b0eabd9be62e6905e7a",
+    "docs/templates/bkit-plan.md": "2cbe6fe26ae4aa921232856d3ba9513ea24e8c14fde4f23b4182026845a0cf1b",
     ".claude/agents/bkit-audit-generate.md": "eb92ef8c76be64dd46599f22da427267c2e9cd9c276837ab8acf0f4d4c66aead",
     ".cursor/agents/bkit-audit-generate.md": "ec858db9e5226d9cda2386b13b0bd80ee48e27235bec8f04ed5d11da92378b17",
     "docs/templates/bkit-audit-accessibility.md": "9ce3dc076774317789d92ad3d8a4fb08e2a3c18c54d4cf6ddb7ae8f5265538e1",
@@ -207,11 +207,11 @@
     ".bkit/cloud.md": "825f1ee0e09037f3323037128724ac73001487d5e85d014c6853c314fc74a51b",
     ".bkit/comparison.md": "149345a19264864aa9b214f72591bfefba730d3d1ef2745a70354032a16e43ac",
     ".bkit/install.md": "03111b13ce5931717f85be756d4882dd9cc417fc529d4dbdc20c850ebedefde4",
-    ".bkit/jsonl.md": "12ba1b731b8899687aed6e7efef185ba5bc66ecf56e981f0856e8a24884461ca",
+    ".bkit/jsonl.md": "41df6d2a80bc1f5fbca523f577e51a4324a7be52b906fa54a7c8b667645e5911",
     ".bkit/providers.md": "ac2dc8d820a7bef5e9738a2b8e6ca9e1dc53b9e32c5b3fc057c4118703ee5778",
     ".bkit/prompts.md": "e2ed4c51ea16b2665ca77b1890420ad8251f0e842cdde0ff123029bc877c7e0d",
     ".bkit/trackers.md": "fc5e4dfd2328c855ee14f9608c7f09110accd4308fbf4ed8139ccab8f5922ee4",
-    ".bkit/workflows.md": "5fe8205c7d597e44aee5875ae5dda228358a29a030d9fe2d8fa5c41966d8fd7c",
+    ".bkit/workflows.md": "d2142f8a011353cdb8ca4008a0ea3845f9de58de359b6e33ffc158de2dd7d9f8",
     ".bkit/README.md": "c8c8be03352cc02bda3c79ba521791bc99489decc01d2eb6761f1407188cb626",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "5978964cd303076f8ae49e8be4cb0f19084159cf70a5b555925d247cd9d0372f",
@@ -243,10 +243,10 @@
     ".cursor/agents/bkit-plan-scope-check.md": "d1d6767a67d97a595bdec536d85794a879e76170d73cb783f97bdeda7f2558e7",
     ".opencode/agents/bkit-plan-scope-check.md": "90b034a42eb367c3dc4962dae81bed784f1012d3f3bccb312e6075d3ba0d6b90",
     ".codex/agents/bkit-plan-scope-check.toml": "887eea84cc46a034225d1e5072ad7b24568fed575561bf4c209c19620125e9f9",
-    ".claude/agents/bkit-build-plan-convert.md": "003303fde6f15e93fe6bd3cc061614257fb275a4abdc8d0e1b4f7a6a1ca4f6d6",
-    ".cursor/agents/bkit-build-plan-convert.md": "c5f714f7d7aad6bbf3fd588458634900353a44c2e391bb3ec0a63da2b993d5d2",
-    ".opencode/agents/bkit-build-plan-convert.md": "905a35acb9c7b43deb6329f94a9d485bb10e5098bb439c5a4f3a5f6ba7e2764c",
-    ".codex/agents/bkit-build-plan-convert.toml": "77c1299910798a1069514f3b6e875193f321e2659b104f791b6d66c2b7fc45cc",
+    ".claude/agents/bkit-build-plan-convert.md": "da3603b085499ebbf318b7a511c9673c3a5d36097af4141ce9da9543cfcc3e51",
+    ".cursor/agents/bkit-build-plan-convert.md": "ebfc0c4e73ceaa22f184e53240e77db358d3fcba500b79e57c1dd005ba9cda69",
+    ".opencode/agents/bkit-build-plan-convert.md": "63f12510e39bcc6e4c78666c899d5f927da93bb9800d5237e16bc51614f7b7a8",
+    ".codex/agents/bkit-build-plan-convert.toml": "0443e76947b884e865b8d8ec8f37885b5b820caf0af5f81de7bb4c052c7711ba",
     ".bkit/authoring.md": "1dee6bb5a6d43d93ab52500885f845f536c508048cc7186029eb279a29ec9008",
     ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
     ".opencode/plugin/bkit-rules.js": "7b86e2f97ae16d1e6354ae94b16bad10e65b7758148d23331c20bf053e86949c",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index aa3227624..ccec547ab 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -989,7 +989,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 1 — Start Workflow | — | Pre-flight: fetch `origin/dev`. Issue recovery as in design Step 1 (issue-less: tracker reads, labels, comments and the blocker check skipped). Set label `bkit:build`, `In Progress`. Check `relations.blocked_by` — any blocker not in `{Done, Cancelled}` → Failure Path with `Blocked by {BLOCKER_ID}`. Resolve `FID`, then lock (missing month bucket → current month). no commits on `dev` — `start-workflow` step entry deferred to Step 2 inside the worktree. |
 | 2 — Worktree Setup | — | `bkit worktrees setup` (create / resume / adopt; dependencies installed). No path moves — plan stays at canonical bucket from design close. `bkit workflows input` writes `build-input-{RUN}.md`: session prompt, issue text and the plan as it arrived — the whole plan again, so only `@bkit-build-plan-convert` reads it; it stays as the record of what the run was given. Every other build agent reads the plan or its group's brief, and run instructions in the session prompt (a redo, a resume, a constraint) reach the brief's `Deviations` section through `--note-file` (Step 7). |
 | 3 — Branch Sync | — | `bkit branches sync --merge-docs`: fetch `origin/dev`; when commits touching `docs/` or a ledger path (`LEDGERS`, `.bkit/core/engine/commands/workflow/branches.ts`) are behind, merge it — ledger conflicts union, other `docs/` conflicts take `dev`, a conflict outside `docs/` aborts the merge (exit 11 → Failure Path). A declared `bkit:generate` script then runs on a clean tree and its output is committed as `chore({FID}): regenerate after merging dev`; a failing script → exit 25 → Failure Path. |
-| 4 — Plan Convert | `@bkit-build-plan-convert`, run only when the plan is missing, has no task markers or is older than an issue comment | `bkit tests plan-check --existence=report` on `{FID}-plan.md` → `build-plan-check.md`. No plan (exit 2), a plan with no task markers (exit 1, problem `markers`) or with a `packing` / `matrix` / `supersession` problem, or a valid plan with issue comments posted after its last commit (`newerThanPlan` > 0 from Step 2's `workflows input`) → `@bkit-build-plan-convert` writes the plan in task-block form from `build-input-{RUN}.md` and the plan file, keeping any existing plan's other sections; where they disagree the newer text wins, so later comments change the plan before any code; convert copies each `TEST EXCEPTION` an input writes word for word and never writes its own; row `build-plan-convert`, then the check re-runs. Still failing → convert once more with the printed problems, then Failure Path. Any other problem (caps, a stray `TEST FIRST` line) → Failure Path before any code, naming each problem. A valid plan with no newer comments writes a no-agent skip row (`build-plan-convert`, `--attempt=1`, comment `Status=skipped (plan already in task-block form)`) and goes to Step 5. `bkit install` / `check` / `upgrade` list each `{FID}-plan.md` with no task markers whose FID has not shipped as advisory `plan-task-markers-missing`; nothing to do by hand, this step converts it. |
+| 4 — Plan Convert | `@bkit-build-plan-convert`, run only when the plan is missing, has no task markers or is older than an issue comment | `bkit tests plan-check --existence=report` on `{FID}-plan.md` → `build-plan-check.md`. No plan (exit 2), a plan with no task markers (exit 1, problem `markers`) or with a `packing` / `matrix` / `supersession` problem, or a valid plan with issue comments posted after its last commit (`newerThanPlan` > 0 from Step 2's `workflows input`) → `@bkit-build-plan-convert` writes the plan in task-block form from `build-input-{RUN}.md` and the plan file, keeping any existing plan's other sections; where they disagree the newer text wins, so later comments change the plan before any code; convert copies each `TEST EXCEPTION` an input writes word for word and never writes its own; row `build-plan-convert`, then the check re-runs. Still failing → convert once more with the printed problems, then Failure Path. Any other problem (caps, a stray `TEST FIRST` line) → Failure Path before any code, naming each problem. A valid plan with no newer comments writes a no-agent skip row (`build-plan-convert`, `--attempt=1`, comment `Status=skipped (plan already in task-block form)`). Both paths then run sub-step 5: `bkit counters max --point=build.plan` and `bkit plans summary` build an unstamped summary comment (posted via `bkit issues comment --post --purpose=attention` when `ISSUE_ID` is non-empty); when `reviewed` is false, build enters § Decision Pause (`From: plan`, `Question: PLAN_REVIEW`) to ask once in attended runs or record `Accept (assumed)` headless before continuing to Step 5. `bkit install` / `check` / `upgrade` list each `{FID}-plan.md` with no task markers whose FID has not shipped as advisory `plan-task-markers-missing`; nothing to do by hand, this step converts it. |
 | 5 — Plan Current | `@bkit-build-plan-current` (skipped when the mechanical trigger clears) | Orchestrator trigger `bkit branches anchor-read --field=baseSha --against-dev-base` reads the plan's `bkit:anchor` (§ Anchor Block) and exits 12 — skipping the judgement, no agent, no artifact, its own comment naming the skip — on any of: no plan, no anchor, `baseSha` unreachable in this clone, nothing landed since it on the `dev` the branch is based on (local `dev` while it is a fast-forward of `origin/dev`, so landings not yet pushed count; else `origin/dev`). Else it prints `value` (= `BASE_SHA`) and `against` (the ref it compared with), and the agent derives its own changed-path list from it, intersects that against the paths the plan's tasks depend on, and reads per-path diffs for the intersection only. `Executable` tasks are not findings; `Reword` / `Broken` are. Judges the plan against the codebase — the design doc is not an input, and `designPath` / `designBaseSha` have no consumer here. The step's `verdict` is advisory on every value — PASS / CONCERNS / FAIL all → Step 6; CONCERNS / FAIL are recorded, comment-posted with `Affected`, and echoed as a console advisory, never blocking. Findings carry into Step 7 as a Read for `@bkit-build-plan-tasks`; build never revises the plan, a re-run of `/bkit-plan` does. |
 | 6 — Install Skills | `@bkit-build-install-skills` (skip if input contains `[skills=false]`) | If new skills installed → commit `chore({FID}): install-skills`. |
 | 7 — Plan Execute | `@bkit-build-plan-tests`, then `@bkit-build-plan-tasks` | `bkit context brief --next` writes `build-brief-{GROUP}-{n}.md` — the group's open task blocks, the earlier tasks they depend on as context, and the plan's `Reuse Inventory` rows and `Architecture & Component Changes` entries naming the open tasks' `CREATE` / `UPDATE` / `DELETE` files (rows and entries past the 8 KB work cap are left out and counted; execute then reads the plan section) — and prints `group` (null → Step 10), `workBytes` and `workCap`. When the session prompt carries run instructions beyond naming the issue, the orchestrator writes them once to `{SESSION_DIR}/brief-note.md` and passes `--note-file`, so each brief ends with a `Deviations` section the agents apply to the tasks it names. A `build-group-start` row records the commit the group starts from, once per group. The orchestrator passes paths only; each agent reads its brief, not the plan and not `build-input-{RUN}.md`. Tests half (§ Test-first): `bkit context brief --group --tests-only --file` writes `build-brief-tests-{GROUP}-{n}.md`, the open task blocks with a planned test left, the `Derived Test Matrix` rows naming their test files, no `Reuse Inventory` or `Architecture` entries; `tests` = 0 → nothing written, the tests half is skipped. `@bkit-build-plan-tests` writes the group's planned tests and nothing else (`steps finish --step=build-plan-tests --plan` refuses a diff touching a file no `TEST FIRST` line of the group names: exit 15, `source`, one re-ask), log `build-plan-tests-{GROUP}-log.md` (`WROTE` / `PASSES` / `BLOCKED` / `SOURCE` lines). Then the orchestrator runs `bkit tests red --group` once for the group: exit 0 or 3 → code half; exit 1 → the tests agent is re-invoked once with the red report, the second red's gaps stand and reach `tests green` as `unproven`, answered once at Step 15. Code half: `@bkit-build-plan-tasks`, per group `build-plan-tasks-{GROUP}-log.md`, attempt-numbered rows (`--attempt-of=build-plan-tasks:next`), one log appended across attempts. Writes stub-first then incremental `DONE — TASK {N}` / `BLOCKED — TASK {N}` log entries via `Bash echo >>`; writes source and never a planned test case (`steps finish` exit 11, `tests` naming each recorded planned test whose own lines changed since its baseline and `contradicts` naming its takeover task, one re-ask; other tests in the same file are free). Does not modify the plan — ticking is verify's job (per-task `Edit`-tick phase after impl is done is a known timeout vector; verify absorbs recovery). `bkit tasks open --plan= --group= --log=` names each task with an unticked box and neither a `DONE` nor a `BLOCKED` line (a ticked task counts as done) and prints `handover`; `handover` = true (such a task is left — the agent stopped at its turn cap) → Step 7 re-runs once for that group as a handover, not a failed attempt, its briefs leaving out the `DONE` tasks and the tests already proved red; the tracker comment shows `HANDOVER`; after that the verify→remediate loop (Step 8 → Step 9, bounded by `build.verify.maxAttempts`) absorbs the recovery. Else → Step 8. |
@@ -1023,7 +1023,7 @@ One mechanism for every build question: verify gaps logged `Fixable: false`, a n
 - **Fix now:** a new task block with `DONE WHEN` + `TEST FIRST` and one `Derived Test Matrix` row per test in it, numbered above the plan's highest task. From verify: inside the paused group when it stays within `bkit.workflows.tasks.maxPerGroup` tasks and `bkit.workflows.tasks.maxTestsPerGroup` tests, else a new group straight after it, every later group renumbered and the gapped task ticked `[x]` ending ` — gaps carried by TASK {N}` (enforced deterministically by `decisions route` too, along with any accepted tasks in that group when the gate is not red). From holistic, tests or challenge: a new last group. The pause writes no test or fix code: Step 7 writes each test with `@bkit-build-plan-tests`, records its red with `tests red`, and only then writes the fix with `@bkit-build-plan-tasks`. Then `tests plan-check --no-packing` (non-zero → Failure Path) → Step 7, whose brief picks the group holding the open task → Step 8 → onward. Fix now on a challenge task rewrites that task in place to the owner's direction (its `DONE WHEN`, `TEST FIRST` and `Derived Test Matrix` rows, keeping its number, title, group and meta line), and a challenge-originated fix reaches the challenge reviewers again through Steps 10-11. Each `Fix now` item then gets its task recorded with `decisions apply --fix-task`, passed alone when the answer is already recorded, so the row keeps who answered; an item whose row already has a `fixTask` reuses that task. Step 5 records it right after the task block, before `tests plan-check`, so a run stopped between the two finds it on resume. Taken without asking → a `Fix now` row with `by` `headless`.
 - **Try again** (loop questions only): when `decisions counts` prints `gateRerun` = true for a verify or holistic pause, `decisions route` sends the run to that gate first (Step 8 sub-step 7 or Step 10 sub-step 4, or Step 7 while a takeover task is unticked). Session and resume retries keep `--since-pass-of` and the base fallback. A nonempty selection runs the gate and refreshes its evidence. A zero-file selection records PASS with `0 changed files` in the scope and attaches no artifact or clamp record to the step. A gate that remains red takes the fix round. Otherwise, run one more fix round on the same problems, leaving the items undecided. `From: verify` → Step 9, `From: holistic` → Step 10's fix round, `From: tests` → Step 13. The round counts against the same limit. A verify or holistic pause at its used-up limit asks the loop question too (`--loop=verify`, `--loop=holistic`); with `ask` false or headless the recommendation is taken.
 - **Allowance:** `decisions route` runs the grant for every route but Stop from a verify, holistic or tests pause, for that loop (holistic counts the run's fix rounds against `build.holistic`); it writes a row only when the limit is used up and `ask` is true.
-- **Then:** `steps finish --step=build-decision --field=route={fix|retry|verify|holistic|tests|summary|continue} --comment-body` (decision posted to the tracker) → the step `bkit decisions route --file=` prints. `DECISION_ROUTES` in `step-table.ts` is the one table of routes (`fix`, `retry`, `continue`, `verify`, `holistic`, `tests`, `summary`); the command reads it, ticks the accepted or carried-forward gaps' tasks once, grants the allowance and settles the challenge round, and prints `route`, `record` (the route to record: the re-run check for a gate re-run), `step`, `number`, `subStep`, `gateRerun`, `rerunFrom`, `pendingTakeovers`, `challengeRound`, `challengeDone` and `recovery`. A holistic route goes to Step 7 first while a takeover task is unticked, and to Step 10 otherwise. Missing verification evidence: `recovery` = true, or `status resume` `verificationRecovery` non-null, restarts the full group or whole-build verification at sub-step 1 with nothing granted or ticked, and the fresh verdict routes. A source change since a verification is a committed code file (the `branches scan-diff --code` set, minus the run's log folder) changed between the commit that holds the verify row (or the same verification's gate row, when one follows it) and `HEAD`. Untracked and uncommitted files never count. When no commit holding the row is found, the answer is unknown, which means recovery. The row's `route` is what `bkit status resume` reads to resume after a decision: `retry` resumes at Step 9 (`build-plan-gaps-remediate`) when the paused step was `build-plan-verify` or `build-group-gate`, at Step 10's fix round (`build-plan-gaps-remediate-holistic`) when it was `build-plan-verify-holistic` or `build-plan-gaps-remediate-holistic`, at Step 13 (`build-failure-diagnose`) when it was `build-run-tests`. A challenge decision with a fix to run → `fix`; one already in the last round also sets `CHALLENGE_DONE`, so the challenge goes on to Step 12.
+- **Then:** `steps finish --step=build-decision --field=route={fix|retry|verify|holistic|tests|summary|plan|continue} --comment-body` (decision posted to the tracker) → the step `bkit decisions route --file=` prints. `DECISION_ROUTES` in `step-table.ts` is the one table of routes (`fix`, `retry`, `continue`, `verify`, `holistic`, `tests`, `summary`, `plan`); the command reads it, ticks the accepted or carried-forward gaps' tasks once, grants the allowance and settles the challenge round, and prints `route`, `record` (the route to record: the re-run check for a gate re-run), `step`, `number`, `subStep`, `gateRerun`, `rerunFrom`, `pendingTakeovers`, `challengeRound`, `challengeDone` and `recovery`. A holistic route goes to Step 7 first while a takeover task is unticked, and to Step 10 otherwise. Missing verification evidence: `recovery` = true, or `status resume` `verificationRecovery` non-null, restarts the full group or whole-build verification at sub-step 1 with nothing granted or ticked, and the fresh verdict routes. A source change since a verification is a committed code file (the `branches scan-diff --code` set, minus the run's log folder) changed between the commit that holds the verify row (or the same verification's gate row, when one follows it) and `HEAD`. Untracked and uncommitted files never count. When no commit holding the row is found, the answer is unknown, which means recovery. The row's `route` is what `bkit status resume` reads to resume after a decision: `retry` resumes at Step 9 (`build-plan-gaps-remediate`) when the paused step was `build-plan-verify` or `build-group-gate`, at Step 10's fix round (`build-plan-gaps-remediate-holistic`) when it was `build-plan-verify-holistic` or `build-plan-gaps-remediate-holistic`, at Step 13 (`build-failure-diagnose`) when it was `build-run-tests`. A challenge decision with a fix to run → `fix`; one already in the last round also sets `CHALLENGE_DONE`, so the challenge goes on to Step 12.
 - **Fixer reads the answer:** Step 9 and Step 10's fix round (`@bkit-build-plan-gaps-remediate`) and Step 13 (`@bkit-debug-failure-diagnose`) read the newest `build-decision-{RUN}-*.md`: each runs `bkit decisions answers --file=<the decision file>` and follows its output plus the file's `Owner:` lines, so the owner's words reach the next round (an answer whose `by` is not `owner` is not the owner's). Step 7's agents read a `Fix now` direction from the task block in their brief, and Steps 8-10 run `decisions answers` the same way. No subagent learns an owner's answer from a paraphrase in its `Context` (the build's **Owner decisions** contract line). The `STANDARD → PIVOT → FINAL` ladder reads every run and is not reset by a decision: each further round moves up a rung, `FINAL` stays `FINAL`.
 - **Stop:** the owner says stop → `context diff` + `@bkit-debug-abort-handover` writes `build-handover.md` (opening with `PAUSE_SHOW` and the decision file, ending with the resume line) → `workflows handover --post` (comment posted, `--push` only when `PUBLISH` is true) → lock released in its own step → STOP with the run still `IN_PROGRESS`; no `workflows fail`, no `bkit:failed`. Next `/bkit-build` resumes at the open decision file and asks. The handover writes `owner-pause` too, so the wait until the resume counts as one owner stop; the resume's own `owner-pause` joins that open stop.
 
@@ -1037,6 +1037,7 @@ A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no sett

<!-- prettier-ignore -->
 | Point | Default | Counts | Asks |
 | --- | --- | --- | --- |
 | `design.grill` | `{ "ask": true, "maxTurns": 6 }` | Interview turns, the draft acceptance turn included | Each turn's questions (§ `/bkit-design`, Grill) |
+| `build.plan` | `{ "ask": true, "maxAttempts": 1 }` | One plan-review pause per build | Unreviewed plan summary (`From: plan`, `Question: PLAN_REVIEW`) at Step 4 before code is written; headless records `Accept (assumed)` and continues |
 | `build.verify` | `{ "ask": false, "maxAttempts": 2 }` | Verify rounds per group | Every gap item: unfixable, unchanged by a fix round, or left after the last round |
 | `build.holistic` | `{ "ask": false, "maxAttempts": 2 }` | Holistic fix rounds across the run, never reset after a clean check | Loop question before a further fix round once the limit is used up; every gap item: unfixable, unchanged by a fix round, or left after the last round |
 | `build.challenge` | `{ "ask": false, "maxAttempts": 2 }` | Challenge rounds | Every finding item |
@@ -1159,7 +1160,7 @@ The following table describes the local discovery route and shared step mechanic
 | --- | --- | --- |
 | 1 — Start Workflow | — | Resolve `FID` (issue recovery as in design Step 1; issue-less: tracker reads, labels and comments skipped); `bkit runtime detect` → `RUNTIME_WORKTREES`; `bkit locks acquire` (main checkout; missing month bucket → current UTC month); straight after the lock, before any tracker write, `bkit worktrees setup --workflow=ship [--branch=] [--issue=]` resolves `SHIP_BRANCH` (see Branch eligibility), creates / resumes (no rebase) / adopts, writes the `.worktree-owned` marker to the outbox only for a worktree it created, and prints `branchWarning`; in the worktree `bkit status path` → `BOOK_ROOT`, `bkit workflows start --branch={SHIP_BRANCH}` refuses a checkout on another branch (exit 15, before any row), clears the stale `.deferred-blocked` / `.rebase-failed` sentinels and opens the run (its log lives in the worktree), `bkit runtime row` — so every later failure has a book to keep its record in; create `{OUTBOX}`; preflight `actions: write` once; set label `Ship`, `In Progress`. no commits on `dev`. |
 | 2 — Verify PR (Worktree Setup + Regression Guard) | — | Reconcile through `branches sync --reconcile-feature` before PR lookup, then plain-push the reconciled CI-running head. Setup and each reconciliation candidate refuse inherited unpublished dev commits. `prs probe --ship-entry` qualifies open/merged PRs against fresh feature evidence; no PR or extra work beyond a merged PR opens a new PR into dev. Scoped MCP facts pass through the same engine classifier. Record `ENTRY_HEAD`, then check the PR's CI. A safely qualified merged PR records `ship-merged-on-entry` and goes to Step 11. |
-| Confirm Assumed Items | — | `bkit decisions pending` lists the build's assumed `Accept` items nobody confirmed. In a session (never headless; `ship.merge.ask` does not apply) the orchestrator asks `Confirm` / `Reject` per item; `bkit decisions apply --by=owner` writes the answer (confirm → the real acceptance, a `docs/decisions.jsonl` row). Then `pending --defer` writes one `needs-decision` deferral per item still unconfirmed, and ship carries on and merges; `bkit workflows summary` lists them in `## Decisions Taken Without You`. |
+| Confirm Assumed Items | — | `bkit decisions pending` lists the build's unreviewed plans and other assumed `Accept` items nobody confirmed. In a session (never headless; `ship.merge.ask` does not apply) the orchestrator asks `Confirm` / `Reject` per item; `bkit decisions apply --by=owner` writes the answer (confirm → the real acceptance, a `docs/decisions.jsonl` row). Then `pending --defer` writes one `needs-decision` deferral per item still unconfirmed, and ship carries on and merges; `bkit workflows summary` lists them in `## Decisions Taken Without You`. |
 | 3 — Base Check | — | Reconcile and plain-push again on every integration retry before selecting `basePath`: A → Step 5; B → Step 4. `branches sync --feature-state` computes merge-aware coverage, excluding proven automatic dev-only merges and bookkeeping. New local or imported feature work invalidates prior sweep/docs coverage. A pending feature merge passes the engine's actual target to Step 4 and returns here after resolution. |
 | 4 — Integrate (Path B only) | `@bkit-ship-conflict-resolve` (exit 24 only) | `branches sync --merge --target=<pinned target>` integrates dev locally, or continues the recorded feature merge. Existing mechanical settlement handles ledgers, lockfile, generated register, embedding docs and install record, then generation. Unresolved semantic paths remain in progress for the resolver, which verifies `MERGE_HEAD` equals the caller's target. Success plain-pushes, then returns to the recorded reconciliation step or Step 5. Other failures preserve/report the existing failure evidence. |
 | 5 — Deferred Sweep | `@bkit-ship-deferred-sweep` | Recompute feature coverage after integration, then compare the recorded successful `ship-feature-coverage` state and artifact before reuse; changed or missing state reruns the sweep. The sweep uses `branches scan-diff --disabled-tests` and `ledgers triage` for mechanical facts. PASS records the covered state; FAIL writes `.deferred-blocked` and stops before merge. Missing plans are warned and the ship input supplies intended outcomes. |
diff --git a/.claude/agents/bkit-build-plan-convert.md b/.claude/agents/bkit-build-plan-convert.md
index 9f4863814..1675ccc0e 100644
--- a/.claude/agents/bkit-build-plan-convert.md
+++ b/.claude/agents/bkit-build-plan-convert.md
@@ -73,18 +73,19 @@ autoCompactWindow: 300000
 3. Set up the plan file:
    - **If** the plan file exists → keep non-runbook sections as written, add or refresh `Documentation Consultation` from step 1, reset `Sensitive-file changes` to `None` unless `Breaking Changes confirmed` is ticked, and rewrite the runbook.
    - **Else** → create the plan with `# {title} Implementation Plan`, `## Context` (1-3 lines), `## Narrative`, `## Success Criteria`, `## Out of Scope` (verbatim from inputs), `## Breaking Changes & Naming Review` (`**Sensitive-file changes:** None`), `## Alternative Approaches & Recommendations`, `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
-   - **If** an input carries `Smallest fix`, `How it was found` or an earlier owner choice that the first `Alternative Approaches & Recommendations` entry lacks → add it there word for word, as a suggestion: the plan keeps the issue as written unless an owner choice picked it, never leaving out a safeguard, test or observability part.
-   - In both cases, carry over every end state and test that the inputs name, in their order. You may tighten them, but never weaken them.
+   - **If** an input carries `Smallest fix`, `How it was found` or an owner choice missing from the first `Alternative Approaches & Recommendations` entry → copy it verbatim as a suggestion. Keep the issue as written unless an owner choice picked it, keeping every safeguard, test and observability part.
+   - Carry over every input end state and test in order. Tighten them, never weaken them.
+   - Mark up to two riskiest assumptions, names, or revision `Dropped` items with `[check this first]` inline, leaving missing sections absent.
 4. Split the work into tasks, each one a testable change, and group the tasks in build order:
-   - Keep each group within the per-group plan caps that your Context names (`bkit.workflows.tasks`: tasks, and `TEST FIRST` tests in all).
-   - In each group, `DEPENDS ON` names only tasks in earlier groups or in the same group.
+   - Keep each group within the Context plan caps (`bkit.workflows.tasks`: tasks and total `TEST FIRST` tests).
+   - In each group, `DEPENDS ON` names only earlier or same-group tasks.
    - Number the tasks from 1 across the whole plan.
 5. Per task, the fields as sub-bullets: `CREATE` / `READ` / `UPDATE` / `DELETE` name only files you opened this session, one field line per reference; a symbol you did not find → name the file alone (`` `{file}`: {what} ``). `DONE WHEN` = a codebase-verifiable end state. `TEST FIRST` = one or more tests, within the per-task plan caps your Context names (tests, test files), or `n/a — {reason}` for no behaviour change. NEVER write `TEST EXCEPTION` of your own; copy each `TEST EXCEPTION` field an input writes into its task, word for word.
-6. For each `CREATE` file, add one `NEW` row to `Reuse Inventory` that records the search you ran and why nothing existing fits.
+6. For each `CREATE` file, add a `NEW` `Reuse Inventory` row recording your search and why nothing existing fits.
 7. Run the supplied check command, at most 3 times in all. Route each run — first match wins:
    - **If** it exits 0 → stop.
    - **If** it exits non-zero on the third run → stop, and leave the plan as it stands.
-   - **If** it exits non-zero → fix each problem its report lists, and run it again.
+   - **If** it exits non-zero → fix each reported problem and rerun.
 
 **Output format:**
 
diff --git a/.claude/agents/bkit-plan-generate.md b/.claude/agents/bkit-plan-generate.md
index d450116b6..21b27d3d6 100644
--- a/.claude/agents/bkit-plan-generate.md
+++ b/.claude/agents/bkit-plan-generate.md
@@ -110,7 +110,7 @@ autoCompactWindow: 300000
 4. Update **Create** — replace each `PENDING` via `Edit` as content becomes available.
    - Write each section group before reading for the next. Do not defer writing to a final pass.
    - **If** a section has nothing to hold → `None`.
-5. Fill the template sections in the dependency order below, not template order.
+5. Fill template sections in dependency order, not template order.
    - Take each section's shape from `docs/templates/bkit-plan.md` and every rule from this prompt.
    - Leave the human-confirmation boxes unchecked.
 6. Foundation — testable contract:
@@ -118,7 +118,7 @@ autoCompactWindow: 300000
    - `Acceptance Scenario`.
    - `Derived Test Matrix`.
 7. Investigation & prerequisites:
-   - `Open Questions & Assumptions`.
+   - `Open Questions & Assumptions`: mark up to two riskiest assumptions or names `[check this first]`.
    - `Pre-Flight / Dependencies`.
    - `Documentation Consultation`, from step 3.
 8. Design:
diff --git a/.claude/agents/bkit-plan-update.md b/.claude/agents/bkit-plan-update.md
index c2103d5ae..f828d9d28 100644
--- a/.claude/agents/bkit-plan-update.md
+++ b/.claude/agents/bkit-plan-update.md
@@ -91,6 +91,7 @@ autoCompactWindow: 300000
    - A critique may edit the task text around them.
    - A critique may change `DONE WHEN` and `TEST FIRST` only to make them more testable or more checkable in the codebase (`n/a` → named tests included). Never remove or weaken them.
 6. Keep each human-confirmation checkbox as you found it. NEVER tick or clear one.
+   - Preserve existing `[check this first]` markers.
 7. Apply every `CRITICAL` item. No consensus is required. **If** findings conflict → prefer the stricter wording.
 8. Apply each `OPTIONAL` item by `Decision order`. No consensus is required. **If** it conflicts with an applied `CRITICAL` item or expands scope → skip it.
 9. **If** an input carries `Suggested Scope Expansion` candidates → write them into the plan's `Suggested Scope Expansion`, per **Suggested Scope Expansion** above.
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 894a53f8a..082f7bff0 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -178,7 +178,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    The original red gate retains its routing after diagnostic success. Keep assertion, elapsed-bound, subprocess-timeout and lock-wait evidence. Cause remains unknown.
 
    Write the decision file `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md` with the file tool:
-   - Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
+   - Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary|plan}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
    - One question per item, in item order, from `Q2` when the pause has a loop (`PAUSE_LOOP` set, or `TESTS_LOOP`), else from `Q1`:
      ```
      **Q{n} — {title}:** {question}
@@ -208,6 +208,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → per unresolved `BLOCKED` line naming `Sensitive files: {file} not approved` in the latest `build-failure-remediate-*-log.md`, write one untasked `Sensitive files` item above plus option `Stop` (`Fix now` approves for Step 14); else write no items.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per `UNPROVEN_TESTS` entry, titled with task number and test name, for planned tests that never failed before their code existed. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
+   - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one item titled `Plan review` naming `[check this first]` points, options `Accept` and `Stop`, `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
@@ -267,7 +268,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
        - Give the field one sub-bullet per test, in `TEST FIRST` form, each ending `— {human's reason} (owner, {YYYY-MM-DD})`.
        - **If** the task has no `TEST FIRST` → the field holds `{human's reason} (owner, {YYYY-MM-DD})` alone.
        - The field replaces the task's existing `TEST EXCEPTION` field; NEVER add a second one.
-     - **Else**:
+     - **Else if** `From:` is not `plan`:
        - Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), passing `--invocation` from `status invocation --workflow=build --step={FROM_STEP} --file="{STATUS}"` (`FROM_STEP` per `From:`: `build-plan-verify[-holistic]`, `build-run-tests`, `build-challenge`) and no `by`. Name `{FID}`, step `{PAUSE_STEP}` and the gap or finding in `summary`, with `rationale` = `accepted by owner: {human's reason}`.
        - **If** the item is a challenge task → also tick it `[x]` in the plan and end its title with ` — accepted by owner`.
    - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship asks the owner to confirm it later.
@@ -534,7 +535,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```
    Route:
    - **If** exit 0 **and** `CONVERTED` is not held **and** `NEWER_COMMENTS` = 0 → sub-step 4.
-   - **If** exit 0 **and** `CONVERTED` is held → Step 5.
+   - **If** exit 0 **and** `CONVERTED` is held → sub-step 5.
    - **If** `CONVERTED` is not held **and** (exit 0 with `NEWER_COMMENTS` > 0, **or** exit 2 with no `docs/plans/{YYYYMM}/{FID}-plan.md`, **or** exit 1 with `markers`, `packing`, `matrix` or `supersession` problems) → sub-step 2.
    - **If** exit 1 **and** `CONVERTED` is held **and** `CONVERT_RETRY` is not held → `CONVERT_RETRY` = the printed `problems` → sub-step 2.
    - **Else** → **Failure Path** naming each problem in the report.
@@ -546,11 +547,29 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-convert --file="{STATUS}" --attempt-of=build-plan-convert:next --artifact=docs/plans/{YYYYMM}/{FID}-plan.md --optional-artifact=docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md --number=4 --post --title="Plan Convert" --message="chore({FID}): plan-convert attempt <attempt>"
    ```
-4. Plan already in task-block form: finish the step with no agent and no artifact, its comment naming the skip:
+4. Plan already in task-block form: finish with no agent or artifact, its comment naming the skip:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-convert --file="{STATUS}" --attempt=1 --number=4 --post --title="Plan Convert" --comment-field="Status=skipped (plan already in task-block form)" --message="chore({FID}): plan-convert skipped"
    ```
-   Every outcome → Step 5.
+   Every outcome → sub-step 5.
+5. Plan summary and review (`PAUSE_STEP` = 4, `PAUSE_POINT` = `build.plan`, `PAUSE_QUESTION` = `PLAN_REVIEW`):
+   ```bash
+   "{BKIT}" counters max --point=build.plan --file="{STATUS}" --workflow=build
+   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-decision --position=next
+   ```
+   Hold `value` as `DECISION`.
+   ```bash
+   "{BKIT}" plans summary --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --status="{STATUS}" --decision-file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
+   ```
+   Hold `commentFile` as `PLAN_SUMMARY_FILE`, `reviewed` as `PLAN_REVIEWED` and `checkFirst` as `CHECK_FIRST`.
+   **Skip if** `ISSUE_ID` empty. Post summary:
+   ```bash
+   "{BKIT}" issues comment --post --purpose=attention --workflow=build --step-number=4 --step-title="Plan Summary" --file="{STATUS}" --issue="{ISSUE_ID}" --body-file="{PLAN_SUMMARY_FILE}"
+   ```
+   **If** `tracker.done` = false → post its printed payload via the tracker MCP.
+   Route:
+   - **If** `PLAN_REVIEWED` = false → **Decision Pause** (`From: plan`, `Question: PLAN_REVIEW`).
+   - **Else** → Step 5.
 
 ### 🔒 Gate 4 — Plan Convert
 
@@ -572,7 +591,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** exit 12 → sub-step 2.
    - **If** exit 0 → hold `value` as `BASE_SHA`, `against` as `CURRENT_AGAINST` → sub-step 3.
    - **Else** → **Failure Path**.
-2. The plan has no anchor. Finish the step with no agent and no artifact, and let its comment name the skip:
+2. The plan has no anchor. Finish the step with no agent or artifact, naming the skip:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-current --file="{STATUS}" --attempt=1 --number=5 --post --title="Plan Current" --comment-field="Status=skipped (no plan anchor)" --message="chore({FID}): plan-current skipped"
    ```
@@ -621,7 +640,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 
 ## Pending takeovers
 
-A takeover task rewrites an earlier task's planned test that a later change contradicts. A code step's `steps finish` adds the task and its group to the plan on refusal. Step 8 and resumed gate re-runs run this section first, so each takeover group's tests are recorded before a verify or a gate reads the plan; Step 7 writes the group's code when the Group Loop reaches it.
+A takeover task rewrites an earlier planned test contradicted by a later change. `steps finish` adds the task and group on refusal. Step 8 and resumed gate re-runs run this section first to record takeover tests before verification; Step 7 writes their code in the Group Loop.
 
 1. Read the takeover group whose tests are not recorded yet:
    ```bash
@@ -629,10 +648,10 @@ A takeover task rewrites an earlier task's planned test that a later change cont
    ```
 2. **If** `pending` != null → record the group's tests now:
    - Hold `GROUP` as `TAKEOVER_RETURN`, then set `GROUP` = `pending.group`.
-   - Run Step 7 sub-steps 3-6 for that group. Where they route to step 7, come back here instead: the Group Loop writes the group's code later.
+   - Run Step 7 sub-steps 3-6 for that group, returning here where they route to step 7.
    - Set `GROUP` = `TAKEOVER_RETURN`.
    - Re-run from step 1.
-3. Go back to where this section was run from.
+3. Return to the caller.
 
 ---
 
@@ -646,9 +665,9 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-1. Brief the first group with an open task. An open task is one neither ticked `[x]` nor logged `DONE` in a `build-plan-tasks-*-log.md`.
-   Once per run, first: **If** the session prompt (`{SESSION_DIR}/prompt.md`) carries run instructions beyond naming the issue, such as a redo, a resume or a constraint → write them word for word to `{SESSION_DIR}/brief-note.md`.
-   Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
+1. Brief the first group with an open task (neither ticked `[x]` nor logged `DONE` in `build-plan-tasks-*-log.md`).
+   Once per run: **If** `{SESSION_DIR}/prompt.md` carries run instructions beyond the issue (redo, resume, constraint) → copy them verbatim to `{SESSION_DIR}/brief-note.md`.
+   Drop `--note-file` when `{SESSION_DIR}/brief-note.md` is absent:
    ```bash
    "{BKIT}" context brief --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --next --dir="docs/plans/{YYYYMM}/logs/{FID}" --file="{STATUS}" --note-file="{SESSION_DIR}/brief-note.md"
    ```
@@ -661,12 +680,11 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```bash
    "{BKIT}" steps done --workflow=build --step=build-group-start --file="{STATUS}" --group={GROUP} --commit=none >/dev/null || exit 1
    ```
-3. Brief the group's planned tests:
-   Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
+3. Brief the group's planned tests, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
    ```bash
    "{BKIT}" context brief --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tests-only --dir="docs/plans/{YYYYMM}/logs/{FID}" --file="{STATUS}" --note-file="{SESSION_DIR}/brief-note.md"
    ```
-   Hold `artifact` as `WRITE_BRIEF` and `tests` as `WRITE_LEFT`. The brief leaves out every test a `build-tests-red` row of the group already proved red. **If** `WRITE_LEFT` = 0 → step 7.
+   Hold `artifact` as `WRITE_BRIEF` and `tests` as `WRITE_LEFT` (tests already proved red are omitted). **If** `WRITE_LEFT` = 0 → step 7.
 4. **Subagent:** Invoke `@bkit-build-plan-tests` using `Agent` tool:
    Context: You are a subagent in the Build phase. Write the planned tests of group `{GROUP}` from the brief `{WRITE_BRIEF}`; append to the existing log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `RED_REPORT` is held → add `Your tests were run: read '{RED_REPORT}' and rewrite only the tests it lists as vacuous, missing, no-report or lint.`
    Read: `{WRITE_BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when writing tests; do not revise plan), `{RED_REPORT}` (if held), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
@@ -1337,7 +1355,7 @@ Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    - **If** exit 0 → `FORCE_BUILD` = true → sub-step 3.
    - **If** exit 1 → `FORCE_BUILD` = false → sub-step 3.
    - **Else** → **Failure Path**.
-3. Re-read the labels, then close the run once with the block below. The block mirrors the roadmap row to `dev`, closes the run (telemetry, report, artifact links) and commits it. Its commit subject carries ` bkit [auto route]` when the re-read labels hold `bkit:auto`. Retain its outputs before the push so a push retry preserves the original final return. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per re-read `LABELS` entry, empty when no tracker is wired or `ISSUE_ID` is empty:
+3. Re-read labels, mirror the roadmap row to `dev`, close the run and commit it. Its commit carries ` bkit [auto route]` when `bkit:auto` is set. Keep outputs before pushing so retries preserve the final return. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry, empty without a tracker or `ISSUE_ID`:
 
    **If** the no-issue warning was emitted → add `--warning="<that warning>"`.
 
@@ -1358,7 +1376,7 @@ Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    - **If** exit 0 → continue with the next instruction.
    - **Else** → **Failure Path**.
 
-   Hold the close's `commentFile` as `CLOSE_COMMENT_FILE` and `finalReturn` as `FINAL_RETURN`. The close prepares its report for the single completion comment in sub-step 7.
+   Hold `commentFile` as `CLOSE_COMMENT_FILE` and `finalReturn` as `FINAL_RETURN`.
 
    Push with the HEAD-Subject Assertion:
 
@@ -1410,8 +1428,7 @@ Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    ```bash
    "{BKIT}" steps done --workflow=build --step=build-create-pr --file="{STATUS}" --artifact={PR_URL} --commit=none
    ```
-6. Run the CI-Dispatch Gate. It records `build-close-workflow` with its `ciDispatch` verdict, cross-checks the transport and records the close transport.
-   Issue the invocation once and hold its `invocation` as `INVOCATION`:
+6. Run the CI-Dispatch Gate (records `build-close-workflow`, `ciDispatch` verdict and close transport). Issue once and hold `invocation` as `INVOCATION`:
    ```bash
    "{BKIT}" status invocation --workflow=build --step=build-close-workflow --file="{STATUS}"
    ```
@@ -1462,7 +1479,7 @@ Both paths:
 "{BKIT}" steps gate --workflow=build --step=build-create-pr --file="{STATUS}" --artifact={PR_URL}
 ```
 
-**If** `PUBLISH` = false → tick only the items for the close commit, the lock, the final return, the issue update and the artifact links, because the held close commits to the local branch and pushes nothing.
+**If** `PUBLISH` = false → tick only the local close-commit, lock, final-return, issue-update and artifact-link items.
 **Else** → tick every item.
 
 - [ ] Mechanical checks passed (`steps gate`)
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index 5da69c0ba..1ddbb4a65 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -329,7 +329,7 @@ description: "Ship Feature — Autonomous merge and archive"
 
 ## 🤖 Confirm Assumed Items
 
-1. List the build's assumed Accepts nobody has confirmed, and read the runtime:
+1. List the build's unreviewed plans and other assumed Accepts nobody has confirmed, and read the runtime:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}"
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=ship
diff --git a/.codex/agents/bkit-build-plan-convert.toml b/.codex/agents/bkit-build-plan-convert.toml
index 8403bc89e..7ba250a91 100644
--- a/.codex/agents/bkit-build-plan-convert.toml
+++ b/.codex/agents/bkit-build-plan-convert.toml
@@ -60,18 +60,19 @@ developer_instructions = """
 3. Set up the plan file:
    - **If** the plan file exists → keep non-runbook sections as written, add or refresh `Documentation Consultation` from step 1, reset `Sensitive-file changes` to `None` unless `Breaking Changes confirmed` is ticked, and rewrite the runbook.
    - **Else** → create the plan with `# {title} Implementation Plan`, `## Context` (1-3 lines), `## Narrative`, `## Success Criteria`, `## Out of Scope` (verbatim from inputs), `## Breaking Changes & Naming Review` (`**Sensitive-file changes:** None`), `## Alternative Approaches & Recommendations`, `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
-   - **If** an input carries `Smallest fix`, `How it was found` or an earlier owner choice that the first `Alternative Approaches & Recommendations` entry lacks → add it there word for word, as a suggestion: the plan keeps the issue as written unless an owner choice picked it, never leaving out a safeguard, test or observability part.
-   - In both cases, carry over every end state and test that the inputs name, in their order. You may tighten them, but never weaken them.
+   - **If** an input carries `Smallest fix`, `How it was found` or an owner choice missing from the first `Alternative Approaches & Recommendations` entry → copy it verbatim as a suggestion. Keep the issue as written unless an owner choice picked it, keeping every safeguard, test and observability part.
+   - Carry over every input end state and test in order. Tighten them, never weaken them.
+   - Mark up to two riskiest assumptions, names, or revision `Dropped` items with `[check this first]` inline, leaving missing sections absent.
 4. Split the work into tasks, each one a testable change, and group the tasks in build order:
-   - Keep each group within the per-group plan caps that your Context names (`bkit.workflows.tasks`: tasks, and `TEST FIRST` tests in all).
-   - In each group, `DEPENDS ON` names only tasks in earlier groups or in the same group.
+   - Keep each group within the Context plan caps (`bkit.workflows.tasks`: tasks and total `TEST FIRST` tests).
+   - In each group, `DEPENDS ON` names only earlier or same-group tasks.
    - Number the tasks from 1 across the whole plan.
 5. Per task, the fields as sub-bullets: `CREATE` / `READ` / `UPDATE` / `DELETE` name only files you opened this session, one field line per reference; a symbol you did not find → name the file alone (`` `{file}`: {what} ``). `DONE WHEN` = a codebase-verifiable end state. `TEST FIRST` = one or more tests, within the per-task plan caps your Context names (tests, test files), or `n/a — {reason}` for no behaviour change. NEVER write `TEST EXCEPTION` of your own; copy each `TEST EXCEPTION` field an input writes into its task, word for word.
-6. For each `CREATE` file, add one `NEW` row to `Reuse Inventory` that records the search you ran and why nothing existing fits.
+6. For each `CREATE` file, add a `NEW` `Reuse Inventory` row recording your search and why nothing existing fits.
 7. Run the supplied check command, at most 3 times in all. Route each run — first match wins:
    - **If** it exits 0 → stop.
    - **If** it exits non-zero on the third run → stop, and leave the plan as it stands.
-   - **If** it exits non-zero → fix each problem its report lists, and run it again.
+   - **If** it exits non-zero → fix each reported problem and rerun.
 
 **Output format:**
 
diff --git a/.codex/agents/bkit-plan-generate.toml b/.codex/agents/bkit-plan-generate.toml
index a62302365..64bd8addd 100644
--- a/.codex/agents/bkit-plan-generate.toml
+++ b/.codex/agents/bkit-plan-generate.toml
@@ -97,7 +97,7 @@ developer_instructions = """
 4. Update **Create** — replace each `PENDING` via `Edit` as content becomes available.
    - Write each section group before reading for the next. Do not defer writing to a final pass.
    - **If** a section has nothing to hold → `None`.
-5. Fill the template sections in the dependency order below, not template order.
+5. Fill template sections in dependency order, not template order.
    - Take each section's shape from `docs/templates/bkit-plan.md` and every rule from this prompt.
    - Leave the human-confirmation boxes unchecked.
 6. Foundation — testable contract:
@@ -105,7 +105,7 @@ developer_instructions = """
    - `Acceptance Scenario`.
    - `Derived Test Matrix`.
 7. Investigation & prerequisites:
-   - `Open Questions & Assumptions`.
+   - `Open Questions & Assumptions`: mark up to two riskiest assumptions or names `[check this first]`.
    - `Pre-Flight / Dependencies`.
    - `Documentation Consultation`, from step 3.
 8. Design:
diff --git a/.codex/agents/bkit-plan-update.toml b/.codex/agents/bkit-plan-update.toml
index 66a751761..e11df2b89 100644
--- a/.codex/agents/bkit-plan-update.toml
+++ b/.codex/agents/bkit-plan-update.toml
@@ -79,6 +79,7 @@ developer_instructions = """
    - A critique may edit the task text around them.
    - A critique may change `DONE WHEN` and `TEST FIRST` only to make them more testable or more checkable in the codebase (`n/a` → named tests included). Never remove or weaken them.
 6. Keep each human-confirmation checkbox as you found it. NEVER tick or clear one.
+   - Preserve existing `[check this first]` markers.
 7. Apply every `CRITICAL` item. No consensus is required. **If** findings conflict → prefer the stricter wording.
 8. Apply each `OPTIONAL` item by `Decision order`. No consensus is required. **If** it conflicts with an applied `CRITICAL` item or expands scope → skip it.
 9. **If** an input carries `Suggested Scope Expansion` candidates → write them into the plan's `Suggested Scope Expansion`, per **Suggested Scope Expansion** above.
diff --git a/.cursor/agents/bkit-build-plan-convert.md b/.cursor/agents/bkit-build-plan-convert.md
index 7fbde78e1..a0241377d 100644
--- a/.cursor/agents/bkit-build-plan-convert.md
+++ b/.cursor/agents/bkit-build-plan-convert.md
@@ -70,18 +70,19 @@ tools:
 3. Set up the plan file:
    - **If** the plan file exists → keep non-runbook sections as written, add or refresh `Documentation Consultation` from step 1, reset `Sensitive-file changes` to `None` unless `Breaking Changes confirmed` is ticked, and rewrite the runbook.
    - **Else** → create the plan with `# {title} Implementation Plan`, `## Context` (1-3 lines), `## Narrative`, `## Success Criteria`, `## Out of Scope` (verbatim from inputs), `## Breaking Changes & Naming Review` (`**Sensitive-file changes:** None`), `## Alternative Approaches & Recommendations`, `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
-   - **If** an input carries `Smallest fix`, `How it was found` or an earlier owner choice that the first `Alternative Approaches & Recommendations` entry lacks → add it there word for word, as a suggestion: the plan keeps the issue as written unless an owner choice picked it, never leaving out a safeguard, test or observability part.
-   - In both cases, carry over every end state and test that the inputs name, in their order. You may tighten them, but never weaken them.
+   - **If** an input carries `Smallest fix`, `How it was found` or an owner choice missing from the first `Alternative Approaches & Recommendations` entry → copy it verbatim as a suggestion. Keep the issue as written unless an owner choice picked it, keeping every safeguard, test and observability part.
+   - Carry over every input end state and test in order. Tighten them, never weaken them.
+   - Mark up to two riskiest assumptions, names, or revision `Dropped` items with `[check this first]` inline, leaving missing sections absent.
 4. Split the work into tasks, each one a testable change, and group the tasks in build order:
-   - Keep each group within the per-group plan caps that your Context names (`bkit.workflows.tasks`: tasks, and `TEST FIRST` tests in all).
-   - In each group, `DEPENDS ON` names only tasks in earlier groups or in the same group.
+   - Keep each group within the Context plan caps (`bkit.workflows.tasks`: tasks and total `TEST FIRST` tests).
+   - In each group, `DEPENDS ON` names only earlier or same-group tasks.
    - Number the tasks from 1 across the whole plan.
 5. Per task, the fields as sub-bullets: `CREATE` / `READ` / `UPDATE` / `DELETE` name only files you opened this session, one field line per reference; a symbol you did not find → name the file alone (`` `{file}`: {what} ``). `DONE WHEN` = a codebase-verifiable end state. `TEST FIRST` = one or more tests, within the per-task plan caps your Context names (tests, test files), or `n/a — {reason}` for no behaviour change. NEVER write `TEST EXCEPTION` of your own; copy each `TEST EXCEPTION` field an input writes into its task, word for word.
-6. For each `CREATE` file, add one `NEW` row to `Reuse Inventory` that records the search you ran and why nothing existing fits.
+6. For each `CREATE` file, add a `NEW` `Reuse Inventory` row recording your search and why nothing existing fits.
 7. Run the supplied check command, at most 3 times in all. Route each run — first match wins:
    - **If** it exits 0 → stop.
    - **If** it exits non-zero on the third run → stop, and leave the plan as it stands.
-   - **If** it exits non-zero → fix each problem its report lists, and run it again.
+   - **If** it exits non-zero → fix each reported problem and rerun.
 
 **Output format:**
 
diff --git a/.cursor/agents/bkit-plan-generate.md b/.cursor/agents/bkit-plan-generate.md
index ddcfbe0e5..aa3eeb878 100644
--- a/.cursor/agents/bkit-plan-generate.md
+++ b/.cursor/agents/bkit-plan-generate.md
@@ -107,7 +107,7 @@ tools:
 4. Update **Create** — replace each `PENDING` via `Edit` as content becomes available.
    - Write each section group before reading for the next. Do not defer writing to a final pass.
    - **If** a section has nothing to hold → `None`.
-5. Fill the template sections in the dependency order below, not template order.
+5. Fill template sections in dependency order, not template order.
    - Take each section's shape from `docs/templates/bkit-plan.md` and every rule from this prompt.
    - Leave the human-confirmation boxes unchecked.
 6. Foundation — testable contract:
@@ -115,7 +115,7 @@ tools:
    - `Acceptance Scenario`.
    - `Derived Test Matrix`.
 7. Investigation & prerequisites:
-   - `Open Questions & Assumptions`.
+   - `Open Questions & Assumptions`: mark up to two riskiest assumptions or names `[check this first]`.
    - `Pre-Flight / Dependencies`.
    - `Documentation Consultation`, from step 3.
 8. Design:
diff --git a/.cursor/agents/bkit-plan-update.md b/.cursor/agents/bkit-plan-update.md
index 008b21641..8de018bfc 100644
--- a/.cursor/agents/bkit-plan-update.md
+++ b/.cursor/agents/bkit-plan-update.md
@@ -88,6 +88,7 @@ tools:
    - A critique may edit the task text around them.
    - A critique may change `DONE WHEN` and `TEST FIRST` only to make them more testable or more checkable in the codebase (`n/a` → named tests included). Never remove or weaken them.
 6. Keep each human-confirmation checkbox as you found it. NEVER tick or clear one.
+   - Preserve existing `[check this first]` markers.
 7. Apply every `CRITICAL` item. No consensus is required. **If** findings conflict → prefer the stricter wording.
 8. Apply each `OPTIONAL` item by `Decision order`. No consensus is required. **If** it conflicts with an applied `CRITICAL` item or expands scope → skip it.
 9. **If** an input carries `Suggested Scope Expansion` candidates → write them into the plan's `Suggested Scope Expansion`, per **Suggested Scope Expansion** above.
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 99294c824..9ccb97a51 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -177,7 +177,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    The original red gate retains its routing after diagnostic success. Keep assertion, elapsed-bound, subprocess-timeout and lock-wait evidence. Cause remains unknown.
 
    Write the decision file `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md` with the file tool:
-   - Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
+   - Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary|plan}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
    - One question per item, in item order, from `Q2` when the pause has a loop (`PAUSE_LOOP` set, or `TESTS_LOOP`), else from `Q1`:
      ```
      **Q{n} — {title}:** {question}
@@ -207,6 +207,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → per unresolved `BLOCKED` line naming `Sensitive files: {file} not approved` in the latest `build-failure-remediate-*-log.md`, write one untasked `Sensitive files` item above plus option `Stop` (`Fix now` approves for Step 14); else write no items.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per `UNPROVEN_TESTS` entry, titled with task number and test name, for planned tests that never failed before their code existed. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
+   - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one item titled `Plan review` naming `[check this first]` points, options `Accept` and `Stop`, `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
@@ -266,7 +267,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
        - Give the field one sub-bullet per test, in `TEST FIRST` form, each ending `— {human's reason} (owner, {YYYY-MM-DD})`.
        - **If** the task has no `TEST FIRST` → the field holds `{human's reason} (owner, {YYYY-MM-DD})` alone.
        - The field replaces the task's existing `TEST EXCEPTION` field; NEVER add a second one.
-     - **Else**:
+     - **Else if** `From:` is not `plan`:
        - Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), passing `--invocation` from `status invocation --workflow=build --step={FROM_STEP} --file="{STATUS}"` (`FROM_STEP` per `From:`: `build-plan-verify[-holistic]`, `build-run-tests`, `build-challenge`) and no `by`. Name `{FID}`, step `{PAUSE_STEP}` and the gap or finding in `summary`, with `rationale` = `accepted by owner: {human's reason}`.
        - **If** the item is a challenge task → also tick it `[x]` in the plan and end its title with ` — accepted by owner`.
    - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship asks the owner to confirm it later.
@@ -533,7 +534,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```
    Route:
    - **If** exit 0 **and** `CONVERTED` is not held **and** `NEWER_COMMENTS` = 0 → sub-step 4.
-   - **If** exit 0 **and** `CONVERTED` is held → Step 5.
+   - **If** exit 0 **and** `CONVERTED` is held → sub-step 5.
    - **If** `CONVERTED` is not held **and** (exit 0 with `NEWER_COMMENTS` > 0, **or** exit 2 with no `docs/plans/{YYYYMM}/{FID}-plan.md`, **or** exit 1 with `markers`, `packing`, `matrix` or `supersession` problems) → sub-step 2.
    - **If** exit 1 **and** `CONVERTED` is held **and** `CONVERT_RETRY` is not held → `CONVERT_RETRY` = the printed `problems` → sub-step 2.
    - **Else** → **Failure Path** naming each problem in the report.
@@ -545,11 +546,29 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-convert --file="{STATUS}" --attempt-of=build-plan-convert:next --artifact=docs/plans/{YYYYMM}/{FID}-plan.md --optional-artifact=docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md --number=4 --post --title="Plan Convert" --message="chore({FID}): plan-convert attempt <attempt>"
    ```
-4. Plan already in task-block form: finish the step with no agent and no artifact, its comment naming the skip:
+4. Plan already in task-block form: finish with no agent or artifact, its comment naming the skip:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-convert --file="{STATUS}" --attempt=1 --number=4 --post --title="Plan Convert" --comment-field="Status=skipped (plan already in task-block form)" --message="chore({FID}): plan-convert skipped"
    ```
-   Every outcome → Step 5.
+   Every outcome → sub-step 5.
+5. Plan summary and review (`PAUSE_STEP` = 4, `PAUSE_POINT` = `build.plan`, `PAUSE_QUESTION` = `PLAN_REVIEW`):
+   ```bash
+   "{BKIT}" counters max --point=build.plan --file="{STATUS}" --workflow=build
+   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-decision --position=next
+   ```
+   Hold `value` as `DECISION`.
+   ```bash
+   "{BKIT}" plans summary --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --status="{STATUS}" --decision-file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
+   ```
+   Hold `commentFile` as `PLAN_SUMMARY_FILE`, `reviewed` as `PLAN_REVIEWED` and `checkFirst` as `CHECK_FIRST`.
+   **Skip if** `ISSUE_ID` empty. Post summary:
+   ```bash
+   "{BKIT}" issues comment --post --purpose=attention --workflow=build --step-number=4 --step-title="Plan Summary" --file="{STATUS}" --issue="{ISSUE_ID}" --body-file="{PLAN_SUMMARY_FILE}"
+   ```
+   **If** `tracker.done` = false → post its printed payload via the tracker MCP.
+   Route:
+   - **If** `PLAN_REVIEWED` = false → **Decision Pause** (`From: plan`, `Question: PLAN_REVIEW`).
+   - **Else** → Step 5.
 
 ### 🔒 Gate 4 — Plan Convert
 
@@ -571,7 +590,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** exit 12 → sub-step 2.
    - **If** exit 0 → hold `value` as `BASE_SHA`, `against` as `CURRENT_AGAINST` → sub-step 3.
    - **Else** → **Failure Path**.
-2. The plan has no anchor. Finish the step with no agent and no artifact, and let its comment name the skip:
+2. The plan has no anchor. Finish the step with no agent or artifact, naming the skip:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-current --file="{STATUS}" --attempt=1 --number=5 --post --title="Plan Current" --comment-field="Status=skipped (no plan anchor)" --message="chore({FID}): plan-current skipped"
    ```
@@ -620,7 +639,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 
 ## Pending takeovers
 
-A takeover task rewrites an earlier task's planned test that a later change contradicts. A code step's `steps finish` adds the task and its group to the plan on refusal. Step 8 and resumed gate re-runs run this section first, so each takeover group's tests are recorded before a verify or a gate reads the plan; Step 7 writes the group's code when the Group Loop reaches it.
+A takeover task rewrites an earlier planned test contradicted by a later change. `steps finish` adds the task and group on refusal. Step 8 and resumed gate re-runs run this section first to record takeover tests before verification; Step 7 writes their code in the Group Loop.
 
 1. Read the takeover group whose tests are not recorded yet:
    ```bash
@@ -628,10 +647,10 @@ A takeover task rewrites an earlier task's planned test that a later change cont
    ```
 2. **If** `pending` != null → record the group's tests now:
    - Hold `GROUP` as `TAKEOVER_RETURN`, then set `GROUP` = `pending.group`.
-   - Run Step 7 sub-steps 3-6 for that group. Where they route to step 7, come back here instead: the Group Loop writes the group's code later.
+   - Run Step 7 sub-steps 3-6 for that group, returning here where they route to step 7.
    - Set `GROUP` = `TAKEOVER_RETURN`.
    - Re-run from step 1.
-3. Go back to where this section was run from.
+3. Return to the caller.
 
 ---
 
@@ -645,9 +664,9 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-1. Brief the first group with an open task. An open task is one neither ticked `[x]` nor logged `DONE` in a `build-plan-tasks-*-log.md`.
-   Once per run, first: **If** the session prompt (`{SESSION_DIR}/prompt.md`) carries run instructions beyond naming the issue, such as a redo, a resume or a constraint → write them word for word to `{SESSION_DIR}/brief-note.md`.
-   Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
+1. Brief the first group with an open task (neither ticked `[x]` nor logged `DONE` in `build-plan-tasks-*-log.md`).
+   Once per run: **If** `{SESSION_DIR}/prompt.md` carries run instructions beyond the issue (redo, resume, constraint) → copy them verbatim to `{SESSION_DIR}/brief-note.md`.
+   Drop `--note-file` when `{SESSION_DIR}/brief-note.md` is absent:
    ```bash
    "{BKIT}" context brief --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --next --dir="docs/plans/{YYYYMM}/logs/{FID}" --file="{STATUS}" --note-file="{SESSION_DIR}/brief-note.md"
    ```
@@ -660,12 +679,11 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```bash
    "{BKIT}" steps done --workflow=build --step=build-group-start --file="{STATUS}" --group={GROUP} --commit=none >/dev/null || exit 1
    ```
-3. Brief the group's planned tests:
-   Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
+3. Brief the group's planned tests, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
    ```bash
    "{BKIT}" context brief --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tests-only --dir="docs/plans/{YYYYMM}/logs/{FID}" --file="{STATUS}" --note-file="{SESSION_DIR}/brief-note.md"
    ```
-   Hold `artifact` as `WRITE_BRIEF` and `tests` as `WRITE_LEFT`. The brief leaves out every test a `build-tests-red` row of the group already proved red. **If** `WRITE_LEFT` = 0 → step 7.
+   Hold `artifact` as `WRITE_BRIEF` and `tests` as `WRITE_LEFT` (tests already proved red are omitted). **If** `WRITE_LEFT` = 0 → step 7.
 4. **Subagent:** Invoke `/bkit-build-plan-tests` using `Task` tool:
    Context: You are a subagent in the Build phase. Write the planned tests of group `{GROUP}` from the brief `{WRITE_BRIEF}`; append to the existing log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `RED_REPORT` is held → add `Your tests were run: read '{RED_REPORT}' and rewrite only the tests it lists as vacuous, missing, no-report or lint.`
    Read: `{WRITE_BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when writing tests; do not revise plan), `{RED_REPORT}` (if held), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
@@ -1336,7 +1354,7 @@ Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    - **If** exit 0 → `FORCE_BUILD` = true → sub-step 3.
    - **If** exit 1 → `FORCE_BUILD` = false → sub-step 3.
    - **Else** → **Failure Path**.
-3. Re-read the labels, then close the run once with the block below. The block mirrors the roadmap row to `dev`, closes the run (telemetry, report, artifact links) and commits it. Its commit subject carries ` bkit [auto route]` when the re-read labels hold `bkit:auto`. Retain its outputs before the push so a push retry preserves the original final return. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per re-read `LABELS` entry, empty when no tracker is wired or `ISSUE_ID` is empty:
+3. Re-read labels, mirror the roadmap row to `dev`, close the run and commit it. Its commit carries ` bkit [auto route]` when `bkit:auto` is set. Keep outputs before pushing so retries preserve the final return. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry, empty without a tracker or `ISSUE_ID`:
 
    **If** the no-issue warning was emitted → add `--warning="<that warning>"`.
 
@@ -1357,7 +1375,7 @@ Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    - **If** exit 0 → continue with the next instruction.
    - **Else** → **Failure Path**.
 
-   Hold the close's `commentFile` as `CLOSE_COMMENT_FILE` and `finalReturn` as `FINAL_RETURN`. The close prepares its report for the single completion comment in sub-step 7.
+   Hold `commentFile` as `CLOSE_COMMENT_FILE` and `finalReturn` as `FINAL_RETURN`.
 
    Push with the HEAD-Subject Assertion:
 
@@ -1409,8 +1427,7 @@ Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    ```bash
    "{BKIT}" steps done --workflow=build --step=build-create-pr --file="{STATUS}" --artifact={PR_URL} --commit=none
    ```
-6. Run the CI-Dispatch Gate. It records `build-close-workflow` with its `ciDispatch` verdict, cross-checks the transport and records the close transport.
-   Issue the invocation once and hold its `invocation` as `INVOCATION`:
+6. Run the CI-Dispatch Gate (records `build-close-workflow`, `ciDispatch` verdict and close transport). Issue once and hold `invocation` as `INVOCATION`:
    ```bash
    "{BKIT}" status invocation --workflow=build --step=build-close-workflow --file="{STATUS}"
    ```
@@ -1461,7 +1478,7 @@ Both paths:
 "{BKIT}" steps gate --workflow=build --step=build-create-pr --file="{STATUS}" --artifact={PR_URL}
 ```
 
-**If** `PUBLISH` = false → tick only the items for the close commit, the lock, the final return, the issue update and the artifact links, because the held close commits to the local branch and pushes nothing.
+**If** `PUBLISH` = false → tick only the local close-commit, lock, final-return, issue-update and artifact-link items.
 **Else** → tick every item.
 
 - [ ] Mechanical checks passed (`steps gate`)
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index b0ab626f5..6ac25ef12 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -328,7 +328,7 @@ Ship Feature — Autonomous merge and archive
 
 ## 🤖 Confirm Assumed Items
 
-1. List the build's assumed Accepts nobody has confirmed, and read the runtime:
+1. List the build's unreviewed plans and other assumed Accepts nobody has confirmed, and read the runtime:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}"
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=ship
diff --git a/.opencode/agents/bkit-build-plan-convert.md b/.opencode/agents/bkit-build-plan-convert.md
index da2c6e6ab..16c7d39e2 100644
--- a/.opencode/agents/bkit-build-plan-convert.md
+++ b/.opencode/agents/bkit-build-plan-convert.md
@@ -71,18 +71,19 @@ tools:
 3. Set up the plan file:
    - **If** the plan file exists → keep non-runbook sections as written, add or refresh `Documentation Consultation` from step 1, reset `Sensitive-file changes` to `None` unless `Breaking Changes confirmed` is ticked, and rewrite the runbook.
    - **Else** → create the plan with `# {title} Implementation Plan`, `## Context` (1-3 lines), `## Narrative`, `## Success Criteria`, `## Out of Scope` (verbatim from inputs), `## Breaking Changes & Naming Review` (`**Sensitive-file changes:** None`), `## Alternative Approaches & Recommendations`, `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
-   - **If** an input carries `Smallest fix`, `How it was found` or an earlier owner choice that the first `Alternative Approaches & Recommendations` entry lacks → add it there word for word, as a suggestion: the plan keeps the issue as written unless an owner choice picked it, never leaving out a safeguard, test or observability part.
-   - In both cases, carry over every end state and test that the inputs name, in their order. You may tighten them, but never weaken them.
+   - **If** an input carries `Smallest fix`, `How it was found` or an owner choice missing from the first `Alternative Approaches & Recommendations` entry → copy it verbatim as a suggestion. Keep the issue as written unless an owner choice picked it, keeping every safeguard, test and observability part.
+   - Carry over every input end state and test in order. Tighten them, never weaken them.
+   - Mark up to two riskiest assumptions, names, or revision `Dropped` items with `[check this first]` inline, leaving missing sections absent.
 4. Split the work into tasks, each one a testable change, and group the tasks in build order:
-   - Keep each group within the per-group plan caps that your Context names (`bkit.workflows.tasks`: tasks, and `TEST FIRST` tests in all).
-   - In each group, `DEPENDS ON` names only tasks in earlier groups or in the same group.
+   - Keep each group within the Context plan caps (`bkit.workflows.tasks`: tasks and total `TEST FIRST` tests).
+   - In each group, `DEPENDS ON` names only earlier or same-group tasks.
    - Number the tasks from 1 across the whole plan.
 5. Per task, the fields as sub-bullets: `CREATE` / `READ` / `UPDATE` / `DELETE` name only files you opened this session, one field line per reference; a symbol you did not find → name the file alone (`` `{file}`: {what} ``). `DONE WHEN` = a codebase-verifiable end state. `TEST FIRST` = one or more tests, within the per-task plan caps your Context names (tests, test files), or `n/a — {reason}` for no behaviour change. NEVER write `TEST EXCEPTION` of your own; copy each `TEST EXCEPTION` field an input writes into its task, word for word.
-6. For each `CREATE` file, add one `NEW` row to `Reuse Inventory` that records the search you ran and why nothing existing fits.
+6. For each `CREATE` file, add a `NEW` `Reuse Inventory` row recording your search and why nothing existing fits.
 7. Run the supplied check command, at most 3 times in all. Route each run — first match wins:
    - **If** it exits 0 → stop.
    - **If** it exits non-zero on the third run → stop, and leave the plan as it stands.
-   - **If** it exits non-zero → fix each problem its report lists, and run it again.
+   - **If** it exits non-zero → fix each reported problem and rerun.
 
 **Output format:**
 
diff --git a/.opencode/agents/bkit-plan-generate.md b/.opencode/agents/bkit-plan-generate.md
index ed2a43f59..f215af788 100644
--- a/.opencode/agents/bkit-plan-generate.md
+++ b/.opencode/agents/bkit-plan-generate.md
@@ -108,7 +108,7 @@ tools:
 4. Update **Create** — replace each `PENDING` via `Edit` as content becomes available.
    - Write each section group before reading for the next. Do not defer writing to a final pass.
    - **If** a section has nothing to hold → `None`.
-5. Fill the template sections in the dependency order below, not template order.
+5. Fill template sections in dependency order, not template order.
    - Take each section's shape from `docs/templates/bkit-plan.md` and every rule from this prompt.
    - Leave the human-confirmation boxes unchecked.
 6. Foundation — testable contract:
@@ -116,7 +116,7 @@ tools:
    - `Acceptance Scenario`.
    - `Derived Test Matrix`.
 7. Investigation & prerequisites:
-   - `Open Questions & Assumptions`.
+   - `Open Questions & Assumptions`: mark up to two riskiest assumptions or names `[check this first]`.
    - `Pre-Flight / Dependencies`.
    - `Documentation Consultation`, from step 3.
 8. Design:
diff --git a/.opencode/agents/bkit-plan-update.md b/.opencode/agents/bkit-plan-update.md
index 14b8b5492..119e8373b 100644
--- a/.opencode/agents/bkit-plan-update.md
+++ b/.opencode/agents/bkit-plan-update.md
@@ -89,6 +89,7 @@ tools:
    - A critique may edit the task text around them.
    - A critique may change `DONE WHEN` and `TEST FIRST` only to make them more testable or more checkable in the codebase (`n/a` → named tests included). Never remove or weaken them.
 6. Keep each human-confirmation checkbox as you found it. NEVER tick or clear one.
+   - Preserve existing `[check this first]` markers.
 7. Apply every `CRITICAL` item. No consensus is required. **If** findings conflict → prefer the stricter wording.
 8. Apply each `OPTIONAL` item by `Decision order`. No consensus is required. **If** it conflicts with an applied `CRITICAL` item or expands scope → skip it.
 9. **If** an input carries `Suggested Scope Expansion` candidates → write them into the plan's `Suggested Scope Expansion`, per **Suggested Scope Expansion** above.
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index b7820f455..b0c274e78 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -181,7 +181,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    The original red gate retains its routing after diagnostic success. Keep assertion, elapsed-bound, subprocess-timeout and lock-wait evidence. Cause remains unknown.
 
    Write the decision file `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md` with the file tool:
-   - Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
+   - Header lines `Question: {PAUSE_QUESTION}`, `From: {verify|holistic|challenge|tests|summary|plan}`, `Pause step: {PAUSE_STEP}`, `Plan: docs/plans/{YYYYMM}/{FID}-plan.md`, plus `Group: {GROUP}` and `Verify attempt: {VERIFY_ATTEMPT}` (verify), `Holistic attempt: {HOLISTIC_ATTEMPT}` (holistic) or `Test attempt: {TEST_ATTEMPT}` (tests), then a blank line. NEVER write a `Source changed`, `Gate`, `Status`, `Decision:`, `Fix task:`, `Rejected:` or `Deferred:` line.
    - One question per item, in item order, from `Q2` when the pause has a loop (`PAUSE_LOOP` set, or `TESTS_LOOP`), else from `Q1`:
      ```
      **Q{n} — {title}:** {question}
@@ -211,6 +211,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → per unresolved `BLOCKED` line naming `Sensitive files: {file} not approved` in the latest `build-failure-remediate-*-log.md`, write one untasked `Sensitive files` item above plus option `Stop` (`Fix now` approves for Step 14); else write no items.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per `UNPROVEN_TESTS` entry, titled with task number and test name, for planned tests that never failed before their code existed. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
+   - **If** `PAUSE_QUESTION` = `PLAN_REVIEW` → write one item titled `Plan review` naming `[check this first]` points, options `Accept` and `Stop`, `Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked`.
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
@@ -270,7 +271,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
        - Give the field one sub-bullet per test, in `TEST FIRST` form, each ending `— {human's reason} (owner, {YYYY-MM-DD})`.
        - **If** the task has no `TEST FIRST` → the field holds `{human's reason} (owner, {YYYY-MM-DD})` alone.
        - The field replaces the task's existing `TEST EXCEPTION` field; NEVER add a second one.
-     - **Else**:
+     - **Else if** `From:` is not `plan`:
        - Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), passing `--invocation` from `status invocation --workflow=build --step={FROM_STEP} --file="{STATUS}"` (`FROM_STEP` per `From:`: `build-plan-verify[-holistic]`, `build-run-tests`, `build-challenge`) and no `by`. Name `{FID}`, step `{PAUSE_STEP}` and the gap or finding in `summary`, with `rationale` = `accepted by owner: {human's reason}`.
        - **If** the item is a challenge task → also tick it `[x]` in the plan and end its title with ` — accepted by owner`.
    - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship asks the owner to confirm it later.
@@ -537,7 +538,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```
    Route:
    - **If** exit 0 **and** `CONVERTED` is not held **and** `NEWER_COMMENTS` = 0 → sub-step 4.
-   - **If** exit 0 **and** `CONVERTED` is held → Step 5.
+   - **If** exit 0 **and** `CONVERTED` is held → sub-step 5.
    - **If** `CONVERTED` is not held **and** (exit 0 with `NEWER_COMMENTS` > 0, **or** exit 2 with no `docs/plans/{YYYYMM}/{FID}-plan.md`, **or** exit 1 with `markers`, `packing`, `matrix` or `supersession` problems) → sub-step 2.
    - **If** exit 1 **and** `CONVERTED` is held **and** `CONVERT_RETRY` is not held → `CONVERT_RETRY` = the printed `problems` → sub-step 2.
    - **Else** → **Failure Path** naming each problem in the report.
@@ -549,11 +550,29 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-convert --file="{STATUS}" --attempt-of=build-plan-convert:next --artifact=docs/plans/{YYYYMM}/{FID}-plan.md --optional-artifact=docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md --number=4 --post --title="Plan Convert" --message="chore({FID}): plan-convert attempt <attempt>"
    ```
-4. Plan already in task-block form: finish the step with no agent and no artifact, its comment naming the skip:
+4. Plan already in task-block form: finish with no agent or artifact, its comment naming the skip:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-convert --file="{STATUS}" --attempt=1 --number=4 --post --title="Plan Convert" --comment-field="Status=skipped (plan already in task-block form)" --message="chore({FID}): plan-convert skipped"
    ```
-   Every outcome → Step 5.
+   Every outcome → sub-step 5.
+5. Plan summary and review (`PAUSE_STEP` = 4, `PAUSE_POINT` = `build.plan`, `PAUSE_QUESTION` = `PLAN_REVIEW`):
+   ```bash
+   "{BKIT}" counters max --point=build.plan --file="{STATUS}" --workflow=build
+   "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-decision --position=next
+   ```
+   Hold `value` as `DECISION`.
+   ```bash
+   "{BKIT}" plans summary --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --status="{STATUS}" --decision-file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
+   ```
+   Hold `commentFile` as `PLAN_SUMMARY_FILE`, `reviewed` as `PLAN_REVIEWED` and `checkFirst` as `CHECK_FIRST`.
+   **Skip if** `ISSUE_ID` empty. Post summary:
+   ```bash
+   "{BKIT}" issues comment --post --purpose=attention --workflow=build --step-number=4 --step-title="Plan Summary" --file="{STATUS}" --issue="{ISSUE_ID}" --body-file="{PLAN_SUMMARY_FILE}"
+   ```
+   **If** `tracker.done` = false → post its printed payload via the tracker MCP.
+   Route:
+   - **If** `PLAN_REVIEWED` = false → **Decision Pause** (`From: plan`, `Question: PLAN_REVIEW`).
+   - **Else** → Step 5.
 
 ### 🔒 Gate 4 — Plan Convert
 
@@ -575,7 +594,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    - **If** exit 12 → sub-step 2.
    - **If** exit 0 → hold `value` as `BASE_SHA`, `against` as `CURRENT_AGAINST` → sub-step 3.
    - **Else** → **Failure Path**.
-2. The plan has no anchor. Finish the step with no agent and no artifact, and let its comment name the skip:
+2. The plan has no anchor. Finish the step with no agent or artifact, naming the skip:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-plan-current --file="{STATUS}" --attempt=1 --number=5 --post --title="Plan Current" --comment-field="Status=skipped (no plan anchor)" --message="chore({FID}): plan-current skipped"
    ```
@@ -624,7 +643,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 
 ## Pending takeovers
 
-A takeover task rewrites an earlier task's planned test that a later change contradicts. A code step's `steps finish` adds the task and its group to the plan on refusal. Step 8 and resumed gate re-runs run this section first, so each takeover group's tests are recorded before a verify or a gate reads the plan; Step 7 writes the group's code when the Group Loop reaches it.
+A takeover task rewrites an earlier planned test contradicted by a later change. `steps finish` adds the task and group on refusal. Step 8 and resumed gate re-runs run this section first to record takeover tests before verification; Step 7 writes their code in the Group Loop.
 
 1. Read the takeover group whose tests are not recorded yet:
    ```bash
@@ -632,10 +651,10 @@ A takeover task rewrites an earlier task's planned test that a later change cont
    ```
 2. **If** `pending` != null → record the group's tests now:
    - Hold `GROUP` as `TAKEOVER_RETURN`, then set `GROUP` = `pending.group`.
-   - Run Step 7 sub-steps 3-6 for that group. Where they route to step 7, come back here instead: the Group Loop writes the group's code later.
+   - Run Step 7 sub-steps 3-6 for that group, returning here where they route to step 7.
    - Set `GROUP` = `TAKEOVER_RETURN`.
    - Re-run from step 1.
-3. Go back to where this section was run from.
+3. Return to the caller.
 
 ---
 
@@ -649,9 +668,9 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-1. Brief the first group with an open task. An open task is one neither ticked `[x]` nor logged `DONE` in a `build-plan-tasks-*-log.md`.
-   Once per run, first: **If** the session prompt (`{SESSION_DIR}/prompt.md`) carries run instructions beyond naming the issue, such as a redo, a resume or a constraint → write them word for word to `{SESSION_DIR}/brief-note.md`.
-   Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
+1. Brief the first group with an open task (neither ticked `[x]` nor logged `DONE` in `build-plan-tasks-*-log.md`).
+   Once per run: **If** `{SESSION_DIR}/prompt.md` carries run instructions beyond the issue (redo, resume, constraint) → copy them verbatim to `{SESSION_DIR}/brief-note.md`.
+   Drop `--note-file` when `{SESSION_DIR}/brief-note.md` is absent:
    ```bash
    "{BKIT}" context brief --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --next --dir="docs/plans/{YYYYMM}/logs/{FID}" --file="{STATUS}" --note-file="{SESSION_DIR}/brief-note.md"
    ```
@@ -664,12 +683,11 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```bash
    "{BKIT}" steps done --workflow=build --step=build-group-start --file="{STATUS}" --group={GROUP} --commit=none >/dev/null || exit 1
    ```
-3. Brief the group's planned tests:
-   Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
+3. Brief the group's planned tests, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
    ```bash
    "{BKIT}" context brief --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tests-only --dir="docs/plans/{YYYYMM}/logs/{FID}" --file="{STATUS}" --note-file="{SESSION_DIR}/brief-note.md"
    ```
-   Hold `artifact` as `WRITE_BRIEF` and `tests` as `WRITE_LEFT`. The brief leaves out every test a `build-tests-red` row of the group already proved red. **If** `WRITE_LEFT` = 0 → step 7.
+   Hold `artifact` as `WRITE_BRIEF` and `tests` as `WRITE_LEFT` (tests already proved red are omitted). **If** `WRITE_LEFT` = 0 → step 7.
 4. **Subagent:** Invoke `/bkit-build-plan-tests` using `subagent` tool:
    Context: You are a subagent in the Build phase. Write the planned tests of group `{GROUP}` from the brief `{WRITE_BRIEF}`; append to the existing log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `RED_REPORT` is held → add `Your tests were run: read '{RED_REPORT}' and rewrite only the tests it lists as vacuous, missing, no-report or lint.`
    Read: `{WRITE_BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when writing tests; do not revise plan), `{RED_REPORT}` (if held), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (highest number, if present).
@@ -1340,7 +1358,7 @@ Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    - **If** exit 0 → `FORCE_BUILD` = true → sub-step 3.
    - **If** exit 1 → `FORCE_BUILD` = false → sub-step 3.
    - **Else** → **Failure Path**.
-3. Re-read the labels, then close the run once with the block below. The block mirrors the roadmap row to `dev`, closes the run (telemetry, report, artifact links) and commits it. Its commit subject carries ` bkit [auto route]` when the re-read labels hold `bkit:auto`. Retain its outputs before the push so a push retry preserves the original final return. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per re-read `LABELS` entry, empty when no tracker is wired or `ISSUE_ID` is empty:
+3. Re-read labels, mirror the roadmap row to `dev`, close the run and commit it. Its commit carries ` bkit [auto route]` when `bkit:auto` is set. Keep outputs before pushing so retries preserve the final return. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry, empty without a tracker or `ISSUE_ID`:
 
    **If** the no-issue warning was emitted → add `--warning="<that warning>"`.
 
@@ -1361,7 +1379,7 @@ Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    - **If** exit 0 → continue with the next instruction.
    - **Else** → **Failure Path**.
 
-   Hold the close's `commentFile` as `CLOSE_COMMENT_FILE` and `finalReturn` as `FINAL_RETURN`. The close prepares its report for the single completion comment in sub-step 7.
+   Hold `commentFile` as `CLOSE_COMMENT_FILE` and `finalReturn` as `FINAL_RETURN`.
 
    Push with the HEAD-Subject Assertion:
 
@@ -1413,8 +1431,7 @@ Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    ```bash
    "{BKIT}" steps done --workflow=build --step=build-create-pr --file="{STATUS}" --artifact={PR_URL} --commit=none
    ```
-6. Run the CI-Dispatch Gate. It records `build-close-workflow` with its `ciDispatch` verdict, cross-checks the transport and records the close transport.
-   Issue the invocation once and hold its `invocation` as `INVOCATION`:
+6. Run the CI-Dispatch Gate (records `build-close-workflow`, `ciDispatch` verdict and close transport). Issue once and hold `invocation` as `INVOCATION`:
    ```bash
    "{BKIT}" status invocation --workflow=build --step=build-close-workflow --file="{STATUS}"
    ```
@@ -1465,7 +1482,7 @@ Both paths:
 "{BKIT}" steps gate --workflow=build --step=build-create-pr --file="{STATUS}" --artifact={PR_URL}
 ```
 
-**If** `PUBLISH` = false → tick only the items for the close commit, the lock, the final return, the issue update and the artifact links, because the held close commits to the local branch and pushes nothing.
+**If** `PUBLISH` = false → tick only the local close-commit, lock, final-return, issue-update and artifact-link items.
 **Else** → tick every item.
 
 - [ ] Mechanical checks passed (`steps gate`)
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index 46c14bebc..61387e6b9 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -332,7 +332,7 @@ $ARGUMENTS
 
 ## 🤖 Confirm Assumed Items
 
-1. List the build's assumed Accepts nobody has confirmed, and read the runtime:
+1. List the build's unreviewed plans and other assumed Accepts nobody has confirmed, and read the runtime:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}"
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=ship
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 7d8d78ca5..b4fc80615 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -112,7 +112,7 @@ function readBaseCheck(file) {
 /** Exit code: `check` refused the orchestrator's decision file. */
 export const EXIT_BAD_DECISION = 6;
 /** The `From` headers `decisions route` routes; any other exits 2. */
-const ROUTE_FROMS = ["verify", "holistic", "challenge", "tests", "summary"];
+const ROUTE_FROMS = ["verify", "holistic", "challenge", "tests", "summary", "plan"];
 /** A decision file's text, or null when the path is missing. */
 const readIf = (file) => fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : null;
 /** The effect a bare fixed option name gets. */
@@ -1230,7 +1230,7 @@ export const decisionsCommand = {
                     route = "retry";
                 else if (skipOk && live === false)
                     route = "continue";
-                else if (from === "holistic" || from === "verify" || from === "summary")
+                else if (from === "holistic" || from === "verify" || from === "summary" || from === "plan")
                     route = from;
                 else
                     route = "tests";
diff --git a/dist/commands/workflow/step-table.js b/dist/commands/workflow/step-table.js
index 21bf4885d..20ba5ad52 100644
--- a/dist/commands/workflow/step-table.js
+++ b/dist/commands/workflow/step-table.js
@@ -197,6 +197,7 @@ export const DECISION_ROUTES = {
     build: {
         step: "build-decision",
         routes: {
+            plan: "build-plan-current",
             fix: "build-plan-tasks",
             verify: "build-plan-verify",
             holistic: "build-plan-verify-holistic",
diff --git a/dist/shared/settings.js b/dist/shared/settings.js
index 2e30cec61..1a7111765 100644
--- a/dist/shared/settings.js
+++ b/dist/shared/settings.js
@@ -17,6 +17,7 @@ export function parseGithubBoardUrl(url) {
 /** Every point a workflow can stop and ask the owner at, as `<workflow>.<point>`. */
 export const ASK_POINTS = [
     "design.grill",
+    "build.plan",
     "build.verify",
     "build.holistic",
     "build.challenge",
@@ -69,6 +70,7 @@ export const CONFIG_DEFAULTS = {
     // `.bkit/workflows.md` § Ask points.
     asks: {
         "design.grill": { ask: true, max: 6 },
+        "build.plan": { ask: true, max: 1 },
         "build.verify": { ask: false, max: 2 },
         "build.holistic": { ask: false, max: 2 },
         "build.challenge": { ask: false, max: 2 },
diff --git a/docs/data-schema.md b/docs/data-schema.md
index ef0c5fe4e..a4deb9f4d 100644
--- a/docs/data-schema.md
+++ b/docs/data-schema.md
@@ -41,6 +41,8 @@ flowchart LR
 | Status event `session` | String | No | The `session` event stores a fingerprint of the host and chat ID. Status logs live under `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`. |
 | Ledger `decided` | Optional `{by: owner\|agent, step, goal?}` | No | Decision rows only. The engine derives `by` from the verified `--invocation` writer (`owner` for an orchestrator step, `agent` for a subagent), and `ledgers append` refuses a decision row without `--invocation` and a supplied `by`. A row without `decided` stays valid and reads as a strong pointer of unknown origin. |
 | Status `decision-answer` `step`, `goal` | Optional number, optional string | No | The `Decision order` step that picked the answer, and the goal when step 6 decided. Rows written earlier omit both. |
+| Status `decision-answer` `point: "build.plan"` | Optional string (`build.plan`) on `From: plan` pause rows | No | Records owner or headless answers for `Question: PLAN_REVIEW` pauses. Only a folded row with `by: "owner"` and `assumed: false` counts a plan as reviewed (hand-ticked `[x]` plan checkboxes do not). |
+| Telemetry `outcome` `build.planReviewed` | Optional boolean | No | Recorded on build `outcome` rows in `.bkit/stats.jsonl` at close; `true` only when `hasOwnerPlanReview` sees an owner-confirmed `build.plan` row. Omitted on legacy rows. |
 | Status `decision-counts` `provenance` | Optional number | No | `1` marks a pause registered under the strict deciding-step rule. A row without it is a historical pause, read as written and never rewritten. |
 | Status `decision-ledger-append` `invocation`, `step`, `ledger`, `key`, `ts` | Strings and a number | One per invocation, key and `ts` | Engine-only link from a run to one appended decision revision; it holds no path or row body. It sits in the run's `status.jsonl`, so the summary reads it after the private invocation and operation receipts are gone. Ledger rows with no link are legacy: they stay readable and are not attributed to a run. |
 | Status invocation event `id`, `worktree`, `bookRoot`, `statusPath` | Strings | The engine generates an ID per invocation. | The event stores a worktree fingerprint and checkout-relative paths. Its ID names a private receipt. |
diff --git a/docs/templates/bkit-plan.md b/docs/templates/bkit-plan.md
index 2d2a4151b..89355b0fd 100644
--- a/docs/templates/bkit-plan.md
+++ b/docs/templates/bkit-plan.md
@@ -178,9 +178,9 @@ _e.g.,_ **WHEN** a user submits the form with a valid file **→ THEN** it is qu
 
 ### 🔒 Gate 1: Prerequisites Check
 
-- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
-- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
-- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
+- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build. Only a recorded owner `decision-answer` row counts as reviewed.
+- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build. Only a recorded owner `decision-answer` row counts as reviewed.
+- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build. Only a recorded owner `decision-answer` row counts as reviewed.
 - [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
 - [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
 - [ ] **Reuse reasons:** every `NEW` row cites its reason.
diff --git a/package.json b/package.json
index 1bf7ace17..e6f687943 100644
--- a/package.json
+++ b/package.json
@@ -219,6 +219,10 @@
         "publish": {
           "remote": true,
           "local": false
+        },
+        "plan": {
+          "ask": true,
+          "maxAttempts": 1
         }
       },
       "debug": {
