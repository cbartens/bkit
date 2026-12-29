diff --git a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
index 560cd79f4..fe5600b82 100644
--- a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
@@ -236,7 +236,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    Context: You are a subagent in the Plan phase. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls). Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Workstreams this plan covers: {WORKSTREAMS}. Invocation id: `{INVOCATION}`.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/{FID}-plan.md` (if present — superseded plan, context only, not a constraint).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md`.
-   **If** the draft still holds `PENDING` → invoke `.agents/plugins/bkit/agents/bkit-plan-generate.md` (via `send_message` to the active subagent or a fresh `invoke_subagent` / `swarm` spawn) once more with Context `"Fill only the sections still marked PENDING and the empty groups; leave every finished section as it is."` and the plan caps and workstreams above, Read: the same inputs, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md`.
+   **If** the draft still holds `PENDING` → invoke `.agents/plugins/bkit/agents/bkit-plan-generate.md` (via `send_message` to the active subagent or a fresh `invoke_subagent` / `swarm` spawn) once more with Context `"Fill only the sections still marked PENDING and the empty groups; leave every finished section as it is. Invocation id: {INVOCATION}."` and the plan caps and workstreams above, Read: the same inputs, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md`.
 2. Check the draft's groups and task blocks, that every symbol it names exists, and that every `key` on its `**Ledger rows:**` line is on disk:
    ```bash
    "{BKIT}" tests plan-check --plan=docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md --existence=refuse --ledger-rows --log=docs/plans/{YYYYMM}/logs/{FID}/plan-generate-check.md
@@ -370,7 +370,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    Route — first match wins:
    - **If** exit 0 → sub-step 5.
    - **If** this is the second exit 1 → **Failure Path**.
-   - **If** exit 1 → invoke `.agents/plugins/bkit/agents/bkit-plan-update.md` (via `send_message` to the active subagent or a fresh `invoke_subagent` / `swarm` spawn) again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-update-check.md' names; edit only those lines, do not seed the file again."` and the plan caps above, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v2-reviewed.md` → re-run this sub-step.
+   - **If** exit 1 → invoke `.agents/plugins/bkit/agents/bkit-plan-update.md` (via `send_message` to the active subagent or a fresh `invoke_subagent` / `swarm` spawn) again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-update-check.md' names; edit only those lines, do not seed the file again. Invocation id: {UPDATE_INVOCATION}."` and the plan caps above, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v2-reviewed.md` → re-run this sub-step.
    - **Else** → **Failure Path**.
 5. Finish:
    ```bash
@@ -489,7 +489,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      Route — first match wins:
      - **If** exit 0 → the next bullet.
      - **No commit:** **If** this is the second exit 1 → tell the user what `{OUTBOX}/plan-answers-check.md` names; commit nothing from this round.
-     - **If** exit 1 → invoke `.agents/plugins/bkit/agents/bkit-plan-update.md` (via `send_message` to the active subagent or a fresh `invoke_subagent` / `swarm` spawn) again with Context `"Fix only what '{OUTBOX}/plan-answers-check.md' names; edit only those lines, do not seed the file again."`, Update: `docs/plans/{YYYYMM}/{FID}-plan.md` → re-run this sub-step.
+     - **If** exit 1 → invoke `.agents/plugins/bkit/agents/bkit-plan-update.md` (via `send_message` to the active subagent or a fresh `invoke_subagent` / `swarm` spawn) again with Context `"Fix only what '{OUTBOX}/plan-answers-check.md' names; edit only those lines, do not seed the file again. Invocation id: {UPDATE_INVOCATION}."`, Update: `docs/plans/{YYYYMM}/{FID}-plan.md` → re-run this sub-step.
      - **No commit:** **Else** → tell the user what the command printed; commit nothing from this round.
    - **Skip if** `ISSUE_ID` empty. Comment — this round's answers:
      ```bash
diff --git a/.agents/skills/bkit-plan/SKILL.md b/.agents/skills/bkit-plan/SKILL.md
index 45fe8601b..fdd5f0ddb 100644
--- a/.agents/skills/bkit-plan/SKILL.md
+++ b/.agents/skills/bkit-plan/SKILL.md
@@ -237,7 +237,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    Context: You are a subagent in the Plan phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Workstreams this plan covers: {WORKSTREAMS}. Invocation id: `{INVOCATION}`.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/{FID}-plan.md` (if present — superseded plan, context only, not a constraint).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md`.
-   **If** the draft still holds `PENDING` → invoke `@bkit-plan-generate` once more with Context `"Fill only the sections still marked PENDING and the empty groups; leave every finished section as it is."` and the plan caps and workstreams above, Read: the same inputs, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md`.
+   **If** the draft still holds `PENDING` → invoke `@bkit-plan-generate` once more with Context `"Fill only the sections still marked PENDING and the empty groups; leave every finished section as it is. Invocation id: {INVOCATION}."` and the plan caps and workstreams above, Read: the same inputs, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md`.
 2. Check the draft's groups and task blocks, that every symbol it names exists, and that every `key` on its `**Ledger rows:**` line is on disk:
    ```bash
    "{BKIT}" tests plan-check --plan=docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md --existence=refuse --ledger-rows --log=docs/plans/{YYYYMM}/logs/{FID}/plan-generate-check.md
@@ -371,7 +371,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    Route — first match wins:
    - **If** exit 0 → sub-step 5.
    - **If** this is the second exit 1 → **Failure Path**.
