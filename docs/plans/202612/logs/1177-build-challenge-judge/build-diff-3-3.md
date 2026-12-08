diff --git a/.agents/plugins/bkit/agents/bkit-build-challenge-1.md b/.agents/plugins/bkit/agents/bkit-build-challenge-1.md
index 8d53c4f95..82ab2dbc3 100644
--- a/.agents/plugins/bkit/agents/bkit-build-challenge-1.md
+++ b/.agents/plugins/bkit/agents/bkit-build-challenge-1.md
@@ -62,10 +62,10 @@ tools:
      - Record `partial diff coverage` in the verdict.
      - Limit the findings to the content the diff shows.
 6. Explore each bug and edge-case vector below, favouring depth over breadth:
-   - Null and undefined values: missing guards, gaps in optional chaining, and default values that drift.
-   - Off-by-one errors and boundaries: array indexing, range queries, pagination, and `slice` / `splice` limits.
+   - Null and undefined values: missing guards, optional-chaining gaps and drifting defaults.
+   - Off-by-one errors and boundaries: range queries, pagination, and `slice` / `splice` limits.
    - Error paths: unhandled exceptions, missing error boundaries, silent failures, swallowed rejections, retry storms and timeout gaps. A `catch` that only logs around an irreversible side effect (delete, charge, send, deploy) and carries on is a finding, because that code must fail closed.
-   - Edge cases: empty states, large payloads, Unicode, time zones, zero-length arrays, `NaN` and negative numbers.
+   - Edge cases: empty states, large payloads, Unicode, time zones, `NaN` and negative numbers.
    - Data integrity: races, concurrent mutations, missing constraints, orphaned records, gaps in transactions, and guards or filters relaxed with no compensating limit, which opens a rate, quota or cost-amplification vector.
    - **Static gate:** Do not report a formatting, lint or type-checking problem that the project's static gate checks, but still report one the gate cannot see, such as a type escape or lint suppression that hides a real bug, a change to the gate's own configuration, or a class of problem the project's gate has no check for.
 7. Write one task block per finding under `Findings Log`, in the Output format shape:
@@ -75,13 +75,15 @@ tools:
      - `class` (`mechanical|architectural`).
      - `fixable` (`true|false`).
      - `location` (`file:line`).
+     - `goal`: `in` or `out`, judged against the plan's `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`.
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
+   - A crash or data loss that can happen by accident is always `in`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
    - Number the tasks from 1, worst `severity` first.
-   - `class: mechanical` = a surgical edit with no redesign, such as a missing predicate, join or null guard, a missing column in a test fixture, a test that silently does nothing, a wrong import, a missing re-export, a naming mismatch, or a test client to swap → `fixable: true`.
+   - `class: mechanical` = a surgical edit with no redesign, such as a missing predicate, join or null guard, a missing column in a test fixture, a test that silently does nothing, or a test client to swap → `fixable: true`.
    - `class: architectural` = a redesign, such as a wrong layer or abstraction, an expansion of scope, a multi-step write that is not atomic, a broken design principle, or work that needs the plan or design redone → `fixable: false`. Its `done when` names why no agent can settle it and the decision the owner must make.
 8. Cross-reference each finding against the relevant docs that `.agents/docs.md` lists.
 9. Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each `CRITICAL` task block under `## Findings Log`.
@@ -104,12 +106,12 @@ Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integri
 
 ## Findings Log
 
-[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below. Each block has one or more `TEST FIRST` sub-bullets, within the per-task plan caps that your Context names (tests, test files). **Else** → `None`. Empty in the stub, and filled by appending with a Bash heredoc `>>` as the work goes.]
+[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below, with `TEST FIRST` sub-bullets within your Context's plan caps. **Else** → `None`. Empty in the stub; append with Bash `echo >>`.]
 
 <!-- bkit:task {N} start -->
 
 - [ ] **TASK {N}:** {title}
-      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}`
+      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out}
   - **DONE WHEN:** {end state}
   - **TEST FIRST:**
     - `{test file}` `{test name}` fails on {what goes wrong}
diff --git a/.agents/plugins/bkit/agents/bkit-build-challenge-2.md b/.agents/plugins/bkit/agents/bkit-build-challenge-2.md
index aafa5215d..24f08413b 100644
--- a/.agents/plugins/bkit/agents/bkit-build-challenge-2.md
+++ b/.agents/plugins/bkit/agents/bkit-build-challenge-2.md
@@ -61,16 +61,16 @@ tools:
 5. Read the supplied diff in full.
    - **If** its first line says `partial diff coverage`:
      - Record `partial diff coverage` in the verdict.
-     - Its second line lists the files not shown whole. For each one whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it too.
-     - Keep every other file out of scope.
+     - Its second line lists the files not shown whole. For each whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it too.
+     - Skip every other file.
 6. Explore each security vector below on every modified surface, as an attacker would:
-   - Authentication and authorisation: missing checks, gaps in roles or permissions, session and token handling, and privilege escalation.
+   - Authentication and authorisation: missing checks, role or permission gaps, session and token handling, and privilege escalation.
    - Data-access control and tenancy: bypasses of row or tenant policies (e.g. Postgres RLS), missing soft-delete filters (e.g. `deleted_at`), leaked tenant ids, cross-tenant exposure, and policies left stale by a new schema.
-   - Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, prototype pollution and missing schema validation.
+   - Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, and prototype pollution.
    - Secrets: hardcoded keys or tokens, and secrets in logs, errors or the repo.
-   - Data exposure: PII in logs or responses, internal ids, over-fetching, sensitive serialised fields and missing redaction.
-   - The rest of the OWASP Top 10: cryptographic failures, insecure design, misconfiguration, vulnerable dependencies, and identification, integrity or logging failures.
-   - Supply chain: for each new dependency, its CVEs, its maintainers' trustworthiness and its install scripts.
+   - Data exposure: PII in logs or responses, internal ids, over-fetching, and unredacted sensitive serialised fields.
+   - The rest of the OWASP Top 10.
+   - Supply chain: for each new dependency, its CVEs, maintainers' trustworthiness and install scripts.
    - **Static gate:** Do not report a formatting, lint or type-checking problem that the project's static gate checks, but still report one the gate cannot see, such as a type escape or lint suppression that hides a real bug, a change to the gate's own configuration, or a class of problem the project's gate has no check for.
 7. Write one task block per finding under `Findings Log`, in the Output format shape:
    - Fill in every field of the block:
@@ -79,13 +79,16 @@ tools:
      - `class` (`mechanical|architectural`).
      - `fixable` (`true|false`).
      - `location` (`file:line`).
+     - `goal`: `in` or `out`, judged against the plan's `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`.
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
+   - A crash or data loss that can happen by accident is always `in`.
+   - Mark `goal: unnamed-attacker` when the plan does not name the finding's attacker: built from `HIGH`, deferred at `MEDIUM`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
    - Number the tasks from 1, worst `severity` first.
-   - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator or redaction, or a hardcoded secret to move into an env var → `fixable: true`.
+   - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator, redaction or hardcoded secret → `fixable: true`.
    - `class: architectural` = a redesign, such as a wrong auth model, a tenancy boundary in the wrong layer, a data-access policy broken by design, or work that needs the plan or design redone → `fixable: false`. Its `done when` names why no agent can settle it and the decision the owner must make.
 8. Cross-reference each finding against the relevant docs that `.agents/docs.md` lists, including `docs/security.md` when it is present.
 9. Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each `CRITICAL` task block under `## Findings Log`.
@@ -108,12 +111,12 @@ Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-a
 
 ## Findings Log
 
-[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below. Each block has one or more `TEST FIRST` sub-bullets, within the per-task plan caps that your Context names (tests, test files). **Else** → `None`. Empty in the stub, and filled by appending with a Bash heredoc `>>` as the work goes.]
+[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below, with `TEST FIRST` sub-bullets within your Context's plan caps. **Else** → `None`. Empty in the stub; append with Bash `echo >>`.]
 
 <!-- bkit:task {N} start -->
 
 - [ ] **TASK {N}:** {title}
-      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}`
+      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out|unnamed-attacker}
   - **DONE WHEN:** {end state}
   - **TEST FIRST:**
     - `{test file}` `{test name}` fails on {what goes wrong}
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-convert.md b/.agents/plugins/bkit/agents/bkit-build-plan-convert.md
index 304e7af92..494a975c6 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-convert.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-convert.md
@@ -64,10 +64,10 @@ tools:
      - Mark an irrelevant topic not applicable, with the reason.
      - Record each topic's recommended path, whether it applies, the source used (path and section), coverage, and the gap, alternative evidence and action in the plan's `Documentation Consultation`.
      - Put each `READ` / `UPDATE` line for these documents in the task that needs it.
-2. Read `docs/templates/bkit-plan.md` § `Agent Execution Runbook` for the shape of a group and of a task block. The rules for filling them are the **Runbook tasks**, **TEST FIRST** and **TEST EXCEPTION** clauses above.
+2. Read `docs/templates/bkit-plan.md` § `Agent Execution Runbook` for the shape of a group and of a task block, and fill them by the clauses above.
 3. Set up the plan file:
    - **If** the plan file exists → keep every section except `Agent Execution Runbook` as written (add or refresh `Documentation Consultation` from step 1), and rewrite the runbook.
-   - **Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
+   - **Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Narrative`, `## Success Criteria` and `## Out of Scope` (word for word from the inputs when they carry them), `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
    - In both cases, carry over every end state and test that the inputs name, in their order. You may tighten them, but never weaken them.
 4. Split the work into tasks, each one a testable change, and group the tasks in build order:
    - Keep each group within the per-group plan caps that your Context names (`bkit.workflows.tasks`: tasks, and `TEST FIRST` tests in all).
@@ -77,7 +77,7 @@ tools:
 6. For each `CREATE` file, add one `NEW` row to `Reuse Inventory` that records the search you ran and why nothing existing fits.
 7. Run the supplied check command, at most 3 times in all. Route each run — first match wins:
    - **If** it exits 0 → stop.
-   - **If** it exits non-zero on the third run → stop, and leave the plan as it stands. The caller runs the same check and handles the problems that are left.
+   - **If** it exits non-zero on the third run → stop, and leave the plan as it stands.
    - **If** it exits non-zero → fix each problem its report lists, and run it again.
 
 **Output format:**
diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 3630fc778..83229744b 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -57,15 +57,14 @@ description: "Build Feature — Autonomous implementation (Antigravity)"
   - Route — first match wins:
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
     - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
-    - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`), then sub-step 2, then sub-step 5.
+    - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `testAttempt` as `TEST_ATTEMPT` and `sourceChanged` as `SOURCE_CHANGED` (null stays unset).
     2. Set `PAUSE_POINT` = `build.{from}`; hold `rerunFrom` as `RERUN_FROM`.
-    3. **If** `from` = `challenge` → restore the round's tasks:
-       - Run Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`).
-       - Run Step 11 sub-steps 2 and 5: the merge writes nothing, printing the round's open tasks.
-       - Hold `fixTasks` as `CHALLENGE_TASKS`.
+    3. **If** `from` = `challenge` → restore the tasks:
+       - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
+       - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
        - NEVER go on to Step 11 sub-step 6: the pause routes.
     4. Route on `status resume`:
        - **If** `questions` = 0 → rewrite using **Decision Pause** step 2's question form:
@@ -199,8 +198,9 @@ An unconfigured host keeps its wait mechanism.
      - Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, or a holistic gap, logged `Fixable: false`) → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - A group-gate failure is never an item: the loop question carries it.
    - **If** `PAUSE_QUESTION` = `CHALLENGE`:
-     - **If** `CHALLENGE_OVERFLOW` is set → the merge wrote nothing to the plan. Write one item per `Location` of each `CRITICAL`, `HIGH` or `MEDIUM` finding in the merged reports: `build-challenge-2.md`, plus `build-challenge-1.md` when the change is large.
-     - **Else** → write one item per task of `CHALLENGE_TASKS` whose block in the plan says `**Fixable:** false`, at any severity.
+     - **If** `CHALLENGE_OVERFLOW` is set → write one item per location in `CHALLENGE_OVERFLOW_LOCATIONS`.
+     - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. `Fix now` with no direction keeps the task as written.
+     - **Else** → write one item per task of `CHALLENGE_TASKS` whose block in the plan says `**Fixable:** false`.
      - Title each item with its task number, if any, then its `Location` in brackets.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
@@ -1078,7 +1078,7 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" counters max --point=build.challenge --file="{STATUS}" --workflow=build
    ```
 
-   Hold `value` as `CHALLENGE_MAX` → sub-step 2. A round over the limit never runs, because sub-step 5's `challenge merge --round` refuses it with exit 2, which goes to the **Failure Path**.
+   Hold `value` as `CHALLENGE_MAX` → sub-step 2. Sub-step 5's `challenge merge --round` refuses a round over the limit with exit 2 → **Failure Path**.
 
 2. Size the change. A change under 300 lines and 10 files, not counting `docs/plans/**`, is small:
    ```bash
@@ -1109,9 +1109,8 @@ This step checks the whole feature against the plan after the last group, and ag
    ```bash
    "{BKIT}" challenge merge --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md" --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}" --round={CHALLENGE_ROUND}
    ```
-   Exit 22 means a report is not in task-block form. Exit 23 means a finding names no test or exceeds the test caps.
-   Route:
-   - **If** exit 0 → hold `route` as `MERGE_ROUTE`, `fixTasks` as `CHALLENGE_TASKS` and `overflow` as `CHALLENGE_OVERFLOW` (empty when absent) → sub-step 6.
+   Each out-of-goal finding becomes an `out-of-goal` deferral row, never a task. Route:
+   - **If** exit 0 → hold `route` as `MERGE_ROUTE`, `fixTasks` as `CHALLENGE_TASKS`, `overflow` as `CHALLENGE_OVERFLOW`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS` (each empty when absent) → sub-step 6.
    - **If** `CHALLENGE_REFORMAT` is not held **and** either exit 22 **or** 23 → set `CHALLENGE_REFORMAT` = true, then re-run sub-steps 3-5 once with one line added to each Context:
      - **If** exit 22 → add `Your last report was not in task-block form: {printed reason}. Write every finding under ## Findings Log as a task block.`
      - **If** exit 23 → hold the printed `problems` and add `Your last findings failed the plan check: {problems}. Give every finding a TEST FIRST within the plan caps.`
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 19bda90c3..5df3ed572 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -58,15 +58,14 @@ description: "Build Feature — Autonomous implementation (Codex)"
   - Route — first match wins:
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
     - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
-    - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`), then sub-step 2, then sub-step 5.
+    - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `testAttempt` as `TEST_ATTEMPT` and `sourceChanged` as `SOURCE_CHANGED` (null stays unset).
     2. Set `PAUSE_POINT` = `build.{from}`; hold `rerunFrom` as `RERUN_FROM`.
-    3. **If** `from` = `challenge` → restore the round's tasks:
-       - Run Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`).
-       - Run Step 11 sub-steps 2 and 5: the merge writes nothing, printing the round's open tasks.
-       - Hold `fixTasks` as `CHALLENGE_TASKS`.
+    3. **If** `from` = `challenge` → restore the tasks:
+       - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
+       - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
        - NEVER go on to Step 11 sub-step 6: the pause routes.
     4. Route on `status resume`:
        - **If** `questions` = 0 → rewrite using **Decision Pause** step 2's question form:
@@ -200,8 +199,9 @@ An unconfigured host keeps its wait mechanism.
      - Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, or a holistic gap, logged `Fixable: false`) → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - A group-gate failure is never an item: the loop question carries it.
    - **If** `PAUSE_QUESTION` = `CHALLENGE`:
-     - **If** `CHALLENGE_OVERFLOW` is set → the merge wrote nothing to the plan. Write one item per `Location` of each `CRITICAL`, `HIGH` or `MEDIUM` finding in the merged reports: `build-challenge-2.md`, plus `build-challenge-1.md` when the change is large.
-     - **Else** → write one item per task of `CHALLENGE_TASKS` whose block in the plan says `**Fixable:** false`, at any severity.
+     - **If** `CHALLENGE_OVERFLOW` is set → write one item per location in `CHALLENGE_OVERFLOW_LOCATIONS`.
+     - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. `Fix now` with no direction keeps the task as written.
+     - **Else** → write one item per task of `CHALLENGE_TASKS` whose block in the plan says `**Fixable:** false`.
      - Title each item with its task number, if any, then its `Location` in brackets.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