-   - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-update-check.md' names; edit only those lines, do not seed the file again."` and the plan caps above, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v2-reviewed.md` → re-run this sub-step.
+   - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-update-check.md' names; edit only those lines, do not seed the file again. Invocation id: {UPDATE_INVOCATION}."` and the plan caps above, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v2-reviewed.md` → re-run this sub-step.
    - **Else** → **Failure Path**.
 5. Finish:
    ```bash
@@ -490,7 +490,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      Route — first match wins:
      - **If** exit 0 → the next bullet.
      - **No commit:** **If** this is the second exit 1 → tell the user what `{OUTBOX}/plan-answers-check.md` names; commit nothing from this round.
-     - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what '{OUTBOX}/plan-answers-check.md' names; edit only those lines, do not seed the file again."`, Update: `docs/plans/{YYYYMM}/{FID}-plan.md` → re-run this sub-step.
+     - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what '{OUTBOX}/plan-answers-check.md' names; edit only those lines, do not seed the file again. Invocation id: {UPDATE_INVOCATION}."`, Update: `docs/plans/{YYYYMM}/{FID}-plan.md` → re-run this sub-step.
      - **No commit:** **Else** → tell the user what the command printed; commit nothing from this round.
    - **Skip if** `ISSUE_ID` empty. Comment — this round's answers:
      ```bash
diff --git a/.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts b/.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts
index cb902a97d..1a7a151ec 100644
--- a/.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts
+++ b/.bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts
@@ -82,3 +82,31 @@ describe("an invocation id handed to a subagent names that subagent", () => {
     expect(line).toContain(`--agent=${agent}`);
   });
 });
+
+/**
+ * `ledgers append` refuses a decision row without `--invocation`, so every
+ * dispatch of a subagent that writes decision rows must hand it an Invocation id.
+ */
+describe("a decision-writing subagent is handed an Invocation id", () => {
+  it("every dispatch of a decision-writing subagent hands it an Invocation id", () => {
+    const dispatch =
+      /invoke `@(bkit-plan-generate|bkit-plan-update|bkit-debug-failure-remediate)`/i;
+    const idRef = /invocation( id)?: `?\{[A-Z_]*INVOCATION\}/i;
+    const dispatches = WORKFLOW_FILES.flatMap((name) => {
+      const lines = fs.readFileSync(path.join(WORKFLOWS_DIR, name), "utf-8").split("\n");
+      return lines
+        .map((line, i) => ({
+          at: `${name}:${i + 1}`,
+          line,
+          next: lines.slice(i + 1, i + 2).join(""),
+        }))
+        .filter((l) => dispatch.test(l.line));
+    });
+    const missing = dispatches
+      .filter((d) => ![d.line, d.next].some((l) => idRef.test(l)))
+      .map((d) => d.at);
+    const seen = dispatches.length;
+    expect(seen).toBeGreaterThan(0);
+    expect(missing).toEqual([]);
+  });
+});
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
index 3dfb9aa1a..766804b8a 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
@@ -197,7 +197,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    Context: You are a subagent in the Plan phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Workstreams this plan covers: {WORKSTREAMS}. Invocation id: `{INVOCATION}`.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/{FID}-plan.md` (if present — superseded plan, context only, not a constraint).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md`.
-   **If** the draft still holds `PENDING` → invoke `@bkit-plan-generate` once more with Context `"Fill only the sections still marked PENDING and the empty groups; leave every finished section as it is."` and the plan caps and workstreams above, Read: the same inputs, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md`.
+   **If** the draft still holds `PENDING` → invoke `@bkit-plan-generate` once more with Context `"Fill only the sections still marked PENDING and the empty groups; leave every finished section as it is. Invocation id: {INVOCATION}."` and the plan caps and workstreams above, Read: the same inputs, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md`.
 2. Check the draft's groups and task blocks, that every symbol it names exists, and that every `key` on its `**Ledger rows:**` line is on disk:
    ```bash
    "{BKIT}" tests plan-check --plan=docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md --existence=refuse --ledger-rows --log=docs/plans/{YYYYMM}/logs/{FID}/plan-generate-check.md
@@ -323,7 +323,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    Route — first match wins:
    - **If** exit 0 → sub-step 5.
    - **If** this is the second exit 1 → **Failure Path**.
-   - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-update-check.md' names; edit only those lines, do not seed the file again."` and the plan caps above, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v2-reviewed.md` → re-run this sub-step.
+   - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-update-check.md' names; edit only those lines, do not seed the file again. Invocation id: {UPDATE_INVOCATION}."` and the plan caps above, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v2-reviewed.md` → re-run this sub-step.
    - **Else** → **Failure Path**.
 5. Finish:
    ```bash
@@ -433,7 +433,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      Route — first match wins:
      - **If** exit 0 → the next bullet.
      - **No commit:** **If** this is the second exit 1 → tell the user what `{OUTBOX}/plan-answers-check.md` names; commit nothing from this round.
-     - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what '{OUTBOX}/plan-answers-check.md' names; edit only those lines, do not seed the file again."`, Update: `docs/plans/{YYYYMM}/{FID}-plan.md` → re-run this sub-step.
+     - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what '{OUTBOX}/plan-answers-check.md' names; edit only those lines, do not seed the file again. Invocation id: {UPDATE_INVOCATION}."`, Update: `docs/plans/{YYYYMM}/{FID}-plan.md` → re-run this sub-step.
      - **No commit:** **Else** → tell the user what the command printed; commit nothing from this round.
    - Commit `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/plan-answers-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` and, when a row was written, `docs/decisions.jsonl` on `dev`, those files only, with the message `docs({FID}): owner answers bkit [skip ci]`. NEVER push.
 