@@ -1079,7 +1079,7 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" counters max --point=build.challenge --file="{STATUS}" --workflow=build
    ```
 
-   Hold `value` as `CHALLENGE_MAX` → sub-step 2. A round over the limit never runs, because sub-step 5's `challenge merge --round` refuses it with exit 2, which goes to the **Failure Path**.
+   Hold `value` as `CHALLENGE_MAX` → sub-step 2. Sub-step 5's `challenge merge --round` refuses a round over the limit with exit 2 → **Failure Path**.
 
 2. Size the change. A change under 300 lines and 10 files, not counting `docs/plans/**`, is small:
    ```bash
@@ -1110,9 +1110,8 @@ This step checks the whole feature against the plan after the last group, and ag
    ```bash
    "{BKIT}" challenge merge --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md" --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}" --round={CHALLENGE_ROUND}
    ```
-   Exit 22 means a report is not in task-block form. Exit 23 means a finding names no test or exceeds the test caps.
-   Route:
-   - **If** exit 0 → hold `route` as `MERGE_ROUTE`, `fixTasks` as `CHALLENGE_TASKS` and `overflow` as `CHALLENGE_OVERFLOW` (empty when absent) → sub-step 6.
+   Each out-of-goal finding becomes an `out-of-goal` deferral row, never a task. Route:
+   - **If** exit 0 → hold `route` as `MERGE_ROUTE`, `fixTasks` as `CHALLENGE_TASKS`, `overflow` as `CHALLENGE_OVERFLOW`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS` (each empty when absent) → sub-step 6.
    - **If** `CHALLENGE_REFORMAT` is not held **and** either exit 22 **or** 23 → set `CHALLENGE_REFORMAT` = true, then re-run sub-steps 3-5 once with one line added to each Context:
      - **If** exit 22 → add `Your last report was not in task-block form: {printed reason}. Write every finding under ## Findings Log as a task block.`
      - **If** exit 23 → hold the printed `problems` and add `Your last findings failed the plan check: {problems}. Give every finding a TEST FIRST within the plan caps.`
diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index e82e77f08..a0d7e982f 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -344,14 +344,14 @@ The task executor and gap remediator pass a supplied helper identity to the gene
 <!-- prettier-ignore -->
 | Agent | Scope |
 | --- | --- |
-| `bkit-build-plan-convert` | Write the plan's `Agent Execution Runbook` as groups of task blocks when `bkit tests plan-check` finds none, from whatever input arrives in `build-input-{RUN}.md` (session prompt, issue text, plan as it arrived) and the plan file. Keeps every section outside the runbook and every end state and test the inputs name, tightened and never weakened. Same scope: adds no work the issue or plan does not ask for, drops none. Group and task caps: the `bkit.workflows.tasks` values the workflow passes in Context. The plan's `Derived Test Matrix` keeps a `Task` column beside `Test description`, `Type` and `Target file`, each cell naming the one runbook task that lands that row's test. Names only files it opened; a symbol it did not find → the file alone. A `NEW` `Reuse Inventory` row per `CREATE` file. Never writes `TEST EXCEPTION` of its own and never authors a `bkit:anchor` block; copies each `TEST EXCEPTION` an input writes word for word (a request the owner confirms at the build's Decision Pause). Where the plan and the issue disagree, the plan wins. Runs the check command the orchestrator supplies, at most 3 times. No verdict header. |
+| `bkit-build-plan-convert` | Write the plan's `Agent Execution Runbook` as groups of task blocks when `bkit tests plan-check` finds none, from whatever input arrives in `build-input-{RUN}.md` (session prompt, issue text, plan as it arrived) and the plan file. Keeps every section outside the runbook; with no plan file it creates `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`, the last three copied word for word from the inputs when they carry them. Keeps every end state and test the inputs name, tightened and never weakened. Same scope: adds no work the issue or plan does not ask for, drops none. Group and task caps: the `bkit.workflows.tasks` values the workflow passes in Context. The plan's `Derived Test Matrix` keeps a `Task` column beside `Test description`, `Type` and `Target file`, each cell naming the one runbook task that lands that row's test. Names only files it opened; a symbol it did not find → the file alone. A `NEW` `Reuse Inventory` row per `CREATE` file. Never writes `TEST EXCEPTION` of its own and never authors a `bkit:anchor` block; copies each `TEST EXCEPTION` an input writes word for word (a request the owner confirms at the build's Decision Pause). Where the plan and the issue disagree, the plan wins. Runs the check command the orchestrator supplies, at most 3 times. No verdict header. |
 | `bkit-build-plan-current` | Judge whether changes landed on `origin/dev` since the plan's `bkit:anchor` `baseSha` leave its tasks executable. Runs `bkit tasks currency --plan= --base={BASE_SHA} --against=origin/dev` — the engine records each task's in-scope paths and symbols in the plan block and prints only the tasks whose path or symbol moved in `{BASE_SHA}...origin/dev`, each with its matched paths, needles and diff hunks — and reads those hunks only, no whole-range diff, no path outside a matched set. Same output shape as `bkit-build-challenge-*`: header count + one append-only findings section. `Executable` tasks are not findings and are not logged; `Reword` / `Broken` are, and `Affected` = their count. PASS = no affected task; CONCERNS = any `Reword`; FAIL = any `Broken`. All three are advisory — build proceeds on every verdict and `@bkit-build-plan-tasks` reads the findings as its currency input. Judges the plan against the codebase — the design doc is not an input and a superseded design is not a finding. Commit distance and elapsed time never carry the verdict. Does not revise the plan: remediation is a `/bkit-plan` re-run, never `bkit-plan-update` from build. |
 | `bkit-build-install-skills` | Identify and install relevant skills via `npx skills find`/`add`: quality-hurdle the source (official publisher, or 1000+ installs / 100+ stars), install one named skill per gap, report provenance. |
 | `bkit-build-plan-tests` | Write one task group's planned tests — every `TEST FIRST` test of the task blocks in the brief `bkit context brief --group --tests-only --file` writes, which leaves out the tests the group's red rows already proved. Each test fails on the behaviour its `fails on` text names, is lint-clean, and never names a test the task's `TEST EXCEPTION` names; no stub and no source code (`steps finish --step=build-plan-tests --plan` refuses a diff touching any other file, exit 15). Flat log `build-plan-tests-{GROUP}-log.md`: ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists; `bkit tests red` records the test `passed-accepted`), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tests left; the workflow re-runs the tests half once with a fresh brief. Re-invoked with a red report → rewrites only the tests it lists as `vacuous`, `missing`, `no-report` or `lint`. Never runs `bkit tests red` itself; the orchestrator runs it once per group after the step. |
 | `bkit-build-plan-tasks` | Execute one task group — the task blocks in the brief `bkit context brief --next` writes; earlier tasks in the brief are context only; the brief's `Deviations` section, when present, is the owner's run instruction, applied to the tasks it names. An existing log is kept and its `Verdict` reset to `PENDING`. Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tasks neither `DONE` nor `BLOCKED` → stop after the current task's log line; the workflow re-runs the group once with a fresh brief, not as a failed attempt. The group's `TEST FIRST` tests are already on disk, written by `bkit-build-plan-tests` and recorded red by the engine before this step: makes them pass and never edits, renames, moves or deletes a planned test or a `TEST EXCEPTION` field (`steps finish` refuses the step when a planned test case differs from its baseline, exit 11); the engine assigns a refused rewrite to a takeover task, whether its owner is done or open; a test recorded `passed-accepted` → `DONE — TASK {N}: already landed` when `DONE WHEN` already holds with no task code written; never undoes code to force a red (`.bkit/workflows.md` § Test-first). Honours the brief's `Reuse Inventory` rows and `Architecture` entries at the only point the decision can still be quietly discarded — `EXTEND` row modifies named artifact, never a parallel file; rows or entries the brief left out (8 KB work cap) → reads the plan section it names; reusable artifact found mid-build folds in, never forks; reads each task's `DONE WHEN` field as the completion criterion to satisfy; modify source; write stub artifact first then incremental `Task Log` entries — one `DONE — TASK {N}:` or `BLOCKED — TASK {N}:` line per task at line start, which the next brief reads to skip finished tasks. Reads `build-plan-current.md` when present: findings are fact, plan is intent — `Reword` tasks build at the paths the report names as current, `Broken` tasks whose work already landed log `DONE — TASK {N}: already landed`, the rest build the intent against current code. Never edits the plan file; tasks absent from the findings follow plan wording verbatim. Does not tick plan checkboxes (verify owns that). Does not write `docs/deferrals.jsonl` — a blocked task is a `BLOCKED` log line for verify to catch, not a deferral. |
 | `bkit-build-plan-verify` | Verify implementation vs plan; writes Plan Verification log. `Group` mode judges one group's briefs against the group diff (changes since the group's start commit); `Holistic` mode runs after the last group, and again after later groups, across every group, plus integration; it runs no tests (the workflow's holistic gate does) and logs each integration gap as an `INTEGRATION:` gap line ending `— Fixable: true`, or `— Fixable: false` only when closing it needs a choice the plan does not make. Ticks are the engine's: the header's `Tasks` line names the task numbers the codebase satisfies and `bkit tasks tick --green=` writes the `[x]`; the prompt edits no plan and never ticks a box. `bkit tests green` prints `verdict` and a `fixable` per gap, so the prompt holds no kind→`Fixable` table and no verdict mapping. Its reads decide only a `null` gap: `delete-still-referenced` → each hit read, a different thing with the same name → no gap, else `Fixable: true`; each `Updated tests` entry → the test's diff since its `base` read: only added expectations → no gap, a removed or loosened expectation → a `Fixable: false` gap; `Unproven` tests → `Notes`, no gap, because the owner answers them once at the build's end. Each gap is appended as the report's `logLine` with the decided `Fixable` in place of `null`; every other gap keeps its printed `fixable`; header `Failures` = unresolved gap count and `Fixable` = `true` when any is (build → fixable-only remediate, then Decision Pause); a test a task's `TEST EXCEPTION` field names is no gap; `Already landed` tests → `Notes` — a `BLOCKED` log line or a deferral row never discharges a task, so unfinished work routes to `@bkit-build-plan-gaps-remediate` in-loop instead of surfacing at ship. Missing `DONE WHEN` on any task → FAIL (template structure broken; remediation cannot recover). |
 | `bkit-build-plan-gaps-remediate` | Fix specific gaps from the group's latest verify log + group gate log failures, or, with Context `Mode: Holistic`, the holistic verify report's gap lines (reading the plan task blocks they name) + holistic gate log failures (the tests of the groups so far); a Context `Group gate` or `Holistic gate` command is re-run after each fix until exit 0 — each newly exposed failure is a gap of the same round, other tests built on the same failing assumption are swept first — and logged `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0`, which `PASS` needs; reads the group's briefs for its task blocks; Standard / Pivot / Final escalation, Pivot and Final applied only to the gaps of the Context's `Repeat tests`. Context `Scope: fixable only` → `— Fixable: false` gaps out of scope. Header `Fixed` = `DONE — Gap` lines this attempt (0 → build Decision Pause). A supplied decision record → the owner's `Decision:` words steer the round. No strategy records a red by undoing or swapping out code, or rewrites a planned test case (`steps finish` exit 11 names the case); other tests in the same file are its to change; a refusal assigns the rewrite to a takeover task and its engine problem tells the agent to restore the recorded lines; never touches a `TEST EXCEPTION` field (`.bkit/workflows.md` § Test-first). |
-| `bkit-build-challenge-1` | Adversarial review of the run's diff — bug-hunting lens; effort slot 1 (`xhigh`). Parallel with `-2`. Writes each finding as one task block — `Severity`, `Class` (`mechanical\|architectural`), `Fixable`, `Location`, `DONE WHEN`, `TEST FIRST` within the per-task `bkit.workflows.tasks` caps the workflow passes in Context — that `bkit challenge merge` appends to the plan as a new last group. Reads each `TEST FIRST` test's logic against the code the diff leaves: it must fail there, or `tests red` refuses it as `passed` and the fix task blocks; a finding an existing plan task or test already covers gets no block. Never references sibling output (circular reasoning guard). |
+| `bkit-build-challenge-1` | Adversarial review of the run's diff — bug-hunting lens; effort slot 1 (`xhigh`). Parallel with `-2`. Writes each finding as one task block — `Severity`, `Class` (`mechanical\|architectural`), `Fixable`, `Location`, `Goal` (`in` or `out`, judged against the plan's `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`), `DONE WHEN`, `TEST FIRST` within the per-task `bkit.workflows.tasks` caps the workflow passes in Context — that `bkit challenge merge` appends to the plan as a new last group. Reads each `TEST FIRST` test's logic against the code the diff leaves: it must fail there, or `tests red` refuses it as `passed` and the fix task blocks; a finding an existing plan task or test already covers gets no block. Never references sibling output (circular reasoning guard). |
 | `bkit-build-challenge-2` | Same as `-1` — security lens; effort slot 2 (`xhigh` on Claude / opus — depth-sensitive; Grok on Cursor — first-party depth, same native pool as `-1`). |
 
 > **Cross-phase reuse:** Build Steps 13-14 invoke `bkit-debug-failure-diagnose` / `bkit-debug-failure-remediate` (in-build test failures). See the Debug Phase entries.
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 059e5d13b..7c078de4f 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -995,7 +995,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `bkit tasks tick --plan= --group= --tasks="<numbers>" --green=<tests-green artifact>` writes the `[x]` — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report --no-packing` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question when `ask` is true in a session, else Failure Path). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause when `ask` is true in a session, else Failure Path. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
 | 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` (only if Step 8 CONCERNS, group gate FAIL, or the fixable-only attempt) | The verify header's `Loosened` line (`VERIFY_LOOSENED`) not `none` → no fixer this round: `@bkit-build-plan-tests` restores each named test (removed or loosened expectations back as at `base`, additions kept, a `WROTE` log line), `steps finish --step=build-plan-tests` commits it, `tests red --group` records it again, Step 8 re-runs. Else attempt-numbered: `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; reads the group's briefs for its task blocks. Group gate FAIL → Context hands the agent the group gate command (`tests run`, log `{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log`): it re-runs it after each fix until exit 0, treats each newly exposed failure as a gap of the same round, sweeps for other tests built on the same failing assumption, and logs `DONE — Group gate: exit 0` (or `BLOCKED — Group gate`); `PASS` needs that line. Prompt-enforced only: Step 8's re-run is the check. Stub-first artifact + flat append-only log (`DONE —` per gap fixed; `BLOCKED —` per blocked gap, appended via `Bash echo >>`); reads glob of own prior attempts to skip already-fixed gaps. Header `Fixed` = gaps with `DONE` this attempt. Resumed into this step (a `retry` decision) → the group's last verify round is read back first: `VERIFY_ATTEMPT` (`counters derive --position=current`), `VERIFY_VERDICT` and the group gate's verdict (`status route`), the gate counted SKIPPED when that round wrote no gate log. No progress — `bkit branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code` exit 1 (nothing changed outside `docs/plans`, `docs/*.jsonl`, `.bkit/*.jsonl`: only logs and ledgers), or `Fixed` = 0 → § Decision Pause; verify never re-runs on unchanged code. Else re-run Step 8 (its next row is the next `VERIFY_ATTEMPT`). No progress after a red gate → the loop question with the base-check verdict, not a bare stop. Over `build.verify.maxAttempts` → Failure Path. |
 | 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers per group on the header's `Tasks` line and the workflow ticks them — one `bkit tasks tick --plan= --group= --tasks="<numbers>"` call per task group; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`) when `ask` is true in a session, else Failure Path; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, strategy from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). |
-| 11 — Build Challenge | `@bkit-build-challenge-2`, plus `@bkit-build-challenge-1` on a large change (parallel) | At most `build.challenge.maxAttempts` rounds (`CHALLENGE_MAX`, `counters max --point=build.challenge`; `challenge merge --round` refuses a round over it, exit 2 → Failure Path): `CHALLENGE_DONE` (`bkit status resume` `challengeDone`, the last round already merged) → Step 12 without reviewing again. `bkit challenge gate` fetches `origin dev` (offline → the last fetch, logged), then sizes the diff from the feature's start commit, on every pass (`docs/plans/**` excluded): under 300 lines and 10 files is small → the security reviewer (`-2`) runs alone and the finish and merge drop challenge-1's artifact and report; else both run. Each reviewer reads the same `tmp/bkit-diff-{FID}.md`, written just before (§ Diff per reader); on `partial diff coverage` challenge-2 runs a targeted `git diff` on each omitted file touching a security-relevant path. Reviewers read the plan and the diff only. Each writes every finding as one task block under `Findings Log` (`build-challenge-1.md`, `build-challenge-2.md`): severity, class, `Fixable`, `Location`, `DONE WHEN`, and a `TEST FIRST` for every finding. `bkit challenge merge --plan={FID}-plan.md` then appends the `CRITICAL\|HIGH\|MEDIUM` findings to the plan as task blocks stamped `**Round:** N`, in new last groups of <= `bkit.workflows.tasks.maxPerGroup` tasks, plus one `Derived Test Matrix` row per appended task's test when the plan carries the table; a finding at the `Location` and severity of an earlier challenge task that is still open reopens that task instead (its `**Round:**` line gains the round, e.g. `1, 2`; listed in `reopened` and `fixTasks`), one already done in an earlier round gets a new task; writes each `LOW` one as a `docs/deferrals.jsonl` row (`reason` `low-severity`), drops findings a `build-decision-*.md` item accepted, and prints the route: `none` → Step 12; `fix` (every task fixable, in any round) → Step 7, whose brief takes the first new group, `CHALLENGE_ROUND` + 1 before the last round, `CHALLENGE_DONE` = true in it; `pause` (a `**Fixable:** false` task, or more findings than one merge takes, which writes nothing) → § Decision Pause. A re-run on the same reports appends nothing. Exit 22 (a report not in task-block form) or exit 23 (the findings fail `plan-check`: a missing `TEST FIRST`, a test cap passed; `problems` printed) → reviewers re-run once with the reason in their Context, then Failure Path. Resumed into an open challenge Decision Pause → the limit read (`CHALLENGE_MAX`) and sub-steps 2 and 5 run again (the merge finds its tasks in the plan, writes nothing and prints the round's open tasks as `fixTasks`) → back to the pause's question. The challenge row carries the `round` it ran as (`--field=round=`); `bkit status resume` reads it back as `challengeRound` — one more once a challenge's merge wrote tasks (its next row is `build-plan-tasks` or `build-decision`, not `build-run-tests`), at most `CHALLENGE_MAX`; `challengeDone` = true once a last-round challenge row has a route row after it. |
+| 11 — Build Challenge | `@bkit-build-challenge-2`, plus `@bkit-build-challenge-1` on a large change (parallel) | At most `build.challenge.maxAttempts` rounds (`CHALLENGE_MAX`, `counters max --point=build.challenge`; `challenge merge --round` refuses a round over it, exit 2 → Failure Path): `CHALLENGE_DONE` (`bkit status resume` `challengeDone`, the last round already merged) → Step 12 without reviewing again. `bkit challenge gate` fetches `origin dev` (offline → the last fetch, logged), then sizes the diff from the feature's start commit, on every pass (`docs/plans/**` excluded): under 300 lines and 10 files is small → the security reviewer (`-2`) runs alone and the finish and merge drop challenge-1's artifact and report; else both run. Each reviewer reads the same `tmp/bkit-diff-{FID}.md`, written just before (§ Diff per reader); on `partial diff coverage` challenge-2 runs a targeted `git diff` on each omitted file touching a security-relevant path. Reviewers read the plan and the diff only. Each writes every finding as one task block under `Findings Log` (`build-challenge-1.md`, `build-challenge-2.md`): severity, class, `Fixable`, `Location`, the `Goal` mark (`in`, `out`, or `unnamed-attacker` from the security reviewer), `DONE WHEN`, and a `TEST FIRST` for every finding. `bkit challenge merge --plan={FID}-plan.md` then appends the in-goal `CRITICAL\|HIGH\|MEDIUM` findings to the plan as task blocks stamped `**Round:** N`, in new last groups of <= `bkit.workflows.tasks.maxPerGroup` tasks, plus one `Derived Test Matrix` row per appended task's test when the plan carries the table; a finding at the `Location` and severity of an earlier challenge task that is still open reopens that task instead (its `**Round:**` line gains the round, e.g. `1, 2`; listed in `reopened` and `fixTasks`), one already done in an earlier round gets a new task; writes each `LOW` one as a `docs/deferrals.jsonl` row (`reason` `low-severity`), writes each out-of-goal finding (`out`, or `unnamed-attacker` below `HIGH`) as a deferral row with `reason` `out-of-goal` and never a task (the build summary lists them), drops findings a `build-decision-*.md` item accepted, and prints the route: `none` → Step 12; `fix` (every task fixable, in any round) → Step 7, whose brief takes the first new group, `CHALLENGE_ROUND` + 1 before the last round, `CHALLENGE_DONE` = true in it; `pause` (a `**Fixable:** false` task, an in-goal count that did not fall from round 1 to round 2 (`trend` `stuck` or `worse`, held as `CHALLENGE_TREND` with `CHALLENGE_IN_GOAL_COUNTS`; the Decision Pause asks about each task of `CHALLENGE_TASKS`), or more findings than one merge takes, which writes nothing and lists the in-goal locations as `CHALLENGE_OVERFLOW_LOCATIONS`) → § Decision Pause. A re-run on the same reports appends nothing. Exit 22 (a report not in task-block form) or exit 23 (the findings fail `plan-check`: a missing `TEST FIRST`, a test cap passed; `problems` printed) → reviewers re-run once with the reason in their Context, then Failure Path. Resumed into an open challenge Decision Pause → the limit read (`CHALLENGE_MAX`) and sub-steps 2 and 5 run again (the merge finds its tasks in the plan, writes nothing and prints the round's open tasks as `fixTasks`) → back to the pause's question. The challenge row carries the `round` it ran as (`--field=round=`); `bkit status resume` reads it back as `challengeRound` — one more once a challenge's merge wrote tasks (its next row is `build-plan-tasks` or `build-decision`, not `build-run-tests`), at most `CHALLENGE_MAX`; `challengeDone` = true once a last-round challenge row has a route row after it. |
 | 12 — Run Tests | — | `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration`, `static-unit` (§ Local gate scripts) — and saves the full output to `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log`; `--artifact` writes a copy clamped with `debug-evidence` to `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, which rides the step's commit (row `artifacts` + `clamped`), so the log survives the worktree. `.md`, not `.log`: `*.log` is gitignored. Exit 3 (no gate declared) / 4 (gate could not run, 126 / 127) → Failure Path, never a FAIL verdict. Pre-PR: no E2E (CI covers it on the resulting PR). Build does not run the live tier — the @live boundary needs a deployed URL, so it is validated post-merge by the push-only `bkit-tests-live` CI canary and reproduced on demand via `/bkit-debug`; build gates on local tiers only and records no `testsLiveSkipped` (out of build's scope by design, not skipped). A repo gating unit branch-coverage puts `test:coverage:unit` in `bkit:lane:unit`, so this gate and the CI unit lane run the same `package.json` script (one source for the threshold) and a coverage regression fails in the worktree here instead of only on the PR. `TEST_VERDICT` = PASS → Step 15. FAIL with a round left under `build.tests.maxAttempts` → `counters progress --check=build-run-tests --fix=build-failure-remediate`: `trend` `stuck` or `worse` → § Decision Pause (`TESTS_LOOP`: Stop / Try again), else Step 13 without asking; none left → § Decision Pause (`TESTS_LOOP`) when `ask` is true in a session, else Failure Path. |
 | 13 — Failure Diagnose | `@bkit-debug-failure-diagnose` (only if Step 12 FAIL) | Gets `Strategy` and, when any test failed in an earlier round too, `Repeat tests` (`status route` `nextStrategy` / `repeatTests`), as Steps 9 and 10's fix rounds do. Reads the committed Step 12 test log `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`. Writes `build-failure-diagnose-{TEST_ATTEMPT}.md`. Resumed into Steps 13-14 → `TEST_ATTEMPT` is read back (`counters derive --step=build-run-tests --position=current`). |
 | 14 — Failure Remediate | `@bkit-debug-failure-remediate` (only if Step 12 FAIL) | Gets the diagnosis's `Strategy` in its Context (`status route --step=build-failure-diagnose` `strategy`). Writes `build-failure-remediate-{TEST_ATTEMPT}-log.md`. Stub-first artifact + flat append-only log (`DONE —` per fix step; `BLOCKED —` per blocked step, appended via `Bash echo >>`). No skip-done — each attempt is diagnosis-driven and may pick a different strategy. Re-run Step 12 (its next row is the next `TEST_ATTEMPT`). |
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index a2e956b3e..ba975d609 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -3,12 +3,15 @@
 
 import { execFileSync } from "node:child_process";
 import * as fs from "node:fs";
+import * as os from "node:os";
 import * as path from "node:path";
 
 import { beforeAll, describe, expect, it } from "vitest";
 
 import { callWords, stepSections } from "../../checks/status-holes";
 import { COMMANDS } from "../../commands/registry";
+import { parseFindings } from "../../commands/workflow/challenge";
+import { BRIEF_SECTIONS } from "../../commands/workflow/context";
 import { WORKFLOW_STEPS } from "../../commands/workflow/step-table";
 import { applyCodexSkill } from "../../install/modules/codex";
 import { applyAntigravitySkill, applyOpencodeCommand, applyT1, applyT2 } from "../../render/hosts";
@@ -1030,6 +1033,52 @@ describe("build", () => {
     expect(step11).toContain("Change sized (`challenge gate`)");
   });
 
+  it("build challenge holds the merge's trend and overflow locations for the Decision Pause", () => {
+    const step11 = section(build, /Step 11 — Build Challenge/);
+    const route = step11.split("\n").find((l) => l.includes("hold `route` as `MERGE_ROUTE`"));
+    expect(route, "the exit 0 route line").toBeDefined();
+    for (const [field, name] of [
+      ["trend", "CHALLENGE_TREND"],
+      ["inGoalCounts", "CHALLENGE_IN_GOAL_COUNTS"],
+      ["overflowLocations", "CHALLENGE_OVERFLOW_LOCATIONS"],
+    ] as const)
+      expect(step11, `${field} held as ${name}`).toMatch(
+        new RegExp(`\`${field}\`[^\\n]*\`${name}\``),
+      );
+    expect(step11).toContain("out-of-goal");
+    // The resume path re-runs sub-steps 2 and 5, so it holds the same three values.
+    const resume = bulletBlock(build, "Resume");
+    for (const name of [
+      "CHALLENGE_TASKS",
+      "CHALLENGE_TREND",
+      "CHALLENGE_IN_GOAL_COUNTS",
+      "CHALLENGE_OVERFLOW_LOCATIONS",
+    ])
+      expect(resume, `resume path holds ${name}`).toContain(`\`${name}\``);
+    expect(resume.indexOf("`CHALLENGE_TREND`")).toBeLessThan(resume.indexOf("`questions` = 0"));
+  });
+
+  it("the challenge Decision Pause asks about each task on a stuck or worse trend", () => {
+    const pause = section(build, /Decision Pause/);
+    const start = pause.indexOf("- **If** `PAUSE_QUESTION` = `CHALLENGE`");
+    const end = pause.indexOf("- **If** `PAUSE_QUESTION` = `TESTS_LOOP`");
+    expect(start, "the CHALLENGE items block").toBeGreaterThanOrEqual(0);
+    expect(end).toBeGreaterThan(start);
+    const items = pause.slice(start, end);
+    expect(items, "overflow items come from the held locations").toContain(
+      "`CHALLENGE_OVERFLOW_LOCATIONS`",
+    );
+    const trendRule =
+      /`CHALLENGE_TREND`[^\n]*`stuck`[^\n]*`worse`|`CHALLENGE_TREND`[^\n]*`worse`[^\n]*`stuck`/.exec(
+        items,
+      );
+    expect(trendRule, "a rule keyed on a stuck or worse CHALLENGE_TREND").not.toBeNull();
+    const rule = items.slice(trendRule!.index);
+    expect(rule).toContain("`CHALLENGE_TASKS`");
+    expect(rule).toContain("`CHALLENGE_IN_GOAL_COUNTS`");
+    expect(rule).toMatch(/one item per task/);
+  });
+
   it("Branch Sync merges docs and finishes as its own step", () => {
     const step3 = section(build, /Step 3 — Branch Sync/);
     expect(step3).toContain('"{BKIT}" branches sync --merge-docs');
@@ -3335,3 +3384,83 @@ describe("rendered workflow header ceiling", () => {
     expect(callRenderedWorkflowHeader(oversized).length).toBeGreaterThanOrEqual(20_001);
   });
 });
+
+describe("challenge reviewer prompts", () => {
+  const prompt = (name: string) =>
+    fs.readFileSync(path.join(REPO_ROOT, ".bkit", "core", "prompts", `${name}.md`), "utf-8");
+
+  /** The Output format task block with each placeholder filled the way a reviewer would. */
+  const filledBlock = (text: string, file: string): string => {
+    const format = text.slice(text.indexOf("**Output format:**"));
+    const block = /<!-- bkit:task \{N\} start -->[\s\S]*?<!-- bkit:task \{N\} end -->/.exec(
+      format,
+    )![0];
+    return block
+      .replace(/`\{file\}:\{line\}`/g, `\`${file}:1\``)
+      .replace(/\{([^{}|]+(?:\|[^{}|]+)+)\}/g, (_m, options: string) => options.split("|").pop()!)
+      .replace(/\{N\}/g, "1")
+      .replace(/\{[^{}]+\}/g, "fixed text");
+  };
+
+  it("each challenge prompt's Output format task block parses with a Goal mark", () => {
+    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "challenge-goal-"));
+    try {
+      fs.writeFileSync(path.join(dir, "target.ts"), "export const x = 1;\n");
+      for (const [name, lastGoal] of [
+        ["bkit-build-challenge-1", "out"],
+        ["bkit-build-challenge-2", "unnamed-attacker"],
+      ] as const) {
+        const text = prompt(name);
+        expect(text, `${name} lists the Goal options`).toMatch(/\*\*Goal:\*\* \{[^{}]*\}/);
+        const report = [
+          "Verdict: CONCERNS",
+          "Failures: 0",
+          "",
+          "<!-- verdict:end -->",
+          "",
+          "# Build Challenge",
+          "",
+          "## Findings Log",
+          "",
+          filledBlock(text, "target.ts"),
+          "",
+        ].join("\n");
+        const findings = parseFindings(report, name, dir);
+        expect(findings, name).toHaveLength(1);
+        expect(findings[0]!.severity).toBe("LOW");
+        expect(findings[0]!.goal, `${name} goal`).toBe(lastGoal);
+      }
+    } finally {
+      fs.rmSync(dir, { recursive: true, force: true });
+    }
+  });
+
+  it("the security challenge prompt still checks the rest of the OWASP Top 10", () => {
+    const text = prompt("bkit-build-challenge-2");
+    const start = text.search(/^6\. Explore each security vector/m);
+    expect(start, "Process step 6 exists").toBeGreaterThanOrEqual(0);
+    const step6 = /^6\. Explore each security vector[\s\S]*?(?=^7\. )/m.exec(text)?.[0];
+    expect(step6).toContain("The rest of the OWASP Top 10.");
+  });
+});
+
+describe("plan conversion goal sections", () => {
+  it("plan conversion creates every goal section the challenge reviewers judge against", () => {
+    expect(BRIEF_SECTIONS).toEqual([
+      "Context & Goals",
+      "Narrative",
+      "Success Criteria",
+      "Out of Scope",
+    ]);
+    const text = fs.readFileSync(
+      path.join(REPO_ROOT, ".bkit", "core", "prompts", "bkit-build-plan-convert.md"),
+      "utf-8",
+    );
+    const start = text.indexOf("3. Set up the plan file:");
+    const end = text.indexOf("\n4. ", start);
+    expect(start, "Process step 3").toBeGreaterThanOrEqual(0);
+    const step3 = text.slice(start, end);
+    for (const name of BRIEF_SECTIONS)
+      expect(step3, `step 3 names ## ${name}`).toContain(`## ${name}`);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/context.ts b/.bkit/core/engine/commands/workflow/context.ts
index 7c7e96659..46e79196e 100644
--- a/.bkit/core/engine/commands/workflow/context.ts
+++ b/.bkit/core/engine/commands/workflow/context.ts
@@ -1042,7 +1042,7 @@ export function writeDiffArtifact(
 export const BRIEF_WORK_WARN_BYTES = 8 * 1024;
 
 /** The plan sections a brief carries as its why and what, by heading text. */
-const BRIEF_SECTIONS = ["Context & Goals", "Narrative", "Success Criteria", "Out of Scope"];
+export const BRIEF_SECTIONS = ["Context & Goals", "Narrative", "Success Criteria", "Out of Scope"];
 
 /** The plan-execute logs whose `DONE — TASK N` lines mark a task done. */
 // `build-plan-execute-*` is the log's name from before the step rename: a run in flight
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index fcce3a271..efeec4dbd 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -53,15 +53,14 @@ description: "Build Feature — Autonomous implementation"
   - Route — first match wins:
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
     - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
-    - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`), then sub-step 2, then sub-step 5.
+    - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `testAttempt` as `TEST_ATTEMPT` and `sourceChanged` as `SOURCE_CHANGED` (null stays unset).
     2. Set `PAUSE_POINT` = `build.{from}`; hold `rerunFrom` as `RERUN_FROM`.
-    3. **If** `from` = `challenge` → restore the round's tasks:
-       - Run Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`).
-       - Run Step 11 sub-steps 2 and 5: the merge writes nothing, printing the round's open tasks.
-       - Hold `fixTasks` as `CHALLENGE_TASKS`.
+    3. **If** `from` = `challenge` → restore the tasks:
+       - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
+       - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
        - NEVER go on to Step 11 sub-step 6: the pause routes.
     4. Route on `status resume`:
        - **If** `questions` = 0 → rewrite using **Decision Pause** step 2's question form:
@@ -188,8 +187,9 @@ An unconfigured host keeps its wait mechanism.
      - Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, or a holistic gap, logged `Fixable: false`) → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - A group-gate failure is never an item: the loop question carries it.
    - **If** `PAUSE_QUESTION` = `CHALLENGE`:
-     - **If** `CHALLENGE_OVERFLOW` is set → the merge wrote nothing to the plan. Write one item per `Location` of each `CRITICAL`, `HIGH` or `MEDIUM` finding in the merged reports: `build-challenge-2.md`, plus `build-challenge-1.md` when the change is large.
-     - **Else** → write one item per task of `CHALLENGE_TASKS` whose block in the plan says `**Fixable:** false`, at any severity.
+     - **If** `CHALLENGE_OVERFLOW` is set → write one item per location in `CHALLENGE_OVERFLOW_LOCATIONS`.
+     - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. `Fix now` with no direction keeps the task as written.
+     - **Else** → write one item per task of `CHALLENGE_TASKS` whose block in the plan says `**Fixable:** false`.
      - Title each item with its task number, if any, then its `Location` in brackets.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
@@ -1032,7 +1032,7 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" counters max --point=build.challenge --file="{STATUS}" --workflow=build
    ```
 
-   Hold `value` as `CHALLENGE_MAX` → sub-step 2. A round over the limit never runs, because sub-step 5's `challenge merge --round` refuses it with exit 2, which goes to the **Failure Path**.
+   Hold `value` as `CHALLENGE_MAX` → sub-step 2. Sub-step 5's `challenge merge --round` refuses a round over the limit with exit 2 → **Failure Path**.
 
 2. Size the change. A change under 300 lines and 10 files, not counting `docs/plans/**`, is small:
    ```bash
@@ -1063,9 +1063,8 @@ This step checks the whole feature against the plan after the last group, and ag
    ```bash
    "{BKIT}" challenge merge --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md" --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}" --round={CHALLENGE_ROUND}
    ```
-   Exit 22 means a report is not in task-block form. Exit 23 means a finding names no test or exceeds the test caps.
-   Route:
-   - **If** exit 0 → hold `route` as `MERGE_ROUTE`, `fixTasks` as `CHALLENGE_TASKS` and `overflow` as `CHALLENGE_OVERFLOW` (empty when absent) → sub-step 6.
+   Each out-of-goal finding becomes an `out-of-goal` deferral row, never a task. Route:
+   - **If** exit 0 → hold `route` as `MERGE_ROUTE`, `fixTasks` as `CHALLENGE_TASKS`, `overflow` as `CHALLENGE_OVERFLOW`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS` (each empty when absent) → sub-step 6.
    - **If** `CHALLENGE_REFORMAT` is not held **and** either exit 22 **or** 23 → set `CHALLENGE_REFORMAT` = true, then re-run sub-steps 3-5 once with one line added to each Context:
      - **If** exit 22 → add `Your last report was not in task-block form: {printed reason}. Write every finding under ## Findings Log as a task block.`
      - **If** exit 23 → hold the printed `problems` and add `Your last findings failed the plan check: {problems}. Give every finding a TEST FIRST within the plan caps.`
diff --git a/.bkit/core/prompts/bkit-build-challenge-1.md b/.bkit/core/prompts/bkit-build-challenge-1.md
index 8d89c92b3..03cc24267 100644
--- a/.bkit/core/prompts/bkit-build-challenge-1.md
+++ b/.bkit/core/prompts/bkit-build-challenge-1.md
@@ -64,10 +64,10 @@ autoCompactWindow: 300000
      - Record `partial diff coverage` in the verdict.
      - Limit the findings to the content the diff shows.
 6. Explore each bug and edge-case vector below, favouring depth over breadth:
-   - Null and undefined values: missing guards, gaps in optional chaining, and default values that drift.
-   - Off-by-one errors and boundaries: array indexing, range queries, pagination, and `slice` / `splice` limits.
+   - Null and undefined values: missing guards, optional-chaining gaps and drifting defaults.
+   - Off-by-one errors and boundaries: range queries, pagination, and `slice` / `splice` limits.
    - Error paths: unhandled exceptions, missing error boundaries, silent failures, swallowed rejections, retry storms and timeout gaps. A `catch` that only logs around an irreversible side effect (delete, charge, send, deploy) and carries on is a finding, because that code must fail closed.
-   - Edge cases: empty states, large payloads, Unicode, time zones, zero-length arrays, `NaN` and negative numbers.
+   - Edge cases: empty states, large payloads, Unicode, time zones, `NaN` and negative numbers.
    - Data integrity: races, concurrent mutations, missing constraints, orphaned records, gaps in transactions, and guards or filters relaxed with no compensating limit, which opens a rate, quota or cost-amplification vector.
    - **Static gate:** Do not report a formatting, lint or type-checking problem that the project's static gate checks, but still report one the gate cannot see, such as a type escape or lint suppression that hides a real bug, a change to the gate's own configuration, or a class of problem the project's gate has no check for.
 7. Write one task block per finding under `Findings Log`, in the Output format shape:
@@ -77,13 +77,15 @@ autoCompactWindow: 300000
      - `class` (`mechanical|architectural`).
      - `fixable` (`true|false`).
      - `location` (`file:line`).
+     - `goal`: `in` or `out`, judged against the plan's `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`.
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
+   - A crash or data loss that can happen by accident is always `in`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
    - Number the tasks from 1, worst `severity` first.
-   - `class: mechanical` = a surgical edit with no redesign, such as a missing predicate, join or null guard, a missing column in a test fixture, a test that silently does nothing, a wrong import, a missing re-export, a naming mismatch, or a test client to swap → `fixable: true`.
+   - `class: mechanical` = a surgical edit with no redesign, such as a missing predicate, join or null guard, a missing column in a test fixture, a test that silently does nothing, or a test client to swap → `fixable: true`.
    - `class: architectural` = a redesign, such as a wrong layer or abstraction, an expansion of scope, a multi-step write that is not atomic, a broken design principle, or work that needs the plan or design redone → `fixable: false`. Its `done when` names why no agent can settle it and the decision the owner must make.
 8. Cross-reference each finding against the relevant docs that `.agents/docs.md` lists.
 9. Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each `CRITICAL` task block under `## Findings Log`.
@@ -106,12 +108,12 @@ Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integri
 
 ## Findings Log
 
-[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below. Each block has one or more `TEST FIRST` sub-bullets, within the per-task plan caps that your Context names (tests, test files). **Else** → `None`. Empty in the stub, and filled by appending with a Bash heredoc `>>` as the work goes.]
+[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below, with `TEST FIRST` sub-bullets within your Context's plan caps. **Else** → `None`. Empty in the stub; append with Bash `echo >>`.]
 
 <!-- bkit:task {N} start -->
 
 - [ ] **TASK {N}:** {title}
-      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}`
+      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out}
   - **DONE WHEN:** {end state}
   - **TEST FIRST:**
     - `{test file}` `{test name}` fails on {what goes wrong}
diff --git a/.bkit/core/prompts/bkit-build-challenge-2.md b/.bkit/core/prompts/bkit-build-challenge-2.md
index cbd38c240..a15970721 100644
--- a/.bkit/core/prompts/bkit-build-challenge-2.md
+++ b/.bkit/core/prompts/bkit-build-challenge-2.md
@@ -63,16 +63,16 @@ autoCompactWindow: 300000
 5. Read the supplied diff in full.
    - **If** its first line says `partial diff coverage`:
      - Record `partial diff coverage` in the verdict.
-     - Its second line lists the files not shown whole. For each one whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it too.
-     - Keep every other file out of scope.
+     - Its second line lists the files not shown whole. For each whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it too.
+     - Skip every other file.
 6. Explore each security vector below on every modified surface, as an attacker would:
-   - Authentication and authorisation: missing checks, gaps in roles or permissions, session and token handling, and privilege escalation.
+   - Authentication and authorisation: missing checks, role or permission gaps, session and token handling, and privilege escalation.
    - Data-access control and tenancy: bypasses of row or tenant policies (e.g. Postgres RLS), missing soft-delete filters (e.g. `deleted_at`), leaked tenant ids, cross-tenant exposure, and policies left stale by a new schema.
-   - Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, prototype pollution and missing schema validation.
+   - Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, and prototype pollution.
    - Secrets: hardcoded keys or tokens, and secrets in logs, errors or the repo.
-   - Data exposure: PII in logs or responses, internal ids, over-fetching, sensitive serialised fields and missing redaction.
-   - The rest of the OWASP Top 10: cryptographic failures, insecure design, misconfiguration, vulnerable dependencies, and identification, integrity or logging failures.
-   - Supply chain: for each new dependency, its CVEs, its maintainers' trustworthiness and its install scripts.
+   - Data exposure: PII in logs or responses, internal ids, over-fetching, and unredacted sensitive serialised fields.
+   - The rest of the OWASP Top 10.
+   - Supply chain: for each new dependency, its CVEs, maintainers' trustworthiness and install scripts.
    - **Static gate:** Do not report a formatting, lint or type-checking problem that the project's static gate checks, but still report one the gate cannot see, such as a type escape or lint suppression that hides a real bug, a change to the gate's own configuration, or a class of problem the project's gate has no check for.
 7. Write one task block per finding under `Findings Log`, in the Output format shape:
    - Fill in every field of the block:
@@ -81,13 +81,16 @@ autoCompactWindow: 300000
      - `class` (`mechanical|architectural`).
      - `fixable` (`true|false`).
      - `location` (`file:line`).
+     - `goal`: `in` or `out`, judged against the plan's `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`.
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
+   - A crash or data loss that can happen by accident is always `in`.
+   - Mark `goal: unnamed-attacker` when the plan does not name the finding's attacker: built from `HIGH`, deferred at `MEDIUM`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
    - Number the tasks from 1, worst `severity` first.
-   - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator or redaction, or a hardcoded secret to move into an env var → `fixable: true`.
+   - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator, redaction or hardcoded secret → `fixable: true`.
    - `class: architectural` = a redesign, such as a wrong auth model, a tenancy boundary in the wrong layer, a data-access policy broken by design, or work that needs the plan or design redone → `fixable: false`. Its `done when` names why no agent can settle it and the decision the owner must make.
 8. Cross-reference each finding against the relevant docs that `.agents/docs.md` lists, including `docs/security.md` when it is present.
 9. Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each `CRITICAL` task block under `## Findings Log`.
@@ -110,12 +113,12 @@ Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-a
 
 ## Findings Log
 
-[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below. Each block has one or more `TEST FIRST` sub-bullets, within the per-task plan caps that your Context names (tests, test files). **Else** → `None`. Empty in the stub, and filled by appending with a Bash heredoc `>>` as the work goes.]
+[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below, with `TEST FIRST` sub-bullets within your Context's plan caps. **Else** → `None`. Empty in the stub; append with Bash `echo >>`.]
 
 <!-- bkit:task {N} start -->
 
 - [ ] **TASK {N}:** {title}
-      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}`
+      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out|unnamed-attacker}
   - **DONE WHEN:** {end state}
   - **TEST FIRST:**
     - `{test file}` `{test name}` fails on {what goes wrong}
diff --git a/.bkit/core/prompts/bkit-build-plan-convert.md b/.bkit/core/prompts/bkit-build-plan-convert.md
index 9ca6d00f2..846c318c0 100644
--- a/.bkit/core/prompts/bkit-build-plan-convert.md
+++ b/.bkit/core/prompts/bkit-build-plan-convert.md
@@ -66,10 +66,10 @@ autoCompactWindow: 300000
      - Mark an irrelevant topic not applicable, with the reason.
      - Record each topic's recommended path, whether it applies, the source used (path and section), coverage, and the gap, alternative evidence and action in the plan's `Documentation Consultation`.
      - Put each `READ` / `UPDATE` line for these documents in the task that needs it.
-2. Read `docs/templates/bkit-plan.md` § `Agent Execution Runbook` for the shape of a group and of a task block. The rules for filling them are the **Runbook tasks**, **TEST FIRST** and **TEST EXCEPTION** clauses above.
+2. Read `docs/templates/bkit-plan.md` § `Agent Execution Runbook` for the shape of a group and of a task block, and fill them by the clauses above.
 3. Set up the plan file:
    - **If** the plan file exists → keep every section except `Agent Execution Runbook` as written (add or refresh `Documentation Consultation` from step 1), and rewrite the runbook.
-   - **Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
+   - **Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Narrative`, `## Success Criteria` and `## Out of Scope` (word for word from the inputs when they carry them), `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
    - In both cases, carry over every end state and test that the inputs name, in their order. You may tighten them, but never weaken them.
 4. Split the work into tasks, each one a testable change, and group the tasks in build order:
    - Keep each group within the per-group plan caps that your Context names (`bkit.workflows.tasks`: tasks, and `TEST FIRST` tests in all).
@@ -79,7 +79,7 @@ autoCompactWindow: 300000
 6. For each `CREATE` file, add one `NEW` row to `Reuse Inventory` that records the search you ran and why nothing existing fits.
 7. Run the supplied check command, at most 3 times in all. Route each run — first match wins:
    - **If** it exits 0 → stop.
-   - **If** it exits non-zero on the third run → stop, and leave the plan as it stands. The caller runs the same check and handles the problems that are left.
+   - **If** it exits non-zero on the third run → stop, and leave the plan as it stands.
    - **If** it exits non-zero → fix each problem its report lists, and run it again.
 
 **Output format:**
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 9c1d8acaa..66635a5ee 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -53,15 +53,14 @@ description: "Build Feature — Autonomous implementation"
   - Route — first match wins:
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
     - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
-    - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`), then sub-step 2, then sub-step 5.
+    - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `testAttempt` as `TEST_ATTEMPT` and `sourceChanged` as `SOURCE_CHANGED` (null stays unset).
     2. Set `PAUSE_POINT` = `build.{from}`; hold `rerunFrom` as `RERUN_FROM`.
-    3. **If** `from` = `challenge` → restore the round's tasks:
-       - Run Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`).
-       - Run Step 11 sub-steps 2 and 5: the merge writes nothing, printing the round's open tasks.
-       - Hold `fixTasks` as `CHALLENGE_TASKS`.
+    3. **If** `from` = `challenge` → restore the tasks:
+       - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
+       - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
        - NEVER go on to Step 11 sub-step 6: the pause routes.
     4. Route on `status resume`:
        - **If** `questions` = 0 → rewrite using **Decision Pause** step 2's question form:
@@ -215,8 +214,9 @@ An unconfigured host keeps its wait mechanism.
      - Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, or a holistic gap, logged `Fixable: false`) → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - A group-gate failure is never an item: the loop question carries it.
    - **If** `PAUSE_QUESTION` = `CHALLENGE`:
-     - **If** `CHALLENGE_OVERFLOW` is set → the merge wrote nothing to the plan. Write one item per `Location` of each `CRITICAL`, `HIGH` or `MEDIUM` finding in the merged reports: `build-challenge-2.md`, plus `build-challenge-1.md` when the change is large.
-     - **Else** → write one item per task of `CHALLENGE_TASKS` whose block in the plan says `**Fixable:** false`, at any severity.
+     - **If** `CHALLENGE_OVERFLOW` is set → write one item per location in `CHALLENGE_OVERFLOW_LOCATIONS`.
+     - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. `Fix now` with no direction keeps the task as written.
+     - **Else** → write one item per task of `CHALLENGE_TASKS` whose block in the plan says `**Fixable:** false`.
      - Title each item with its task number, if any, then its `Location` in brackets.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
@@ -1117,7 +1117,7 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" counters max --point=build.challenge --file="{STATUS}" --workflow=build
    ```
 
-   Hold `value` as `CHALLENGE_MAX` → sub-step 2. A round over the limit never runs, because sub-step 5's `challenge merge --round` refuses it with exit 2, which goes to the **Failure Path**.
+   Hold `value` as `CHALLENGE_MAX` → sub-step 2. Sub-step 5's `challenge merge --round` refuses a round over the limit with exit 2 → **Failure Path**.
 
 2. Size the change. A change under 300 lines and 10 files, not counting `docs/plans/**`, is small:
    ```bash
@@ -1148,9 +1148,8 @@ This step checks the whole feature against the plan after the last group, and ag
    ```bash
    "{BKIT}" challenge merge --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md" --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}" --round={CHALLENGE_ROUND}
    ```
-   Exit 22 means a report is not in task-block form. Exit 23 means a finding names no test or exceeds the test caps.
-   Route:
-   - **If** exit 0 → hold `route` as `MERGE_ROUTE`, `fixTasks` as `CHALLENGE_TASKS` and `overflow` as `CHALLENGE_OVERFLOW` (empty when absent) → sub-step 6.
+   Each out-of-goal finding becomes an `out-of-goal` deferral row, never a task. Route:
+   - **If** exit 0 → hold `route` as `MERGE_ROUTE`, `fixTasks` as `CHALLENGE_TASKS`, `overflow` as `CHALLENGE_OVERFLOW`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS` (each empty when absent) → sub-step 6.
    - **If** `CHALLENGE_REFORMAT` is not held **and** either exit 22 **or** 23 → set `CHALLENGE_REFORMAT` = true, then re-run sub-steps 3-5 once with one line added to each Context:
      - **If** exit 22 → add `Your last report was not in task-block form: {printed reason}. Write every finding under ## Findings Log as a task block.`
      - **If** exit 23 → hold the printed `problems` and add `Your last findings failed the plan check: {problems}. Give every finding a TEST FIRST within the plan caps.`
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index e44fd5000..bb472cb67 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -3922,6 +3922,24 @@ The title: the failure in one line, as an exploit scenario.
 `test first`: a test file and a test name that fails on the finding.
 ```
 
+### challenge-field-goal
+
+- prompt: where-used
+- carriers: prompt `bkit-build-challenge-*`
+
+```text
+`goal`: `in` or `out`, judged against the plan's `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`.
+```
+
+### challenge-goal-accident
+
+- prompt: where-used
+- carriers: prompt `bkit-build-challenge-*`
+
+```text
+A crash or data loss that can happen by accident is always `in`.
+```
+
 ### challenge-every-finding
 
 - prompt: where-used
@@ -10527,14 +10545,13 @@ Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DON
 **If** `group` non-null → hold it as `GROUP`.
 **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
 **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
-**If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`), then sub-step 2, then sub-step 5.
+**If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
 **Open decision:** Resume the pause `openDecision` returned:
 Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `testAttempt` as `TEST_ATTEMPT` and `sourceChanged` as `SOURCE_CHANGED` (null stays unset).
 Set `PAUSE_POINT` = `build.{from}`; hold `rerunFrom` as `RERUN_FROM`.
-**If** `from` = `challenge` → restore the round's tasks:
-Run Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`).
-Run Step 11 sub-steps 2 and 5: the merge writes nothing, printing the round's open tasks.
-Hold `fixTasks` as `CHALLENGE_TASKS`.
+**If** `from` = `challenge` → restore the tasks:
+Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
+Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
 NEVER go on to Step 11 sub-step 6: the pause routes.
 **If** `gateRerun` = true → the **Gate rerun** steps below.
 **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
@@ -10571,8 +10588,9 @@ A fixable gap → options `Accept` and `Fix now`, with a recommendation per item
 Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, or a holistic gap, logged `Fixable: false`) → a hard blocker with options `Accept`, `Fix now` and `Stop`.
 A group-gate failure is never an item: the loop question carries it.
 **If** `PAUSE_QUESTION` = `CHALLENGE`:
-**If** `CHALLENGE_OVERFLOW` is set → the merge wrote nothing to the plan. Write one item per `Location` of each `CRITICAL`, `HIGH` or `MEDIUM` finding in the merged reports: `build-challenge-2.md`, plus `build-challenge-1.md` when the change is large.
-**Else** → write one item per task of `CHALLENGE_TASKS` whose block in the plan says `**Fixable:** false`, at any severity.
+**If** `CHALLENGE_OVERFLOW` is set → write one item per location in `CHALLENGE_OVERFLOW_LOCATIONS`.
+**If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. `Fix now` with no direction keeps the task as written.
+**Else** → write one item per task of `CHALLENGE_TASKS` whose block in the plan says `**Fixable:** false`.
 Title each item with its task number, if any, then its `Location` in brackets.
 **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
 **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
@@ -10803,7 +10821,7 @@ Set the challenge round — first match wins:
 **Else** → read the round from status.jsonl with the `status resume` block below:
 Set `CHALLENGE_ROUND` = `challengeRound`.
 **If** `challengeDone` = true → Step 12.
-Hold `value` as `CHALLENGE_MAX` → sub-step 2. A round over the limit never runs, because sub-step 5's `challenge merge --round` refuses it with exit 2, which goes to the **Failure Path**.
+Hold `value` as `CHALLENGE_MAX` → sub-step 2. Sub-step 5's `challenge merge --round` refuses a round over the limit with exit 2 → **Failure Path**.
 Size the change. A change under 300 lines and 10 files, not counting `docs/plans/**`, is small:
 Merge the findings into the plan. `CRITICAL` / `HIGH` / `MEDIUM` findings become task blocks in new groups of at most `MAX_TASKS_PER_GROUP` tasks, and `LOW` findings become deferral rows.
 **If** `CHALLENGE_SIZE` = small → drop the `--report` for `build-challenge-1.md`:
@@ -11468,17 +11486,17 @@ Open rows = whole winners from `bkit ledgers query --ledger=failures` (follow `n
 ```text
 **Role:** Veteran reviewer probing diffs for bugs, edge-case failures, and broken error paths.
 Explore each bug and edge-case vector below, favouring depth over breadth:
-Null and undefined values: missing guards, gaps in optional chaining, and default values that drift.
-Off-by-one errors and boundaries: array indexing, range queries, pagination, and `slice` / `splice` limits.
+Null and undefined values: missing guards, optional-chaining gaps and drifting defaults.
+Off-by-one errors and boundaries: range queries, pagination, and `slice` / `splice` limits.
 Error paths: unhandled exceptions, missing error boundaries, silent failures, swallowed rejections, retry storms and timeout gaps. A `catch` that only logs around an irreversible side effect (delete, charge, send, deploy) and carries on is a finding, because that code must fail closed.
-Edge cases: empty states, large payloads, Unicode, time zones, zero-length arrays, `NaN` and negative numbers.
+Edge cases: empty states, large payloads, Unicode, time zones, `NaN` and negative numbers.
 Data integrity: races, concurrent mutations, missing constraints, orphaned records, gaps in transactions, and guards or filters relaxed with no compensating limit, which opens a rate, quota or cost-amplification vector.
 Limit the findings to the content the diff shows.
 `severity` (`CRITICAL|HIGH|MEDIUM|LOW`).
 `class` (`mechanical|architectural`).
 `fixable` (`true|false`).
 `location` (`file:line`).
-`class: mechanical` = a surgical edit with no redesign, such as a missing predicate, join or null guard, a missing column in a test fixture, a test that silently does nothing, a wrong import, a missing re-export, a naming mismatch, or a test client to swap → `fixable: true`.
+`class: mechanical` = a surgical edit with no redesign, such as a missing predicate, join or null guard, a missing column in a test fixture, a test that silently does nothing, or a test client to swap → `fixable: true`.
 [review-docs-first] Cross-reference each finding against the relevant docs that `.agents/docs.md` lists.
 ```
 
@@ -11489,20 +11507,21 @@ Limit the findings to the content the diff shows.
 ```text
 **Role:** Veteran security researcher probing diffs for auth holes, exploits and data exposure.
 Explore each security vector below on every modified surface, as an attacker would:
-Authentication and authorisation: missing checks, gaps in roles or permissions, session and token handling, and privilege escalation.
+Authentication and authorisation: missing checks, role or permission gaps, session and token handling, and privilege escalation.
 [data-access] Data-access control and tenancy: bypasses of row or tenant policies (e.g. Postgres RLS), missing soft-delete filters (e.g. `deleted_at`), leaked tenant ids, cross-tenant exposure, and policies left stale by a new schema.
-Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, prototype pollution and missing schema validation.
+Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, and prototype pollution.
 [secrets; secrets-in-output] Secrets: hardcoded keys or tokens, and secrets in logs, errors or the repo.
-[pii] Data exposure: PII in logs or responses, internal ids, over-fetching, sensitive serialised fields and missing redaction.
-The rest of the OWASP Top 10: cryptographic failures, insecure design, misconfiguration, vulnerable dependencies, and identification, integrity or logging failures.
-Its second line lists the files not shown whole. For each one whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it too.
-Keep every other file out of scope.
-Supply chain: for each new dependency, its CVEs, its maintainers' trustworthiness and its install scripts.
+[pii] Data exposure: PII in logs or responses, internal ids, over-fetching, and unredacted sensitive serialised fields.
+Its second line lists the files not shown whole. For each whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it too.
+Skip every other file.
+Supply chain: for each new dependency, its CVEs, maintainers' trustworthiness and install scripts.
 `severity` (`CRITICAL|HIGH|MEDIUM|LOW`).
 `class` (`mechanical|architectural`).
 `fixable` (`true|false`).
 `location` (`file:line`).
-`class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator or redaction, or a hardcoded secret to move into an env var → `fixable: true`.
+Mark `goal: unnamed-attacker` when the plan does not name the finding's attacker: built from `HIGH`, deferred at `MEDIUM`.
+`class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator, redaction or hardcoded secret → `fixable: true`.
+The rest of the OWASP Top 10.
 [review-docs-first] Cross-reference each finding against the relevant docs that `.agents/docs.md` lists, including `docs/security.md` when it is present.
 ```
 
@@ -11538,7 +11557,7 @@ Write the **Create** output in the Output format.
 **Role:** Senior engineer turning an issue or a free-form plan into a plan in task-block form.
 **Same scope:** Every task traces to the input file or the existing plan. Add no work that they do not ask for, and drop no work that they do ask for.
 **Matrix shape:** The plan's `Derived Test Matrix` has exactly the header `Test description | Type | Target file | Task`, in that order, with no extra columns. Each `Task` cell in it names the one runbook task that lands that row's test.
-Read `docs/templates/bkit-plan.md` § `Agent Execution Runbook` for the shape of a group and of a task block. The rules for filling them are the **Runbook tasks**, **TEST FIRST** and **TEST EXCEPTION** clauses above.
+Read `docs/templates/bkit-plan.md` § `Agent Execution Runbook` for the shape of a group and of a task block, and fill them by the clauses above.
 Set up the plan file:
 In both cases, carry over every end state and test that the inputs name, in their order. You may tighten them, but never weaken them.
 Split the work into tasks, each one a testable change, and group the tasks in build order:
@@ -11547,11 +11566,11 @@ In each group, `DEPENDS ON` names only tasks in earlier groups or in the same gr
 Number the tasks from 1 across the whole plan.
 For each `CREATE` file, add one `NEW` row to `Reuse Inventory` that records the search you ran and why nothing existing fits.
 **If** it exits 0 → stop.
-**If** it exits non-zero on the third run → stop, and leave the plan as it stands. The caller runs the same check and handles the problems that are left.
+**If** it exits non-zero on the third run → stop, and leave the plan as it stands.
 **If** it exits non-zero → fix each problem its report lists, and run it again.
 Put each `READ` / `UPDATE` line for these documents in the task that needs it.
 **If** the plan file exists → keep every section except `Agent Execution Runbook` as written (add or refresh `Documentation Consultation` from step 1), and rewrite the runbook.
-**Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
+**Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Narrative`, `## Success Criteria` and `## Out of Scope` (word for word from the inputs when they carry them), `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
 ```
 
 #### bkit-build-plan-current
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index 344d307f6..6e1efee6e 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -344,14 +344,14 @@ The task executor and gap remediator pass a supplied helper identity to the gene
 <!-- prettier-ignore -->
 | Agent | Scope |
 | --- | --- |
-| `bkit-build-plan-convert` | Write the plan's `Agent Execution Runbook` as groups of task blocks when `bkit tests plan-check` finds none, from whatever input arrives in `build-input-{RUN}.md` (session prompt, issue text, plan as it arrived) and the plan file. Keeps every section outside the runbook and every end state and test the inputs name, tightened and never weakened. Same scope: adds no work the issue or plan does not ask for, drops none. Group and task caps: the `bkit.workflows.tasks` values the workflow passes in Context. The plan's `Derived Test Matrix` keeps a `Task` column beside `Test description`, `Type` and `Target file`, each cell naming the one runbook task that lands that row's test. Names only files it opened; a symbol it did not find → the file alone. A `NEW` `Reuse Inventory` row per `CREATE` file. Never writes `TEST EXCEPTION` of its own and never authors a `bkit:anchor` block; copies each `TEST EXCEPTION` an input writes word for word (a request the owner confirms at the build's Decision Pause). Where the plan and the issue disagree, the plan wins. Runs the check command the orchestrator supplies, at most 3 times. No verdict header. |
+| `bkit-build-plan-convert` | Write the plan's `Agent Execution Runbook` as groups of task blocks when `bkit tests plan-check` finds none, from whatever input arrives in `build-input-{RUN}.md` (session prompt, issue text, plan as it arrived) and the plan file. Keeps every section outside the runbook; with no plan file it creates `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`, the last three copied word for word from the inputs when they carry them. Keeps every end state and test the inputs name, tightened and never weakened. Same scope: adds no work the issue or plan does not ask for, drops none. Group and task caps: the `bkit.workflows.tasks` values the workflow passes in Context. The plan's `Derived Test Matrix` keeps a `Task` column beside `Test description`, `Type` and `Target file`, each cell naming the one runbook task that lands that row's test. Names only files it opened; a symbol it did not find → the file alone. A `NEW` `Reuse Inventory` row per `CREATE` file. Never writes `TEST EXCEPTION` of its own and never authors a `bkit:anchor` block; copies each `TEST EXCEPTION` an input writes word for word (a request the owner confirms at the build's Decision Pause). Where the plan and the issue disagree, the plan wins. Runs the check command the orchestrator supplies, at most 3 times. No verdict header. |
 | `bkit-build-plan-current` | Judge whether changes landed on `origin/dev` since the plan's `bkit:anchor` `baseSha` leave its tasks executable. Runs `bkit tasks currency --plan= --base={BASE_SHA} --against=origin/dev` — the engine records each task's in-scope paths and symbols in the plan block and prints only the tasks whose path or symbol moved in `{BASE_SHA}...origin/dev`, each with its matched paths, needles and diff hunks — and reads those hunks only, no whole-range diff, no path outside a matched set. Same output shape as `bkit-build-challenge-*`: header count + one append-only findings section. `Executable` tasks are not findings and are not logged; `Reword` / `Broken` are, and `Affected` = their count. PASS = no affected task; CONCERNS = any `Reword`; FAIL = any `Broken`. All three are advisory — build proceeds on every verdict and `@bkit-build-plan-tasks` reads the findings as its currency input. Judges the plan against the codebase — the design doc is not an input and a superseded design is not a finding. Commit distance and elapsed time never carry the verdict. Does not revise the plan: remediation is a `/bkit-plan` re-run, never `bkit-plan-update` from build. |
 | `bkit-build-install-skills` | Identify and install relevant skills via `npx skills find`/`add`: quality-hurdle the source (official publisher, or 1000+ installs / 100+ stars), install one named skill per gap, report provenance. |
 | `bkit-build-plan-tests` | Write one task group's planned tests — every `TEST FIRST` test of the task blocks in the brief `bkit context brief --group --tests-only --file` writes, which leaves out the tests the group's red rows already proved. Each test fails on the behaviour its `fails on` text names, is lint-clean, and never names a test the task's `TEST EXCEPTION` names; no stub and no source code (`steps finish --step=build-plan-tests --plan` refuses a diff touching any other file, exit 15). Flat log `build-plan-tests-{GROUP}-log.md`: ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists; `bkit tests red` records the test `passed-accepted`), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tests left; the workflow re-runs the tests half once with a fresh brief. Re-invoked with a red report → rewrites only the tests it lists as `vacuous`, `missing`, `no-report` or `lint`. Never runs `bkit tests red` itself; the orchestrator runs it once per group after the step. |
 | `bkit-build-plan-tasks` | Execute one task group — the task blocks in the brief `bkit context brief --next` writes; earlier tasks in the brief are context only; the brief's `Deviations` section, when present, is the owner's run instruction, applied to the tasks it names. An existing log is kept and its `Verdict` reset to `PENDING`. Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tasks neither `DONE` nor `BLOCKED` → stop after the current task's log line; the workflow re-runs the group once with a fresh brief, not as a failed attempt. The group's `TEST FIRST` tests are already on disk, written by `bkit-build-plan-tests` and recorded red by the engine before this step: makes them pass and never edits, renames, moves or deletes a planned test or a `TEST EXCEPTION` field (`steps finish` refuses the step when a planned test case differs from its baseline, exit 11); the engine assigns a refused rewrite to a takeover task, whether its owner is done or open; a test recorded `passed-accepted` → `DONE — TASK {N}: already landed` when `DONE WHEN` already holds with no task code written; never undoes code to force a red (`.bkit/workflows.md` § Test-first). Honours the brief's `Reuse Inventory` rows and `Architecture` entries at the only point the decision can still be quietly discarded — `EXTEND` row modifies named artifact, never a parallel file; rows or entries the brief left out (8 KB work cap) → reads the plan section it names; reusable artifact found mid-build folds in, never forks; reads each task's `DONE WHEN` field as the completion criterion to satisfy; modify source; write stub artifact first then incremental `Task Log` entries — one `DONE — TASK {N}:` or `BLOCKED — TASK {N}:` line per task at line start, which the next brief reads to skip finished tasks. Reads `build-plan-current.md` when present: findings are fact, plan is intent — `Reword` tasks build at the paths the report names as current, `Broken` tasks whose work already landed log `DONE — TASK {N}: already landed`, the rest build the intent against current code. Never edits the plan file; tasks absent from the findings follow plan wording verbatim. Does not tick plan checkboxes (verify owns that). Does not write `docs/deferrals.jsonl` — a blocked task is a `BLOCKED` log line for verify to catch, not a deferral. |
 | `bkit-build-plan-verify` | Verify implementation vs plan; writes Plan Verification log. `Group` mode judges one group's briefs against the group diff (changes since the group's start commit); `Holistic` mode runs after the last group, and again after later groups, across every group, plus integration; it runs no tests (the workflow's holistic gate does) and logs each integration gap as an `INTEGRATION:` gap line ending `— Fixable: true`, or `— Fixable: false` only when closing it needs a choice the plan does not make. Ticks are the engine's: the header's `Tasks` line names the task numbers the codebase satisfies and `bkit tasks tick --green=` writes the `[x]`; the prompt edits no plan and never ticks a box. `bkit tests green` prints `verdict` and a `fixable` per gap, so the prompt holds no kind→`Fixable` table and no verdict mapping. Its reads decide only a `null` gap: `delete-still-referenced` → each hit read, a different thing with the same name → no gap, else `Fixable: true`; each `Updated tests` entry → the test's diff since its `base` read: only added expectations → no gap, a removed or loosened expectation → a `Fixable: false` gap; `Unproven` tests → `Notes`, no gap, because the owner answers them once at the build's end. Each gap is appended as the report's `logLine` with the decided `Fixable` in place of `null`; every other gap keeps its printed `fixable`; header `Failures` = unresolved gap count and `Fixable` = `true` when any is (build → fixable-only remediate, then Decision Pause); a test a task's `TEST EXCEPTION` field names is no gap; `Already landed` tests → `Notes` — a `BLOCKED` log line or a deferral row never discharges a task, so unfinished work routes to `@bkit-build-plan-gaps-remediate` in-loop instead of surfacing at ship. Missing `DONE WHEN` on any task → FAIL (template structure broken; remediation cannot recover). |
 | `bkit-build-plan-gaps-remediate` | Fix specific gaps from the group's latest verify log + group gate log failures, or, with Context `Mode: Holistic`, the holistic verify report's gap lines (reading the plan task blocks they name) + holistic gate log failures (the tests of the groups so far); a Context `Group gate` or `Holistic gate` command is re-run after each fix until exit 0 — each newly exposed failure is a gap of the same round, other tests built on the same failing assumption are swept first — and logged `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0`, which `PASS` needs; reads the group's briefs for its task blocks; Standard / Pivot / Final escalation, Pivot and Final applied only to the gaps of the Context's `Repeat tests`. Context `Scope: fixable only` → `— Fixable: false` gaps out of scope. Header `Fixed` = `DONE — Gap` lines this attempt (0 → build Decision Pause). A supplied decision record → the owner's `Decision:` words steer the round. No strategy records a red by undoing or swapping out code, or rewrites a planned test case (`steps finish` exit 11 names the case); other tests in the same file are its to change; a refusal assigns the rewrite to a takeover task and its engine problem tells the agent to restore the recorded lines; never touches a `TEST EXCEPTION` field (`.bkit/workflows.md` § Test-first). |
-| `bkit-build-challenge-1` | Adversarial review of the run's diff — bug-hunting lens; effort slot 1 (`xhigh`). Parallel with `-2`. Writes each finding as one task block — `Severity`, `Class` (`mechanical\|architectural`), `Fixable`, `Location`, `DONE WHEN`, `TEST FIRST` within the per-task `bkit.workflows.tasks` caps the workflow passes in Context — that `bkit challenge merge` appends to the plan as a new last group. Reads each `TEST FIRST` test's logic against the code the diff leaves: it must fail there, or `tests red` refuses it as `passed` and the fix task blocks; a finding an existing plan task or test already covers gets no block. Never references sibling output (circular reasoning guard). |
+| `bkit-build-challenge-1` | Adversarial review of the run's diff — bug-hunting lens; effort slot 1 (`xhigh`). Parallel with `-2`. Writes each finding as one task block — `Severity`, `Class` (`mechanical\|architectural`), `Fixable`, `Location`, `Goal` (`in` or `out`, judged against the plan's `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`), `DONE WHEN`, `TEST FIRST` within the per-task `bkit.workflows.tasks` caps the workflow passes in Context — that `bkit challenge merge` appends to the plan as a new last group. Reads each `TEST FIRST` test's logic against the code the diff leaves: it must fail there, or `tests red` refuses it as `passed` and the fix task blocks; a finding an existing plan task or test already covers gets no block. Never references sibling output (circular reasoning guard). |
 | `bkit-build-challenge-2` | Same as `-1` — security lens; effort slot 2 (`xhigh` on Claude / opus — depth-sensitive; Grok on Cursor — first-party depth, same native pool as `-1`). |
 
 > **Cross-phase reuse:** Build Steps 13-14 invoke `bkit-debug-failure-diagnose` / `bkit-debug-failure-remediate` (in-build test failures). See the Debug Phase entries.
diff --git a/.bkit/version b/.bkit/version
index 2fa0655c1..342ac4c0c 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,13 +12,13 @@
     ".bkit/.env.example": "6bf0e90fae894711f951811a122424eb8eaec00bcc0c0bfdafcc2750927b4daf",
     ".opencode/opencode.json": "36b04c316e470b4f78e0860096bc402dba0c8d0a087857c8afb15f257135fa1d",
     ".claude/commands/bkit-auto.md": "f18c08ed463252cb0e48e58e35b50b424f4d8a3f4db6dc7f069e326b8ea813af",
-    ".claude/commands/bkit-build.md": "1c1e3b779ec580fb4226ff28915edbb19de6ad1faac4b678b27a7d814f31d165",
+    ".claude/commands/bkit-build.md": "e31f24a66590bd6893fe109ed0c915d353528fa77acf7e65aef7f94b2aeed286",
     ".claude/commands/bkit-debug.md": "862f6ed4e8daa155acb94eaa195e31592f553ea1aca37a1838d0e9e138067c74",
     ".claude/commands/bkit-design.md": "7c5365e4eb6c9b06031d471c12394152d3270d6ff218a4ad447dee1fbe32981c",
     ".claude/commands/bkit-plan.md": "c1f0095deb19c41f0773509f9b1bf96ed1504aaefa9c0a1a611ef5ebe24084e8",
     ".claude/commands/bkit-ship.md": "5cc9d37b5cf9fd4e9426d5430c24d6c5c0b0c8b1b445caf58a11cfef6a42eced",
-    ".claude/agents/bkit-build-challenge-1.md": "935400d00627a1e1dfdf38639d9373f314b88c32c9fb4487a12bb3e69ac57462",
-    ".claude/agents/bkit-build-challenge-2.md": "e92f5815b6be9b9893f759fb33563e4452a23f8eb5b87cf05408464837af3e01",
+    ".claude/agents/bkit-build-challenge-1.md": "2a183c2ccd7d818ab9605d8a313154544d5258bec6ed23dcc6755981258f2489",
+    ".claude/agents/bkit-build-challenge-2.md": "65f4fc3e5f1d97825898d672d0f77d476736f79e1ecb00995fa46ac2bfd79ffa",
     ".claude/agents/bkit-build-install-skills.md": "7fc63321fdf4fd6d08db0dd02f9be301b3fd33bcfc960c7c1a85b71a751f1366",
     ".claude/agents/bkit-build-plan-gaps-remediate.md": "ec665e5a0ff27a8e634a863121611fae8b31213bddd9e9c9b594d310dcc4f9a3",
     ".claude/agents/bkit-build-plan-verify.md": "bddc10dbea017f8362c189302f3682bffbb241ce694503deb2f17c3c40ce2994",
@@ -44,13 +44,13 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "ad5534deab3f5dd139c643650eff44e92a241f6dadadb6a59ce937d67eec12fa",
     ".claude/agents/bkit-utility-update-documentation.md": "9d8b914f24f251aa4b6ae3be4a187740efa4083437d8d1ba7df8060975dfa800",
     ".cursor/commands/bkit-auto.md": "9ee408fbb4d44896a6370186b3a60e9d1c30e77813b5a32797727160b1ad1157",
-    ".cursor/commands/bkit-build.md": "68ac772aef06d7e46847317104a7afa7ab97ee08e76a0e6ae2bc0d094e7af790",
+    ".cursor/commands/bkit-build.md": "33c501c07e46b0ed4d784cf8c50ad4c482e56e353d5179ac0cb0e68cfbb220ea",
     ".cursor/commands/bkit-debug.md": "5aa03e9662cef7849c2205747f08034b8a08f1d4bb9baa25387b2258be1f7458",
     ".cursor/commands/bkit-design.md": "f13109a8f49eee2fb50989677add0135750565e37fc29f6432e226cbdc647d8f",
     ".cursor/commands/bkit-plan.md": "26fb8bf2ec1dc17c1589a86c9235c55365a409263ddd387933e81e433d6f7150",
     ".cursor/commands/bkit-ship.md": "e418495df1b3f9cb9f3ad63ef9a250e88fd05b475f1abe3ad24d31a9f28f6ffd",
-    ".cursor/agents/bkit-build-challenge-1.md": "c17c070026e99ea522e07685c201ff2fe98c7fa49a10db1135f4544b700cce35",
-    ".cursor/agents/bkit-build-challenge-2.md": "67a6730e6b2ebd2dd7dff768e70f44a2a27fc743e5d7a220dc03b8555f25d939",
+    ".cursor/agents/bkit-build-challenge-1.md": "3f5246b9cbd2f76ae8e7b254701f5eebf5e262b032abbc4d7d8935570f35bc09",
+    ".cursor/agents/bkit-build-challenge-2.md": "7bd75706c4ffe2388370d4819ebae8772f24ed369fbd4a369a5d852eeac521fe",
     ".cursor/agents/bkit-build-install-skills.md": "aa0fc4513a62b357075de9085436493d679e8e9eb3e5fb7f0660751b2ec7f249",
     ".cursor/agents/bkit-build-plan-gaps-remediate.md": "01f9a868391dc3b7f5ee8271617a0f9b7e044a67ac16d60a3147c8e15c5863fc",
     ".cursor/agents/bkit-build-plan-verify.md": "4b5ff5d32535ba3b51ee275dd55fb4b3fe3efd761c53af0098f163cfd58f6999",
@@ -75,8 +75,8 @@
     ".cursor/agents/bkit-ship-update-docs.md": "2f0492ddc7219bcf9a43d9c28560ee3e304ecee9ff879081fc15453ad79b4243",
     ".cursor/agents/bkit-utility-compress-markdown.md": "c7ea3d8e82a2619fa0330430f48e865a15a9c7e5b0b8e9503546627e9e822dcb",
     ".cursor/agents/bkit-utility-update-documentation.md": "2e33ad7e822022ff8d688b8e41eb47e91646d552f8b99b0172aeb05328e74129",
-    ".opencode/agents/bkit-build-challenge-1.md": "7bc9b4ea57b9d097f86b0f4d3b4e10f495d69a6123139f0cc41fce1995938e78",
-    ".opencode/agents/bkit-build-challenge-2.md": "3f5c7af5049a900df55ff5da4344102e3370e8d2975d73b965777b359a1c03d3",
+    ".opencode/agents/bkit-build-challenge-1.md": "517388a664e7b0269336f0382827da0b918db933d576cc3300630f125c657e08",
+    ".opencode/agents/bkit-build-challenge-2.md": "4eb7b65a42c712051b4590aad0b0876c5e6db3085b1323a0731455a8b084b416",
     ".opencode/agents/bkit-build-install-skills.md": "e9af5101bd7b7259f851f6d6c03a31d43e968a21365b08f5d4d542a9adb556aa",
     ".opencode/agents/bkit-build-plan-gaps-remediate.md": "272d02202a871563926c569d395d005e2131e117165030f1a18bab87b8af228d",
     ".opencode/agents/bkit-build-plan-verify.md": "5fedf4c18217bba1bbc65226d65b13d2d4f1e050edbe470d29b08921fe677ffb",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "8861ee911b542e657505c38c08737783ed532b804d262bd410e002dc7121379d",
     ".opencode/agents/bkit-utility-update-documentation.md": "c4576bb99cc30798bf98aaa7de6b30f47e246146b8a4dd0beb6935b8b73bca62",
     ".opencode/commands/bkit-auto.md": "84e7dfc0a5ea241f6892b06a9aa3b2055b86446d3324a8a423081148cb544f0e",
-    ".opencode/commands/bkit-build.md": "e55900fbcdce1df4f7bc4ff02a8f153b91d7a669ff038cb1fc9172763bbd472f",
+    ".opencode/commands/bkit-build.md": "994519b88adbc9baa8d8aee6c47c0b933728acc434e04441b500b0b681cfd287",
     ".opencode/commands/bkit-debug.md": "fbbb2f278b6056b21c0721fc0b818d759221349d15603f340559b7932fa5c258",
     ".opencode/commands/bkit-design.md": "bc58ffb7edae60ebebe3370dda9c0d6216b7c17150cbbd35adeb323b0cb81444",
     ".opencode/commands/bkit-plan.md": "62beeb67ef4351bcc690b65bc5fc48b6930bffc1aedefc522f1a92fb3eca1ad0",
@@ -114,8 +114,8 @@
     ".cursor/agents/bkit-build-plan-current.md": "37866c66c885b427cb7a9732c2c3fab3d8af8a6d81a1795d5aa4febdab43aa91",
     ".opencode/agents/bkit-build-plan-current.md": "81ccb8c804d6fb8ba03a8a3c6f1e4f31dd668f26d8ec6cf516e3bad96d63e819",
     "package.json": "a0cebac668584ed5f2f314a6de9c1304a20e0b4a505bd9119ab2489272a1dd2c",
-    ".codex/agents/bkit-build-challenge-1.toml": "916a0f688ce49721cce5542badfb1b0512717e8535255d8adc236c4104555547",
-    ".codex/agents/bkit-build-challenge-2.toml": "2cc25f224af5b5162d1adca06ae2698d030f213b964db24d6016e9b3509e71c1",
+    ".codex/agents/bkit-build-challenge-1.toml": "c3c7012b4565783216ec9fb751a62924064d6550b82a498796090ad619617a15",
+    ".codex/agents/bkit-build-challenge-2.toml": "7d823724104fbb76cda27755f63d0ab2a1c062a691eb6663fe2489cc116c0f1a",
     ".codex/agents/bkit-build-install-skills.toml": "f95720d0a6161932dce2f07db969d411831597804a4e51089bd5072331e797ee",
     ".codex/agents/bkit-build-plan-current.toml": "cd203fc815214cb700d306d7d0b7c223aa5a5cf5d4bef97d0c6a7f78c1b7c24a",
     ".codex/agents/bkit-build-plan-gaps-remediate.toml": "b17a73afa6b5df1aa3dbe08c9aae25f4ef758ead093eb85be51435565d9b7557",
@@ -209,9 +209,9 @@
     ".bkit/install.md": "c1b34cd55d1e73140812432ec575971a2d417a856ecdff9f5cd23766bad99f9d",
     ".bkit/jsonl.md": "7bf7b95fe098f478b0000ed56a99e81b8fb984ea2022b51dbdf030c1fcbd4ce5",
     ".bkit/providers.md": "26042d5d76f67e1c45e50c2c82e66470b9754119952a5432c160cb237bac2f0d",
-    ".bkit/prompts.md": "fac74cadf0adc5584c3d80c6b78e593954518342c63c4fe62c17e0c4d65a3af8",
+    ".bkit/prompts.md": "7011148f48ff584516b9ccca1855833b4cb7d4873c70395a101389f82cc26ef8",
     ".bkit/trackers.md": "47da4abb74b734f1d8ebec4087cb02da1bc91246b35f74f37db68494948458ba",
-    ".bkit/workflows.md": "2b515269efeeac559f0ec1999de69d8046e364b3127f625606cc1be1401473c5",
+    ".bkit/workflows.md": "0a4a3ed76efde6db064b9a1e7aa6bf893bed259115a7d55f2a3801d8b9bc36df",
     ".bkit/README.md": "d209eecf8fa3e2e7669d8b9e6e679ea5fc3f871b52846d5251b3e6ba84937dff",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "7d10eec310a97648f5756de344e3dd2afa3176bf19f28d2570f46d6badeb34ae",
@@ -243,10 +243,10 @@
     ".cursor/agents/bkit-plan-scope-check.md": "12f142f1f5a3c33faa3ffd8d26a465eca40d93c60f2af5229b2df5881bcd4249",
     ".opencode/agents/bkit-plan-scope-check.md": "ba21cf05f1f62f32884e27b7cee5b96413f0ba62a0c533f8f7704a25a6107171",
     ".codex/agents/bkit-plan-scope-check.toml": "af36e6c4c26ed7d31752ad2f2ec6249b04c3830e6a11f55311fa9ac7391012ca",
-    ".claude/agents/bkit-build-plan-convert.md": "f82eb0a4cd460edca4e18069ce7ba4bd809b9cd2bfac10955d9af18f9d4cdee4",
-    ".cursor/agents/bkit-build-plan-convert.md": "d940898eb9dccbb706ecec11c4ec7bcc4d2b4e16dfa3941b008a61383c43c90f",
-    ".opencode/agents/bkit-build-plan-convert.md": "2706149a33dfd2e4968509862e743565ae5a4c6e97fa413375ebf571bf983ef6",
-    ".codex/agents/bkit-build-plan-convert.toml": "0ff5288761639eb0ff579175657707038995a6e622e94e3ad300560575cf6b8d",
+    ".claude/agents/bkit-build-plan-convert.md": "a388c3f8b26349805d40797dff8a5e34056e947d52c05694f433271f7598870d",
+    ".cursor/agents/bkit-build-plan-convert.md": "0029e6b6bd1535f311a46362b2c67534726d61b5010ce8abad68387cb1a86dde",
+    ".opencode/agents/bkit-build-plan-convert.md": "8f4b4dcf65291a884200f139c227ad84828ec794fafe2bbb7a5e38b14bb98a8e",
+    ".codex/agents/bkit-build-plan-convert.toml": "133cbd79aa47622a019ca86fd60950d71dbc1fffb2e029a6f0ac1dbdaf0158ca",
     ".bkit/authoring.md": "4e99cd71b00ede03004629d1f9813e60c44f6c6e36a1e97dff0e98e632c43898",
     ".codex/hooks/bkit-rules.cjs": "e02d4bfcb45c432d598c67c5ce4a97dd2377cca9c678e40f7f100d4c9bc98ff2",
     ".opencode/plugin/bkit-rules.js": "d0571568e3846aeb933ae75ce8cc899815adf76d04d96dad2d880223e887cb58",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 9b617ff84..f3f01df36 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -995,7 +995,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `bkit tasks tick --plan= --group= --tasks="<numbers>" --green=<tests-green artifact>` writes the `[x]` — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report --no-packing` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question when `ask` is true in a session, else Failure Path). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause when `ask` is true in a session, else Failure Path. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
 | 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` (only if Step 8 CONCERNS, group gate FAIL, or the fixable-only attempt) | The verify header's `Loosened` line (`VERIFY_LOOSENED`) not `none` → no fixer this round: `@bkit-build-plan-tests` restores each named test (removed or loosened expectations back as at `base`, additions kept, a `WROTE` log line), `steps finish --step=build-plan-tests` commits it, `tests red --group` records it again, Step 8 re-runs. Else attempt-numbered: `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; reads the group's briefs for its task blocks. Group gate FAIL → Context hands the agent the group gate command (`tests run`, log `{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log`): it re-runs it after each fix until exit 0, treats each newly exposed failure as a gap of the same round, sweeps for other tests built on the same failing assumption, and logs `DONE — Group gate: exit 0` (or `BLOCKED — Group gate`); `PASS` needs that line. Prompt-enforced only: Step 8's re-run is the check. Stub-first artifact + flat append-only log (`DONE —` per gap fixed; `BLOCKED —` per blocked gap, appended via `Bash echo >>`); reads glob of own prior attempts to skip already-fixed gaps. Header `Fixed` = gaps with `DONE` this attempt. Resumed into this step (a `retry` decision) → the group's last verify round is read back first: `VERIFY_ATTEMPT` (`counters derive --position=current`), `VERIFY_VERDICT` and the group gate's verdict (`status route`), the gate counted SKIPPED when that round wrote no gate log. No progress — `bkit branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code` exit 1 (nothing changed outside `docs/plans`, `docs/*.jsonl`, `.bkit/*.jsonl`: only logs and ledgers), or `Fixed` = 0 → § Decision Pause; verify never re-runs on unchanged code. Else re-run Step 8 (its next row is the next `VERIFY_ATTEMPT`). No progress after a red gate → the loop question with the base-check verdict, not a bare stop. Over `build.verify.maxAttempts` → Failure Path. |
 | 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers per group on the header's `Tasks` line and the workflow ticks them — one `bkit tasks tick --plan= --group= --tasks="<numbers>"` call per task group; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`) when `ask` is true in a session, else Failure Path; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, strategy from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). |
-| 11 — Build Challenge | `@bkit-build-challenge-2`, plus `@bkit-build-challenge-1` on a large change (parallel) | At most `build.challenge.maxAttempts` rounds (`CHALLENGE_MAX`, `counters max --point=build.challenge`; `challenge merge --round` refuses a round over it, exit 2 → Failure Path): `CHALLENGE_DONE` (`bkit status resume` `challengeDone`, the last round already merged) → Step 12 without reviewing again. `bkit challenge gate` fetches `origin dev` (offline → the last fetch, logged), then sizes the diff from the feature's start commit, on every pass (`docs/plans/**` excluded): under 300 lines and 10 files is small → the security reviewer (`-2`) runs alone and the finish and merge drop challenge-1's artifact and report; else both run. Each reviewer reads the same `tmp/bkit-diff-{FID}.md`, written just before (§ Diff per reader); on `partial diff coverage` challenge-2 runs a targeted `git diff` on each omitted file touching a security-relevant path. Reviewers read the plan and the diff only. Each writes every finding as one task block under `Findings Log` (`build-challenge-1.md`, `build-challenge-2.md`): severity, class, `Fixable`, `Location`, `DONE WHEN`, and a `TEST FIRST` for every finding. `bkit challenge merge --plan={FID}-plan.md` then appends the `CRITICAL\|HIGH\|MEDIUM` findings to the plan as task blocks stamped `**Round:** N`, in new last groups of <= `bkit.workflows.tasks.maxPerGroup` tasks, plus one `Derived Test Matrix` row per appended task's test when the plan carries the table; a finding at the `Location` and severity of an earlier challenge task that is still open reopens that task instead (its `**Round:**` line gains the round, e.g. `1, 2`; listed in `reopened` and `fixTasks`), one already done in an earlier round gets a new task; writes each `LOW` one as a `docs/deferrals.jsonl` row (`reason` `low-severity`), drops findings a `build-decision-*.md` item accepted, and prints the route: `none` → Step 12; `fix` (every task fixable, in any round) → Step 7, whose brief takes the first new group, `CHALLENGE_ROUND` + 1 before the last round, `CHALLENGE_DONE` = true in it; `pause` (a `**Fixable:** false` task, or more findings than one merge takes, which writes nothing) → § Decision Pause. A re-run on the same reports appends nothing. Exit 22 (a report not in task-block form) or exit 23 (the findings fail `plan-check`: a missing `TEST FIRST`, a test cap passed; `problems` printed) → reviewers re-run once with the reason in their Context, then Failure Path. Resumed into an open challenge Decision Pause → the limit read (`CHALLENGE_MAX`) and sub-steps 2 and 5 run again (the merge finds its tasks in the plan, writes nothing and prints the round's open tasks as `fixTasks`) → back to the pause's question. The challenge row carries the `round` it ran as (`--field=round=`); `bkit status resume` reads it back as `challengeRound` — one more once a challenge's merge wrote tasks (its next row is `build-plan-tasks` or `build-decision`, not `build-run-tests`), at most `CHALLENGE_MAX`; `challengeDone` = true once a last-round challenge row has a route row after it. |
+| 11 — Build Challenge | `@bkit-build-challenge-2`, plus `@bkit-build-challenge-1` on a large change (parallel) | At most `build.challenge.maxAttempts` rounds (`CHALLENGE_MAX`, `counters max --point=build.challenge`; `challenge merge --round` refuses a round over it, exit 2 → Failure Path): `CHALLENGE_DONE` (`bkit status resume` `challengeDone`, the last round already merged) → Step 12 without reviewing again. `bkit challenge gate` fetches `origin dev` (offline → the last fetch, logged), then sizes the diff from the feature's start commit, on every pass (`docs/plans/**` excluded): under 300 lines and 10 files is small → the security reviewer (`-2`) runs alone and the finish and merge drop challenge-1's artifact and report; else both run. Each reviewer reads the same `tmp/bkit-diff-{FID}.md`, written just before (§ Diff per reader); on `partial diff coverage` challenge-2 runs a targeted `git diff` on each omitted file touching a security-relevant path. Reviewers read the plan and the diff only. Each writes every finding as one task block under `Findings Log` (`build-challenge-1.md`, `build-challenge-2.md`): severity, class, `Fixable`, `Location`, the `Goal` mark (`in`, `out`, or `unnamed-attacker` from the security reviewer), `DONE WHEN`, and a `TEST FIRST` for every finding. `bkit challenge merge --plan={FID}-plan.md` then appends the in-goal `CRITICAL\|HIGH\|MEDIUM` findings to the plan as task blocks stamped `**Round:** N`, in new last groups of <= `bkit.workflows.tasks.maxPerGroup` tasks, plus one `Derived Test Matrix` row per appended task's test when the plan carries the table; a finding at the `Location` and severity of an earlier challenge task that is still open reopens that task instead (its `**Round:**` line gains the round, e.g. `1, 2`; listed in `reopened` and `fixTasks`), one already done in an earlier round gets a new task; writes each `LOW` one as a `docs/deferrals.jsonl` row (`reason` `low-severity`), writes each out-of-goal finding (`out`, or `unnamed-attacker` below `HIGH`) as a deferral row with `reason` `out-of-goal` and never a task (the build summary lists them), drops findings a `build-decision-*.md` item accepted, and prints the route: `none` → Step 12; `fix` (every task fixable, in any round) → Step 7, whose brief takes the first new group, `CHALLENGE_ROUND` + 1 before the last round, `CHALLENGE_DONE` = true in it; `pause` (a `**Fixable:** false` task, an in-goal count that did not fall from round 1 to round 2 (`trend` `stuck` or `worse`, held as `CHALLENGE_TREND` with `CHALLENGE_IN_GOAL_COUNTS`; the Decision Pause asks about each task of `CHALLENGE_TASKS`), or more findings than one merge takes, which writes nothing and lists the in-goal locations as `CHALLENGE_OVERFLOW_LOCATIONS`) → § Decision Pause. A re-run on the same reports appends nothing. Exit 22 (a report not in task-block form) or exit 23 (the findings fail `plan-check`: a missing `TEST FIRST`, a test cap passed; `problems` printed) → reviewers re-run once with the reason in their Context, then Failure Path. Resumed into an open challenge Decision Pause → the limit read (`CHALLENGE_MAX`) and sub-steps 2 and 5 run again (the merge finds its tasks in the plan, writes nothing and prints the round's open tasks as `fixTasks`) → back to the pause's question. The challenge row carries the `round` it ran as (`--field=round=`); `bkit status resume` reads it back as `challengeRound` — one more once a challenge's merge wrote tasks (its next row is `build-plan-tasks` or `build-decision`, not `build-run-tests`), at most `CHALLENGE_MAX`; `challengeDone` = true once a last-round challenge row has a route row after it. |
 | 12 — Run Tests | — | `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration`, `static-unit` (§ Local gate scripts) — and saves the full output to `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log`; `--artifact` writes a copy clamped with `debug-evidence` to `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, which rides the step's commit (row `artifacts` + `clamped`), so the log survives the worktree. `.md`, not `.log`: `*.log` is gitignored. Exit 3 (no gate declared) / 4 (gate could not run, 126 / 127) → Failure Path, never a FAIL verdict. Pre-PR: no E2E (CI covers it on the resulting PR). Build does not run the live tier — the @live boundary needs a deployed URL, so it is validated post-merge by the push-only `bkit-tests-live` CI canary and reproduced on demand via `/bkit-debug`; build gates on local tiers only and records no `testsLiveSkipped` (out of build's scope by design, not skipped). A repo gating unit branch-coverage puts `test:coverage:unit` in `bkit:lane:unit`, so this gate and the CI unit lane run the same `package.json` script (one source for the threshold) and a coverage regression fails in the worktree here instead of only on the PR. `TEST_VERDICT` = PASS → Step 15. FAIL with a round left under `build.tests.maxAttempts` → `counters progress --check=build-run-tests --fix=build-failure-remediate`: `trend` `stuck` or `worse` → § Decision Pause (`TESTS_LOOP`: Stop / Try again), else Step 13 without asking; none left → § Decision Pause (`TESTS_LOOP`) when `ask` is true in a session, else Failure Path. |
 | 13 — Failure Diagnose | `@bkit-debug-failure-diagnose` (only if Step 12 FAIL) | Gets `Strategy` and, when any test failed in an earlier round too, `Repeat tests` (`status route` `nextStrategy` / `repeatTests`), as Steps 9 and 10's fix rounds do. Reads the committed Step 12 test log `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`. Writes `build-failure-diagnose-{TEST_ATTEMPT}.md`. Resumed into Steps 13-14 → `TEST_ATTEMPT` is read back (`counters derive --step=build-run-tests --position=current`). |
 | 14 — Failure Remediate | `@bkit-debug-failure-remediate` (only if Step 12 FAIL) | Gets the diagnosis's `Strategy` in its Context (`status route --step=build-failure-diagnose` `strategy`). Writes `build-failure-remediate-{TEST_ATTEMPT}-log.md`. Stub-first artifact + flat append-only log (`DONE —` per fix step; `BLOCKED —` per blocked step, appended via `Bash echo >>`). No skip-done — each attempt is diagnosis-driven and may pick a different strategy. Re-run Step 12 (its next row is the next `TEST_ATTEMPT`). |
diff --git a/.claude/agents/bkit-build-challenge-1.md b/.claude/agents/bkit-build-challenge-1.md
index d569b0cb7..cae287cc2 100644
--- a/.claude/agents/bkit-build-challenge-1.md
+++ b/.claude/agents/bkit-build-challenge-1.md
@@ -65,10 +65,10 @@ autoCompactWindow: 300000
      - Record `partial diff coverage` in the verdict.
      - Limit the findings to the content the diff shows.
 6. Explore each bug and edge-case vector below, favouring depth over breadth:
-   - Null and undefined values: missing guards, gaps in optional chaining, and default values that drift.
-   - Off-by-one errors and boundaries: array indexing, range queries, pagination, and `slice` / `splice` limits.
+   - Null and undefined values: missing guards, optional-chaining gaps and drifting defaults.
+   - Off-by-one errors and boundaries: range queries, pagination, and `slice` / `splice` limits.
    - Error paths: unhandled exceptions, missing error boundaries, silent failures, swallowed rejections, retry storms and timeout gaps. A `catch` that only logs around an irreversible side effect (delete, charge, send, deploy) and carries on is a finding, because that code must fail closed.
-   - Edge cases: empty states, large payloads, Unicode, time zones, zero-length arrays, `NaN` and negative numbers.
+   - Edge cases: empty states, large payloads, Unicode, time zones, `NaN` and negative numbers.
    - Data integrity: races, concurrent mutations, missing constraints, orphaned records, gaps in transactions, and guards or filters relaxed with no compensating limit, which opens a rate, quota or cost-amplification vector.
    - **Static gate:** Do not report a formatting, lint or type-checking problem that the project's static gate checks, but still report one the gate cannot see, such as a type escape or lint suppression that hides a real bug, a change to the gate's own configuration, or a class of problem the project's gate has no check for.
 7. Write one task block per finding under `Findings Log`, in the Output format shape:
@@ -78,13 +78,15 @@ autoCompactWindow: 300000
      - `class` (`mechanical|architectural`).
      - `fixable` (`true|false`).
      - `location` (`file:line`).
+     - `goal`: `in` or `out`, judged against the plan's `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`.
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
+   - A crash or data loss that can happen by accident is always `in`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
    - Number the tasks from 1, worst `severity` first.
-   - `class: mechanical` = a surgical edit with no redesign, such as a missing predicate, join or null guard, a missing column in a test fixture, a test that silently does nothing, a wrong import, a missing re-export, a naming mismatch, or a test client to swap → `fixable: true`.
+   - `class: mechanical` = a surgical edit with no redesign, such as a missing predicate, join or null guard, a missing column in a test fixture, a test that silently does nothing, or a test client to swap → `fixable: true`.
    - `class: architectural` = a redesign, such as a wrong layer or abstraction, an expansion of scope, a multi-step write that is not atomic, a broken design principle, or work that needs the plan or design redone → `fixable: false`. Its `done when` names why no agent can settle it and the decision the owner must make.
 8. Cross-reference each finding against the relevant docs that `.agents/docs.md` lists.
 9. Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each `CRITICAL` task block under `## Findings Log`.
@@ -107,12 +109,12 @@ Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integri
 
 ## Findings Log
 
-[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below. Each block has one or more `TEST FIRST` sub-bullets, within the per-task plan caps that your Context names (tests, test files). **Else** → `None`. Empty in the stub, and filled by appending with a Bash heredoc `>>` as the work goes.]
+[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below, with `TEST FIRST` sub-bullets within your Context's plan caps. **Else** → `None`. Empty in the stub; append with Bash `echo >>`.]
 
 <!-- bkit:task {N} start -->
 
 - [ ] **TASK {N}:** {title}
-      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}`
+      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out}
   - **DONE WHEN:** {end state}
   - **TEST FIRST:**
     - `{test file}` `{test name}` fails on {what goes wrong}
diff --git a/.claude/agents/bkit-build-challenge-2.md b/.claude/agents/bkit-build-challenge-2.md
index 54f6ae265..b1705165d 100644
--- a/.claude/agents/bkit-build-challenge-2.md
+++ b/.claude/agents/bkit-build-challenge-2.md
@@ -64,16 +64,16 @@ autoCompactWindow: 300000
 5. Read the supplied diff in full.
    - **If** its first line says `partial diff coverage`:
      - Record `partial diff coverage` in the verdict.
-     - Its second line lists the files not shown whole. For each one whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it too.
-     - Keep every other file out of scope.
+     - Its second line lists the files not shown whole. For each whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it too.
+     - Skip every other file.
 6. Explore each security vector below on every modified surface, as an attacker would:
-   - Authentication and authorisation: missing checks, gaps in roles or permissions, session and token handling, and privilege escalation.
+   - Authentication and authorisation: missing checks, role or permission gaps, session and token handling, and privilege escalation.
    - Data-access control and tenancy: bypasses of row or tenant policies (e.g. Postgres RLS), missing soft-delete filters (e.g. `deleted_at`), leaked tenant ids, cross-tenant exposure, and policies left stale by a new schema.
-   - Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, prototype pollution and missing schema validation.
+   - Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, and prototype pollution.
    - Secrets: hardcoded keys or tokens, and secrets in logs, errors or the repo.
-   - Data exposure: PII in logs or responses, internal ids, over-fetching, sensitive serialised fields and missing redaction.
-   - The rest of the OWASP Top 10: cryptographic failures, insecure design, misconfiguration, vulnerable dependencies, and identification, integrity or logging failures.
-   - Supply chain: for each new dependency, its CVEs, its maintainers' trustworthiness and its install scripts.
+   - Data exposure: PII in logs or responses, internal ids, over-fetching, and unredacted sensitive serialised fields.
+   - The rest of the OWASP Top 10.
+   - Supply chain: for each new dependency, its CVEs, maintainers' trustworthiness and install scripts.
    - **Static gate:** Do not report a formatting, lint or type-checking problem that the project's static gate checks, but still report one the gate cannot see, such as a type escape or lint suppression that hides a real bug, a change to the gate's own configuration, or a class of problem the project's gate has no check for.
 7. Write one task block per finding under `Findings Log`, in the Output format shape:
    - Fill in every field of the block:
@@ -82,13 +82,16 @@ autoCompactWindow: 300000
      - `class` (`mechanical|architectural`).
      - `fixable` (`true|false`).
      - `location` (`file:line`).
+     - `goal`: `in` or `out`, judged against the plan's `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`.
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
+   - A crash or data loss that can happen by accident is always `in`.
+   - Mark `goal: unnamed-attacker` when the plan does not name the finding's attacker: built from `HIGH`, deferred at `MEDIUM`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
    - Number the tasks from 1, worst `severity` first.
-   - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator or redaction, or a hardcoded secret to move into an env var → `fixable: true`.
+   - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator, redaction or hardcoded secret → `fixable: true`.
    - `class: architectural` = a redesign, such as a wrong auth model, a tenancy boundary in the wrong layer, a data-access policy broken by design, or work that needs the plan or design redone → `fixable: false`. Its `done when` names why no agent can settle it and the decision the owner must make.
 8. Cross-reference each finding against the relevant docs that `.agents/docs.md` lists, including `docs/security.md` when it is present.
 9. Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each `CRITICAL` task block under `## Findings Log`.
@@ -111,12 +114,12 @@ Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-a
 
 ## Findings Log
 
-[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below. Each block has one or more `TEST FIRST` sub-bullets, within the per-task plan caps that your Context names (tests, test files). **Else** → `None`. Empty in the stub, and filled by appending with a Bash heredoc `>>` as the work goes.]
+[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below, with `TEST FIRST` sub-bullets within your Context's plan caps. **Else** → `None`. Empty in the stub; append with Bash `echo >>`.]
 
 <!-- bkit:task {N} start -->
 
 - [ ] **TASK {N}:** {title}
-      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}`
+      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out|unnamed-attacker}
   - **DONE WHEN:** {end state}
   - **TEST FIRST:**
     - `{test file}` `{test name}` fails on {what goes wrong}
diff --git a/.claude/agents/bkit-build-plan-convert.md b/.claude/agents/bkit-build-plan-convert.md
index 9854ca875..ec9eeb0b2 100644
--- a/.claude/agents/bkit-build-plan-convert.md
+++ b/.claude/agents/bkit-build-plan-convert.md
@@ -67,10 +67,10 @@ autoCompactWindow: 300000
      - Mark an irrelevant topic not applicable, with the reason.
      - Record each topic's recommended path, whether it applies, the source used (path and section), coverage, and the gap, alternative evidence and action in the plan's `Documentation Consultation`.
      - Put each `READ` / `UPDATE` line for these documents in the task that needs it.
-2. Read `docs/templates/bkit-plan.md` § `Agent Execution Runbook` for the shape of a group and of a task block. The rules for filling them are the **Runbook tasks**, **TEST FIRST** and **TEST EXCEPTION** clauses above.
+2. Read `docs/templates/bkit-plan.md` § `Agent Execution Runbook` for the shape of a group and of a task block, and fill them by the clauses above.
 3. Set up the plan file:
    - **If** the plan file exists → keep every section except `Agent Execution Runbook` as written (add or refresh `Documentation Consultation` from step 1), and rewrite the runbook.
-   - **Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
+   - **Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Narrative`, `## Success Criteria` and `## Out of Scope` (word for word from the inputs when they carry them), `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
    - In both cases, carry over every end state and test that the inputs name, in their order. You may tighten them, but never weaken them.
 4. Split the work into tasks, each one a testable change, and group the tasks in build order:
    - Keep each group within the per-group plan caps that your Context names (`bkit.workflows.tasks`: tasks, and `TEST FIRST` tests in all).
@@ -80,7 +80,7 @@ autoCompactWindow: 300000
 6. For each `CREATE` file, add one `NEW` row to `Reuse Inventory` that records the search you ran and why nothing existing fits.
 7. Run the supplied check command, at most 3 times in all. Route each run — first match wins:
    - **If** it exits 0 → stop.
-   - **If** it exits non-zero on the third run → stop, and leave the plan as it stands. The caller runs the same check and handles the problems that are left.
+   - **If** it exits non-zero on the third run → stop, and leave the plan as it stands.
    - **If** it exits non-zero → fix each problem its report lists, and run it again.
 
 **Output format:**
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 115f2d82a..7eed621cf 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -54,15 +54,14 @@ description: "Build Feature — Autonomous implementation"
   - Route — first match wins:
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
     - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
-    - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`), then sub-step 2, then sub-step 5.
+    - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `testAttempt` as `TEST_ATTEMPT` and `sourceChanged` as `SOURCE_CHANGED` (null stays unset).
     2. Set `PAUSE_POINT` = `build.{from}`; hold `rerunFrom` as `RERUN_FROM`.
-    3. **If** `from` = `challenge` → restore the round's tasks:
-       - Run Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`).
-       - Run Step 11 sub-steps 2 and 5: the merge writes nothing, printing the round's open tasks.
-       - Hold `fixTasks` as `CHALLENGE_TASKS`.
+    3. **If** `from` = `challenge` → restore the tasks:
+       - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
+       - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
        - NEVER go on to Step 11 sub-step 6: the pause routes.
     4. Route on `status resume`:
        - **If** `questions` = 0 → rewrite using **Decision Pause** step 2's question form:
@@ -196,8 +195,9 @@ An unconfigured host keeps its wait mechanism.
      - Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, or a holistic gap, logged `Fixable: false`) → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - A group-gate failure is never an item: the loop question carries it.
    - **If** `PAUSE_QUESTION` = `CHALLENGE`:
-     - **If** `CHALLENGE_OVERFLOW` is set → the merge wrote nothing to the plan. Write one item per `Location` of each `CRITICAL`, `HIGH` or `MEDIUM` finding in the merged reports: `build-challenge-2.md`, plus `build-challenge-1.md` when the change is large.
-     - **Else** → write one item per task of `CHALLENGE_TASKS` whose block in the plan says `**Fixable:** false`, at any severity.
+     - **If** `CHALLENGE_OVERFLOW` is set → write one item per location in `CHALLENGE_OVERFLOW_LOCATIONS`.
+     - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. `Fix now` with no direction keeps the task as written.
+     - **Else** → write one item per task of `CHALLENGE_TASKS` whose block in the plan says `**Fixable:** false`.
      - Title each item with its task number, if any, then its `Location` in brackets.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
@@ -1075,7 +1075,7 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" counters max --point=build.challenge --file="{STATUS}" --workflow=build
    ```
 
-   Hold `value` as `CHALLENGE_MAX` → sub-step 2. A round over the limit never runs, because sub-step 5's `challenge merge --round` refuses it with exit 2, which goes to the **Failure Path**.
+   Hold `value` as `CHALLENGE_MAX` → sub-step 2. Sub-step 5's `challenge merge --round` refuses a round over the limit with exit 2 → **Failure Path**.
 
 2. Size the change. A change under 300 lines and 10 files, not counting `docs/plans/**`, is small:
    ```bash
@@ -1106,9 +1106,8 @@ This step checks the whole feature against the plan after the last group, and ag
    ```bash
    "{BKIT}" challenge merge --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md" --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}" --round={CHALLENGE_ROUND}
    ```
-   Exit 22 means a report is not in task-block form. Exit 23 means a finding names no test or exceeds the test caps.
-   Route:
-   - **If** exit 0 → hold `route` as `MERGE_ROUTE`, `fixTasks` as `CHALLENGE_TASKS` and `overflow` as `CHALLENGE_OVERFLOW` (empty when absent) → sub-step 6.
+   Each out-of-goal finding becomes an `out-of-goal` deferral row, never a task. Route:
+   - **If** exit 0 → hold `route` as `MERGE_ROUTE`, `fixTasks` as `CHALLENGE_TASKS`, `overflow` as `CHALLENGE_OVERFLOW`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS` (each empty when absent) → sub-step 6.
    - **If** `CHALLENGE_REFORMAT` is not held **and** either exit 22 **or** 23 → set `CHALLENGE_REFORMAT` = true, then re-run sub-steps 3-5 once with one line added to each Context:
      - **If** exit 22 → add `Your last report was not in task-block form: {printed reason}. Write every finding under ## Findings Log as a task block.`
      - **If** exit 23 → hold the printed `problems` and add `Your last findings failed the plan check: {problems}. Give every finding a TEST FIRST within the plan caps.`
diff --git a/.codex/agents/bkit-build-challenge-1.toml b/.codex/agents/bkit-build-challenge-1.toml
index df7b18290..3563b0e2e 100644
--- a/.codex/agents/bkit-build-challenge-1.toml
+++ b/.codex/agents/bkit-build-challenge-1.toml
@@ -52,10 +52,10 @@ developer_instructions = """
      - Record `partial diff coverage` in the verdict.
      - Limit the findings to the content the diff shows.
 6. Explore each bug and edge-case vector below, favouring depth over breadth:
-   - Null and undefined values: missing guards, gaps in optional chaining, and default values that drift.
-   - Off-by-one errors and boundaries: array indexing, range queries, pagination, and `slice` / `splice` limits.
+   - Null and undefined values: missing guards, optional-chaining gaps and drifting defaults.
+   - Off-by-one errors and boundaries: range queries, pagination, and `slice` / `splice` limits.
    - Error paths: unhandled exceptions, missing error boundaries, silent failures, swallowed rejections, retry storms and timeout gaps. A `catch` that only logs around an irreversible side effect (delete, charge, send, deploy) and carries on is a finding, because that code must fail closed.
-   - Edge cases: empty states, large payloads, Unicode, time zones, zero-length arrays, `NaN` and negative numbers.
+   - Edge cases: empty states, large payloads, Unicode, time zones, `NaN` and negative numbers.
    - Data integrity: races, concurrent mutations, missing constraints, orphaned records, gaps in transactions, and guards or filters relaxed with no compensating limit, which opens a rate, quota or cost-amplification vector.
    - **Static gate:** Do not report a formatting, lint or type-checking problem that the project's static gate checks, but still report one the gate cannot see, such as a type escape or lint suppression that hides a real bug, a change to the gate's own configuration, or a class of problem the project's gate has no check for.
 7. Write one task block per finding under `Findings Log`, in the Output format shape:
@@ -65,13 +65,15 @@ developer_instructions = """
      - `class` (`mechanical|architectural`).
      - `fixable` (`true|false`).
      - `location` (`file:line`).
+     - `goal`: `in` or `out`, judged against the plan's `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`.
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
+   - A crash or data loss that can happen by accident is always `in`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
    - Number the tasks from 1, worst `severity` first.
-   - `class: mechanical` = a surgical edit with no redesign, such as a missing predicate, join or null guard, a missing column in a test fixture, a test that silently does nothing, a wrong import, a missing re-export, a naming mismatch, or a test client to swap → `fixable: true`.
+   - `class: mechanical` = a surgical edit with no redesign, such as a missing predicate, join or null guard, a missing column in a test fixture, a test that silently does nothing, or a test client to swap → `fixable: true`.
    - `class: architectural` = a redesign, such as a wrong layer or abstraction, an expansion of scope, a multi-step write that is not atomic, a broken design principle, or work that needs the plan or design redone → `fixable: false`. Its `done when` names why no agent can settle it and the decision the owner must make.
 8. Cross-reference each finding against the relevant docs that `.agents/docs.md` lists.
 9. Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each `CRITICAL` task block under `## Findings Log`.
@@ -94,12 +96,12 @@ Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integri
 
 ## Findings Log
 
-[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below. Each block has one or more `TEST FIRST` sub-bullets, within the per-task plan caps that your Context names (tests, test files). **Else** → `None`. Empty in the stub, and filled by appending with a Bash heredoc `>>` as the work goes.]
+[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below, with `TEST FIRST` sub-bullets within your Context's plan caps. **Else** → `None`. Empty in the stub; append with Bash `echo >>`.]
 
 <!-- bkit:task {N} start -->
 
 - [ ] **TASK {N}:** {title}
-      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}`
+      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out}
   - **DONE WHEN:** {end state}
   - **TEST FIRST:**
     - `{test file}` `{test name}` fails on {what goes wrong}
diff --git a/.codex/agents/bkit-build-challenge-2.toml b/.codex/agents/bkit-build-challenge-2.toml
index e39d56458..2b230a6a5 100644
--- a/.codex/agents/bkit-build-challenge-2.toml
+++ b/.codex/agents/bkit-build-challenge-2.toml
@@ -51,16 +51,16 @@ developer_instructions = """
 5. Read the supplied diff in full.
    - **If** its first line says `partial diff coverage`:
      - Record `partial diff coverage` in the verdict.
-     - Its second line lists the files not shown whole. For each one whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it too.
-     - Keep every other file out of scope.
+     - Its second line lists the files not shown whole. For each whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it too.
+     - Skip every other file.
 6. Explore each security vector below on every modified surface, as an attacker would:
-   - Authentication and authorisation: missing checks, gaps in roles or permissions, session and token handling, and privilege escalation.
+   - Authentication and authorisation: missing checks, role or permission gaps, session and token handling, and privilege escalation.
    - Data-access control and tenancy: bypasses of row or tenant policies (e.g. Postgres RLS), missing soft-delete filters (e.g. `deleted_at`), leaked tenant ids, cross-tenant exposure, and policies left stale by a new schema.
-   - Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, prototype pollution and missing schema validation.
+   - Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, and prototype pollution.
    - Secrets: hardcoded keys or tokens, and secrets in logs, errors or the repo.
-   - Data exposure: PII in logs or responses, internal ids, over-fetching, sensitive serialised fields and missing redaction.
-   - The rest of the OWASP Top 10: cryptographic failures, insecure design, misconfiguration, vulnerable dependencies, and identification, integrity or logging failures.
-   - Supply chain: for each new dependency, its CVEs, its maintainers' trustworthiness and its install scripts.
+   - Data exposure: PII in logs or responses, internal ids, over-fetching, and unredacted sensitive serialised fields.
+   - The rest of the OWASP Top 10.
+   - Supply chain: for each new dependency, its CVEs, maintainers' trustworthiness and install scripts.
    - **Static gate:** Do not report a formatting, lint or type-checking problem that the project's static gate checks, but still report one the gate cannot see, such as a type escape or lint suppression that hides a real bug, a change to the gate's own configuration, or a class of problem the project's gate has no check for.
 7. Write one task block per finding under `Findings Log`, in the Output format shape:
    - Fill in every field of the block:
@@ -69,13 +69,16 @@ developer_instructions = """
      - `class` (`mechanical|architectural`).
      - `fixable` (`true|false`).
      - `location` (`file:line`).
+     - `goal`: `in` or `out`, judged against the plan's `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`.
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
+   - A crash or data loss that can happen by accident is always `in`.
+   - Mark `goal: unnamed-attacker` when the plan does not name the finding's attacker: built from `HIGH`, deferred at `MEDIUM`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
    - Number the tasks from 1, worst `severity` first.
-   - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator or redaction, or a hardcoded secret to move into an env var → `fixable: true`.
+   - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator, redaction or hardcoded secret → `fixable: true`.
    - `class: architectural` = a redesign, such as a wrong auth model, a tenancy boundary in the wrong layer, a data-access policy broken by design, or work that needs the plan or design redone → `fixable: false`. Its `done when` names why no agent can settle it and the decision the owner must make.
 8. Cross-reference each finding against the relevant docs that `.agents/docs.md` lists, including `docs/security.md` when it is present.
 9. Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each `CRITICAL` task block under `## Findings Log`.
@@ -98,12 +101,12 @@ Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-a
 
 ## Findings Log
 
-[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below. Each block has one or more `TEST FIRST` sub-bullets, within the per-task plan caps that your Context names (tests, test files). **Else** → `None`. Empty in the stub, and filled by appending with a Bash heredoc `>>` as the work goes.]
+[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below, with `TEST FIRST` sub-bullets within your Context's plan caps. **Else** → `None`. Empty in the stub; append with Bash `echo >>`.]
 
 <!-- bkit:task {N} start -->
 
 - [ ] **TASK {N}:** {title}
-      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}`
+      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out|unnamed-attacker}
   - **DONE WHEN:** {end state}
   - **TEST FIRST:**
     - `{test file}` `{test name}` fails on {what goes wrong}
diff --git a/.codex/agents/bkit-build-plan-convert.toml b/.codex/agents/bkit-build-plan-convert.toml
index 823858b82..d1c259a57 100644
--- a/.codex/agents/bkit-build-plan-convert.toml
+++ b/.codex/agents/bkit-build-plan-convert.toml
@@ -54,10 +54,10 @@ developer_instructions = """
      - Mark an irrelevant topic not applicable, with the reason.
      - Record each topic's recommended path, whether it applies, the source used (path and section), coverage, and the gap, alternative evidence and action in the plan's `Documentation Consultation`.
      - Put each `READ` / `UPDATE` line for these documents in the task that needs it.
-2. Read `docs/templates/bkit-plan.md` § `Agent Execution Runbook` for the shape of a group and of a task block. The rules for filling them are the **Runbook tasks**, **TEST FIRST** and **TEST EXCEPTION** clauses above.
+2. Read `docs/templates/bkit-plan.md` § `Agent Execution Runbook` for the shape of a group and of a task block, and fill them by the clauses above.
 3. Set up the plan file:
    - **If** the plan file exists → keep every section except `Agent Execution Runbook` as written (add or refresh `Documentation Consultation` from step 1), and rewrite the runbook.
-   - **Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
+   - **Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Narrative`, `## Success Criteria` and `## Out of Scope` (word for word from the inputs when they carry them), `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
    - In both cases, carry over every end state and test that the inputs name, in their order. You may tighten them, but never weaken them.
 4. Split the work into tasks, each one a testable change, and group the tasks in build order:
    - Keep each group within the per-group plan caps that your Context names (`bkit.workflows.tasks`: tasks, and `TEST FIRST` tests in all).
@@ -67,7 +67,7 @@ developer_instructions = """
 6. For each `CREATE` file, add one `NEW` row to `Reuse Inventory` that records the search you ran and why nothing existing fits.
 7. Run the supplied check command, at most 3 times in all. Route each run — first match wins:
    - **If** it exits 0 → stop.
-   - **If** it exits non-zero on the third run → stop, and leave the plan as it stands. The caller runs the same check and handles the problems that are left.
+   - **If** it exits non-zero on the third run → stop, and leave the plan as it stands.
    - **If** it exits non-zero → fix each problem its report lists, and run it again.
 
 **Output format:**
diff --git a/.cursor/agents/bkit-build-challenge-1.md b/.cursor/agents/bkit-build-challenge-1.md
index ebf4a5184..e1b276141 100644
--- a/.cursor/agents/bkit-build-challenge-1.md
+++ b/.cursor/agents/bkit-build-challenge-1.md
@@ -62,10 +62,10 @@ tools:
      - Record `partial diff coverage` in the verdict.
      - Limit the findings to the content the diff shows.
 6. Explore each bug and edge-case vector below, favouring depth over breadth:
-   - Null and undefined values: missing guards, gaps in optional chaining, and default values that drift.
-   - Off-by-one errors and boundaries: array indexing, range queries, pagination, and `slice` / `splice` limits.
+   - Null and undefined values: missing guards, optional-chaining gaps and drifting defaults.
+   - Off-by-one errors and boundaries: range queries, pagination, and `slice` / `splice` limits.
    - Error paths: unhandled exceptions, missing error boundaries, silent failures, swallowed rejections, retry storms and timeout gaps. A `catch` that only logs around an irreversible side effect (delete, charge, send, deploy) and carries on is a finding, because that code must fail closed.
-   - Edge cases: empty states, large payloads, Unicode, time zones, zero-length arrays, `NaN` and negative numbers.
+   - Edge cases: empty states, large payloads, Unicode, time zones, `NaN` and negative numbers.
    - Data integrity: races, concurrent mutations, missing constraints, orphaned records, gaps in transactions, and guards or filters relaxed with no compensating limit, which opens a rate, quota or cost-amplification vector.
    - **Static gate:** Do not report a formatting, lint or type-checking problem that the project's static gate checks, but still report one the gate cannot see, such as a type escape or lint suppression that hides a real bug, a change to the gate's own configuration, or a class of problem the project's gate has no check for.
 7. Write one task block per finding under `Findings Log`, in the Output format shape:
@@ -75,13 +75,15 @@ tools:
      - `class` (`mechanical|architectural`).
      - `fixable` (`true|false`).
      - `location` (`file:line`).
+     - `goal`: `in` or `out`, judged against the plan's `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`.
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
+   - A crash or data loss that can happen by accident is always `in`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
    - Number the tasks from 1, worst `severity` first.
-   - `class: mechanical` = a surgical edit with no redesign, such as a missing predicate, join or null guard, a missing column in a test fixture, a test that silently does nothing, a wrong import, a missing re-export, a naming mismatch, or a test client to swap → `fixable: true`.
+   - `class: mechanical` = a surgical edit with no redesign, such as a missing predicate, join or null guard, a missing column in a test fixture, a test that silently does nothing, or a test client to swap → `fixable: true`.
    - `class: architectural` = a redesign, such as a wrong layer or abstraction, an expansion of scope, a multi-step write that is not atomic, a broken design principle, or work that needs the plan or design redone → `fixable: false`. Its `done when` names why no agent can settle it and the decision the owner must make.
 8. Cross-reference each finding against the relevant docs that `.agents/docs.md` lists.
 9. Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each `CRITICAL` task block under `## Findings Log`.
@@ -104,12 +106,12 @@ Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integri
 
 ## Findings Log
 
-[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below. Each block has one or more `TEST FIRST` sub-bullets, within the per-task plan caps that your Context names (tests, test files). **Else** → `None`. Empty in the stub, and filled by appending with a Bash heredoc `>>` as the work goes.]
+[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below, with `TEST FIRST` sub-bullets within your Context's plan caps. **Else** → `None`. Empty in the stub; append with Bash `echo >>`.]
 
 <!-- bkit:task {N} start -->
 
 - [ ] **TASK {N}:** {title}
-      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}`
+      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out}
   - **DONE WHEN:** {end state}
   - **TEST FIRST:**
     - `{test file}` `{test name}` fails on {what goes wrong}
diff --git a/.cursor/agents/bkit-build-challenge-2.md b/.cursor/agents/bkit-build-challenge-2.md
index 6882edd33..27c4373b6 100644
--- a/.cursor/agents/bkit-build-challenge-2.md
+++ b/.cursor/agents/bkit-build-challenge-2.md
@@ -61,16 +61,16 @@ tools:
 5. Read the supplied diff in full.
    - **If** its first line says `partial diff coverage`:
      - Record `partial diff coverage` in the verdict.
-     - Its second line lists the files not shown whole. For each one whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it too.
-     - Keep every other file out of scope.
+     - Its second line lists the files not shown whole. For each whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it too.
+     - Skip every other file.
 6. Explore each security vector below on every modified surface, as an attacker would:
-   - Authentication and authorisation: missing checks, gaps in roles or permissions, session and token handling, and privilege escalation.
+   - Authentication and authorisation: missing checks, role or permission gaps, session and token handling, and privilege escalation.
    - Data-access control and tenancy: bypasses of row or tenant policies (e.g. Postgres RLS), missing soft-delete filters (e.g. `deleted_at`), leaked tenant ids, cross-tenant exposure, and policies left stale by a new schema.
-   - Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, prototype pollution and missing schema validation.
+   - Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, and prototype pollution.
    - Secrets: hardcoded keys or tokens, and secrets in logs, errors or the repo.
-   - Data exposure: PII in logs or responses, internal ids, over-fetching, sensitive serialised fields and missing redaction.
-   - The rest of the OWASP Top 10: cryptographic failures, insecure design, misconfiguration, vulnerable dependencies, and identification, integrity or logging failures.
-   - Supply chain: for each new dependency, its CVEs, its maintainers' trustworthiness and its install scripts.
+   - Data exposure: PII in logs or responses, internal ids, over-fetching, and unredacted sensitive serialised fields.
+   - The rest of the OWASP Top 10.
+   - Supply chain: for each new dependency, its CVEs, maintainers' trustworthiness and install scripts.
    - **Static gate:** Do not report a formatting, lint or type-checking problem that the project's static gate checks, but still report one the gate cannot see, such as a type escape or lint suppression that hides a real bug, a change to the gate's own configuration, or a class of problem the project's gate has no check for.
 7. Write one task block per finding under `Findings Log`, in the Output format shape:
    - Fill in every field of the block:
@@ -79,13 +79,16 @@ tools:
      - `class` (`mechanical|architectural`).
      - `fixable` (`true|false`).
      - `location` (`file:line`).
+     - `goal`: `in` or `out`, judged against the plan's `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`.
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
+   - A crash or data loss that can happen by accident is always `in`.
+   - Mark `goal: unnamed-attacker` when the plan does not name the finding's attacker: built from `HIGH`, deferred at `MEDIUM`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
    - Number the tasks from 1, worst `severity` first.
-   - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator or redaction, or a hardcoded secret to move into an env var → `fixable: true`.
+   - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator, redaction or hardcoded secret → `fixable: true`.
    - `class: architectural` = a redesign, such as a wrong auth model, a tenancy boundary in the wrong layer, a data-access policy broken by design, or work that needs the plan or design redone → `fixable: false`. Its `done when` names why no agent can settle it and the decision the owner must make.
 8. Cross-reference each finding against the relevant docs that `.agents/docs.md` lists, including `docs/security.md` when it is present.
 9. Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each `CRITICAL` task block under `## Findings Log`.
@@ -108,12 +111,12 @@ Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-a
 
 ## Findings Log
 
-[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below. Each block has one or more `TEST FIRST` sub-bullets, within the per-task plan caps that your Context names (tests, test files). **Else** → `None`. Empty in the stub, and filled by appending with a Bash heredoc `>>` as the work goes.]
+[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below, with `TEST FIRST` sub-bullets within your Context's plan caps. **Else** → `None`. Empty in the stub; append with Bash `echo >>`.]
 
 <!-- bkit:task {N} start -->
 
 - [ ] **TASK {N}:** {title}
-      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}`
+      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out|unnamed-attacker}
   - **DONE WHEN:** {end state}
   - **TEST FIRST:**
     - `{test file}` `{test name}` fails on {what goes wrong}
diff --git a/.cursor/agents/bkit-build-plan-convert.md b/.cursor/agents/bkit-build-plan-convert.md
index 4a9f7214e..0dc726c48 100644
--- a/.cursor/agents/bkit-build-plan-convert.md
+++ b/.cursor/agents/bkit-build-plan-convert.md
@@ -64,10 +64,10 @@ tools:
      - Mark an irrelevant topic not applicable, with the reason.
      - Record each topic's recommended path, whether it applies, the source used (path and section), coverage, and the gap, alternative evidence and action in the plan's `Documentation Consultation`.
      - Put each `READ` / `UPDATE` line for these documents in the task that needs it.
-2. Read `docs/templates/bkit-plan.md` § `Agent Execution Runbook` for the shape of a group and of a task block. The rules for filling them are the **Runbook tasks**, **TEST FIRST** and **TEST EXCEPTION** clauses above.
+2. Read `docs/templates/bkit-plan.md` § `Agent Execution Runbook` for the shape of a group and of a task block, and fill them by the clauses above.
 3. Set up the plan file:
    - **If** the plan file exists → keep every section except `Agent Execution Runbook` as written (add or refresh `Documentation Consultation` from step 1), and rewrite the runbook.
-   - **Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
+   - **Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Narrative`, `## Success Criteria` and `## Out of Scope` (word for word from the inputs when they carry them), `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
    - In both cases, carry over every end state and test that the inputs name, in their order. You may tighten them, but never weaken them.
 4. Split the work into tasks, each one a testable change, and group the tasks in build order:
    - Keep each group within the per-group plan caps that your Context names (`bkit.workflows.tasks`: tasks, and `TEST FIRST` tests in all).
@@ -77,7 +77,7 @@ tools:
 6. For each `CREATE` file, add one `NEW` row to `Reuse Inventory` that records the search you ran and why nothing existing fits.
 7. Run the supplied check command, at most 3 times in all. Route each run — first match wins:
    - **If** it exits 0 → stop.
-   - **If** it exits non-zero on the third run → stop, and leave the plan as it stands. The caller runs the same check and handles the problems that are left.
+   - **If** it exits non-zero on the third run → stop, and leave the plan as it stands.
    - **If** it exits non-zero → fix each problem its report lists, and run it again.
 
 **Output format:**
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 2d1a89e57..e634cbfdd 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -53,15 +53,14 @@ Build Feature — Autonomous implementation
   - Route — first match wins:
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
     - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
-    - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`), then sub-step 2, then sub-step 5.
+    - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `testAttempt` as `TEST_ATTEMPT` and `sourceChanged` as `SOURCE_CHANGED` (null stays unset).
     2. Set `PAUSE_POINT` = `build.{from}`; hold `rerunFrom` as `RERUN_FROM`.
-    3. **If** `from` = `challenge` → restore the round's tasks:
-       - Run Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`).
-       - Run Step 11 sub-steps 2 and 5: the merge writes nothing, printing the round's open tasks.
-       - Hold `fixTasks` as `CHALLENGE_TASKS`.
+    3. **If** `from` = `challenge` → restore the tasks:
+       - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
+       - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
        - NEVER go on to Step 11 sub-step 6: the pause routes.
     4. Route on `status resume`:
        - **If** `questions` = 0 → rewrite using **Decision Pause** step 2's question form:
@@ -195,8 +194,9 @@ An unconfigured host keeps its wait mechanism.
      - Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, or a holistic gap, logged `Fixable: false`) → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - A group-gate failure is never an item: the loop question carries it.
    - **If** `PAUSE_QUESTION` = `CHALLENGE`:
-     - **If** `CHALLENGE_OVERFLOW` is set → the merge wrote nothing to the plan. Write one item per `Location` of each `CRITICAL`, `HIGH` or `MEDIUM` finding in the merged reports: `build-challenge-2.md`, plus `build-challenge-1.md` when the change is large.
-     - **Else** → write one item per task of `CHALLENGE_TASKS` whose block in the plan says `**Fixable:** false`, at any severity.
+     - **If** `CHALLENGE_OVERFLOW` is set → write one item per location in `CHALLENGE_OVERFLOW_LOCATIONS`.
+     - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. `Fix now` with no direction keeps the task as written.
+     - **Else** → write one item per task of `CHALLENGE_TASKS` whose block in the plan says `**Fixable:** false`.
      - Title each item with its task number, if any, then its `Location` in brackets.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
@@ -1074,7 +1074,7 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" counters max --point=build.challenge --file="{STATUS}" --workflow=build
    ```
 
-   Hold `value` as `CHALLENGE_MAX` → sub-step 2. A round over the limit never runs, because sub-step 5's `challenge merge --round` refuses it with exit 2, which goes to the **Failure Path**.
+   Hold `value` as `CHALLENGE_MAX` → sub-step 2. Sub-step 5's `challenge merge --round` refuses a round over the limit with exit 2 → **Failure Path**.
 
 2. Size the change. A change under 300 lines and 10 files, not counting `docs/plans/**`, is small:
    ```bash
@@ -1105,9 +1105,8 @@ This step checks the whole feature against the plan after the last group, and ag
    ```bash
    "{BKIT}" challenge merge --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md" --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}" --round={CHALLENGE_ROUND}
    ```
-   Exit 22 means a report is not in task-block form. Exit 23 means a finding names no test or exceeds the test caps.
-   Route:
-   - **If** exit 0 → hold `route` as `MERGE_ROUTE`, `fixTasks` as `CHALLENGE_TASKS` and `overflow` as `CHALLENGE_OVERFLOW` (empty when absent) → sub-step 6.
+   Each out-of-goal finding becomes an `out-of-goal` deferral row, never a task. Route:
+   - **If** exit 0 → hold `route` as `MERGE_ROUTE`, `fixTasks` as `CHALLENGE_TASKS`, `overflow` as `CHALLENGE_OVERFLOW`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS` (each empty when absent) → sub-step 6.
    - **If** `CHALLENGE_REFORMAT` is not held **and** either exit 22 **or** 23 → set `CHALLENGE_REFORMAT` = true, then re-run sub-steps 3-5 once with one line added to each Context:
      - **If** exit 22 → add `Your last report was not in task-block form: {printed reason}. Write every finding under ## Findings Log as a task block.`
      - **If** exit 23 → hold the printed `problems` and add `Your last findings failed the plan check: {problems}. Give every finding a TEST FIRST within the plan caps.`
diff --git a/.opencode/agents/bkit-build-challenge-1.md b/.opencode/agents/bkit-build-challenge-1.md
index 358167d14..30929d314 100644
--- a/.opencode/agents/bkit-build-challenge-1.md
+++ b/.opencode/agents/bkit-build-challenge-1.md
@@ -63,10 +63,10 @@ tools:
      - Record `partial diff coverage` in the verdict.
      - Limit the findings to the content the diff shows.
 6. Explore each bug and edge-case vector below, favouring depth over breadth:
-   - Null and undefined values: missing guards, gaps in optional chaining, and default values that drift.
-   - Off-by-one errors and boundaries: array indexing, range queries, pagination, and `slice` / `splice` limits.
+   - Null and undefined values: missing guards, optional-chaining gaps and drifting defaults.
+   - Off-by-one errors and boundaries: range queries, pagination, and `slice` / `splice` limits.
    - Error paths: unhandled exceptions, missing error boundaries, silent failures, swallowed rejections, retry storms and timeout gaps. A `catch` that only logs around an irreversible side effect (delete, charge, send, deploy) and carries on is a finding, because that code must fail closed.
-   - Edge cases: empty states, large payloads, Unicode, time zones, zero-length arrays, `NaN` and negative numbers.
+   - Edge cases: empty states, large payloads, Unicode, time zones, `NaN` and negative numbers.
    - Data integrity: races, concurrent mutations, missing constraints, orphaned records, gaps in transactions, and guards or filters relaxed with no compensating limit, which opens a rate, quota or cost-amplification vector.
    - **Static gate:** Do not report a formatting, lint or type-checking problem that the project's static gate checks, but still report one the gate cannot see, such as a type escape or lint suppression that hides a real bug, a change to the gate's own configuration, or a class of problem the project's gate has no check for.
 7. Write one task block per finding under `Findings Log`, in the Output format shape:
@@ -76,13 +76,15 @@ tools:
      - `class` (`mechanical|architectural`).
      - `fixable` (`true|false`).
      - `location` (`file:line`).
+     - `goal`: `in` or `out`, judged against the plan's `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`.
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
+   - A crash or data loss that can happen by accident is always `in`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
    - Number the tasks from 1, worst `severity` first.
-   - `class: mechanical` = a surgical edit with no redesign, such as a missing predicate, join or null guard, a missing column in a test fixture, a test that silently does nothing, a wrong import, a missing re-export, a naming mismatch, or a test client to swap → `fixable: true`.
+   - `class: mechanical` = a surgical edit with no redesign, such as a missing predicate, join or null guard, a missing column in a test fixture, a test that silently does nothing, or a test client to swap → `fixable: true`.
    - `class: architectural` = a redesign, such as a wrong layer or abstraction, an expansion of scope, a multi-step write that is not atomic, a broken design principle, or work that needs the plan or design redone → `fixable: false`. Its `done when` names why no agent can settle it and the decision the owner must make.
 8. Cross-reference each finding against the relevant docs that `.agents/docs.md` lists.
 9. Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each `CRITICAL` task block under `## Findings Log`.
@@ -105,12 +107,12 @@ Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integri
 
 ## Findings Log
 
-[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below. Each block has one or more `TEST FIRST` sub-bullets, within the per-task plan caps that your Context names (tests, test files). **Else** → `None`. Empty in the stub, and filled by appending with a Bash heredoc `>>` as the work goes.]
+[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below, with `TEST FIRST` sub-bullets within your Context's plan caps. **Else** → `None`. Empty in the stub; append with Bash `echo >>`.]
 
 <!-- bkit:task {N} start -->
 
 - [ ] **TASK {N}:** {title}
-      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}`
+      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out}
   - **DONE WHEN:** {end state}
   - **TEST FIRST:**
     - `{test file}` `{test name}` fails on {what goes wrong}
diff --git a/.opencode/agents/bkit-build-challenge-2.md b/.opencode/agents/bkit-build-challenge-2.md
index 3aa175246..d208c3d85 100644
--- a/.opencode/agents/bkit-build-challenge-2.md
+++ b/.opencode/agents/bkit-build-challenge-2.md
@@ -62,16 +62,16 @@ tools:
 5. Read the supplied diff in full.
    - **If** its first line says `partial diff coverage`:
      - Record `partial diff coverage` in the verdict.
-     - Its second line lists the files not shown whole. For each one whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it too.
-     - Keep every other file out of scope.
+     - Its second line lists the files not shown whole. For each whose path touches auth, sessions, permissions, data-access policies, secrets or input handling, run `git diff <range> -- <file>` with the range its first line names, and challenge it too.
+     - Skip every other file.
 6. Explore each security vector below on every modified surface, as an attacker would:
-   - Authentication and authorisation: missing checks, gaps in roles or permissions, session and token handling, and privilege escalation.
+   - Authentication and authorisation: missing checks, role or permission gaps, session and token handling, and privilege escalation.
    - Data-access control and tenancy: bypasses of row or tenant policies (e.g. Postgres RLS), missing soft-delete filters (e.g. `deleted_at`), leaked tenant ids, cross-tenant exposure, and policies left stale by a new schema.
-   - Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, prototype pollution and missing schema validation.
+   - Input validation: injection (SQL, NoSQL, command), path traversal, SSRF, XSS, deserialisation, and prototype pollution.
    - Secrets: hardcoded keys or tokens, and secrets in logs, errors or the repo.
-   - Data exposure: PII in logs or responses, internal ids, over-fetching, sensitive serialised fields and missing redaction.
-   - The rest of the OWASP Top 10: cryptographic failures, insecure design, misconfiguration, vulnerable dependencies, and identification, integrity or logging failures.
-   - Supply chain: for each new dependency, its CVEs, its maintainers' trustworthiness and its install scripts.
+   - Data exposure: PII in logs or responses, internal ids, over-fetching, and unredacted sensitive serialised fields.
+   - The rest of the OWASP Top 10.
+   - Supply chain: for each new dependency, its CVEs, maintainers' trustworthiness and install scripts.
    - **Static gate:** Do not report a formatting, lint or type-checking problem that the project's static gate checks, but still report one the gate cannot see, such as a type escape or lint suppression that hides a real bug, a change to the gate's own configuration, or a class of problem the project's gate has no check for.
 7. Write one task block per finding under `Findings Log`, in the Output format shape:
    - Fill in every field of the block:
@@ -80,13 +80,16 @@ tools:
      - `class` (`mechanical|architectural`).
      - `fixable` (`true|false`).
      - `location` (`file:line`).
+     - `goal`: `in` or `out`, judged against the plan's `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`.
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
+   - A crash or data loss that can happen by accident is always `in`.
+   - Mark `goal: unnamed-attacker` when the plan does not name the finding's attacker: built from `HIGH`, deferred at `MEDIUM`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
    - Number the tasks from 1, worst `severity` first.
-   - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator or redaction, or a hardcoded secret to move into an env var → `fixable: true`.
+   - `class: mechanical` = a surgical edit with no redesign, such as a missing soft-delete filter, auth check, input validator, redaction or hardcoded secret → `fixable: true`.
    - `class: architectural` = a redesign, such as a wrong auth model, a tenancy boundary in the wrong layer, a data-access policy broken by design, or work that needs the plan or design redone → `fixable: false`. Its `done when` names why no agent can settle it and the decision the owner must make.
 8. Cross-reference each finding against the relevant docs that `.agents/docs.md` lists, including `docs/security.md` when it is present.
 9. Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each `CRITICAL` task block under `## Findings Log`.
@@ -109,12 +112,12 @@ Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-a
 
 ## Findings Log
 
-[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below. Each block has one or more `TEST FIRST` sub-bullets, within the per-task plan caps that your Context names (tests, test files). **Else** → `None`. Empty in the stub, and filled by appending with a Bash heredoc `>>` as the work goes.]
+[**If** `Verdict` = `CONCERNS` **or** `FAIL` → one task block per finding, in the shape below, with `TEST FIRST` sub-bullets within your Context's plan caps. **Else** → `None`. Empty in the stub; append with Bash `echo >>`.]
 
 <!-- bkit:task {N} start -->
 
 - [ ] **TASK {N}:** {title}
-      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}`
+      **Severity:** {CRITICAL|HIGH|MEDIUM|LOW} · **Class:** {mechanical|architectural} · **Fixable:** {true|false} · **Location:** `{file}:{line}` · **Goal:** {in|out|unnamed-attacker}
   - **DONE WHEN:** {end state}
   - **TEST FIRST:**
     - `{test file}` `{test name}` fails on {what goes wrong}
diff --git a/.opencode/agents/bkit-build-plan-convert.md b/.opencode/agents/bkit-build-plan-convert.md
index d74e64b29..c90e9fdac 100644
--- a/.opencode/agents/bkit-build-plan-convert.md
+++ b/.opencode/agents/bkit-build-plan-convert.md
@@ -65,10 +65,10 @@ tools:
      - Mark an irrelevant topic not applicable, with the reason.
      - Record each topic's recommended path, whether it applies, the source used (path and section), coverage, and the gap, alternative evidence and action in the plan's `Documentation Consultation`.
      - Put each `READ` / `UPDATE` line for these documents in the task that needs it.
-2. Read `docs/templates/bkit-plan.md` § `Agent Execution Runbook` for the shape of a group and of a task block. The rules for filling them are the **Runbook tasks**, **TEST FIRST** and **TEST EXCEPTION** clauses above.
+2. Read `docs/templates/bkit-plan.md` § `Agent Execution Runbook` for the shape of a group and of a task block, and fill them by the clauses above.
 3. Set up the plan file:
    - **If** the plan file exists → keep every section except `Agent Execution Runbook` as written (add or refresh `Documentation Consultation` from step 1), and rewrite the runbook.
-   - **Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
+   - **Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Narrative`, `## Success Criteria` and `## Out of Scope` (word for word from the inputs when they carry them), `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
    - In both cases, carry over every end state and test that the inputs name, in their order. You may tighten them, but never weaken them.
 4. Split the work into tasks, each one a testable change, and group the tasks in build order:
    - Keep each group within the per-group plan caps that your Context names (`bkit.workflows.tasks`: tasks, and `TEST FIRST` tests in all).
@@ -78,7 +78,7 @@ tools:
 6. For each `CREATE` file, add one `NEW` row to `Reuse Inventory` that records the search you ran and why nothing existing fits.
 7. Run the supplied check command, at most 3 times in all. Route each run — first match wins:
    - **If** it exits 0 → stop.
-   - **If** it exits non-zero on the third run → stop, and leave the plan as it stands. The caller runs the same check and handles the problems that are left.
+   - **If** it exits non-zero on the third run → stop, and leave the plan as it stands.
    - **If** it exits non-zero → fix each problem its report lists, and run it again.
 
 **Output format:**
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index c46420483..c95d2cd73 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -57,15 +57,14 @@ $ARGUMENTS
   - Route — first match wins:
     - **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
     - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
-    - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`), then sub-step 2, then sub-step 5.
+    - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `testAttempt` as `TEST_ATTEMPT` and `sourceChanged` as `SOURCE_CHANGED` (null stays unset).
     2. Set `PAUSE_POINT` = `build.{from}`; hold `rerunFrom` as `RERUN_FROM`.
-    3. **If** `from` = `challenge` → restore the round's tasks:
-       - Run Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`).
-       - Run Step 11 sub-steps 2 and 5: the merge writes nothing, printing the round's open tasks.
-       - Hold `fixTasks` as `CHALLENGE_TASKS`.
+    3. **If** `from` = `challenge` → restore the tasks:
+       - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
+       - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
        - NEVER go on to Step 11 sub-step 6: the pause routes.
     4. Route on `status resume`:
        - **If** `questions` = 0 → rewrite using **Decision Pause** step 2's question form:
@@ -199,8 +198,9 @@ An unconfigured host keeps its wait mechanism.
      - Any unfixable gap (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, `test-loosened`, or a holistic gap, logged `Fixable: false`) → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - A group-gate failure is never an item: the loop question carries it.
    - **If** `PAUSE_QUESTION` = `CHALLENGE`:
-     - **If** `CHALLENGE_OVERFLOW` is set → the merge wrote nothing to the plan. Write one item per `Location` of each `CRITICAL`, `HIGH` or `MEDIUM` finding in the merged reports: `build-challenge-2.md`, plus `build-challenge-1.md` when the change is large.
-     - **Else** → write one item per task of `CHALLENGE_TASKS` whose block in the plan says `**Fixable:** false`, at any severity.
+     - **If** `CHALLENGE_OVERFLOW` is set → write one item per location in `CHALLENGE_OVERFLOW_LOCATIONS`.
+     - **If** `CHALLENGE_TREND` is `stuck` or `worse` → write one item per task of `CHALLENGE_TASKS`, naming the in-goal counts in `CHALLENGE_IN_GOAL_COUNTS`. `Fix now` with no direction keeps the task as written.
+     - **Else** → write one item per task of `CHALLENGE_TASKS` whose block in the plan says `**Fixable:** false`.
      - Title each item with its task number, if any, then its `Location` in brackets.
      - **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
@@ -1078,7 +1078,7 @@ This step checks the whole feature against the plan after the last group, and ag
    "{BKIT}" counters max --point=build.challenge --file="{STATUS}" --workflow=build
    ```
 
-   Hold `value` as `CHALLENGE_MAX` → sub-step 2. A round over the limit never runs, because sub-step 5's `challenge merge --round` refuses it with exit 2, which goes to the **Failure Path**.
+   Hold `value` as `CHALLENGE_MAX` → sub-step 2. Sub-step 5's `challenge merge --round` refuses a round over the limit with exit 2 → **Failure Path**.
 
 2. Size the change. A change under 300 lines and 10 files, not counting `docs/plans/**`, is small:
    ```bash
@@ -1109,9 +1109,8 @@ This step checks the whole feature against the plan after the last group, and ag
    ```bash
    "{BKIT}" challenge merge --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md" --report="docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --log="docs/plans/{YYYYMM}/logs/{FID}" --round={CHALLENGE_ROUND}
    ```
-   Exit 22 means a report is not in task-block form. Exit 23 means a finding names no test or exceeds the test caps.
-   Route:
-   - **If** exit 0 → hold `route` as `MERGE_ROUTE`, `fixTasks` as `CHALLENGE_TASKS` and `overflow` as `CHALLENGE_OVERFLOW` (empty when absent) → sub-step 6.
+   Each out-of-goal finding becomes an `out-of-goal` deferral row, never a task. Route:
+   - **If** exit 0 → hold `route` as `MERGE_ROUTE`, `fixTasks` as `CHALLENGE_TASKS`, `overflow` as `CHALLENGE_OVERFLOW`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS` (each empty when absent) → sub-step 6.
    - **If** `CHALLENGE_REFORMAT` is not held **and** either exit 22 **or** 23 → set `CHALLENGE_REFORMAT` = true, then re-run sub-steps 3-5 once with one line added to each Context:
      - **If** exit 22 → add `Your last report was not in task-block form: {printed reason}. Write every finding under ## Findings Log as a task block.`
      - **If** exit 23 → hold the printed `problems` and add `Your last findings failed the plan check: {problems}. Give every finding a TEST FIRST within the plan caps.`
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 5b2d8ae9e..3f3ee4739 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -22,6 +22,7 @@ Format: `## [version] — YYYY-MM-DD`
 
 ### Changed
 
+- **The build challenge judges each finding against the plan's goal.** Both reviewers mark each finding `in` or `out` of goal (the security reviewer may also mark `unnamed-attacker`), judged against the plan's `Context & Goals`, `Narrative`, `Success Criteria` and `Out of Scope`. `bkit challenge merge` builds in-goal findings as tasks and writes out-of-goal ones as `out-of-goal` deferral rows, listed in the build summary. From round 2 on, an in-goal count that does not fall pauses the run for the owner before round 2's tasks are built. Plan conversion now copies the issue's `Narrative`, `Success Criteria` and `Out of Scope` into a plan it creates. See [#1177 — Build challenge: judge each finding against the plan's goal](https://github.com/cbartens/bkit/issues/1177).
 - **Antigravity agents run on Gemini 4 Neon and Carbon.** The 12 judging agents are pinned to `gemini-4-neon` and the 28 building agents to `gemini-4-carbon`, in place of `gemini-4-argon` on all 40. Effort is clamped to each model's top rung: `xhigh` on Neon, `high` on Carbon. See [#721 — Model Audit](https://github.com/cbartens/bkit/issues/721).
 - **MCP configuration works the same way on all four hosts.** MCP checks read only repo-local configs (`.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml` and enabled `.agents/plugins/<name>/mcp_config.json`). Serena ships copy-and-own snippets for Codex, OpenCode and Antigravity beside the Claude one. The new `codex-mcp-approval` tip names listed Codex MCP servers that are not yet approved. See [#1123 — Align MCP tool templates and host configs across all four hosts](https://github.com/cbartens/bkit/issues/1123).
 - **The shell hooks own the deny and secret rules on all five hosts.** A shared lexer reads each command the way bash runs it: through wrappers, nested shells, `eval`, here-strings and quoting. A command nested deeper than 3 levels or longer than 256 KiB is refused every time, because the analysis cannot finish it. A force push, `--force-with-lease` included, stays denied. See [#1006 — Make shell hooks own the deny, ask and secret rules](https://github.com/cbartens/bkit/issues/1006) and [#1019 — Git rules and the shell guard disagree: Codex, push, reset, stash](https://github.com/cbartens/bkit/issues/1019).
diff --git a/DETAILS.md b/DETAILS.md
index e1ab5ce7c..6d9c13c77 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>327 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2210 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2214 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>454 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
diff --git a/dist/commands/workflow/context.js b/dist/commands/workflow/context.js
index 192d25c12..846fd583d 100644
--- a/dist/commands/workflow/context.js
+++ b/dist/commands/workflow/context.js
@@ -836,7 +836,7 @@ export function writeDiffArtifact(cwd, out, artifact, range, guard = DIFF_GUARD,
 /** A brief whose work section is over this many bytes warns: the group may not fit one fresh context. */
 export const BRIEF_WORK_WARN_BYTES = 8 * 1024;
 /** The plan sections a brief carries as its why and what, by heading text. */
-const BRIEF_SECTIONS = ["Context & Goals", "Narrative", "Success Criteria", "Out of Scope"];
+export const BRIEF_SECTIONS = ["Context & Goals", "Narrative", "Success Criteria", "Out of Scope"];
 /** The plan-execute logs whose `DONE — TASK N` lines mark a task done. */
 // `build-plan-execute-*` is the log's name from before the step rename: a run in flight
 // across the rename keeps its DONE lines (`docs/migrations.md`).
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 393f89e12..0b3592cb8 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>327 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2210 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2214 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>454 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
@@ -275,7 +275,7 @@ flowchart LR
       subgraph gn_bkit_core_engine_commands_workflow[".bkit/core/engine/commands/workflow"]
         n_bkit_core_engine_commands_workflow_audit_report["audit-report<br/>24 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_branches["branches<br/>140 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_challenge["challenge<br/>41 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_challenge["challenge<br/>45 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>4 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>92 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_counters["counters<br/>30 symbols · 1 files"]
@@ -381,6 +381,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|24| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_worktrees -->|24| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_decisions -->|23| n_bkit_core_engine_commands_workflow_open_decision
+  n_bkit_core_engine_commands_workflow_summary_findings -->|23| n_bkit_core_engine_commands_workflow_challenge
   n_bkit_core_engine_checks_after_tools -->|22| n_bkit_core_engine_install_project_docs
   n_bkit_core_engine_tools_instructions -->|22| n_bkit_core_engine_tools_instructions_sources
   n_bkit_core_engine_commands_workflow_tests -->|21| n_bkit_core_engine_commands_workflow_junit
@@ -431,7 +432,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|14| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_context -->|14| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_summary -->|14| n_bkit_core_engine_commands_workflow_open_decision
-  n_bkit_core_engine_commands_workflow_summary_findings -->|14| n_bkit_core_engine_commands_workflow_challenge
   n_bkit_core_engine_install_modules_claude -->|14| n_bkit_core_engine_install_write
   nscripts_harvest -->|14| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_install_upgrade -->|13| n_bkit_core_engine_install_template_copies
@@ -454,6 +454,7 @@ flowchart LR
   n_bkit_core_engine_commands_setup_setup -->|12| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_repo -->|12| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_run_facts -->|12| n_bkit_core_engine_shared_json
+  n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_challenge
   n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_workflows -->|12| n_bkit_core_engine_commands_workflow_branches
   n_bkit_core_engine_commands_workflow_workflows -->|12| n_bkit_core_engine_commands_land
@@ -477,7 +478,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_issues -->|10| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_runs -->|10| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_commands_workflow_runtime -->|10| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_steps -->|10| n_bkit_core_engine_commands_workflow_challenge
   n_bkit_core_engine_commands_workflow_steps -->|10| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_steps -->|10| n_bkit_core_engine_ledgers_journal
   n_bkit_core_engine_commands_workflow_tasks -->|10| n_bkit_core_engine_commands_lib
@@ -543,6 +543,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_shared_package_manager
   n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_challenge -->|7| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_challenge -->|7| n_bkit_core_engine_commands_workflow_counters
   n_bkit_core_engine_commands_workflow_counters -->|7| n_bkit_core_engine_commands_workflow_loops
   n_bkit_core_engine_commands_workflow_disk -->|7| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_plans -->|7| n_bkit_core_engine_commands_lib
@@ -965,6 +966,7 @@ flowchart LR
   linkStyle 247 stroke:#59636e80,stroke-width:2px
   linkStyle 248 stroke:#59636e80,stroke-width:2px
   linkStyle 249 stroke:#59636e80,stroke-width:2px
+  linkStyle 250 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