diff --git a/.bkit/core/workflows/bkit-plan.md b/.bkit/core/workflows/bkit-plan.md
index 379720bec..d0f06d57d 100644
--- a/.bkit/core/workflows/bkit-plan.md
+++ b/.bkit/core/workflows/bkit-plan.md
@@ -278,7 +278,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    Context: You are a subagent in the Plan phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Workstreams this plan covers: {WORKSTREAMS}. Invocation id: `{INVOCATION}`.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/{FID}-plan.md` (if present — superseded plan, context only, not a constraint).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md`.
-   **If** the draft still holds `PENDING` → invoke `@bkit-plan-generate` once more with Context `"Fill only the sections still marked PENDING and the empty groups; leave every finished section as it is."` and the plan caps and workstreams above, Read: the same inputs, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md`.
+   **If** the draft still holds `PENDING` → invoke `@bkit-plan-generate` once more with Context `"Fill only the sections still marked PENDING and the empty groups; leave every finished section as it is. Invocation id: {INVOCATION}."` and the plan caps and workstreams above, Read: the same inputs, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md`.
 2. Check the draft's groups and task blocks, that every symbol it names exists, and that every `key` on its `**Ledger rows:**` line is on disk:
    ```bash
    "{BKIT}" tests plan-check --plan=docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md --existence=refuse --ledger-rows --log=docs/plans/{YYYYMM}/logs/{FID}/plan-generate-check.md
@@ -424,7 +424,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    Route — first match wins:
    - **If** exit 0 → sub-step 5.
    - **If** this is the second exit 1 → **Failure Path**.
-   - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-update-check.md' names; edit only those lines, do not seed the file again."` and the plan caps above, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v2-reviewed.md` → re-run this sub-step.
+   - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-update-check.md' names; edit only those lines, do not seed the file again. Invocation id: {UPDATE_INVOCATION}."` and the plan caps above, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v2-reviewed.md` → re-run this sub-step.
    - **Else** → **Failure Path**.
 5. Finish:
    ```bash
@@ -549,7 +549,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      Route — first match wins:
      - **If** exit 0 → the next bullet.
      - **No commit:** **If** this is the second exit 1 → tell the user what `{OUTBOX}/plan-answers-check.md` names; commit nothing from this round.
-     - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what '{OUTBOX}/plan-answers-check.md' names; edit only those lines, do not seed the file again."`, Update: `docs/plans/{YYYYMM}/{FID}-plan.md` → re-run this sub-step.
+     - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what '{OUTBOX}/plan-answers-check.md' names; edit only those lines, do not seed the file again. Invocation id: {UPDATE_INVOCATION}."`, Update: `docs/plans/{YYYYMM}/{FID}-plan.md` → re-run this sub-step.
      - **No commit:** **Else** → tell the user what the command printed; commit nothing from this round.
    <!-- bkit:tracker true start -->
    - **Skip if** `ISSUE_ID` empty. Comment — this round's answers:
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 2b4be6cd3..c6c5a0068 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -99,3 +99,4 @@
 {"schema":3,"ts":1796966630776,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate-holistic","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate-holistic"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate-holistic with exit 11: `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` \"lost work › a failed or timed-out git status check counts as at risk\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"a4135ae1c5ab9c6d222f5c4931465d3abbf8ba7a"},"recurrenceCount":2,"lastConfirmed":1796966630776}
 {"schema":3,"ts":1796972841207,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":5,"lastConfirmed":1796972841207}
 {"schema":3,"ts":1796978796125,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate-holistic","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate-holistic"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate-holistic and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"c72b69473883f632e24f3a2fd3922364fd0e47aa"},"recurrenceCount":3,"lastConfirmed":1796978796125}
+{"schema":3,"ts":1797034983226,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":13,"lastConfirmed":1797034983226}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index d7b1fd025..4031487b0 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -11268,9 +11268,9 @@ Find the parent design, the workstreams this plan covers and the audit reports:
 **If** exit 1 → leave `PARENT_FID` empty.
 Check the plan's groups and task blocks, and that every symbol it names exists:
 **No commit:** **If** this is the second exit 1 → tell the user what `{OUTBOX}/plan-answers-check.md` names; commit nothing from this round.
-[local-tests; existing-evidence-first] **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-update-check.md' names; edit only those lines, do not seed the file again."` and the plan caps above, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v2-reviewed.md` → re-run this sub-step.
+[local-tests; existing-evidence-first] **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-update-check.md' names; edit only those lines, do not seed the file again. Invocation id: {UPDATE_INVOCATION}."` and the plan caps above, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v2-reviewed.md` → re-run this sub-step.
 Hold `invocation` of `cd "{REPO_ROOT}" && "{BKIT}" status invocation --workflow=plan --step=plan-close-workflow --file="{REPO_ROOT}/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl" --agent=bkit-plan-update` as `UPDATE_INVOCATION`.
-**If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what '{OUTBOX}/plan-answers-check.md' names; edit only those lines, do not seed the file again."`, Update: `docs/plans/{YYYYMM}/{FID}-plan.md` → re-run this sub-step.
+**If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what '{OUTBOX}/plan-answers-check.md' names; edit only those lines, do not seed the file again. Invocation id: {UPDATE_INVOCATION}."`, Update: `docs/plans/{YYYYMM}/{FID}-plan.md` → re-run this sub-step.
 **No commit:** **Else** → tell the user what the command printed; commit nothing from this round.
 Parent FID extraction attempted
 Audit report paths extracted
@@ -11278,7 +11278,7 @@ Write the input file — session prompt, issue text, parent design, audit report
 **If** `PARENT_FID` empty → drop `--design`.
 **If** `AUDIT_PATHS` empty → drop `--audit`. **Else** → pass one `--audit` per path, in order.
 Parent design and audit reports appended
-**If** the draft still holds `PENDING` → invoke `@bkit-plan-generate` once more with Context `"Fill only the sections still marked PENDING and the empty groups; leave every finished section as it is."` and the plan caps and workstreams above, Read: the same inputs, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md`.
+**If** the draft still holds `PENDING` → invoke `@bkit-plan-generate` once more with Context `"Fill only the sections still marked PENDING and the empty groups; leave every finished section as it is. Invocation id: {INVOCATION}."` and the plan caps and workstreams above, Read: the same inputs, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md`.
 Check the draft's groups and task blocks, that every symbol it names exists, and that every `key` on its `**Ledger rows:**` line is on disk:
 **If** this is the second exit 1 → **Failure Path**.
 [local-tests; existing-evidence-first] **If** exit 1 → invoke `@bkit-plan-generate` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-generate-check.md' names; edit only those lines. Invocation id: {INVOCATION}."` and the plan caps above, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md` → re-run this sub-step.
diff --git a/.bkit/version b/.bkit/version
index b7e147c41..cda49036a 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -15,7 +15,7 @@
     ".claude/commands/bkit-build.md": "3a9fbe9a532070fca4b64d035dd9e97d62b4f940f93e56b3e2bb5e67eece91d0",
     ".claude/commands/bkit-debug.md": "a91f0a8ad6a7c96cd390805899de350a1c5309c8c614e052a812228c298fc360",
     ".claude/commands/bkit-design.md": "a4041ae2ef5a7b32b5fb01008e8aba55ba692069d95cb2c74be361e8b743fd1d",
-    ".claude/commands/bkit-plan.md": "031a5f84d54937a59f62fd7af59dd32f5748a980ced67aba377b4fe110335f63",
+    ".claude/commands/bkit-plan.md": "ab128287c2aa3215edf813121234a6632e56cca8757e37a688ad8587faa25ac8",
     ".claude/commands/bkit-ship.md": "c86e7a7b612637cb97fa824930ae6f96c37835ad5dd4846c793e68b752d3b9ca",
     ".claude/agents/bkit-build-challenge-1.md": "915727546a5ca26eb85c2adc3921247ded46c5bc391ad5ea53e39797ba83a27e",
     ".claude/agents/bkit-build-challenge-2.md": "d8ebba2217afa6ee7af242c77d93678cc4724a8ba888b1e2058ddd655d1ddf8c",
@@ -47,7 +47,7 @@
     ".cursor/commands/bkit-build.md": "9081e0f8aaeac87f1dd6cd6eb26e807b0842a860a93f7942a31e0ed2b6afd576",
     ".cursor/commands/bkit-debug.md": "695a198c75074848d38ca3b7f48a8a0e2dbc04ca43174622d316b6378ba752c4",
     ".cursor/commands/bkit-design.md": "d7728a5200466943ff9faf199c9c31fbf6d10c86e793874fa4fae900505baaa6",
-    ".cursor/commands/bkit-plan.md": "da2f3ddc96ead8539485f6fa82f3c241a926c42ef5c9d0171b2b4bc47862be7a",
+    ".cursor/commands/bkit-plan.md": "d03f6b5af8c73253ee2d3ca2e984970cfbde0677c51368ddbdce58df536a16ef",
     ".cursor/commands/bkit-ship.md": "b14ccedd66a9a05c80ea2580f5ab0802c6475be74666f50021e7fdcca348e543",
     ".cursor/agents/bkit-build-challenge-1.md": "61e2ebe7b9543a976a40583abcea282595c25f7aa16cd93ca2963b16dce8c9eb",
     ".cursor/agents/bkit-build-challenge-2.md": "12cefdf45f0079dad36206f534396f64586210a25aec0479bc9300114dcd89c0",
@@ -105,7 +105,7 @@
     ".opencode/commands/bkit-build.md": "9eddcb74e0df97c7155d611f3af86ca2c8af94734df818fe4d0a57560f9ab753",
     ".opencode/commands/bkit-debug.md": "b7c6b49ac683c773ea54312969df9407e5cd6649c5cd4c6e4f4a663262c46795",
     ".opencode/commands/bkit-design.md": "05df6f517d6c2298dc4ded8170c4c7fffb04e7954d90c81069423faed3cbfe8f",
-    ".opencode/commands/bkit-plan.md": "0bbfa41e3fb62dfbcb29e9576c22d257af5e4364c1b79b9697cd96675dff5e5b",
+    ".opencode/commands/bkit-plan.md": "98d202ef6869144dfdf4b05d6a301373164c2d4d227e2711f24247cdfda85dbc",
     ".opencode/commands/bkit-ship.md": "138c9d066df91d8f7fe32088f0c2635e6a26165d1e9aef89250d8c55a5b356a6",
     ".claude/agents/bkit-design-spike.md": "6acfabe57fef9612a88771edd8f67d1008e7845e33da44f4097d39af4296b7c2",
     ".cursor/agents/bkit-design-spike.md": "29ce7e3ea5335b3a2e3bdc90e977db80e918d879877bb12d989347a06d1588e8",
diff --git a/.claude/commands/bkit-plan.md b/.claude/commands/bkit-plan.md
index 057073a84..d38c3c013 100644
--- a/.claude/commands/bkit-plan.md
+++ b/.claude/commands/bkit-plan.md
@@ -233,7 +233,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    Context: You are a subagent in the Plan phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Workstreams this plan covers: {WORKSTREAMS}. Invocation id: `{INVOCATION}`.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/{FID}-plan.md` (if present — superseded plan, context only, not a constraint).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md`.
-   **If** the draft still holds `PENDING` → invoke `@bkit-plan-generate` once more with Context `"Fill only the sections still marked PENDING and the empty groups; leave every finished section as it is."` and the plan caps and workstreams above, Read: the same inputs, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md`.
+   **If** the draft still holds `PENDING` → invoke `@bkit-plan-generate` once more with Context `"Fill only the sections still marked PENDING and the empty groups; leave every finished section as it is. Invocation id: {INVOCATION}."` and the plan caps and workstreams above, Read: the same inputs, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md`.
 2. Check the draft's groups and task blocks, that every symbol it names exists, and that every `key` on its `**Ledger rows:**` line is on disk:
    ```bash
    "{BKIT}" tests plan-check --plan=docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md --existence=refuse --ledger-rows --log=docs/plans/{YYYYMM}/logs/{FID}/plan-generate-check.md
@@ -367,7 +367,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    Route — first match wins:
    - **If** exit 0 → sub-step 5.
    - **If** this is the second exit 1 → **Failure Path**.
-   - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-update-check.md' names; edit only those lines, do not seed the file again."` and the plan caps above, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v2-reviewed.md` → re-run this sub-step.
+   - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-update-check.md' names; edit only those lines, do not seed the file again. Invocation id: {UPDATE_INVOCATION}."` and the plan caps above, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v2-reviewed.md` → re-run this sub-step.
    - **Else** → **Failure Path**.
 5. Finish:
    ```bash
@@ -486,7 +486,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      Route — first match wins:
      - **If** exit 0 → the next bullet.
      - **No commit:** **If** this is the second exit 1 → tell the user what `{OUTBOX}/plan-answers-check.md` names; commit nothing from this round.
-     - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what '{OUTBOX}/plan-answers-check.md' names; edit only those lines, do not seed the file again."`, Update: `docs/plans/{YYYYMM}/{FID}-plan.md` → re-run this sub-step.
+     - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what '{OUTBOX}/plan-answers-check.md' names; edit only those lines, do not seed the file again. Invocation id: {UPDATE_INVOCATION}."`, Update: `docs/plans/{YYYYMM}/{FID}-plan.md` → re-run this sub-step.
      - **No commit:** **Else** → tell the user what the command printed; commit nothing from this round.
    - **Skip if** `ISSUE_ID` empty. Comment — this round's answers:
      ```bash
diff --git a/.cursor/commands/bkit-plan.md b/.cursor/commands/bkit-plan.md
index 6b2ee230d..08a27ad45 100644
--- a/.cursor/commands/bkit-plan.md
+++ b/.cursor/commands/bkit-plan.md
@@ -232,7 +232,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    Context: You are a subagent in the Plan phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Workstreams this plan covers: {WORKSTREAMS}. Invocation id: `{INVOCATION}`.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/{FID}-plan.md` (if present — superseded plan, context only, not a constraint).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md`.
-   **If** the draft still holds `PENDING` → invoke `@bkit-plan-generate` once more with Context `"Fill only the sections still marked PENDING and the empty groups; leave every finished section as it is."` and the plan caps and workstreams above, Read: the same inputs, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md`.
+   **If** the draft still holds `PENDING` → invoke `@bkit-plan-generate` once more with Context `"Fill only the sections still marked PENDING and the empty groups; leave every finished section as it is. Invocation id: {INVOCATION}."` and the plan caps and workstreams above, Read: the same inputs, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md`.
 2. Check the draft's groups and task blocks, that every symbol it names exists, and that every `key` on its `**Ledger rows:**` line is on disk:
    ```bash
    "{BKIT}" tests plan-check --plan=docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md --existence=refuse --ledger-rows --log=docs/plans/{YYYYMM}/logs/{FID}/plan-generate-check.md
@@ -366,7 +366,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    Route — first match wins:
    - **If** exit 0 → sub-step 5.
    - **If** this is the second exit 1 → **Failure Path**.
-   - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-update-check.md' names; edit only those lines, do not seed the file again."` and the plan caps above, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v2-reviewed.md` → re-run this sub-step.
+   - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-update-check.md' names; edit only those lines, do not seed the file again. Invocation id: {UPDATE_INVOCATION}."` and the plan caps above, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v2-reviewed.md` → re-run this sub-step.
    - **Else** → **Failure Path**.
 5. Finish:
    ```bash
@@ -485,7 +485,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      Route — first match wins:
      - **If** exit 0 → the next bullet.
      - **No commit:** **If** this is the second exit 1 → tell the user what `{OUTBOX}/plan-answers-check.md` names; commit nothing from this round.
-     - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what '{OUTBOX}/plan-answers-check.md' names; edit only those lines, do not seed the file again."`, Update: `docs/plans/{YYYYMM}/{FID}-plan.md` → re-run this sub-step.
+     - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what '{OUTBOX}/plan-answers-check.md' names; edit only those lines, do not seed the file again. Invocation id: {UPDATE_INVOCATION}."`, Update: `docs/plans/{YYYYMM}/{FID}-plan.md` → re-run this sub-step.
      - **No commit:** **Else** → tell the user what the command printed; commit nothing from this round.
    - **Skip if** `ISSUE_ID` empty. Comment — this round's answers:
      ```bash
diff --git a/.opencode/commands/bkit-plan.md b/.opencode/commands/bkit-plan.md
index 3d92230ab..dea6cea9d 100644
--- a/.opencode/commands/bkit-plan.md
+++ b/.opencode/commands/bkit-plan.md
@@ -236,7 +236,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    Context: You are a subagent in the Plan phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Workstreams this plan covers: {WORKSTREAMS}. Invocation id: `{INVOCATION}`.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/{FID}-plan.md` (if present — superseded plan, context only, not a constraint).
    Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md`.
-   **If** the draft still holds `PENDING` → invoke `@bkit-plan-generate` once more with Context `"Fill only the sections still marked PENDING and the empty groups; leave every finished section as it is."` and the plan caps and workstreams above, Read: the same inputs, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md`.
+   **If** the draft still holds `PENDING` → invoke `@bkit-plan-generate` once more with Context `"Fill only the sections still marked PENDING and the empty groups; leave every finished section as it is. Invocation id: {INVOCATION}."` and the plan caps and workstreams above, Read: the same inputs, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md`.
 2. Check the draft's groups and task blocks, that every symbol it names exists, and that every `key` on its `**Ledger rows:**` line is on disk:
    ```bash
    "{BKIT}" tests plan-check --plan=docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md --existence=refuse --ledger-rows --log=docs/plans/{YYYYMM}/logs/{FID}/plan-generate-check.md
@@ -370,7 +370,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    Route — first match wins:
    - **If** exit 0 → sub-step 5.
    - **If** this is the second exit 1 → **Failure Path**.
-   - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-update-check.md' names; edit only those lines, do not seed the file again."` and the plan caps above, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v2-reviewed.md` → re-run this sub-step.
+   - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-update-check.md' names; edit only those lines, do not seed the file again. Invocation id: {UPDATE_INVOCATION}."` and the plan caps above, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v2-reviewed.md` → re-run this sub-step.
    - **Else** → **Failure Path**.
 5. Finish:
    ```bash
@@ -489,7 +489,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      Route — first match wins:
      - **If** exit 0 → the next bullet.
      - **No commit:** **If** this is the second exit 1 → tell the user what `{OUTBOX}/plan-answers-check.md` names; commit nothing from this round.
-     - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what '{OUTBOX}/plan-answers-check.md' names; edit only those lines, do not seed the file again."`, Update: `docs/plans/{YYYYMM}/{FID}-plan.md` → re-run this sub-step.
+     - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what '{OUTBOX}/plan-answers-check.md' names; edit only those lines, do not seed the file again. Invocation id: {UPDATE_INVOCATION}."`, Update: `docs/plans/{YYYYMM}/{FID}-plan.md` → re-run this sub-step.
      - **No commit:** **Else** → tell the user what the command printed; commit nothing from this round.
    - **Skip if** `ISSUE_ID` empty. Comment — this round's answers:
      ```bash
diff --git a/docs/decisions.jsonl b/docs/decisions.jsonl
index bce9b1c67..4e3d34ea9 100644
--- a/docs/decisions.jsonl
+++ b/docs/decisions.jsonl
@@ -987,3 +987,4 @@
 {"schema":3,"ts":1796874446453,"firstTs":1796874446453,"updates":1,"kind":"decision","key":"1155-sensitive-files-simple-plan-rule","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1155"],"summary":"Sensitive-file changes are asked about in the plan and approved with it; build asks only for changes the plan does not name. No path list, scan or engine enforcement.","description":"The owner simplified #1155: \"the intent here is not to lock this down and make it fail safe ... a simple rule would be enough\". Plan names each sensitive-file change and asks; the owner's plan confirmation approves it. Build makes a named change without asking again and asks before a change the plan does not name. Debug asks before editing a sensitive file. What counts is described in general, stack-agnostic terms in the plan template and prompts, with no configured list (owner: \"we can just describe in general terms what counts here in plan template and relevant prompts, I don't think this needs a list\"). Build respecting an unticked plan box belongs to #909.","rationale":"The scan, publication-time re-check, run recovery and private evidence storage guarded mainly against an agent working around the ask, which decision 1169-bypass-only-hardening-goes-outside-party-guards-stay rules out. The owner's sign-off stays.","alternatives":["Engine diff scan against a configured shared wildcard list with a Decision Pause before publication (the earlier #1155 plan)."],"status":"ACTIVE"}
 {"schema":3,"ts":1796875649856,"firstTs":1796875649856,"updates":1,"kind":"decision","key":"909-plan-review-reminders-not-a-stop","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manual"},"references":["909","260","1001","https://github.com/cbartens/bkit/issues/909","https://github.com/cbartens/bkit/issues/909#issuecomment-7574620149"],"summary":"No workflow point waits for the owner's plan review. Build posts a short plan summary on the issue, asks about the riskiest points, holds an unreviewed build at CONCERNS, and every report counts plans waiting for review.","description":"The owner wants people to keep reading what the agents planned instead of trusting them blindly, without stopping unattended runs. Owner: \"focus on other non invasive ways to keep reminding users to review plan narratives etc etc and not just blindly trusting the agents\". Four reminders: a plan summary of about 15 lines posted on the issue before any code is written, with the one command that records the review; questions that name the plan's riskiest points instead of asking whether it was read; a build from an unreviewed plan never gets a clean PASS and its summary says so first; a running count of plans waiting for review in the bkit-manage wave report, the bkit tips line and bkit stats. Plans converted from issue text or an .md plan, which have none of the three review sections, get the same summary with a missing topic shown as not in this plan. Build still asks when someone is present (909-unticked-plan-boxes-asked-at-decision-pause), and only a recorded owner answer counts as a review even on a ticked box. Reminders are never push notifications.","rationale":"A stop at build start blocks every bkit-manage worker until the owner answers. A stop at ship's merge jams bkit-manage in local mode, which lands builds on dev itself, closes the issue and cleans up the worktree. A stop at the release comes too late for the review to matter (owner: \"the release is too late\"). Visibility keeps the review in front of the owner at every report without holding any run.","alternatives":["Hard stop before the build until the owner confirms the three sections.","Ship refuses to merge until the owner confirms the three sections.","A required check on pull requests into main refuses while any feature on dev has an unconfirmed review.","A plain warning with no reminders (option C, rejected 21 November 2026)."],"status":"ACTIVE"}
 {"schema":3,"ts":1796886833777,"firstTs":1796886833777,"updates":1,"kind":"decision","key":"1135-unknown-labels-write-rule-adds-only","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1135"],"summary":"When every label read fails and the run never held a usable label list, the fallback still writes the labels the rules add, alone, even though a replace-only tracker then drops every other label.","description":"The owner answered the #1135 Step 11 round 2 question on task 13 with option (b): \"write only the labels the rules add, which wipes all the others\". When the phase-start read, the engine read and the one tracker-tool read all fail and the run holds no label list, the Failure Path or close writes the rule-named additions (bkit:failed, and next:debug where the rules name it) on their own. On a tracker whose tools replace the whole label set, the issue loses its other labels. Under either option the start step keeps the label list passed in at launch when its own read prints none.","rationale":"The rule-named labels (bkit:failed, bkit:merged) always land, which follows label-read-failure-applies-rule-delta: the read is best effort and a failed read never skips the label write.","alternatives":["Skip the label write when no label list is known, still updating state and board, so bkit:failed may not land."],"status":"ACTIVE"}
+{"schema":3,"ts":1797033415571,"firstTs":1797033415571,"updates":1,"kind":"decision","key":"1180-rules-one-decision-task-27-legacy-owner-rows-accepted","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-decision"},"references":["1180-rules-one-decision","https://github.com/cbartens/bkit/issues/1180",".bkit/core/engine/commands/workflow/ledgers.ts:2002","docs/plans/202612/1180-rules-one-decision-plan.md",".bkit/core/prompts/bkit-utility-update-decisions.md"],"summary":"1180-rules-one-decision step 11: the owner accepted challenge task 27 (an agent revision can replace a legacy accepted-by-owner decision row, because the engine refusal only sees an explicit decided.by owner) with no engine check and no migration","description":"Build challenge round 1 finding at .bkit/core/engine/commands/workflow/ledgers.ts:2002, MEDIUM. The 40 winning legacy rows in docs/decisions.jsonl carry no decided block, so the Task 24 engine refusal does not protect them. The owner chose option B over a migration that would stamp them decided.by owner: legacy rows stay protected by the corrector instructions only, Task 27's engine change and its planned test were dropped, and plan line 293 was revised to say so.","rationale":"accepted by owner: legacy accepted-by-owner rows stay protected by the corrector instructions only, with no migration and no engine check.","alternatives":["A migration giving the 40 legacy rows decided.by owner, with the engine refusal checking only decided.by"],"status":"ACTIVE"}
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 0dd8fe189..b6e278894 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -643,3 +643,7 @@
 {"schema":3,"ts":1796968419733,"firstTs":1796968419733,"updates":1,"kind":"deferral","key":"1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-698-6180b6f1","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1180-rules-one-decision"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A repeat used-up pause that has items of its own drops `Decide` from the loop question, so the owner asked on the live resume Task 13 added can only pay for another fix round past the limit (`Try again`) or stop again, never settle the items and move on","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.ts:698: A repeat used-up pause that has items of its own drops `Decide` from the loop question, so the owner asked on the live resume Task 13 added can only pay for another fix round past the limit (`Try again`) or stop again, never settle the items and move on. Done when: When `repeatStop` holds and the pause has items of its own (`own > 0`), the loop row keeps `Decide` among its options (`[\"Try again\", \"Decide\", \"Stop\"]`) while still recommending `Stop`, so `decisions apply --by=headless` stops as today and an owner asked on a live resume can answer `Decide` and the items. Today `decisions.ts:697-698` replaces the options with `[\"Try again\", \"Stop\"]` whenever `repeatStop` holds, and `bkit-build.md:258` (\"Offer only the file's options for each question; NEVER add one\") forbids offering `Decide`, so a `Decide` the first pause itself recommended is unreachable at the second.","source":".bkit/core/engine/commands/workflow/decisions.ts:698","status":"OPEN"}
 {"schema":3,"ts":1796968419734,"firstTs":1796968419734,"updates":1,"kind":"deferral","key":"1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-243-bc840a88","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1180-rules-one-decision"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A pause file numbered for a run the status log does not hold is now read as an old layout: with a stray `Status:` header and no counts row yet, its in-file `Decision:` lines count as answers and `pauseProblem` skips every item check, where the same file was refused before this change","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/open-decision.ts:243: A pause file numbered for a run the status log does not hold is now read as an old layout: with a stray `Status:` header and no counts row yet, its in-file `Decision:` lines count as answers and `pauseProblem` skips every item check, where the same file was refused before this change. Done when: `startedBeforeMarker` returns false again when the file's run number is beyond the runs the log holds, as before this change, so only a run whose own `workflow-started` row lacks `decisionLayout` reads as old; or, if a real log needs the new answer, the plan records which one and a test pins it. Today `open-decision.ts:243` flips `run === undefined` from `false` to `true`, which relaxes `isOldLayout` (`open-decision.ts:257-264`) and through it `pauseProblem` (`open-decision.ts:563-566`), `unwrittenPause` and `gateRerun`, with no compensating check. The plan keeps legacy-layout handling deferred (\"preserve current semantics outside the added provenance checks\", plan line 207), and no test in the diff covers a run number past the log.","source":".bkit/core/engine/commands/workflow/open-decision.ts:243","status":"OPEN"}
 {"schema":3,"ts":1796968419735,"firstTs":1796968419735,"updates":1,"kind":"deferral","key":"1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-2215-ac1201c4","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1180-rules-one-decision"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A `--goal` holding a line break (steered by untrusted text the agent quotes) is stored as `decided.goal` and printed raw into the owner's `## Decisions Taken Without You`, forging extra summary lines or headings","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/ledgers.ts:2215: A `--goal` holding a line break (steered by untrusted text the agent quotes) is stored as `decided.goal` and printed raw into the owner's `## Decisions Taken Without You`, forging extra summary lines or headings. Done when: `ledgers append --goal` refuses a value with a line break or other control character before any write, as `decisions record` already does through `lineFlag` (`decisions.ts:422-428`); `validate` refuses a multi-line `decided.goal`; and `buildSummary` prints an agent row's goal on one line (`oneLine`, `.bkit/core/engine/shared/text.ts:37`). Today `ledgers.ts:2215-2228` checks only that the goal is non-blank, `telemetry.ts:1795` only that it is a non-empty string, and `summary.ts:899` interpolates `d.goal` as is. Plan § Security & Privacy: \"Validate new recommendation provenance and CLI inputs in the receiving parser/append handler\". Cross-ref: `docs/security.md:64`, `docs/security.md` § Untrusted Content & Prompt Injection.","source":".bkit/core/engine/commands/workflow/ledgers.ts:2215","status":"OPEN"}
+{"schema":3,"ts":1796979550732,"firstTs":1796979550732,"updates":1,"kind":"deferral","key":"1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-2248-76c86d04","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1180-rules-one-decision"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An agent that revises a decision A → B → A inside one invocation gets exit 0 \"already appended; nothing written\" on the third append: the auto-issued operation id (a hash of ledger, rows and invocation id) replays the first revision, so the ledger keeps B as the key's newest revision while the agent believes A is on disk","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/ledgers.ts:2248: An agent that revises a decision A → B → A inside one invocation gets exit 0 \"already appended; nothing written\" on the third append: the auto-issued operation id (a hash of ledger, rows and invocation id) replays the first revision, so the ledger keeps B as the key's newest revision while the agent believes A is on disk. Done when: An in-run decision append with no `--operation`, whose recorded block is no longer the newest revision of each key it holds, is written as a new revision (or refused with a message naming `--operation`). It is never replayed as \"already appended\". A retry of a lost response with no later revision of the key still replays, so plan Task 22's journal-link retry test (`ledgers.test.ts:4164`) stays green. `.bkit/core/.bkit/jsonl.md:63` says \"a new id on an existing `key` is a deliberate later update\", but the auto-issued id is derived from the rows (`appendOperationId`, `ledgers.ts:1786`), so an identical later update gets the old id. This applies to `bkit-plan-update.md` step 13, `bkit-debug-failure-remediate.md` step 11 and the build Decision Pause accept, which append without `--operation`. It is LOW because it needs a byte-identical revert row.","source":".bkit/core/engine/commands/workflow/ledgers.ts:2248","status":"OPEN"}
+{"schema":3,"ts":1796979550734,"firstTs":1796979550734,"updates":1,"kind":"deferral","key":"1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-counters-ts-309-3e00ebeb","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1180-rules-one-decision"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"At an `ask: false` debug soak or ship merge limit, `counters grant` takes the owner's reply to any earlier pause of the run as consent, so an orchestrator that misroutes the automatic `Stop` into `Try again` after the owner answered the ship assumed-accept pause (or debug's foreign-path or decision pause) gets one more full allowance of paid attempts the owner never gave","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/counters.ts:309: At an `ask: false` debug soak or ship merge limit, `counters grant` takes the owner's reply to any earlier pause of the run as consent, so an orchestrator that misroutes the automatic `Stop` into `Try again` after the owner answered the ship assumed-accept pause (or debug's foreign-path or decision pause) gets one more full allowance of paid attempts the owner never gave. Done when: For debug and ship, `continuedByOwner` counts only an `owner-answer` that follows an `owner-pause` of the loop's own question (`reason` `loop` for `debug.soak`, `bkit-debug.md:179` and `:194`; `reason` `merge` for `ship.merge`, `bkit-ship.md:834` and `:858`) and follows the loop's last `allowance-granted` row; a reply to a `reason=assumed` (`bkit-ship.md:396-401`), `foreign-path` (`bkit-debug.md:63-65`) or `decision` (`bkit-debug.md:397-398`) pause leaves `grant` refusing `ask-off`. Plan line 756: \"`counters grant` accepts that answer\", the owner's answer at the used-up pause. Today `continuedByOwner` (`counters.ts:303-311`) compares only the positions of any `owner-answer` and any `owner-pause`, so the `ask-off` refusal that catches an honest misroute is skipped whenever the run already holds an unrelated owner reply. The build branch (`counters.ts:313-332`) already ties the answer to the loop's own pause file and Q1. Cross-ref: `docs/security.md:293` (attempt caps are a cost control), `.agents/rules.md:229` (`Checks over instructions`).","source":".bkit/core/engine/commands/workflow/counters.ts:309","status":"OPEN"}
+{"schema":3,"ts":1796979550735,"firstTs":1796979550735,"updates":1,"kind":"deferral","key":"1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-workflows-ts-2262-0f2c7f24","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1180-rules-one-decision"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Agent decisions that land in `docs/decisions.jsonl` during a run without that run's link (a parallel run's, the runless corrector's, or an append whose link was never retried) vanish from the owner's `## Decisions Taken Without You`: the promised \"linkage unavailable\" line never prints, because `workflows.ts:2262` compares `Date.parse(String(r.ts))` (`NaN` for the epoch-millisecond `ts` every row carries) with the run start","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/workflows.ts:2262: Agent decisions that land in `docs/decisions.jsonl` during a run without that run's link (a parallel run's, the runless corrector's, or an append whose link was never retried) vanish from the owner's `## Decisions Taken Without You`: the promised \"linkage unavailable\" line never prints, because `workflows.ts:2262` compares `Date.parse(String(r.ts))` (`NaN` for the epoch-millisecond `ts` every row carries) with the run start. Done when: `unlinkedAgentDecisions` compares the row's numeric `ts` (`Number(r.ts)`, as `isRunsOwnRow` does at `workflows.ts:774`) with `startMs`, so `bkit workflows summary` prints the one `... no run link ...` line (`summary.ts:902-908`) whenever winning `decided.by: agent` rows written since the run began carry no link of this run. Today `Date.parse(\"1796951199316\")` is `NaN`, every comparison is false and the count is always 0; the only test of the line (`summary.test.ts:2963`) injects the count into `buildSummary` directly, and `ledgers.test.ts:4179` appends run A's agent rows after run B began yet never asserts that run B's summary reports them. Plan line 286 (\"report linkage unavailable for that legacy coverage\"); `docs/observability.md:103` (\"the summary prints one line saying linkage is unavailable and how many rows it skipped\"); `docs/security.md:129` (detection is a human reviewing the agent's output, and this section is that review surface).","source":".bkit/core/engine/commands/workflow/workflows.ts:2262","status":"OPEN"}
+{"schema":3,"ts":1796979550736,"firstTs":1796979550736,"updates":1,"kind":"deferral","key":"1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-summary-ts-900-7c4fea1a","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1180-rules-one-decision"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A decision `key` holding a line break (steered by untrusted text an agent quotes into a key) is printed raw into the owner's `## Decisions Taken Without You`, so a key such as `pick\\n## Owner approved` forges a heading or a fake list line in the run summary","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/summary.ts:900: A decision `key` holding a line break (steered by untrusted text an agent quotes into a key) is printed raw into the owner's `## Decisions Taken Without You`, so a key such as `pick\\n## Owner approved` forges a heading or a fake list line in the run summary. Done when: Every `agentDecisions` entry renders as exactly one summary line whatever its `key` holds (line breaks escaped, or the key shown through `JSON.stringify`). Today `validate` accepts any non-empty string as a decision `key` (`\"k\\n## Forged\"` validates `ok: true`, with no `[\\r\\n]` check like the one `summary` gets at `telemetry.ts:2070`), `appendLedgerRows` adds none, and `summary.ts:900` interpolates the key unescaped. The same line's `goal` is already deferred (`docs/deferrals.jsonl:641`, `:645`); this task covers the key the new line also prints. Plan § Security & Privacy (\"Validate new recommendation provenance and CLI inputs in the receiving parser/append handler\"); `docs/security.md` § Untrusted Content & Prompt Injection.","source":".bkit/core/engine/commands/workflow/summary.ts:900","status":"OPEN"}
