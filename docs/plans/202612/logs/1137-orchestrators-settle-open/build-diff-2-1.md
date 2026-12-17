diff --git a/.agents/plugins/bkit/skills/bkit-design/SKILL.md b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
index 956afba99..76776253a 100644
--- a/.agents/plugins/bkit/skills/bkit-design/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
@@ -468,23 +468,37 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
    "{BKIT}" workflows promote --workflow=design --fid={FID} --month={YYYYMM} --resolve
    ```
    Hold `final` as `DESIGN_FINAL`.
-2. Write `design-summary.md` from this run's status rows and the organised plans:
+2. Run each `Risks & Open Questions` item of `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md` through `Decision order` (`.agents/rules.md`).
+   - **If** at least one item settles on steps 3-6:
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md` with `## Settled questions` and one entry per settled item: the question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-design-update.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):
+       Context: You are a subagent in the Design phase applying settled questions. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls).
+       Read: `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md`.
+       Update: `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md`.
+       **If** `Verdict` = FAIL → **Failure Path**.
+     - Record one row per settled question, adding `--goal="{goal}"` when `Step:` is 6:
+       ```bash
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md" >/dev/null || exit 1
+       ```
+       **If** exit non-zero → **Failure Path**.
+3. Write `design-summary.md` from this run's status rows and the organised plans:
    ```bash
    "{BKIT}" workflows summary --workflow=design --file="{STATUS}"
    ```
    **If** exit non-zero → **Failure Path**. Hold `verdict` as `SUMMARY_VERDICT`, `failures` as `SUMMARY_FAILURES`.
    The summary's `## Documentation Warnings` section lists each unfilled project document's path and state (`missing|empty|starter`). It is advisory: it changes no verdict. Show it in the final return.
-3. Finish:
+4. Finish:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=design --step=design-summary --attempt=1 --verdict={SUMMARY_VERDICT} --failures={SUMMARY_FAILURES} --artifact=docs/plans/{YYYYMM}/logs/{FID}/design-summary.md --message="chore({FID}): summary bkit [skip ci]" --number=10 --post --title=Summary --link-ref=dev --comment-body
    ```
-4. Route — first match wins:
+5. Route — first match wins:
    - **If** `SUMMARY_VERDICT` = PASS **or** CONCERNS → Step 11.
    - **Else** → **Failure Path**.
 
 ### 🔒 Gate 10 — Summary
 
 - [ ] Final design resolved
+- [ ] Settled open questions applied and recorded (`decisions record`)
 - [ ] `workflows summary` printed a verdict
 - [ ] Mechanical checks passed (`steps finish`)
 - [ ] Failing summary displayed
@@ -559,7 +573,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
 5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/design-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step.
-8. **If** the user answers one or more `Open Questions` items (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
+8. **If** the user answers one or more `Open Questions` items or `design.questions` items under `## Decisions Taken Without You` in `design-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
    - Work in the main checkout `{REPO_ROOT}` for every command of this round, because after `branches land` the design run's `{STATUS}` can sit in the removed worktree. Check that local `dev` holds the run's status log:
      ```bash
      cd "{REPO_ROOT}" && test -f docs/plans/{YYYYMM}/logs/{FID}/status.jsonl
diff --git a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
index a4f01cf9e..e74da8464 100644
--- a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
@@ -402,17 +402,39 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    "{BKIT}" workflows promote --workflow=plan --fid={FID} --month={YYYYMM} --resolve
    ```
    Hold `final` as `PLAN_FINAL`.
-3. Write `plan-summary.md` from this run's status rows and the final plan:
+3. Run each `Open Questions & Assumptions` item of `{PLAN_FINAL}` through `Decision order` (`.agents/rules.md`).
+   - **If** at least one item settles on steps 3-6:
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md` with `## Settled questions` and one entry per settled item: the question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-plan-update.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):
+       Context: You are a subagent in the Plan phase applying settled questions. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls). Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+       Read: `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md`.
+       Update: `{PLAN_FINAL}`.
+       **If** `Verdict` = FAIL → **Failure Path**.
+     - Check the plan's groups and task blocks, and that every symbol it names exists:
+       ```bash
+       "{BKIT}" tests plan-check --plan={PLAN_FINAL} --existence=refuse --log=docs/plans/{YYYYMM}/logs/{FID}/plan-settled-check.md
+       ```
+       Route — first match wins:
+       - **If** exit 0 → the next bullet.
+       - **If** this is the second exit 1 → **Failure Path**.
+       - **If** exit 1 → invoke `.agents/plugins/bkit/agents/bkit-plan-update.md` (via `send_message` / `@name` to continue the active subagent, or a fresh `invoke_subagent` / `swarm` spawn per **Subagent spawns**) again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-settled-check.md' names; edit only those lines, do not seed the file again."` and the plan caps above, Update: `{PLAN_FINAL}` → re-run this check.
+       - **Else** → **Failure Path**.
+     - Record one row per settled question, adding `--goal="{goal}"` when `Step:` is 6:
+       ```bash
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=plan --point=plan.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md" >/dev/null || exit 1
+       ```
+       **If** exit non-zero → **Failure Path**.
+4. Write `plan-summary.md` from this run's status rows and the final plan:
    ```bash
    "{BKIT}" workflows summary --workflow=plan --file="{STATUS}" --plan={PLAN_FINAL}
    ```
    **If** exit non-zero → **Failure Path**. Hold `verdict` as `SUMMARY_VERDICT`, `failures` as `SUMMARY_FAILURES`.
    The summary's `## Documentation Warnings` section lists each unfilled project document's path and state (`missing|empty|starter`). It is advisory: it changes no verdict. Show it in the final return.
-4. Finish:
+5. Finish:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=plan --step=plan-summary --attempt=1 --verdict={SUMMARY_VERDICT} --failures={SUMMARY_FAILURES} --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md --message="chore({FID}): summary bkit [skip ci]" --number=7 --post --title=Summary --link-ref=dev --comment-body
    ```
-5. Route — first match wins:
+6. Route — first match wins:
    - **If** `SUMMARY_VERDICT` = PASS **or** CONCERNS → Step 8.
    - **Else** → **Failure Path**.
 
@@ -420,6 +442,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
 
 - [ ] Latest review checked (`status route`)
 - [ ] Final plan resolved
+- [ ] Settled open questions applied and recorded (`decisions record`)
 - [ ] `workflows summary` printed a verdict
 - [ ] Mechanical checks passed (`steps finish`)
 - [ ] Failing summary displayed
@@ -464,7 +487,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
 5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
-8. **If** the user answers one or more `Open Questions` items (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
+8. **If** the user answers one or more `Open Questions` items or `plan.questions` items under `## Decisions Taken Without You` in `plan-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
    - Work in the main checkout `{REPO_ROOT}` for every command of this round, because after `branches land` the plan run's `{STATUS}` can sit in the removed worktree. Check that local `dev` holds the run's status log:
      ```bash
      cd "{REPO_ROOT}" && test -f docs/plans/{YYYYMM}/logs/{FID}/status.jsonl
diff --git a/.agents/skills/bkit-design/SKILL.md b/.agents/skills/bkit-design/SKILL.md
index 220fd60e4..06281ecc0 100644
--- a/.agents/skills/bkit-design/SKILL.md
+++ b/.agents/skills/bkit-design/SKILL.md
@@ -469,23 +469,37 @@ description: "Design Feature — Autonomous design phase (Codex)"
    "{BKIT}" workflows promote --workflow=design --fid={FID} --month={YYYYMM} --resolve
    ```
    Hold `final` as `DESIGN_FINAL`.
-2. Write `design-summary.md` from this run's status rows and the organised plans:
+2. Run each `Risks & Open Questions` item of `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md` through `Decision order` (`.agents/rules.md`).
+   - **If** at least one item settles on steps 3-6:
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md` with `## Settled questions` and one entry per settled item: the question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - **Subagent:** Invoke `@bkit-design-update` using `spawn_agent` tool (`fork_turns: "none"`):
+       Context: You are a subagent in the Design phase applying settled questions. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+       Read: `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md`.
+       Update: `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md`.
+       **If** `Verdict` = FAIL → **Failure Path**.
+     - Record one row per settled question, adding `--goal="{goal}"` when `Step:` is 6:
+       ```bash
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md" >/dev/null || exit 1
+       ```
+       **If** exit non-zero → **Failure Path**.
+3. Write `design-summary.md` from this run's status rows and the organised plans:
    ```bash
    "{BKIT}" workflows summary --workflow=design --file="{STATUS}"
    ```
    **If** exit non-zero → **Failure Path**. Hold `verdict` as `SUMMARY_VERDICT`, `failures` as `SUMMARY_FAILURES`.
    The summary's `## Documentation Warnings` section lists each unfilled project document's path and state (`missing|empty|starter`). It is advisory: it changes no verdict. Show it in the final return.
-3. Finish:
+4. Finish:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=design --step=design-summary --attempt=1 --verdict={SUMMARY_VERDICT} --failures={SUMMARY_FAILURES} --artifact=docs/plans/{YYYYMM}/logs/{FID}/design-summary.md --message="chore({FID}): summary bkit [skip ci]" --number=10 --post --title=Summary --link-ref=dev --comment-body
    ```
-4. Route — first match wins:
+5. Route — first match wins:
    - **If** `SUMMARY_VERDICT` = PASS **or** CONCERNS → Step 11.
    - **Else** → **Failure Path**.
 
 ### 🔒 Gate 10 — Summary
 
 - [ ] Final design resolved
+- [ ] Settled open questions applied and recorded (`decisions record`)
 - [ ] `workflows summary` printed a verdict
 - [ ] Mechanical checks passed (`steps finish`)
 - [ ] Failing summary displayed
@@ -560,7 +574,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
 5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/design-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step.
-8. **If** the user answers one or more `Open Questions` items (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
+8. **If** the user answers one or more `Open Questions` items or `design.questions` items under `## Decisions Taken Without You` in `design-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
    - Work in the main checkout `{REPO_ROOT}` for every command of this round, because after `branches land` the design run's `{STATUS}` can sit in the removed worktree. Check that local `dev` holds the run's status log:
      ```bash
      cd "{REPO_ROOT}" && test -f docs/plans/{YYYYMM}/logs/{FID}/status.jsonl
diff --git a/.agents/skills/bkit-plan/SKILL.md b/.agents/skills/bkit-plan/SKILL.md
index 79433c41a..12a93bb11 100644
--- a/.agents/skills/bkit-plan/SKILL.md
+++ b/.agents/skills/bkit-plan/SKILL.md
@@ -403,17 +403,39 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    "{BKIT}" workflows promote --workflow=plan --fid={FID} --month={YYYYMM} --resolve
    ```
    Hold `final` as `PLAN_FINAL`.
-3. Write `plan-summary.md` from this run's status rows and the final plan:
+3. Run each `Open Questions & Assumptions` item of `{PLAN_FINAL}` through `Decision order` (`.agents/rules.md`).
+   - **If** at least one item settles on steps 3-6:
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md` with `## Settled questions` and one entry per settled item: the question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - **Subagent:** Invoke `@bkit-plan-update` using `spawn_agent` tool (`fork_turns: "none"`):
+       Context: You are a subagent in the Plan phase applying settled questions. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+       Read: `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md`.
+       Update: `{PLAN_FINAL}`.
+       **If** `Verdict` = FAIL → **Failure Path**.
+     - Check the plan's groups and task blocks, and that every symbol it names exists:
+       ```bash
+       "{BKIT}" tests plan-check --plan={PLAN_FINAL} --existence=refuse --log=docs/plans/{YYYYMM}/logs/{FID}/plan-settled-check.md
+       ```
+       Route — first match wins:
+       - **If** exit 0 → the next bullet.
+       - **If** this is the second exit 1 → **Failure Path**.
+       - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-settled-check.md' names; edit only those lines, do not seed the file again."` and the plan caps above, Update: `{PLAN_FINAL}` → re-run this check.
+       - **Else** → **Failure Path**.
+     - Record one row per settled question, adding `--goal="{goal}"` when `Step:` is 6:
+       ```bash
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=plan --point=plan.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md" >/dev/null || exit 1
+       ```
+       **If** exit non-zero → **Failure Path**.
+4. Write `plan-summary.md` from this run's status rows and the final plan:
    ```bash
    "{BKIT}" workflows summary --workflow=plan --file="{STATUS}" --plan={PLAN_FINAL}
    ```
    **If** exit non-zero → **Failure Path**. Hold `verdict` as `SUMMARY_VERDICT`, `failures` as `SUMMARY_FAILURES`.
    The summary's `## Documentation Warnings` section lists each unfilled project document's path and state (`missing|empty|starter`). It is advisory: it changes no verdict. Show it in the final return.
-4. Finish:
+5. Finish:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=plan --step=plan-summary --attempt=1 --verdict={SUMMARY_VERDICT} --failures={SUMMARY_FAILURES} --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md --message="chore({FID}): summary bkit [skip ci]" --number=7 --post --title=Summary --link-ref=dev --comment-body
    ```
-5. Route — first match wins:
+6. Route — first match wins:
    - **If** `SUMMARY_VERDICT` = PASS **or** CONCERNS → Step 8.
    - **Else** → **Failure Path**.
 
@@ -421,6 +443,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
 
 - [ ] Latest review checked (`status route`)
 - [ ] Final plan resolved
+- [ ] Settled open questions applied and recorded (`decisions record`)
 - [ ] `workflows summary` printed a verdict
 - [ ] Mechanical checks passed (`steps finish`)
 - [ ] Failing summary displayed
@@ -465,7 +488,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
 5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
-8. **If** the user answers one or more `Open Questions` items (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
+8. **If** the user answers one or more `Open Questions` items or `plan.questions` items under `## Decisions Taken Without You` in `plan-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
    - Work in the main checkout `{REPO_ROOT}` for every command of this round, because after `branches land` the plan run's `{STATUS}` can sit in the removed worktree. Check that local `dev` holds the run's status log:
      ```bash
      cd "{REPO_ROOT}" && test -f docs/plans/{YYYYMM}/logs/{FID}/status.jsonl
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index c93989ea5..e4d6244ba 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -312,7 +312,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `assumed` / `merge` (ship Confirm Assumed Items, used-up merge limit). Written by `bkit status row` before the turn ends. Step minutes skip it. |
 | `owner-answer` | `{type, workflow, at}` | The owner's reply to an `owner-pause`, written before anything else. The harvest times each stop from pause to answer (run `owner`). Step minutes skip it. |
 | `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?, provenance?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. `provenance` (`1`) marks a pause registered under the strict deciding-step rule; a row without it is a historical pause read as written. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
-| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `headless`, `rerun` or `ship`). `bkit decisions apply` writes it, adding `assumed` and `runtime` for a headless answer, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. A choice taken without the owner (`ask` false or headless) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=headless` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices) carries `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q`, `answer` or `by`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
+| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?, evidence?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `headless`, `rerun` or `ship`). `bkit decisions apply` writes it, adding `assumed` and `runtime` for a headless answer, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. A choice taken without the owner (`ask` false, headless, or settled by `Decision order`) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=headless` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices, or settled open questions for `design.questions` / `plan.questions`) carries `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q`, `answer` or `by`. For a settle point (`design.questions` or `plan.questions`), `why` is `settled`, `assumed` is `false`, and `evidence` is required in one of five checked forms: a repo `{path}:{line}` that exists, a `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` (`usability|maintainability|speed|cost`), or `goal:{name}` naming a `## Project Goals` entry in `.agents/rules.md`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
 | `decision-ledger-append` | `{type, workflow, at, invocation, step, ledger, key, ts}` | The link from a run to one `docs/decisions.jsonl` revision its subagent appended: `ledger` is `decisions`, `key` and `ts` name the exact revision, `invocation` and `step` name the appending invocation. Written only by `bkit ledgers append --ledger=decisions` inside a run, once per revision and after the ledger bytes land and before the call reports success; a replay of the same `--operation` finishes a missing link without a second row or a second ledger row. `bkit status row` refuses the type. Not folded. `bkit workflows summary` lists the canonical winning `decided.by` `agent` revisions these rows name, so rows without a link (legacy rows, another run's rows) are never attributed to the run. |
 | `run-commits` | `{type, workflow, at, startSha, commits, pushed}` | The commits a run in place on `dev` made, copied from its shared-checkout record: `startSha` = the record's start, `commits` = the run's commit ids, `pushed` = those already landed on `origin/dev` as replayed copies. `bkit workflows handover --push` writes one for a run that stays `IN_PROGRESS`, before it lands the handover, because the handover removes the record. It also parks the same start, commits and pushed list in this clone's git dir (`bkit/shared-checkout-parked/{fid}.json`). `bkit worktrees setup` rebuilds the record of the resumed run from the first of these that has one, and drops every commit id that is not an ancestor of `HEAD`: the parked copy, unless the checkout's `status.jsonl` shows the run closed; else the newest such row after the run's `workflow-started` in that log when it shows the run open; else the row on `origin/dev` when that copy shows the run open, which is the only source that fetches. A landed handover takes the row's line back out of the checkout, so the copy on `origin/dev` is a backup. Setup removes the parked copy once the record is rebuilt. Not folded; step minutes skip it. |
 | `test-run` | `{type, workflow, at, step, attempt?, run, verdict, exitCode, failures, scope, log, artifact?, source?, tested?, failedTests?, failedTestsTruncated?, localEvidence?}` | One `bkit tests run --file=` gate run, pass or fail, written just before the step's own row: `run` counts that step's `test-run` rows in the active run (1 first), `verdict` `PASS\|FAIL`, null when the gate could not run, and `localEvidence` (`{version: 1, id, manifest, sha256}`) binds an executed local gate's sealed capture before compatibility views publish. A tests-lock wait (exit 81) writes neither compatibility views nor a row. Not folded, never a step's finish row. Step minutes skip it. |
@@ -945,9 +945,9 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 7 — Spike | `@bkit-design-spike` (only if `REVIEW_SPIKE` = true) | `design-v1-draft.md`, `design-review-1.md` | `design-spike.md` (opinion-only log), throwaway probes under `logs/{FID}/spike/` | Settles review-named unknowns by running code, before the design locks. `SPIKE_VERDICT` in `PASS\|CONCERNS\|FAIL` — every value continues to Step 8; the step informs, never gates. Probe files confined to `docs/plans/` (the close squash's stray guard would otherwise abort the phase five steps later). |
 | 8 — Apply Review | `@bkit-design-update` | `design-v1-draft.md`, both reviews, `design-spike.md` (if present) | `design-v2-reviewed.md` (versioned draft) | CRITICAL items always applied; OPTIONAL applied by `Decision order`; `OUT OF SCOPE` items → `docs/deferrals.jsonl` via `bkit ledgers append`, never into the design. `APPLY_VERDICT` other than PASS / CONCERNS → Failure Path. Spike evidence outranks review opinion — a FAIL claim revises the design element resting on it. |
 | 9 — Design Organise | `@bkit-design-organise` | `design-v2-reviewed.md` | `design-v3-organised.md` (versioned draft) | Decompose design into dependency-annotated workstreams (`WS-N`), then group them into plans (`P-N`) by the deliverable test. `ORGANISE_VERDICT` other than PASS / CONCERNS (a self-verify check, such as a workstream or plan cycle, still failing after 2 fix iterations) → Failure Path. |
-| 10 — Summary | `bkit workflows summary` | `status.jsonl` + `design-v3-organised.md` | `design-summary.md` | Commit `chore({FID}): summary bkit [skip ci]`, no push. `SUMMARY_VERDICT` = FAIL → Failure Path. A spike FAIL answered by apply-review is a CONCERNS reason. |
+| 10 — Summary | `bkit workflows summary` | `status.jsonl` + `design-v3-organised.md` | `design-settled-{RUN}.md` (when any settle), `design-summary.md` | Before writing the summary, runs each `Risks & Open Questions` item through `Decision order`; when at least one settles on steps 3-6, writes `design-settled-{RUN}.md`, invokes `@bkit-design-update` once to turn settled items into assumptions, and records one `decisions record --point=design.questions` row with checked `--evidence` per settled question. Commit `chore({FID}): summary bkit [skip ci]`, no push. `SUMMARY_VERDICT` = FAIL → Failure Path. A spike FAIL answered by apply-review is a CONCERNS reason. |
 | 11 — Suggest Plans | — | `design-v3-organised.md` | parent-issue comment, `status.jsonl` | `bkit plans comment` reads `## Suggested Workstreams` (none parsed → exit 3 → Failure Path) and `## Suggested Plans` (absent → one plan per workstream) and builds one advisory comment for the parent issue: one line per `P-N` (covered `WS-N` and `Requires` included); 2+ plans → the `**Parent design:**` and `**Workstreams:**` lines each plan issue carries; 1 plan → planned on the parent issue; plus the design link. `NEVER auto-trigger`. Never creates an issue, never comments on another issue, never sets blockers. |
-| 12 — Close Workflow | — | — | `{YYYYMM}/{FID}-design.md` (copy of v3), `{YYYYMM}/archive/` (superseded, re-run only) | `bkit workflows promote` (anchor stamped from the runtime-resolved base commit, any changed canonical archived, v3 copied to the canonical bucket) → `bkit workflows close --record-step --outbox --message=` (compliance grade, close row, telemetry, `chore({FID}): close-workflow` commit in the worktree) → `cd {REPO_ROOT}` → `bkit branches land` (§ Close squash). Direct: stray-artifact check (runtime pushes dev) → squash `{BRANCH}` in `.worktrees/_land-{FID}` off `origin/dev` → non-doc and canonical-blob checks → roadmap row → `docs({FID}): design DONE` commit (`--squash-of`) → `git push origin HEAD:dev`, rebuilt and retried with backoff when `dev` moved. Push refused → PR mode: roadmap commit → push → open or reuse the PR → squash-merge it, merge `origin/dev` into the branch locally, push and retry when refused (exit 80 hands either stage to MCP; re-run with `--pr` / `--merged-sha`). Both: local `dev` fast-forward and worktree / branch removal (runtime pushes dev), landed-body scan, transport cross-check, `close-transport` row, lock release; Gate 12 reads the status row from `origin/dev` → `bkit workflows links --ref={CANONICAL_REF} --outbox` prints the close comment. Set state `In Review`; phase label `Design` persists. Final return displays `design-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. The open questions come from `## Open Questions` in `logs/{FID}/design-summary.md`. Owner answers to them after close (the one-by-one pass or free chat) are recorded per round: decision rows, `logs/{FID}/design-answers-{RUN}.md` (question, answer, decision key), `@bkit-design-update` editing the canonical design in place from the round's answers file, one `Owner Answers` comment on the issue per round, and a named-file commit on `dev` with no push. |
+| 12 — Close Workflow | — | — | `{YYYYMM}/{FID}-design.md` (copy of v3), `{YYYYMM}/archive/` (superseded, re-run only) | `bkit workflows promote` (anchor stamped from the runtime-resolved base commit, any changed canonical archived, v3 copied to the canonical bucket) → `bkit workflows close --record-step --outbox --message=` (compliance grade, close row, telemetry, `chore({FID}): close-workflow` commit in the worktree) → `cd {REPO_ROOT}` → `bkit branches land` (§ Close squash). Direct: stray-artifact check (runtime pushes dev) → squash `{BRANCH}` in `.worktrees/_land-{FID}` off `origin/dev` → non-doc and canonical-blob checks → roadmap row → `docs({FID}): design DONE` commit (`--squash-of`) → `git push origin HEAD:dev`, rebuilt and retried with backoff when `dev` moved. Push refused → PR mode: roadmap commit → push → open or reuse the PR → squash-merge it, merge `origin/dev` into the branch locally, push and retry when refused (exit 80 hands either stage to MCP; re-run with `--pr` / `--merged-sha`). Both: local `dev` fast-forward and worktree / branch removal (runtime pushes dev), landed-body scan, transport cross-check, `close-transport` row, lock release; Gate 12 reads the status row from `origin/dev` → `bkit workflows links --ref={CANONICAL_REF} --outbox` prints the close comment. Set state `In Review`; phase label `Design` persists. Final return displays `design-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. The open questions come from `## Open Questions` in `logs/{FID}/design-summary.md`. Owner answers to them or overrides of `design.questions` items under `## Decisions Taken Without You` after close (the one-by-one pass or free chat) are recorded per round: decision rows, `logs/{FID}/design-answers-{RUN}.md` (question, answer, decision key), `@bkit-design-update` editing the canonical design in place from the round's answers file, one `Owner Answers` comment on the issue per round, and a named-file commit on `dev` with no push. |
 
 **Hard stop in Step 12 caution block:** "Design requires human review. Do not invoke `/bkit-plan`."
 
@@ -968,8 +968,8 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 4 — Fetch Context | — | Related-issues tracker search (keyed on the generated plan's surfaces) + `bkit context ledger-scan` over `docs/{deferrals,failures}.jsonl` → `related-issues.md` (tracker-gated; `Search inconclusive.` with no hits), `related-deferrals.md`, `related-failures.md` (each `None.` when empty). Advisory context for review; never gates, never auto-expands scope. |
 | 5 — Review Plan | `@bkit-plan-review-1`, `@bkit-plan-review-2`, `@bkit-plan-scope-check` (parallel) | One review round on `plan-v1-draft.md`; each reads the draft + the `related-*.md` context files (review-1 also `related-decisions.md`, the active decision rows) and writes a critique log. Review-1 reads the plan (tightness, dependency order, design coverage); review-2 reads the code (regression risk — a check current code cannot pass → CRITICAL). The scope check owns the template checks; a task missing `DONE WHEN` or `TEST FIRST` is refused by `tests plan-check`, not the scope check. Worst verdict FAIL with header `Redesign: true` (a finding needs a design change; true when any reviewer sets it) → Failure Path (§ Verdict vocabulary); any other FAIL → Step 6, then exactly one re-review of `plan-v2-reviewed.md` (round counted by `counters route --max=2`); a FAIL on that re-review → Failure Path. |
 | 6 — Apply Review | `@bkit-plan-update` | A missing Step 5 report → back to Step 5. One pass over all three reports and `plan-generate-check.md` → `plan-v2-reviewed.md`; after the re-review, a second pass edits `plan-v2-reviewed.md` in place (`Update`, no new version); the reports' `OUT OF SCOPE` items → `Out of Scope` `Exempt` rows; `Exempt` rows → `docs/deferrals.jsonl`, added / changed decisions → `docs/decisions.jsonl`, both via `bkit ledgers append`. Preserves every task's `DONE WHEN` field (may tighten, never remove / weaken). Then `bkit tests plan-check --existence=refuse --ledger-rows` → `plan-update-check.md` (its `--ledger-rows` check is the last ledger-row gate on the final plan), exit 1 → one corrective plan-update pass on only the named lines, then repeat the full check; a second exit 1 → Failure Path. Only exit 0 proceeds. `APPLY_VERDICT` other than PASS / CONCERNS → Failure Path. |
-| 7 — Summary | `bkit workflows summary --plan={PLAN_FINAL}` | The latest `plan-review` row still `FAIL` (a resume after the first apply round) → back to Step 5 for the re-review. Copies the plan's `Acceptance Scenario` and `Open Questions` verbatim. Commit `chore({FID}): summary bkit [skip ci]`, no push. |
-| 8 — Close Workflow | — | Archive any existing canonical → copy the highest version → sync to `dev`, remove worktree, delete branches (same as `/bkit-design` Step 12, except `workflows promote` stamps `designPath` / `designBaseSha` into the anchor). Set state `In Review`; phase label `bkit:plan` persists. Final return displays `plan-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. The open questions come from `## Open Questions` in `logs/{FID}/plan-summary.md`. Owner answers to them after close (the one-by-one pass or free chat) are recorded per round: decision rows, `logs/{FID}/plan-answers-{RUN}.md` (question, answer, decision key), `@bkit-plan-update` editing the canonical plan in place from the round's answers file, one `Owner Answers` comment on the issue per round, and a named-file commit on `dev` with no push. |
+| 7 — Summary | `bkit workflows summary --plan={PLAN_FINAL}` | The latest `plan-review` row still `FAIL` (a resume after the first apply round) → back to Step 5 for the re-review. Before writing the summary, runs each `Open Questions & Assumptions` item of `{PLAN_FINAL}` through `Decision order`; when at least one settles on steps 3-6, writes `plan-settled-{RUN}.md`, invokes `@bkit-plan-update` once, checks `{PLAN_FINAL}` with `tests plan-check --existence=refuse`, and records one `decisions record --point=plan.questions` row with checked `--evidence` per settled question. Copies the plan's `Acceptance Scenario` and `Open Questions` verbatim. Commit `chore({FID}): summary bkit [skip ci]`, no push. |
+| 8 — Close Workflow | — | Archive any existing canonical → copy the highest version → sync to `dev`, remove worktree, delete branches (same as `/bkit-design` Step 12, except `workflows promote` stamps `designPath` / `designBaseSha` into the anchor). Set state `In Review`; phase label `bkit:plan` persists. Final return displays `plan-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. The open questions come from `## Open Questions` in `logs/{FID}/plan-summary.md`. Owner answers to them or overrides of `plan.questions` items under `## Decisions Taken Without You` after close (the one-by-one pass or free chat) are recorded per round: decision rows, `logs/{FID}/plan-answers-{RUN}.md` (question, answer, decision key), `@bkit-plan-update` editing the canonical plan in place from the round's answers file, one `Owner Answers` comment on the issue per round, and a named-file commit on `dev` with no push. |
 
 **Hard stop in Step 8 final return:** "**HARD STOP** — do not invoke `/bkit-build`."
 
@@ -1046,7 +1046,7 @@ Every point where a run can ask the owner has two settings under `package.json`
 - **A used-up limit asks:** with `ask` true and not headless, a used-up `build.verify`, `build.holistic`, `build.tests`, `debug.soak` or `ship.merge` limit goes to a question, never straight to the Failure Path (debug fix → SOAK first). The owner's go-on answer (`Fix now`, `Try again`, or `Accept` at a verify pause) runs Build's `bkit decisions route` or Debug's and Ship's `bkit counters grant`, which appends one `allowance-granted` row: that loop alone, and that group alone for verify, gets one more full allowance of `maxAttempts`. The limit becomes `maxAttempts x (1 + grants)`, read by `counters route` / `counters max` (`grants`, `allowance`) and by `challenge merge --round`; once the new allowance is used up too, the run asks again. `grant` refuses below the limit (`below-limit`), or with `ask` false or headless unless an owner or manager answer followed the pause's question (`ask-off`), exit 1, nothing written. `ask` false or headless → a used-up limit takes the option its question recommends (`Decide or ask`); a recommended `Stop` ends the run with a handover; the row stays listed in `## Decisions Taken Without You` but settles nothing, so a resume in a live session asks the stopped question even with `ask` false, a headless resume stops again, and a failed command or refused gate keeps its Failure Path. A question never resets a count. `build.challenge` never fails at its limit: the last round's fixes are not challenged again.
 - **Limits are fixed for the run:** `workflows start` copies the workflow's own points into the `workflow-started` row's `limits`. `counters route --point= --file= --workflow=` reads that copy and prints `limitsFrom` = `run`; a run with no copy for the point reads `package.json` (`limitsFrom` = `package.json`). `counters max --point= --file= --workflow=` reads the same copy; without `--file` it reads `package.json`. A step commit never changes them: `steps finish` with `--commit=auto` refuses when `package.json` `bkit.workflows` differs from `HEAD` → exit 13, nothing written, `changed` names each dotted key. The check reads `bkit.workflows` before a code step's `bkit:generate` runs: a difference from `HEAD` is the step's own edit and exits 13 everywhere; a difference `bkit:generate` makes also exits 13, except in bkit's own repository (its main checkout is the engine's package root) when it only adds keys, which ride the step's commit and are listed in the output and the `step-done` row as `generatedWorkflows`. In bkit's own repository finish also judges a difference already in the working file (a key the agent's own `bkit:generate` run seeded, or one an earlier refused finish left) by what `bkit:generate` makes of `HEAD`'s values: it sets the working `bkit.workflows` aside, writes `HEAD`'s into `package.json`, runs `bkit:generate`, and a working reading equal to the result was generated and rides; any other difference is the step's own edit, the working reading is put back into `package.json` as `bkit:generate` left it, written as two-space JSON with a final newline (the step's original bytes go back when that write fails), and finish exits 13, and so does a failed `bkit:generate` with such a difference. Elsewhere finish never rewrites `package.json`. In a shared checkout a `package.json` already dirty when the run started is not the step's: the commit leaves it out, so it is not checked.
 - **Headless** (`runtimeHeadless` true, GitHub Actions only) behaves as `ask: false` at every point. `bkit counters route` and `counters max` print `ask` already false when headless.
-- **Recorded and shown:** every choice taken because `ask` is false or the run is headless is written once as a `decision-answer` row with its `point` (`bkit decisions apply --by=headless --point=`, or `bkit decisions record --point=`), never by hand. `bkit workflows summary` lists the rows in `## Decisions Taken Without You`, right after `## Verdict`, in all five workflow summaries; ship also lists the rows of the feature's earlier design, build and debug runs. Only assumed accepts and assumed grill answers hold the verdict at CONCERNS; a run with no such rows prints `None`. Rows are one choice when workflow, point, artifact, `q`, question and `chose` match, so a `--fix-task` copy of a headless Fix now lists once. Ship says "Confirmed by you at ship." only for an item the decision file's rows show the owner answered; an item no answer row settles reads `state unknown (...)`. Routine continues (a plain "continue" with nothing to choose) are not listed. A test fails when an ask point routes past a question without a record.
+- **Recorded and shown:** every choice taken because `ask` is false, the run is headless, or an orchestrator settled an open question at a settle point (`design.questions`, `plan.questions`) is written once as a `decision-answer` row with its `point` (`bkit decisions apply --by=headless --point=`, or `bkit decisions record --point=`), never by hand. `bkit workflows summary` lists the rows in `## Decisions Taken Without You`, right after `## Verdict`, in all five workflow summaries; ship also lists the rows of the feature's earlier design, plan, build and debug runs. Only assumed accepts and assumed grill answers hold the verdict at CONCERNS; a run with no such rows prints `None`. Rows are one choice when workflow, point, artifact, `q`, question and `chose` match, so a `--fix-task` copy of a headless Fix now lists once. Ship says "Confirmed by you at ship." only for an item the decision file's rows show the owner answered; an item no answer row settles reads `state unknown (...)`. Routine continues (a plain "continue" with nothing to choose) are not listed. A test fails when an ask point routes past a question without a record.
 - **`ask: false`:** each decision point applies `Decide or ask`: loop questions and used-up limits take the option their question recommends by `Decision order`; `Fix now` is applied; `Accept` is recorded as assumed. A choice a rule reserves to the owner and a hard blocker are still asked in a session and go to the Failure Path headless; an actual error keeps its failure route.
 - **Question layout**, every point: the `{workflow} {point}: attempt {n} of {max}` line (loop questions; `turn` for the grill), then the shape in `.bkit/authoring.md` § Human questions. Present questions through the host's question tool when available and permitted in the current session, splitting multi-question rounds across calls by whole questions, asking any oversized single question intact in plain text, and falling back to plain text in chat when no usable tool is available (`.bkit/providers.md` § Owner question tools). Option names: `Try again` / `Decide` / `Stop`, `Accept` / `Fix now`, `Confirm` / `Reject`. Each step routing on the owner's answer reads a lettered reply (`B`, `B)`, `B) {option}`) as the option it labels; `parseDecisionItems` reads a `Decision:` line the same way (`optionAnswer`).
 - **Progress report:** `bkit counters progress --check=<step> --fix=<step>` (and `decisions counts --loop`) → the `## Progress` block of a loop question. Counted from `status.jsonl` and git, never judged by an agent:
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 05f402ea1..21f9d8eda 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -2127,7 +2127,7 @@ describe("plan", () => {
     const writers = plan
       .split(/\n(?=## )/)
       .filter((s) => /Invoke `@bkit-plan-(generate|update)`/.test(s));
-    expect(writers.length).toBe(3);
+    expect(writers.length).toBe(4);
     for (const step of writers) {
       const heading = step.split("\n")[0];
       const lines = step.split("\n");
@@ -4212,3 +4212,130 @@ describe("owner Stop writes full handover", () => {
     expect(merge).toContain("NEVER run `workflows fail`");
   });
 });
+
+describe("orchestrators settle open questions before close", () => {
+  it("design Step 10 settles open questions by Decision order with one bkit-design-update call and a decisions record per question before the summary", () => {
+    const step10 = stepBody(workflow("design"), /Step 10 — Summary/);
+    const resolveIdx = step10.indexOf("workflows promote --workflow=design");
+    const summaryIdx = step10.indexOf("workflows summary --workflow=design");
+    expect(resolveIdx).toBeGreaterThan(-1);
+    expect(summaryIdx).toBeGreaterThan(resolveIdx);
+
+    const settle = step10.slice(resolveIdx, summaryIdx);
+    const decisionOrderIdx = settle.indexOf("Decision order");
+    const settledFileIdx = settle.indexOf("docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md");
+    const updateCalls = [...settle.matchAll(/\*\*Subagent:\*\* Invoke `@bkit-design-update`/g)];
+    expect(updateCalls).toHaveLength(1);
+    const updateIdx = updateCalls[0]!.index;
+    const recordLines = commandLines(settle, "decisions record");
+    expect(recordLines.length).toBeGreaterThanOrEqual(1);
+    const recordIdx = settle.indexOf("decisions record");
+
+    expect(decisionOrderIdx).toBeGreaterThan(-1);
+    expect(settledFileIdx).toBeGreaterThan(decisionOrderIdx);
+    expect(updateIdx).toBeGreaterThan(settledFileIdx);
+    expect(recordIdx).toBeGreaterThan(updateIdx);
+
+    expect(settle).toContain("Risks & Open Questions");
+    expect(settle).toContain("## Settled questions");
+    expect(settle).toContain("Settled:");
+    expect(settle).toContain("Step:");
+    expect(settle).toContain("Evidence:");
+    expect(settle).toMatch(/Verdict.*FAIL.*Failure Path/s);
+
+    const recordLine = recordLines.find((line) => line.includes("--point=design.questions"));
+    expect(recordLine, "no decisions record --point=design.questions line").toBeDefined();
+    expect(recordLine).toContain('--file="{STATUS}"');
+    expect(recordLine).toContain("--workflow=design");
+    expect(recordLine).toContain("--reason=");
+    expect(recordLine).toContain("--evidence=");
+    expect(recordLine).toContain("--artifact=");
+
+    const gateIdx = step10.indexOf("### 🔒 Gate 10 — Summary");
+    expect(gateIdx).toBeGreaterThan(-1);
+    const gate = step10.slice(gateIdx);
+    expect(gate).toMatch(/- \[ \][^\n]*settled[^\n]*decisions record/i);
+  });
+
+  it("plan Step 7 settles open questions by Decision order with one bkit-plan-update call, a plan check and a decisions record per question before the summary", () => {
+    const step7 = stepBody(workflow("plan"), /Step 7 — Summary/);
+    const resolveIdx = step7.indexOf("workflows promote --workflow=plan");
+    const summaryIdx = step7.indexOf("workflows summary --workflow=plan");
+    expect(resolveIdx).toBeGreaterThan(-1);
+    expect(summaryIdx).toBeGreaterThan(resolveIdx);
+
+    const settle = step7.slice(resolveIdx, summaryIdx);
+    const decisionOrderIdx = settle.indexOf("Decision order");
+    const settledFileIdx = settle.indexOf("docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md");
+    const updateCalls = [...settle.matchAll(/\*\*Subagent:\*\* Invoke `@bkit-plan-update`/g)];
+    expect(updateCalls).toHaveLength(1);
+    const updateIdx = updateCalls[0]!.index;
+    const planCheckLines = commandLines(settle, "tests plan-check");
+    expect(planCheckLines.length).toBeGreaterThanOrEqual(1);
+    const planCheckIdx = settle.indexOf("tests plan-check");
+    const recordLines = commandLines(settle, "decisions record");
+    expect(recordLines.length).toBeGreaterThanOrEqual(1);
+    const recordIdx = settle.indexOf("decisions record");
+
+    expect(decisionOrderIdx).toBeGreaterThan(-1);
+    expect(settledFileIdx).toBeGreaterThan(decisionOrderIdx);
+    expect(updateIdx).toBeGreaterThan(settledFileIdx);
+    expect(planCheckIdx).toBeGreaterThan(updateIdx);
+    expect(recordIdx).toBeGreaterThan(planCheckIdx);
+
+    expect(settle).toContain("Open Questions & Assumptions");
+    expect(settle).toContain("## Settled questions");
+    expect(settle).toContain("bkit.workflows.tasks");
+    expect(settle).toContain("{PLAN_FINAL}");
+
+    const planCheckLine = planCheckLines.find((line) => line.includes("--existence=refuse"));
+    expect(planCheckLine, "no tests plan-check --existence=refuse line").toBeDefined();
+    expect(settle).toMatch(/second exit 1[^\n]*\*\*Failure Path\*\*/);
+
+    const recordLine = recordLines.find((line) => line.includes("--point=plan.questions"));
+    expect(recordLine, "no decisions record --point=plan.questions line").toBeDefined();
+    expect(recordLine).toContain('--file="{STATUS}"');
+    expect(recordLine).toContain("--workflow=plan");
+    expect(recordLine).toContain("--reason=");
+    expect(recordLine).toContain("--evidence=");
+    expect(recordLine).toContain("--artifact=");
+
+    const gateIdx = step7.indexOf("### 🔒 Gate 7 — Summary");
+    expect(gateIdx).toBeGreaterThan(-1);
+    const gate = step7.slice(gateIdx);
+    expect(gate).toMatch(/- \[ \][^\n]*settled[^\n]*decisions record/i);
+  });
+
+  it("plan and design take an owner override of a settled question through the Owner answers round", () => {
+    for (const [name, heading, point, summaryFile, answersFile] of [
+      [
+        "design",
+        /Step 12 — Close Workflow/,
+        "design.questions",
+        "design-summary.md",
+        "design-answers.md",
+      ],
+      ["plan", /Step 8 — Close Workflow/, "plan.questions", "plan-summary.md", "plan-answers.md"],
+    ] as const) {
+      const close = stepBody(workflow(name), heading);
+      const subStep8Start = close.search(/^8\. /m);
+      const gateStart = close.indexOf("### 🔒 Gate");
+      expect(subStep8Start, `${name}: no sub-step 8`).toBeGreaterThan(-1);
+      expect(gateStart, `${name}: no close gate`).toBeGreaterThan(subStep8Start);
+
+      const subStep8 = close.slice(subStep8Start, gateStart);
+      const triggerLine = subStep8.split("\n")[0]!;
+      expect(triggerLine, `${name}: trigger should still cover Open Questions`).toContain(
+        "Open Questions",
+      );
+      expect(triggerLine, `${name}: trigger should cover ## Decisions Taken Without You`).toContain(
+        "## Decisions Taken Without You",
+      );
+      expect(triggerLine, `${name}: trigger should name ${point}`).toContain(point);
+      expect(triggerLine, `${name}: trigger should name ${summaryFile}`).toContain(summaryFile);
+
+      expect(subStep8).toContain(`{OUTBOX}/${answersFile}`);
+      expect(subStep8).toContain("## Owner answers");
+    }
+  });
+});
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
index eb7118549..772544bd8 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
@@ -422,23 +422,37 @@ _No tracker connected, skip step._
    "{BKIT}" workflows promote --workflow=design --fid={FID} --month={YYYYMM} --resolve
    ```
    Hold `final` as `DESIGN_FINAL`.
-2. Write `design-summary.md` from this run's status rows and the organised plans:
+2. Run each `Risks & Open Questions` item of `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md` through `Decision order` (`.agents/rules.md`).
+   - **If** at least one item settles on steps 3-6:
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md` with `## Settled questions` and one entry per settled item: the question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - **Subagent:** Invoke `@bkit-design-update` using `Agent` tool:
+       Context: You are a subagent in the Design phase applying settled questions. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+       Read: `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md`.
+       Update: `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md`.
+       **If** `Verdict` = FAIL → **Failure Path**.
+     - Record one row per settled question, adding `--goal="{goal}"` when `Step:` is 6:
+       ```bash
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md" >/dev/null || exit 1
+       ```
+       **If** exit non-zero → **Failure Path**.
+3. Write `design-summary.md` from this run's status rows and the organised plans:
    ```bash
    "{BKIT}" workflows summary --workflow=design --file="{STATUS}"
    ```
    **If** exit non-zero → **Failure Path**. Hold `verdict` as `SUMMARY_VERDICT`, `failures` as `SUMMARY_FAILURES`.
    The summary's `## Documentation Warnings` section lists each unfilled project document's path and state (`missing|empty|starter`). It is advisory: it changes no verdict. Show it in the final return.
-3. Finish:
+4. Finish:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=design --step=design-summary --attempt=1 --verdict={SUMMARY_VERDICT} --failures={SUMMARY_FAILURES} --artifact=docs/plans/{YYYYMM}/logs/{FID}/design-summary.md --message="chore({FID}): summary bkit [skip ci]" --number=10 --post --title=Summary --link-ref=dev --comment-body
    ```
-4. Route — first match wins:
+5. Route — first match wins:
    - **If** `SUMMARY_VERDICT` = PASS **or** CONCERNS → Step 11.
    - **Else** → **Failure Path**.
 
 ### 🔒 Gate 10 — Summary
 
 - [ ] Final design resolved
+- [ ] Settled open questions applied and recorded (`decisions record`)
 - [ ] `workflows summary` printed a verdict
 - [ ] Mechanical checks passed (`steps finish`)
 - [ ] Failing summary displayed
@@ -478,7 +492,7 @@ _No tracker connected, skip step._
 5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/design-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step.
-8. **If** the user answers one or more `Open Questions` items (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
+8. **If** the user answers one or more `Open Questions` items or `design.questions` items under `## Decisions Taken Without You` in `design-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
    - Work in the main checkout `{REPO_ROOT}` for every command of this round, because after `branches land` the design run's `{STATUS}` can sit in the removed worktree. Check that local `dev` holds the run's status log:
      ```bash
      cd "{REPO_ROOT}" && test -f docs/plans/{YYYYMM}/logs/{FID}/status.jsonl
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
index e83f25dd1..338d2436e 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
@@ -354,17 +354,39 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    "{BKIT}" workflows promote --workflow=plan --fid={FID} --month={YYYYMM} --resolve
    ```
    Hold `final` as `PLAN_FINAL`.
-3. Write `plan-summary.md` from this run's status rows and the final plan:
+3. Run each `Open Questions & Assumptions` item of `{PLAN_FINAL}` through `Decision order` (`.agents/rules.md`).
+   - **If** at least one item settles on steps 3-6:
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md` with `## Settled questions` and one entry per settled item: the question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - **Subagent:** Invoke `@bkit-plan-update` using `Agent` tool:
+       Context: You are a subagent in the Plan phase applying settled questions. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+       Read: `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md`.
+       Update: `{PLAN_FINAL}`.
+       **If** `Verdict` = FAIL → **Failure Path**.
+     - Check the plan's groups and task blocks, and that every symbol it names exists:
+       ```bash
+       "{BKIT}" tests plan-check --plan={PLAN_FINAL} --existence=refuse --log=docs/plans/{YYYYMM}/logs/{FID}/plan-settled-check.md
+       ```
+       Route — first match wins:
+       - **If** exit 0 → the next bullet.
+       - **If** this is the second exit 1 → **Failure Path**.
+       - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-settled-check.md' names; edit only those lines, do not seed the file again."` and the plan caps above, Update: `{PLAN_FINAL}` → re-run this check.
+       - **Else** → **Failure Path**.
+     - Record one row per settled question, adding `--goal="{goal}"` when `Step:` is 6:
+       ```bash
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=plan --point=plan.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md" >/dev/null || exit 1
+       ```
+       **If** exit non-zero → **Failure Path**.
+4. Write `plan-summary.md` from this run's status rows and the final plan:
    ```bash
    "{BKIT}" workflows summary --workflow=plan --file="{STATUS}" --plan={PLAN_FINAL}
    ```
    **If** exit non-zero → **Failure Path**. Hold `verdict` as `SUMMARY_VERDICT`, `failures` as `SUMMARY_FAILURES`.
    The summary's `## Documentation Warnings` section lists each unfilled project document's path and state (`missing|empty|starter`). It is advisory: it changes no verdict. Show it in the final return.
-4. Finish:
+5. Finish:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=plan --step=plan-summary --attempt=1 --verdict={SUMMARY_VERDICT} --failures={SUMMARY_FAILURES} --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md --message="chore({FID}): summary bkit [skip ci]" --number=7 --post --title=Summary --link-ref=dev --comment-body
    ```
-5. Route — first match wins:
+6. Route — first match wins:
    - **If** `SUMMARY_VERDICT` = PASS **or** CONCERNS → Step 8.
    - **Else** → **Failure Path**.
 
@@ -372,6 +394,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
 
 - [ ] Latest review checked (`status route`)
 - [ ] Final plan resolved
+- [ ] Settled open questions applied and recorded (`decisions record`)
 - [ ] `workflows summary` printed a verdict
 - [ ] Mechanical checks passed (`steps finish`)
 - [ ] Failing summary displayed
@@ -403,7 +426,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
 5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
-8. **If** the user answers one or more `Open Questions` items (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
+8. **If** the user answers one or more `Open Questions` items or `plan.questions` items under `## Decisions Taken Without You` in `plan-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
    - Work in the main checkout `{REPO_ROOT}` for every command of this round, because after `branches land` the plan run's `{STATUS}` can sit in the removed worktree. Check that local `dev` holds the run's status log:
      ```bash
      cd "{REPO_ROOT}" && test -f docs/plans/{YYYYMM}/logs/{FID}/status.jsonl
diff --git a/.bkit/core/workflows/bkit-design.md b/.bkit/core/workflows/bkit-design.md
index 082304c2a..b457cda9f 100644
--- a/.bkit/core/workflows/bkit-design.md
+++ b/.bkit/core/workflows/bkit-design.md
@@ -520,23 +520,37 @@ description: "Design Feature — Autonomous design phase"
    "{BKIT}" workflows promote --workflow=design --fid={FID} --month={YYYYMM} --resolve
    ```
    Hold `final` as `DESIGN_FINAL`.
-2. Write `design-summary.md` from this run's status rows and the organised plans:
+2. Run each `Risks & Open Questions` item of `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md` through `Decision order` (`.agents/rules.md`).
+   - **If** at least one item settles on steps 3-6:
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md` with `## Settled questions` and one entry per settled item: the question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - **Subagent:** Invoke `@bkit-design-update` using `Agent` tool:
+       Context: You are a subagent in the Design phase applying settled questions. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+       Read: `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md`.
+       Update: `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md`.
+       **If** `Verdict` = FAIL → **Failure Path**.
+     - Record one row per settled question, adding `--goal="{goal}"` when `Step:` is 6:
+       ```bash
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md" >/dev/null || exit 1
+       ```
+       **If** exit non-zero → **Failure Path**.
+3. Write `design-summary.md` from this run's status rows and the organised plans:
    ```bash
    "{BKIT}" workflows summary --workflow=design --file="{STATUS}"
    ```
    **If** exit non-zero → **Failure Path**. Hold `verdict` as `SUMMARY_VERDICT`, `failures` as `SUMMARY_FAILURES`.
    The summary's `## Documentation Warnings` section lists each unfilled project document's path and state (`missing|empty|starter`). It is advisory: it changes no verdict. Show it in the final return.
-3. Finish:
+4. Finish:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=design --step=design-summary --attempt=1 --verdict={SUMMARY_VERDICT} --failures={SUMMARY_FAILURES} --artifact=docs/plans/{YYYYMM}/logs/{FID}/design-summary.md --message="chore({FID}): summary bkit [skip ci]" --number=10 --post --title=Summary --link-ref=dev --comment-body
    ```
-4. Route — first match wins:
+5. Route — first match wins:
    - **If** `SUMMARY_VERDICT` = PASS **or** CONCERNS → Step 11.
    - **Else** → **Failure Path**.
 
 ### 🔒 Gate 10 — Summary
 
 - [ ] Final design resolved
+- [ ] Settled open questions applied and recorded (`decisions record`)
 - [ ] `workflows summary` printed a verdict
 - [ ] Mechanical checks passed (`steps finish`)
 - [ ] Failing summary displayed
@@ -624,7 +638,7 @@ description: "Design Feature — Autonomous design phase"
 5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/design-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step.
-8. **If** the user answers one or more `Open Questions` items (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
+8. **If** the user answers one or more `Open Questions` items or `design.questions` items under `## Decisions Taken Without You` in `design-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
    - Work in the main checkout `{REPO_ROOT}` for every command of this round, because after `branches land` the design run's `{STATUS}` can sit in the removed worktree. Check that local `dev` holds the run's status log:
      ```bash
      cd "{REPO_ROOT}" && test -f docs/plans/{YYYYMM}/logs/{FID}/status.jsonl
diff --git a/.bkit/core/workflows/bkit-plan.md b/.bkit/core/workflows/bkit-plan.md
index 7703d3fa8..147d7ceb2 100644
--- a/.bkit/core/workflows/bkit-plan.md
+++ b/.bkit/core/workflows/bkit-plan.md
@@ -456,17 +456,39 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    "{BKIT}" workflows promote --workflow=plan --fid={FID} --month={YYYYMM} --resolve
    ```
    Hold `final` as `PLAN_FINAL`.
-3. Write `plan-summary.md` from this run's status rows and the final plan:
+3. Run each `Open Questions & Assumptions` item of `{PLAN_FINAL}` through `Decision order` (`.agents/rules.md`).
+   - **If** at least one item settles on steps 3-6:
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md` with `## Settled questions` and one entry per settled item: the question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - **Subagent:** Invoke `@bkit-plan-update` using `Agent` tool:
+       Context: You are a subagent in the Plan phase applying settled questions. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+       Read: `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md`.
+       Update: `{PLAN_FINAL}`.
+       **If** `Verdict` = FAIL → **Failure Path**.
+     - Check the plan's groups and task blocks, and that every symbol it names exists:
+       ```bash
+       "{BKIT}" tests plan-check --plan={PLAN_FINAL} --existence=refuse --log=docs/plans/{YYYYMM}/logs/{FID}/plan-settled-check.md
+       ```
+       Route — first match wins:
+       - **If** exit 0 → the next bullet.
+       - **If** this is the second exit 1 → **Failure Path**.
+       - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-settled-check.md' names; edit only those lines, do not seed the file again."` and the plan caps above, Update: `{PLAN_FINAL}` → re-run this check.
+       - **Else** → **Failure Path**.
+     - Record one row per settled question, adding `--goal="{goal}"` when `Step:` is 6:
+       ```bash
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=plan --point=plan.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md" >/dev/null || exit 1
+       ```
+       **If** exit non-zero → **Failure Path**.
+4. Write `plan-summary.md` from this run's status rows and the final plan:
    ```bash
    "{BKIT}" workflows summary --workflow=plan --file="{STATUS}" --plan={PLAN_FINAL}
    ```
    **If** exit non-zero → **Failure Path**. Hold `verdict` as `SUMMARY_VERDICT`, `failures` as `SUMMARY_FAILURES`.
    The summary's `## Documentation Warnings` section lists each unfilled project document's path and state (`missing|empty|starter`). It is advisory: it changes no verdict. Show it in the final return.
-4. Finish:
+5. Finish:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=plan --step=plan-summary --attempt=1 --verdict={SUMMARY_VERDICT} --failures={SUMMARY_FAILURES} --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md --message="chore({FID}): summary bkit [skip ci]" --number=7 --post --title=Summary --link-ref=dev --comment-body
    ```
-5. Route — first match wins:
+6. Route — first match wins:
    - **If** `SUMMARY_VERDICT` = PASS **or** CONCERNS → Step 8.
    - **Else** → **Failure Path**.
 
@@ -474,6 +496,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
 
 - [ ] Latest review checked (`status route`)
 - [ ] Final plan resolved
+- [ ] Settled open questions applied and recorded (`decisions record`)
 - [ ] `workflows summary` printed a verdict
 - [ ] Mechanical checks passed (`steps finish`)
 - [ ] Failing summary displayed
@@ -524,7 +547,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
 5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
-8. **If** the user answers one or more `Open Questions` items (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
+8. **If** the user answers one or more `Open Questions` items or `plan.questions` items under `## Decisions Taken Without You` in `plan-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
    - Work in the main checkout `{REPO_ROOT}` for every command of this round, because after `branches land` the plan run's `{STATUS}` can sit in the removed worktree. Check that local `dev` holds the run's status log:
      ```bash
      cd "{REPO_ROOT}" && test -f docs/plans/{YYYYMM}/logs/{FID}/status.jsonl
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 95dea7f9b..08f9b6928 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -137,3 +137,4 @@
 {"schema":3,"ts":1797333531182,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":16,"lastConfirmed":1797333531182}
 {"schema":3,"ts":1797334715179,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":6,"lastConfirmed":1797334715179}
 {"schema":3,"ts":1797336374149,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":17,"lastConfirmed":1797336374149}
+{"schema":3,"ts":1797380701214,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":18,"lastConfirmed":1797380701214}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index fae3de4b3..a194bda2a 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -7607,6 +7607,10 @@ decision already on disk → same `key`.
 - carriers: workflow `bkit-design`, `bkit-plan`
 
 ```text
+**If** the user answers one or more `Open Questions` items or `{{workflow}}.questions` items under `## Decisions Taken Without You` in `{{workflow}}-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
+```
+
+```retired
 **If** the user answers one or more `Open Questions` items (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
 ```
 
@@ -7659,6 +7663,51 @@ Commit `docs/plans/{YYYYMM}/{FID}-{{workflow}}.md`, `docs/plans/{YYYYMM}/logs/{F
 Commit `docs/plans/{YYYYMM}/{FID}-{{workflow}}.md`, `docs/plans/{YYYYMM}/logs/{FID}/{{workflow}}-answers-{RUN}.md` and, when a row was written, `docs/decisions.jsonl` on `dev`, those files only, with the message `docs({FID}): owner answers bkit [skip ci]`. NEVER push.
 ```
 
+### workflow-settle-open-questions
+
+- workflow: where-used
+- carriers: workflow `bkit-design`, `bkit-plan`
+
+```text
+Run each `{{section}}` item of `{{target}}` through `Decision order` (`.agents/rules.md`).
+```
+
+### workflow-settle-if-settled
+
+- workflow: where-used
+- carriers: workflow `bkit-design`, `bkit-plan`
+
+```text
+**If** at least one item settles on steps 3-6:
+```
+
+### workflow-settle-write-file
+
+- workflow: where-used
+- carriers: workflow `bkit-design`, `bkit-plan`
+
+```text
+Write `docs/plans/{YYYYMM}/logs/{FID}/{{workflow}}-settled-{RUN}.md` with `## Settled questions` and one entry per settled item: the question verbatim, `Settled:`, `Step:` and `Evidence:`.
+```
+
+### workflow-settle-record-row
+
+- workflow: where-used
+- carriers: workflow `bkit-design`, `bkit-plan`
+
+```text
+Record one row per settled question, adding `--goal="{goal}"` when `Step:` is 6:
+```
+
+### workflow-settle-gate-item
+
+- workflow: where-used
+- carriers: workflow `bkit-design`, `bkit-plan`
+
+```text
+Settled open questions applied and recorded (`decisions record`)
+```
+
 ### workflow-land-dev
 
 - workflow: where-used
@@ -11102,6 +11151,7 @@ Find the parent design (`**Parent design:**` link, else this feature's design or
 Check the plan's groups and task blocks, and that every symbol it names exists:
 **No commit:** **If** this is the second exit 1 → tell the user what `{OUTBOX}/plan-answers-check.md` names; commit nothing from this round.
 [local-tests; existing-evidence-first] **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-update-check.md' names; edit only those lines, do not seed the file again. Invocation id: {UPDATE_INVOCATION}."` and the plan caps above, Update: `docs/plans/{YYYYMM}/logs/{FID}/plan-v2-reviewed.md` → re-run this sub-step.
+**If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-settled-check.md' names; edit only those lines, do not seed the file again."` and the plan caps above, Update: `{PLAN_FINAL}` → re-run this check.
 Hold `invocation` of `cd "{REPO_ROOT}" && "{BKIT}" status invocation --workflow=plan --step=plan-close-workflow --file="{REPO_ROOT}/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl" --agent=bkit-plan-update` as `UPDATE_INVOCATION`.
 **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what '{OUTBOX}/plan-answers-check.md' names; edit only those lines, do not seed the file again. Invocation id: {UPDATE_INVOCATION}."`, Update: `docs/plans/{YYYYMM}/{FID}-plan.md` → re-run this sub-step.
 **No commit:** **Else** → tell the user what the command printed; commit nothing from this round.
diff --git a/.bkit/version b/.bkit/version
index 133c054c9..11e5b9ff0 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -14,8 +14,8 @@
     ".claude/commands/bkit-auto.md": "2c300fbc7535e789c855bf65f0732c98362257f19052137b5dfd6311f1af7127",
     ".claude/commands/bkit-build.md": "bfbaf5a5958802fd8e74937c0e594cbb8acab310b4093ddc44369bef150e5fd2",
     ".claude/commands/bkit-debug.md": "06cc475a9eee0a776d859fe000abbf04c316b1d90dd61ff3fe39e1e23f1cd139",
-    ".claude/commands/bkit-design.md": "c65fbfb12c037667724db18f1690a7e7a8a645bc6a4f1a36b547937c450a66b5",
-    ".claude/commands/bkit-plan.md": "4d80145dc2c8cff0323c54ccb14a964d022db9085254dba3a477d466a3dc98fa",
+    ".claude/commands/bkit-design.md": "9fa5660e6165835e5d962035a4b31d1dc90250622d24f9f600ecbba5a057ca17",
+    ".claude/commands/bkit-plan.md": "7c4a1f0a51245a381347171f42b1031dd17a1fbda2ba41aca83230198955b7e1",
     ".claude/commands/bkit-ship.md": "7bda52c94d670b75a5b83dbe663ae6ffbdfd95a23625608dcf2d4ca3aa62d1af",
     ".claude/agents/bkit-build-challenge-1.md": "4ac63f52402cdbdd2a179bf0c9a5105b0d50a2bf9ae9ef0c784be2c672ef816a",
     ".claude/agents/bkit-build-challenge-2.md": "6a6014f77125017d4affe1e69e3f0b4341043da78f720897f3ff26dd2f7d9311",
@@ -46,8 +46,8 @@
     ".cursor/commands/bkit-auto.md": "3f060dd5776b5bb7ba87cd6dd070a454baad42d8b75726aed456d4206272106b",
     ".cursor/commands/bkit-build.md": "5e67514b1d439b27a51bffa063fedc55a814905aa21313b943a2e6d94e5f9f90",
     ".cursor/commands/bkit-debug.md": "4fcfe00239e4b3db4919927e01896bdf57d478254581e161f55b59a6510471d9",
-    ".cursor/commands/bkit-design.md": "f727271f92fa4c09d1886566dec804105dfcad7de97e160704c62bb3f26b83e8",
-    ".cursor/commands/bkit-plan.md": "23d431c829319a86d8134e71b8b85cbee1436bb25f54c691ee2d4819e4ab1c3b",
+    ".cursor/commands/bkit-design.md": "19b8a3da8872a0858f60b1da35333772afb0f518db0ade99173df5336cb0ed65",
+    ".cursor/commands/bkit-plan.md": "05ca705aecfa3369ac37c94dfc2ad30aa96d3408e6d6ac8f1a4cd86da2e51ecd",
     ".cursor/commands/bkit-ship.md": "e613df5a04a89488aafa4eab07c5d745219892740841c67a4147128361f40a65",
     ".cursor/agents/bkit-build-challenge-1.md": "2ff3ebbf85be59ad4c1ffda3ccc3c576c064e24f9314fd8d67e4676a43fd5d1e",
     ".cursor/agents/bkit-build-challenge-2.md": "4e54ba1da9af0c65cadd41005c2760f9041b93ce85f0aa1743f4de72a8da8bd8",
@@ -104,8 +104,8 @@
     ".opencode/commands/bkit-auto.md": "77965a2b31df89e1a9fbd1b49dfbe3586dc2c1d4f1cf6fa5391172f78372cebf",
     ".opencode/commands/bkit-build.md": "d0d875c20b94b2c2009e5fa3747682e2eee5ac5b042adcc8bad7b2a7006f22dd",
     ".opencode/commands/bkit-debug.md": "0c90512580cb6f1e253133ba858cef35b25c240907ae4dcbd5deb56beaa042e4",
-    ".opencode/commands/bkit-design.md": "3875ab5922abc610e4872b0983cedf926d5944554bb9874720dbef326446386e",
-    ".opencode/commands/bkit-plan.md": "335a083589d90051d294eee99914fbf6550f65ca53189a54676445d488ea3a0e",
+    ".opencode/commands/bkit-design.md": "6ae54817a06c87d64e9c5fdbfa301f63dcd9c349150c17bdad1a08b27c99817a",
+    ".opencode/commands/bkit-plan.md": "f2908196a401311bb2dbf37af4b1fe5bb1df8c48df9effe6055484eaedbd424c",
     ".opencode/commands/bkit-ship.md": "c9261b6ad2973d2049833e2fbb91efc7254db3052dfa23899809a26d4636e2fe",
     ".claude/agents/bkit-design-spike.md": "6acfabe57fef9612a88771edd8f67d1008e7845e33da44f4097d39af4296b7c2",
     ".cursor/agents/bkit-design-spike.md": "29ce7e3ea5335b3a2e3bdc90e977db80e918d879877bb12d989347a06d1588e8",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "ac2dc8d820a7bef5e9738a2b8e6ca9e1dc53b9e32c5b3fc057c4118703ee5778",
     ".bkit/prompts.md": "e2ed4c51ea16b2665ca77b1890420ad8251f0e842cdde0ff123029bc877c7e0d",
     ".bkit/trackers.md": "fc5e4dfd2328c855ee14f9608c7f09110accd4308fbf4ed8139ccab8f5922ee4",
-    ".bkit/workflows.md": "23a6a03884cbd70f45ed081d1e35c653d4ad0f099916b9ca522bbc5ccc268d4c",
+    ".bkit/workflows.md": "342facb0f5baff6b248fdf43ebbadf28e352ab775d5007c0ed501a4c6fdb6894",
     ".bkit/README.md": "c8c8be03352cc02bda3c79ba521791bc99489decc01d2eb6761f1407188cb626",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "5978964cd303076f8ae49e8be4cb0f19084159cf70a5b555925d247cd9d0372f",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index d13829662..1dd579322 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -312,7 +312,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `assumed` / `merge` (ship Confirm Assumed Items, used-up merge limit). Written by `bkit status row` before the turn ends. Step minutes skip it. |
 | `owner-answer` | `{type, workflow, at}` | The owner's reply to an `owner-pause`, written before anything else. The harvest times each stop from pause to answer (run `owner`). Step minutes skip it. |
 | `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?, provenance?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. `provenance` (`1`) marks a pause registered under the strict deciding-step rule; a row without it is a historical pause read as written. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
-| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `headless`, `rerun` or `ship`). `bkit decisions apply` writes it, adding `assumed` and `runtime` for a headless answer, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. A choice taken without the owner (`ask` false or headless) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=headless` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices) carries `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q`, `answer` or `by`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
+| `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?, evidence?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `headless`, `rerun` or `ship`). `bkit decisions apply` writes it, adding `assumed` and `runtime` for a headless answer, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. A choice taken without the owner (`ask` false, headless, or settled by `Decision order`) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=headless` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices, or settled open questions for `design.questions` / `plan.questions`) carries `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q`, `answer` or `by`. For a settle point (`design.questions` or `plan.questions`), `why` is `settled`, `assumed` is `false`, and `evidence` is required in one of five checked forms: a repo `{path}:{line}` that exists, a `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` (`usability|maintainability|speed|cost`), or `goal:{name}` naming a `## Project Goals` entry in `.agents/rules.md`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
 | `decision-ledger-append` | `{type, workflow, at, invocation, step, ledger, key, ts}` | The link from a run to one `docs/decisions.jsonl` revision its subagent appended: `ledger` is `decisions`, `key` and `ts` name the exact revision, `invocation` and `step` name the appending invocation. Written only by `bkit ledgers append --ledger=decisions` inside a run, once per revision and after the ledger bytes land and before the call reports success; a replay of the same `--operation` finishes a missing link without a second row or a second ledger row. `bkit status row` refuses the type. Not folded. `bkit workflows summary` lists the canonical winning `decided.by` `agent` revisions these rows name, so rows without a link (legacy rows, another run's rows) are never attributed to the run. |
 | `run-commits` | `{type, workflow, at, startSha, commits, pushed}` | The commits a run in place on `dev` made, copied from its shared-checkout record: `startSha` = the record's start, `commits` = the run's commit ids, `pushed` = those already landed on `origin/dev` as replayed copies. `bkit workflows handover --push` writes one for a run that stays `IN_PROGRESS`, before it lands the handover, because the handover removes the record. It also parks the same start, commits and pushed list in this clone's git dir (`bkit/shared-checkout-parked/{fid}.json`). `bkit worktrees setup` rebuilds the record of the resumed run from the first of these that has one, and drops every commit id that is not an ancestor of `HEAD`: the parked copy, unless the checkout's `status.jsonl` shows the run closed; else the newest such row after the run's `workflow-started` in that log when it shows the run open; else the row on `origin/dev` when that copy shows the run open, which is the only source that fetches. A landed handover takes the row's line back out of the checkout, so the copy on `origin/dev` is a backup. Setup removes the parked copy once the record is rebuilt. Not folded; step minutes skip it. |
 | `test-run` | `{type, workflow, at, step, attempt?, run, verdict, exitCode, failures, scope, log, artifact?, source?, tested?, failedTests?, failedTestsTruncated?, localEvidence?}` | One `bkit tests run --file=` gate run, pass or fail, written just before the step's own row: `run` counts that step's `test-run` rows in the active run (1 first), `verdict` `PASS\|FAIL`, null when the gate could not run, and `localEvidence` (`{version: 1, id, manifest, sha256}`) binds an executed local gate's sealed capture before compatibility views publish. A tests-lock wait (exit 81) writes neither compatibility views nor a row. Not folded, never a step's finish row. Step minutes skip it. |
@@ -945,9 +945,9 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 7 — Spike | `@bkit-design-spike` (only if `REVIEW_SPIKE` = true) | `design-v1-draft.md`, `design-review-1.md` | `design-spike.md` (opinion-only log), throwaway probes under `logs/{FID}/spike/` | Settles review-named unknowns by running code, before the design locks. `SPIKE_VERDICT` in `PASS\|CONCERNS\|FAIL` — every value continues to Step 8; the step informs, never gates. Probe files confined to `docs/plans/` (the close squash's stray guard would otherwise abort the phase five steps later). |
 | 8 — Apply Review | `@bkit-design-update` | `design-v1-draft.md`, both reviews, `design-spike.md` (if present) | `design-v2-reviewed.md` (versioned draft) | CRITICAL items always applied; OPTIONAL applied by `Decision order`; `OUT OF SCOPE` items → `docs/deferrals.jsonl` via `bkit ledgers append`, never into the design. `APPLY_VERDICT` other than PASS / CONCERNS → Failure Path. Spike evidence outranks review opinion — a FAIL claim revises the design element resting on it. |
 | 9 — Design Organise | `@bkit-design-organise` | `design-v2-reviewed.md` | `design-v3-organised.md` (versioned draft) | Decompose design into dependency-annotated workstreams (`WS-N`), then group them into plans (`P-N`) by the deliverable test. `ORGANISE_VERDICT` other than PASS / CONCERNS (a self-verify check, such as a workstream or plan cycle, still failing after 2 fix iterations) → Failure Path. |
-| 10 — Summary | `bkit workflows summary` | `status.jsonl` + `design-v3-organised.md` | `design-summary.md` | Commit `chore({FID}): summary bkit [skip ci]`, no push. `SUMMARY_VERDICT` = FAIL → Failure Path. A spike FAIL answered by apply-review is a CONCERNS reason. |
+| 10 — Summary | `bkit workflows summary` | `status.jsonl` + `design-v3-organised.md` | `design-settled-{RUN}.md` (when any settle), `design-summary.md` | Before writing the summary, runs each `Risks & Open Questions` item through `Decision order`; when at least one settles on steps 3-6, writes `design-settled-{RUN}.md`, invokes `@bkit-design-update` once to turn settled items into assumptions, and records one `decisions record --point=design.questions` row with checked `--evidence` per settled question. Commit `chore({FID}): summary bkit [skip ci]`, no push. `SUMMARY_VERDICT` = FAIL → Failure Path. A spike FAIL answered by apply-review is a CONCERNS reason. |
 | 11 — Suggest Plans | — | `design-v3-organised.md` | parent-issue comment, `status.jsonl` | `bkit plans comment` reads `## Suggested Workstreams` (none parsed → exit 3 → Failure Path) and `## Suggested Plans` (absent → one plan per workstream) and builds one advisory comment for the parent issue: one line per `P-N` (covered `WS-N` and `Requires` included); 2+ plans → the `**Parent design:**` and `**Workstreams:**` lines each plan issue carries; 1 plan → planned on the parent issue; plus the design link. `NEVER auto-trigger`. Never creates an issue, never comments on another issue, never sets blockers. |
-| 12 — Close Workflow | — | — | `{YYYYMM}/{FID}-design.md` (copy of v3), `{YYYYMM}/archive/` (superseded, re-run only) | `bkit workflows promote` (anchor stamped from the runtime-resolved base commit, any changed canonical archived, v3 copied to the canonical bucket) → `bkit workflows close --record-step --outbox --message=` (compliance grade, close row, telemetry, `chore({FID}): close-workflow` commit in the worktree) → `cd {REPO_ROOT}` → `bkit branches land` (§ Close squash). Direct: stray-artifact check (runtime pushes dev) → squash `{BRANCH}` in `.worktrees/_land-{FID}` off `origin/dev` → non-doc and canonical-blob checks → roadmap row → `docs({FID}): design DONE` commit (`--squash-of`) → `git push origin HEAD:dev`, rebuilt and retried with backoff when `dev` moved. Push refused → PR mode: roadmap commit → push → open or reuse the PR → squash-merge it, merge `origin/dev` into the branch locally, push and retry when refused (exit 80 hands either stage to MCP; re-run with `--pr` / `--merged-sha`). Both: local `dev` fast-forward and worktree / branch removal (runtime pushes dev), landed-body scan, transport cross-check, `close-transport` row, lock release; Gate 12 reads the status row from `origin/dev` → `bkit workflows links --ref={CANONICAL_REF} --outbox` prints the close comment. Set state `In Review`; phase label `Design` persists. Final return displays `design-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. The open questions come from `## Open Questions` in `logs/{FID}/design-summary.md`. Owner answers to them after close (the one-by-one pass or free chat) are recorded per round: decision rows, `logs/{FID}/design-answers-{RUN}.md` (question, answer, decision key), `@bkit-design-update` editing the canonical design in place from the round's answers file, one `Owner Answers` comment on the issue per round, and a named-file commit on `dev` with no push. |
+| 12 — Close Workflow | — | — | `{YYYYMM}/{FID}-design.md` (copy of v3), `{YYYYMM}/archive/` (superseded, re-run only) | `bkit workflows promote` (anchor stamped from the runtime-resolved base commit, any changed canonical archived, v3 copied to the canonical bucket) → `bkit workflows close --record-step --outbox --message=` (compliance grade, close row, telemetry, `chore({FID}): close-workflow` commit in the worktree) → `cd {REPO_ROOT}` → `bkit branches land` (§ Close squash). Direct: stray-artifact check (runtime pushes dev) → squash `{BRANCH}` in `.worktrees/_land-{FID}` off `origin/dev` → non-doc and canonical-blob checks → roadmap row → `docs({FID}): design DONE` commit (`--squash-of`) → `git push origin HEAD:dev`, rebuilt and retried with backoff when `dev` moved. Push refused → PR mode: roadmap commit → push → open or reuse the PR → squash-merge it, merge `origin/dev` into the branch locally, push and retry when refused (exit 80 hands either stage to MCP; re-run with `--pr` / `--merged-sha`). Both: local `dev` fast-forward and worktree / branch removal (runtime pushes dev), landed-body scan, transport cross-check, `close-transport` row, lock release; Gate 12 reads the status row from `origin/dev` → `bkit workflows links --ref={CANONICAL_REF} --outbox` prints the close comment. Set state `In Review`; phase label `Design` persists. Final return displays `design-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. The open questions come from `## Open Questions` in `logs/{FID}/design-summary.md`. Owner answers to them or overrides of `design.questions` items under `## Decisions Taken Without You` after close (the one-by-one pass or free chat) are recorded per round: decision rows, `logs/{FID}/design-answers-{RUN}.md` (question, answer, decision key), `@bkit-design-update` editing the canonical design in place from the round's answers file, one `Owner Answers` comment on the issue per round, and a named-file commit on `dev` with no push. |
 
 **Hard stop in Step 12 caution block:** "Design requires human review. Do not invoke `/bkit-plan`."
 
@@ -968,8 +968,8 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 4 — Fetch Context | — | Related-issues tracker search (keyed on the generated plan's surfaces) + `bkit context ledger-scan` over `docs/{deferrals,failures}.jsonl` → `related-issues.md` (tracker-gated; `Search inconclusive.` with no hits), `related-deferrals.md`, `related-failures.md` (each `None.` when empty). Advisory context for review; never gates, never auto-expands scope. |
 | 5 — Review Plan | `@bkit-plan-review-1`, `@bkit-plan-review-2`, `@bkit-plan-scope-check` (parallel) | One review round on `plan-v1-draft.md`; each reads the draft + the `related-*.md` context files (review-1 also `related-decisions.md`, the active decision rows) and writes a critique log. Review-1 reads the plan (tightness, dependency order, design coverage); review-2 reads the code (regression risk — a check current code cannot pass → CRITICAL). The scope check owns the template checks; a task missing `DONE WHEN` or `TEST FIRST` is refused by `tests plan-check`, not the scope check. Worst verdict FAIL with header `Redesign: true` (a finding needs a design change; true when any reviewer sets it) → Failure Path (§ Verdict vocabulary); any other FAIL → Step 6, then exactly one re-review of `plan-v2-reviewed.md` (round counted by `counters route --max=2`); a FAIL on that re-review → Failure Path. |
 | 6 — Apply Review | `@bkit-plan-update` | A missing Step 5 report → back to Step 5. One pass over all three reports and `plan-generate-check.md` → `plan-v2-reviewed.md`; after the re-review, a second pass edits `plan-v2-reviewed.md` in place (`Update`, no new version); the reports' `OUT OF SCOPE` items → `Out of Scope` `Exempt` rows; `Exempt` rows → `docs/deferrals.jsonl`, added / changed decisions → `docs/decisions.jsonl`, both via `bkit ledgers append`. Preserves every task's `DONE WHEN` field (may tighten, never remove / weaken). Then `bkit tests plan-check --existence=refuse --ledger-rows` → `plan-update-check.md` (its `--ledger-rows` check is the last ledger-row gate on the final plan), exit 1 → one corrective plan-update pass on only the named lines, then repeat the full check; a second exit 1 → Failure Path. Only exit 0 proceeds. `APPLY_VERDICT` other than PASS / CONCERNS → Failure Path. |
-| 7 — Summary | `bkit workflows summary --plan={PLAN_FINAL}` | The latest `plan-review` row still `FAIL` (a resume after the first apply round) → back to Step 5 for the re-review. Copies the plan's `Acceptance Scenario` and `Open Questions` verbatim. Commit `chore({FID}): summary bkit [skip ci]`, no push. |
-| 8 — Close Workflow | — | Archive any existing canonical → copy the highest version → sync to `dev`, remove worktree, delete branches (same as `/bkit-design` Step 12, except `workflows promote` stamps `designPath` / `designBaseSha` into the anchor). Set state `In Review`; phase label `bkit:plan` persists. Final return displays `plan-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. The open questions come from `## Open Questions` in `logs/{FID}/plan-summary.md`. Owner answers to them after close (the one-by-one pass or free chat) are recorded per round: decision rows, `logs/{FID}/plan-answers-{RUN}.md` (question, answer, decision key), `@bkit-plan-update` editing the canonical plan in place from the round's answers file, one `Owner Answers` comment on the issue per round, and a named-file commit on `dev` with no push. |
+| 7 — Summary | `bkit workflows summary --plan={PLAN_FINAL}` | The latest `plan-review` row still `FAIL` (a resume after the first apply round) → back to Step 5 for the re-review. Before writing the summary, runs each `Open Questions & Assumptions` item of `{PLAN_FINAL}` through `Decision order`; when at least one settles on steps 3-6, writes `plan-settled-{RUN}.md`, invokes `@bkit-plan-update` once, checks `{PLAN_FINAL}` with `tests plan-check --existence=refuse`, and records one `decisions record --point=plan.questions` row with checked `--evidence` per settled question. Copies the plan's `Acceptance Scenario` and `Open Questions` verbatim. Commit `chore({FID}): summary bkit [skip ci]`, no push. |
+| 8 — Close Workflow | — | Archive any existing canonical → copy the highest version → sync to `dev`, remove worktree, delete branches (same as `/bkit-design` Step 12, except `workflows promote` stamps `designPath` / `designBaseSha` into the anchor). Set state `In Review`; phase label `bkit:plan` persists. Final return displays `plan-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. The open questions come from `## Open Questions` in `logs/{FID}/plan-summary.md`. Owner answers to them or overrides of `plan.questions` items under `## Decisions Taken Without You` after close (the one-by-one pass or free chat) are recorded per round: decision rows, `logs/{FID}/plan-answers-{RUN}.md` (question, answer, decision key), `@bkit-plan-update` editing the canonical plan in place from the round's answers file, one `Owner Answers` comment on the issue per round, and a named-file commit on `dev` with no push. |
 
 **Hard stop in Step 8 final return:** "**HARD STOP** — do not invoke `/bkit-build`."
 
@@ -1046,7 +1046,7 @@ Every point where a run can ask the owner has two settings under `package.json`
 - **A used-up limit asks:** with `ask` true and not headless, a used-up `build.verify`, `build.holistic`, `build.tests`, `debug.soak` or `ship.merge` limit goes to a question, never straight to the Failure Path (debug fix → SOAK first). The owner's go-on answer (`Fix now`, `Try again`, or `Accept` at a verify pause) runs Build's `bkit decisions route` or Debug's and Ship's `bkit counters grant`, which appends one `allowance-granted` row: that loop alone, and that group alone for verify, gets one more full allowance of `maxAttempts`. The limit becomes `maxAttempts x (1 + grants)`, read by `counters route` / `counters max` (`grants`, `allowance`) and by `challenge merge --round`; once the new allowance is used up too, the run asks again. `grant` refuses below the limit (`below-limit`), or with `ask` false or headless unless an owner or manager answer followed the pause's question (`ask-off`), exit 1, nothing written. `ask` false or headless → a used-up limit takes the option its question recommends (`Decide or ask`); a recommended `Stop` ends the run with a handover; the row stays listed in `## Decisions Taken Without You` but settles nothing, so a resume in a live session asks the stopped question even with `ask` false, a headless resume stops again, and a failed command or refused gate keeps its Failure Path. A question never resets a count. `build.challenge` never fails at its limit: the last round's fixes are not challenged again.
 - **Limits are fixed for the run:** `workflows start` copies the workflow's own points into the `workflow-started` row's `limits`. `counters route --point= --file= --workflow=` reads that copy and prints `limitsFrom` = `run`; a run with no copy for the point reads `package.json` (`limitsFrom` = `package.json`). `counters max --point= --file= --workflow=` reads the same copy; without `--file` it reads `package.json`. A step commit never changes them: `steps finish` with `--commit=auto` refuses when `package.json` `bkit.workflows` differs from `HEAD` → exit 13, nothing written, `changed` names each dotted key. The check reads `bkit.workflows` before a code step's `bkit:generate` runs: a difference from `HEAD` is the step's own edit and exits 13 everywhere; a difference `bkit:generate` makes also exits 13, except in bkit's own repository (its main checkout is the engine's package root) when it only adds keys, which ride the step's commit and are listed in the output and the `step-done` row as `generatedWorkflows`. In bkit's own repository finish also judges a difference already in the working file (a key the agent's own `bkit:generate` run seeded, or one an earlier refused finish left) by what `bkit:generate` makes of `HEAD`'s values: it sets the working `bkit.workflows` aside, writes `HEAD`'s into `package.json`, runs `bkit:generate`, and a working reading equal to the result was generated and rides; any other difference is the step's own edit, the working reading is put back into `package.json` as `bkit:generate` left it, written as two-space JSON with a final newline (the step's original bytes go back when that write fails), and finish exits 13, and so does a failed `bkit:generate` with such a difference. Elsewhere finish never rewrites `package.json`. In a shared checkout a `package.json` already dirty when the run started is not the step's: the commit leaves it out, so it is not checked.
 - **Headless** (`runtimeHeadless` true, GitHub Actions only) behaves as `ask: false` at every point. `bkit counters route` and `counters max` print `ask` already false when headless.
-- **Recorded and shown:** every choice taken because `ask` is false or the run is headless is written once as a `decision-answer` row with its `point` (`bkit decisions apply --by=headless --point=`, or `bkit decisions record --point=`), never by hand. `bkit workflows summary` lists the rows in `## Decisions Taken Without You`, right after `## Verdict`, in all five workflow summaries; ship also lists the rows of the feature's earlier design, build and debug runs. Only assumed accepts and assumed grill answers hold the verdict at CONCERNS; a run with no such rows prints `None`. Rows are one choice when workflow, point, artifact, `q`, question and `chose` match, so a `--fix-task` copy of a headless Fix now lists once. Ship says "Confirmed by you at ship." only for an item the decision file's rows show the owner answered; an item no answer row settles reads `state unknown (...)`. Routine continues (a plain "continue" with nothing to choose) are not listed. A test fails when an ask point routes past a question without a record.
+- **Recorded and shown:** every choice taken because `ask` is false, the run is headless, or an orchestrator settled an open question at a settle point (`design.questions`, `plan.questions`) is written once as a `decision-answer` row with its `point` (`bkit decisions apply --by=headless --point=`, or `bkit decisions record --point=`), never by hand. `bkit workflows summary` lists the rows in `## Decisions Taken Without You`, right after `## Verdict`, in all five workflow summaries; ship also lists the rows of the feature's earlier design, plan, build and debug runs. Only assumed accepts and assumed grill answers hold the verdict at CONCERNS; a run with no such rows prints `None`. Rows are one choice when workflow, point, artifact, `q`, question and `chose` match, so a `--fix-task` copy of a headless Fix now lists once. Ship says "Confirmed by you at ship." only for an item the decision file's rows show the owner answered; an item no answer row settles reads `state unknown (...)`. Routine continues (a plain "continue" with nothing to choose) are not listed. A test fails when an ask point routes past a question without a record.
 - **`ask: false`:** each decision point applies `Decide or ask`: loop questions and used-up limits take the option their question recommends by `Decision order`; `Fix now` is applied; `Accept` is recorded as assumed. A choice a rule reserves to the owner and a hard blocker are still asked in a session and go to the Failure Path headless; an actual error keeps its failure route.
 - **Question layout**, every point: the `{workflow} {point}: attempt {n} of {max}` line (loop questions; `turn` for the grill), then the shape in `.bkit/authoring.md` § Human questions. Present questions through the host's question tool when available and permitted in the current session, splitting multi-question rounds across calls by whole questions, asking any oversized single question intact in plain text, and falling back to plain text in chat when no usable tool is available (`.bkit/providers.md` § Owner question tools). Option names: `Try again` / `Decide` / `Stop`, `Accept` / `Fix now`, `Confirm` / `Reject`. Each step routing on the owner's answer reads a lettered reply (`B`, `B)`, `B) {option}`) as the option it labels; `parseDecisionItems` reads a `Decision:` line the same way (`optionAnswer`).
 - **Progress report:** `bkit counters progress --check=<step> --fix=<step>` (and `decisions counts --loop`) → the `## Progress` block of a loop question. Counted from `status.jsonl` and git, never judged by an agent:
diff --git a/.claude/commands/bkit-design.md b/.claude/commands/bkit-design.md
index c78482725..b2c1ada3a 100644
--- a/.claude/commands/bkit-design.md
+++ b/.claude/commands/bkit-design.md
@@ -465,23 +465,37 @@ description: "Design Feature — Autonomous design phase"
    "{BKIT}" workflows promote --workflow=design --fid={FID} --month={YYYYMM} --resolve
    ```
    Hold `final` as `DESIGN_FINAL`.
-2. Write `design-summary.md` from this run's status rows and the organised plans:
+2. Run each `Risks & Open Questions` item of `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md` through `Decision order` (`.agents/rules.md`).
+   - **If** at least one item settles on steps 3-6:
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md` with `## Settled questions` and one entry per settled item: the question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - **Subagent:** Invoke `@bkit-design-update` using `Agent` tool:
+       Context: You are a subagent in the Design phase applying settled questions. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+       Read: `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md`.
+       Update: `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md`.
+       **If** `Verdict` = FAIL → **Failure Path**.
+     - Record one row per settled question, adding `--goal="{goal}"` when `Step:` is 6:
+       ```bash
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md" >/dev/null || exit 1
+       ```
+       **If** exit non-zero → **Failure Path**.
+3. Write `design-summary.md` from this run's status rows and the organised plans:
    ```bash
    "{BKIT}" workflows summary --workflow=design --file="{STATUS}"
    ```
    **If** exit non-zero → **Failure Path**. Hold `verdict` as `SUMMARY_VERDICT`, `failures` as `SUMMARY_FAILURES`.
    The summary's `## Documentation Warnings` section lists each unfilled project document's path and state (`missing|empty|starter`). It is advisory: it changes no verdict. Show it in the final return.
-3. Finish:
+4. Finish:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=design --step=design-summary --attempt=1 --verdict={SUMMARY_VERDICT} --failures={SUMMARY_FAILURES} --artifact=docs/plans/{YYYYMM}/logs/{FID}/design-summary.md --message="chore({FID}): summary bkit [skip ci]" --number=10 --post --title=Summary --link-ref=dev --comment-body
    ```
-4. Route — first match wins:
+5. Route — first match wins:
    - **If** `SUMMARY_VERDICT` = PASS **or** CONCERNS → Step 11.
    - **Else** → **Failure Path**.
 
 ### 🔒 Gate 10 — Summary
 
 - [ ] Final design resolved
+- [ ] Settled open questions applied and recorded (`decisions record`)
 - [ ] `workflows summary` printed a verdict
 - [ ] Mechanical checks passed (`steps finish`)
 - [ ] Failing summary displayed
@@ -556,7 +570,7 @@ description: "Design Feature — Autonomous design phase"
 5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/design-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step.
-8. **If** the user answers one or more `Open Questions` items (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
+8. **If** the user answers one or more `Open Questions` items or `design.questions` items under `## Decisions Taken Without You` in `design-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
    - Work in the main checkout `{REPO_ROOT}` for every command of this round, because after `branches land` the design run's `{STATUS}` can sit in the removed worktree. Check that local `dev` holds the run's status log:
      ```bash
      cd "{REPO_ROOT}" && test -f docs/plans/{YYYYMM}/logs/{FID}/status.jsonl
diff --git a/.claude/commands/bkit-plan.md b/.claude/commands/bkit-plan.md
index c2c3aae61..10d4f9ccc 100644
--- a/.claude/commands/bkit-plan.md
+++ b/.claude/commands/bkit-plan.md
@@ -399,17 +399,39 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    "{BKIT}" workflows promote --workflow=plan --fid={FID} --month={YYYYMM} --resolve
    ```
    Hold `final` as `PLAN_FINAL`.
-3. Write `plan-summary.md` from this run's status rows and the final plan:
+3. Run each `Open Questions & Assumptions` item of `{PLAN_FINAL}` through `Decision order` (`.agents/rules.md`).
+   - **If** at least one item settles on steps 3-6:
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md` with `## Settled questions` and one entry per settled item: the question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - **Subagent:** Invoke `@bkit-plan-update` using `Agent` tool:
+       Context: You are a subagent in the Plan phase applying settled questions. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+       Read: `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md`.
+       Update: `{PLAN_FINAL}`.
+       **If** `Verdict` = FAIL → **Failure Path**.
+     - Check the plan's groups and task blocks, and that every symbol it names exists:
+       ```bash
+       "{BKIT}" tests plan-check --plan={PLAN_FINAL} --existence=refuse --log=docs/plans/{YYYYMM}/logs/{FID}/plan-settled-check.md
+       ```
+       Route — first match wins:
+       - **If** exit 0 → the next bullet.
+       - **If** this is the second exit 1 → **Failure Path**.
+       - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-settled-check.md' names; edit only those lines, do not seed the file again."` and the plan caps above, Update: `{PLAN_FINAL}` → re-run this check.
+       - **Else** → **Failure Path**.
+     - Record one row per settled question, adding `--goal="{goal}"` when `Step:` is 6:
+       ```bash
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=plan --point=plan.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md" >/dev/null || exit 1
+       ```
+       **If** exit non-zero → **Failure Path**.
+4. Write `plan-summary.md` from this run's status rows and the final plan:
    ```bash
    "{BKIT}" workflows summary --workflow=plan --file="{STATUS}" --plan={PLAN_FINAL}
    ```
    **If** exit non-zero → **Failure Path**. Hold `verdict` as `SUMMARY_VERDICT`, `failures` as `SUMMARY_FAILURES`.
    The summary's `## Documentation Warnings` section lists each unfilled project document's path and state (`missing|empty|starter`). It is advisory: it changes no verdict. Show it in the final return.
-4. Finish:
+5. Finish:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=plan --step=plan-summary --attempt=1 --verdict={SUMMARY_VERDICT} --failures={SUMMARY_FAILURES} --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md --message="chore({FID}): summary bkit [skip ci]" --number=7 --post --title=Summary --link-ref=dev --comment-body
    ```
-5. Route — first match wins:
+6. Route — first match wins:
    - **If** `SUMMARY_VERDICT` = PASS **or** CONCERNS → Step 8.
    - **Else** → **Failure Path**.
 
@@ -417,6 +439,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
 
 - [ ] Latest review checked (`status route`)
 - [ ] Final plan resolved
+- [ ] Settled open questions applied and recorded (`decisions record`)
 - [ ] `workflows summary` printed a verdict
 - [ ] Mechanical checks passed (`steps finish`)
 - [ ] Failing summary displayed
@@ -461,7 +484,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
 5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
-8. **If** the user answers one or more `Open Questions` items (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
+8. **If** the user answers one or more `Open Questions` items or `plan.questions` items under `## Decisions Taken Without You` in `plan-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
    - Work in the main checkout `{REPO_ROOT}` for every command of this round, because after `branches land` the plan run's `{STATUS}` can sit in the removed worktree. Check that local `dev` holds the run's status log:
      ```bash
      cd "{REPO_ROOT}" && test -f docs/plans/{YYYYMM}/logs/{FID}/status.jsonl
diff --git a/.cursor/commands/bkit-design.md b/.cursor/commands/bkit-design.md
index bfc3d51e4..204764ca6 100644
--- a/.cursor/commands/bkit-design.md
+++ b/.cursor/commands/bkit-design.md
@@ -464,23 +464,37 @@ Design Feature — Autonomous design phase
    "{BKIT}" workflows promote --workflow=design --fid={FID} --month={YYYYMM} --resolve
    ```
    Hold `final` as `DESIGN_FINAL`.
-2. Write `design-summary.md` from this run's status rows and the organised plans:
+2. Run each `Risks & Open Questions` item of `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md` through `Decision order` (`.agents/rules.md`).
+   - **If** at least one item settles on steps 3-6:
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md` with `## Settled questions` and one entry per settled item: the question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - **Subagent:** Invoke `/bkit-design-update` using `Task` tool:
+       Context: You are a subagent in the Design phase applying settled questions. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+       Read: `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md`.
+       Update: `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md`.
+       **If** `Verdict` = FAIL → **Failure Path**.
+     - Record one row per settled question, adding `--goal="{goal}"` when `Step:` is 6:
+       ```bash
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md" >/dev/null || exit 1
+       ```
+       **If** exit non-zero → **Failure Path**.
+3. Write `design-summary.md` from this run's status rows and the organised plans:
    ```bash
    "{BKIT}" workflows summary --workflow=design --file="{STATUS}"
    ```
    **If** exit non-zero → **Failure Path**. Hold `verdict` as `SUMMARY_VERDICT`, `failures` as `SUMMARY_FAILURES`.
    The summary's `## Documentation Warnings` section lists each unfilled project document's path and state (`missing|empty|starter`). It is advisory: it changes no verdict. Show it in the final return.
-3. Finish:
+4. Finish:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=design --step=design-summary --attempt=1 --verdict={SUMMARY_VERDICT} --failures={SUMMARY_FAILURES} --artifact=docs/plans/{YYYYMM}/logs/{FID}/design-summary.md --message="chore({FID}): summary bkit [skip ci]" --number=10 --post --title=Summary --link-ref=dev --comment-body
    ```
-4. Route — first match wins:
+5. Route — first match wins:
    - **If** `SUMMARY_VERDICT` = PASS **or** CONCERNS → Step 11.
    - **Else** → **Failure Path**.
 
 ### 🔒 Gate 10 — Summary
 
 - [ ] Final design resolved
+- [ ] Settled open questions applied and recorded (`decisions record`)
 - [ ] `workflows summary` printed a verdict
 - [ ] Mechanical checks passed (`steps finish`)
 - [ ] Failing summary displayed
@@ -555,7 +569,7 @@ Design Feature — Autonomous design phase
 5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/design-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step.
-8. **If** the user answers one or more `Open Questions` items (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
+8. **If** the user answers one or more `Open Questions` items or `design.questions` items under `## Decisions Taken Without You` in `design-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
    - Work in the main checkout `{REPO_ROOT}` for every command of this round, because after `branches land` the design run's `{STATUS}` can sit in the removed worktree. Check that local `dev` holds the run's status log:
      ```bash
      cd "{REPO_ROOT}" && test -f docs/plans/{YYYYMM}/logs/{FID}/status.jsonl
diff --git a/.cursor/commands/bkit-plan.md b/.cursor/commands/bkit-plan.md
index c1805579b..baae1ebb3 100644
--- a/.cursor/commands/bkit-plan.md
+++ b/.cursor/commands/bkit-plan.md
@@ -398,17 +398,39 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    "{BKIT}" workflows promote --workflow=plan --fid={FID} --month={YYYYMM} --resolve
    ```
    Hold `final` as `PLAN_FINAL`.
-3. Write `plan-summary.md` from this run's status rows and the final plan:
+3. Run each `Open Questions & Assumptions` item of `{PLAN_FINAL}` through `Decision order` (`.agents/rules.md`).
+   - **If** at least one item settles on steps 3-6:
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md` with `## Settled questions` and one entry per settled item: the question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - **Subagent:** Invoke `/bkit-plan-update` using `Task` tool:
+       Context: You are a subagent in the Plan phase applying settled questions. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+       Read: `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md`.
+       Update: `{PLAN_FINAL}`.
+       **If** `Verdict` = FAIL → **Failure Path**.
+     - Check the plan's groups and task blocks, and that every symbol it names exists:
+       ```bash
+       "{BKIT}" tests plan-check --plan={PLAN_FINAL} --existence=refuse --log=docs/plans/{YYYYMM}/logs/{FID}/plan-settled-check.md
+       ```
+       Route — first match wins:
+       - **If** exit 0 → the next bullet.
+       - **If** this is the second exit 1 → **Failure Path**.
+       - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-settled-check.md' names; edit only those lines, do not seed the file again."` and the plan caps above, Update: `{PLAN_FINAL}` → re-run this check.
+       - **Else** → **Failure Path**.
+     - Record one row per settled question, adding `--goal="{goal}"` when `Step:` is 6:
+       ```bash
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=plan --point=plan.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md" >/dev/null || exit 1
+       ```
+       **If** exit non-zero → **Failure Path**.
+4. Write `plan-summary.md` from this run's status rows and the final plan:
    ```bash
    "{BKIT}" workflows summary --workflow=plan --file="{STATUS}" --plan={PLAN_FINAL}
    ```
    **If** exit non-zero → **Failure Path**. Hold `verdict` as `SUMMARY_VERDICT`, `failures` as `SUMMARY_FAILURES`.
    The summary's `## Documentation Warnings` section lists each unfilled project document's path and state (`missing|empty|starter`). It is advisory: it changes no verdict. Show it in the final return.
-4. Finish:
+5. Finish:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=plan --step=plan-summary --attempt=1 --verdict={SUMMARY_VERDICT} --failures={SUMMARY_FAILURES} --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md --message="chore({FID}): summary bkit [skip ci]" --number=7 --post --title=Summary --link-ref=dev --comment-body
    ```
-5. Route — first match wins:
+6. Route — first match wins:
    - **If** `SUMMARY_VERDICT` = PASS **or** CONCERNS → Step 8.
    - **Else** → **Failure Path**.
 
@@ -416,6 +438,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
 
 - [ ] Latest review checked (`status route`)
 - [ ] Final plan resolved
+- [ ] Settled open questions applied and recorded (`decisions record`)
 - [ ] `workflows summary` printed a verdict
 - [ ] Mechanical checks passed (`steps finish`)
 - [ ] Failing summary displayed
@@ -460,7 +483,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
 5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
-8. **If** the user answers one or more `Open Questions` items (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
+8. **If** the user answers one or more `Open Questions` items or `plan.questions` items under `## Decisions Taken Without You` in `plan-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
    - Work in the main checkout `{REPO_ROOT}` for every command of this round, because after `branches land` the plan run's `{STATUS}` can sit in the removed worktree. Check that local `dev` holds the run's status log:
      ```bash
      cd "{REPO_ROOT}" && test -f docs/plans/{YYYYMM}/logs/{FID}/status.jsonl
diff --git a/.opencode/commands/bkit-design.md b/.opencode/commands/bkit-design.md
index e818974fa..60dacc078 100644
--- a/.opencode/commands/bkit-design.md
+++ b/.opencode/commands/bkit-design.md
@@ -468,23 +468,37 @@ $ARGUMENTS
    "{BKIT}" workflows promote --workflow=design --fid={FID} --month={YYYYMM} --resolve
    ```
    Hold `final` as `DESIGN_FINAL`.
-2. Write `design-summary.md` from this run's status rows and the organised plans:
+2. Run each `Risks & Open Questions` item of `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md` through `Decision order` (`.agents/rules.md`).
+   - **If** at least one item settles on steps 3-6:
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md` with `## Settled questions` and one entry per settled item: the question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - **Subagent:** Invoke `/bkit-design-update` using `subagent` tool:
+       Context: You are a subagent in the Design phase applying settled questions. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
+       Read: `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md`.
+       Update: `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md`.
+       **If** `Verdict` = FAIL → **Failure Path**.
+     - Record one row per settled question, adding `--goal="{goal}"` when `Step:` is 6:
+       ```bash
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md" >/dev/null || exit 1
+       ```
+       **If** exit non-zero → **Failure Path**.
+3. Write `design-summary.md` from this run's status rows and the organised plans:
    ```bash
    "{BKIT}" workflows summary --workflow=design --file="{STATUS}"
    ```
    **If** exit non-zero → **Failure Path**. Hold `verdict` as `SUMMARY_VERDICT`, `failures` as `SUMMARY_FAILURES`.
    The summary's `## Documentation Warnings` section lists each unfilled project document's path and state (`missing|empty|starter`). It is advisory: it changes no verdict. Show it in the final return.
-3. Finish:
+4. Finish:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=design --step=design-summary --attempt=1 --verdict={SUMMARY_VERDICT} --failures={SUMMARY_FAILURES} --artifact=docs/plans/{YYYYMM}/logs/{FID}/design-summary.md --message="chore({FID}): summary bkit [skip ci]" --number=10 --post --title=Summary --link-ref=dev --comment-body
    ```
-4. Route — first match wins:
+5. Route — first match wins:
    - **If** `SUMMARY_VERDICT` = PASS **or** CONCERNS → Step 11.
    - **Else** → **Failure Path**.
 
 ### 🔒 Gate 10 — Summary
 
 - [ ] Final design resolved
+- [ ] Settled open questions applied and recorded (`decisions record`)
 - [ ] `workflows summary` printed a verdict
 - [ ] Mechanical checks passed (`steps finish`)
 - [ ] Failing summary displayed
@@ -559,7 +573,7 @@ $ARGUMENTS
 5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/design-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step.
-8. **If** the user answers one or more `Open Questions` items (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
+8. **If** the user answers one or more `Open Questions` items or `design.questions` items under `## Decisions Taken Without You` in `design-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
    - Work in the main checkout `{REPO_ROOT}` for every command of this round, because after `branches land` the design run's `{STATUS}` can sit in the removed worktree. Check that local `dev` holds the run's status log:
      ```bash
      cd "{REPO_ROOT}" && test -f docs/plans/{YYYYMM}/logs/{FID}/status.jsonl
diff --git a/.opencode/commands/bkit-plan.md b/.opencode/commands/bkit-plan.md
index 6c3cb5239..1b35315ad 100644
--- a/.opencode/commands/bkit-plan.md
+++ b/.opencode/commands/bkit-plan.md
@@ -402,17 +402,39 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    "{BKIT}" workflows promote --workflow=plan --fid={FID} --month={YYYYMM} --resolve
    ```
    Hold `final` as `PLAN_FINAL`.
-3. Write `plan-summary.md` from this run's status rows and the final plan:
+3. Run each `Open Questions & Assumptions` item of `{PLAN_FINAL}` through `Decision order` (`.agents/rules.md`).
+   - **If** at least one item settles on steps 3-6:
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md` with `## Settled questions` and one entry per settled item: the question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - **Subagent:** Invoke `/bkit-plan-update` using `subagent` tool:
+       Context: You are a subagent in the Plan phase applying settled questions. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+       Read: `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md`.
+       Update: `{PLAN_FINAL}`.
+       **If** `Verdict` = FAIL → **Failure Path**.
+     - Check the plan's groups and task blocks, and that every symbol it names exists:
+       ```bash
+       "{BKIT}" tests plan-check --plan={PLAN_FINAL} --existence=refuse --log=docs/plans/{YYYYMM}/logs/{FID}/plan-settled-check.md
+       ```
+       Route — first match wins:
+       - **If** exit 0 → the next bullet.
+       - **If** this is the second exit 1 → **Failure Path**.
+       - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-settled-check.md' names; edit only those lines, do not seed the file again."` and the plan caps above, Update: `{PLAN_FINAL}` → re-run this check.
+       - **Else** → **Failure Path**.
+     - Record one row per settled question, adding `--goal="{goal}"` when `Step:` is 6:
+       ```bash
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=plan --point=plan.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md" >/dev/null || exit 1
+       ```
+       **If** exit non-zero → **Failure Path**.
+4. Write `plan-summary.md` from this run's status rows and the final plan:
    ```bash
    "{BKIT}" workflows summary --workflow=plan --file="{STATUS}" --plan={PLAN_FINAL}
    ```
    **If** exit non-zero → **Failure Path**. Hold `verdict` as `SUMMARY_VERDICT`, `failures` as `SUMMARY_FAILURES`.
    The summary's `## Documentation Warnings` section lists each unfilled project document's path and state (`missing|empty|starter`). It is advisory: it changes no verdict. Show it in the final return.
-4. Finish:
+5. Finish:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=plan --step=plan-summary --attempt=1 --verdict={SUMMARY_VERDICT} --failures={SUMMARY_FAILURES} --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md --message="chore({FID}): summary bkit [skip ci]" --number=7 --post --title=Summary --link-ref=dev --comment-body
    ```
-5. Route — first match wins:
+6. Route — first match wins:
    - **If** `SUMMARY_VERDICT` = PASS **or** CONCERNS → Step 8.
    - **Else** → **Failure Path**.
 
@@ -420,6 +442,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
 
 - [ ] Latest review checked (`status route`)
 - [ ] Final plan resolved
+- [ ] Settled open questions applied and recorded (`decisions record`)
 - [ ] `workflows summary` printed a verdict
 - [ ] Mechanical checks passed (`steps finish`)
 - [ ] Failing summary displayed
@@ -464,7 +487,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
 5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
-8. **If** the user answers one or more `Open Questions` items (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
+8. **If** the user answers one or more `Open Questions` items or `plan.questions` items under `## Decisions Taken Without You` in `plan-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
    - Work in the main checkout `{REPO_ROOT}` for every command of this round, because after `branches land` the plan run's `{STATUS}` can sit in the removed worktree. Check that local `dev` holds the run's status log:
      ```bash
      cd "{REPO_ROOT}" && test -f docs/plans/{YYYYMM}/logs/{FID}/status.jsonl
diff --git a/docs/data-schema.md b/docs/data-schema.md
index ef0c5fe4e..37d1aa4ed 100644
--- a/docs/data-schema.md
+++ b/docs/data-schema.md
@@ -40,7 +40,7 @@ flowchart LR
 | Ledger `repo`, `references` | String, optional string array | No | Repository slug and references to features, issues, PRs, commits or paths. |
 | Status event `session` | String | No | The `session` event stores a fingerprint of the host and chat ID. Status logs live under `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`. |
 | Ledger `decided` | Optional `{by: owner\|agent, step, goal?}` | No | Decision rows only. The engine derives `by` from the verified `--invocation` writer (`owner` for an orchestrator step, `agent` for a subagent), and `ledgers append` refuses a decision row without `--invocation` and a supplied `by`. A row without `decided` stays valid and reads as a strong pointer of unknown origin. |
-| Status `decision-answer` `step`, `goal` | Optional number, optional string | No | The `Decision order` step that picked the answer, and the goal when step 6 decided. Rows written earlier omit both. |
+| Status `decision-answer` `step`, `goal`, `evidence`, `why` | Optional number, optional strings | No | The `Decision order` step that picked the answer, the goal when step 6 decided, the checked `evidence` for a settle point (`design.questions` or `plan.questions`: repo `{path}:{line}`, `docs/decisions.jsonl` key, `http(s)://` URL, `ladder:{rung}` or `goal:{name}`), and `why` (`settled` for settled open questions). Rows written earlier omit them. |
 | Status `decision-counts` `provenance` | Optional number | No | `1` marks a pause registered under the strict deciding-step rule. A row without it is a historical pause, read as written and never rewritten. |
 | Status `decision-ledger-append` `invocation`, `step`, `ledger`, `key`, `ts` | Strings and a number | One per invocation, key and `ts` | Engine-only link from a run to one appended decision revision; it holds no path or row body. It sits in the run's `status.jsonl`, so the summary reads it after the private invocation and operation receipts are gone. Ledger rows with no link are legacy: they stay readable and are not attributed to a run. |
 | Status invocation event `id`, `worktree`, `bookRoot`, `statusPath` | Strings | The engine generates an ID per invocation. | The event stores a worktree fingerprint and checkout-relative paths. Its ID names a private receipt. |
diff --git a/docs/testing.md b/docs/testing.md
index c29539ebc..e61c541fe 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -799,7 +799,7 @@ When adding bkit-managed file types or scope keys, extend fixture — single sou
 | --- | --- | --- |
 | `commands/workflow/counters.test.ts` | Unit | Row counting at the three positions (`current` refuses 0); fold dedup (retries survive / replays collapse); active-run scoping; group isolation; `--all-runs`; run numbering incl. resume + interleave; fail-closed value / max; `loopProgress` trend over rounds of the same scope and gate state (a round whose gate did not run reads `?`), `unknown` trend with `recommend` null, `trendLine` (a scope with a line break quoted on one line), the holistic gate's failing tests added to each holistic round (a clean verify with a red gate stays a round), `nextStrategy` equal to `status route`'s; `--point` (limit and `ask` from `package.json`, `ask` false when headless); `--of` + `--rows` summed |
 | `commands/workflow/status.test.ts` | Unit | `debugMode`/`pushMode` meta (run-level over step); last verdict / failures; all-runs strategy; `nextStrategy` and `repeatTests` from failing tests that repeat across distinct earlier attempts of every run (per group gate, a row without `failedTests` counting as none; a gate row from an older attempt or run than the round the fix follows gives `STANDARD`); `--require` failures |
-| `commands/workflow/summary.test.ts` | Unit | `bkit workflows summary` verdict from status rows: unticked build task / last test FAIL / a build with no plan file (`No plan file`) → FAIL; a FAIL a later step answers, a CONCERNS row, a Decision Pause accept or a new deferral → CONCERNS; a verify pause's `Fix now` group resolved by its verified fix tasks, an `Accept`-only pause's group resolved by the pause, an all-`Accept` holistic pause (its `Holistic verify` loop item answered `Decide`) settling the last holistic verify / remediate FAIL before it while a `Fix now` item or a `Try again` loop answer settles nothing, an all-`Accept` pause whose `Source changed` header is present and not `false` settling nothing, a red `build-holistic-gate` resolved by a later passing Step 12 run, a group or holistic gaps-fix FAIL resolved by its own gate's later passing run when a pause closed by the gate re-run (a `decision-answer` row with `by` `rerun`) for that loop and group, with `Source changed` `false`, sits between them (a gate whose last run is red, CONCERNS or PASS with failures, another answer, a re-run before the fix round, a pause for the other loop or another group, another group's gate, or a `Source changed` that is `true` or missing keeps the FAIL; a later passing holistic verify still resolves a group's gaps-fix FAIL first), a test-fix FAIL resolved by a later same-scope passing run, and a build diagnose FAIL answered by one reported as a concern (a different or missing scope still counts, and a `debug-failure-diagnose` or `debug-failure-soak` FAIL is never cleared); next step per workflow and verdict; issue ref per tracker; the `## Challenge` line naming a skipped challenge-1 from the latest `challenge-gate` row; `Publish: held` and `Docs: not synced` lines on a held build (`Publish: pr` otherwise), with the verdict and next step unchanged by `publish`; a documentation warning whose fields hold line breaks, tabs or a backtick in the path rendered as one capped line per field; `no decision recorded` lists no pause file `openDecision` skips (`unwrittenPause`), while an uncounted `CHALLENGE` pause stays listed; the `## Decisions Taken Without You` section from `decision-answer` rows with a `point` (one line per choice, `None` when empty, ship rollup of the feature's earlier design, build and debug rows, a status file with no such rows still summarises) `buildSummary` takes its pause verdict from `settledPause`, so an all-Accept pause missing `Source changed`, carrying `Gate: FAIL` or holding rejected items is refused, and `gateRerunPause` reuses `gateRerunAtCounts`. |
+| `commands/workflow/summary.test.ts` | Unit | `bkit workflows summary` verdict from status rows: unticked build task / last test FAIL / a build with no plan file (`No plan file`) → FAIL; a FAIL a later step answers, a CONCERNS row, a Decision Pause accept or a new deferral → CONCERNS; a verify pause's `Fix now` group resolved by its verified fix tasks, an `Accept`-only pause's group resolved by the pause, an all-`Accept` holistic pause (its `Holistic verify` loop item answered `Decide`) settling the last holistic verify / remediate FAIL before it while a `Fix now` item or a `Try again` loop answer settles nothing, an all-`Accept` pause whose `Source changed` header is present and not `false` settling nothing, a red `build-holistic-gate` resolved by a later passing Step 12 run, a group or holistic gaps-fix FAIL resolved by its own gate's later passing run when a pause closed by the gate re-run (a `decision-answer` row with `by` `rerun`) for that loop and group, with `Source changed` `false`, sits between them (a gate whose last run is red, CONCERNS or PASS with failures, another answer, a re-run before the fix round, a pause for the other loop or another group, another group's gate, or a `Source changed` that is `true` or missing keeps the FAIL; a later passing holistic verify still resolves a group's gaps-fix FAIL first), a test-fix FAIL resolved by a later same-scope passing run, and a build diagnose FAIL answered by one reported as a concern (a different or missing scope still counts, and a `debug-failure-diagnose` or `debug-failure-soak` FAIL is never cleared); next step per workflow and verdict; issue ref per tracker; the `## Challenge` line naming a skipped challenge-1 from the latest `challenge-gate` row; `Publish: held` and `Docs: not synced` lines on a held build (`Publish: pr` otherwise), with the verdict and next step unchanged by `publish`; a documentation warning whose fields hold line breaks, tabs or a backtick in the path rendered as one capped line per field; `no decision recorded` lists no pause file `openDecision` skips (`unwrittenPause`), while an uncounted `CHALLENGE` pause stays listed; the `## Decisions Taken Without You` section from `decision-answer` rows with a `point` (one line per choice including settled-question rows with their evidence, `None` when empty, ship rollup of the feature's earlier design, plan, build and debug rows, a status file with no such rows still summarises) `buildSummary` takes its pause verdict from `settledPause`, so an all-Accept pause missing `Source changed`, carrying `Gate: FAIL` or holding rejected items is refused, and `gateRerunPause` reuses `gateRerunAtCounts`. |
 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | Unit (markdown-invariant) | No prose `Init` / `Increment`, no bare `*_ATTEMPT` comparison outside fenced blocks; counters derived in the block that routes on them, or by the routing / writing command itself (`steps finish --attempt=next` / `--attempt-of`, `counters route --of`); each derived counter maps to the right step; counted steps commit in-block or are exempted The holistic grant is asserted on `decisions route` (`grantLoopAllowance`), not on a `counters grant` line in `bkit-build.md`. |
 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | Unit (markdown-invariant) | Every owner question lists lettered options with effects, a Recommended line and a Default line; Debug's Loop Question is checked on the lines `bkit decisions counts --loop=fix\|soak` prints. |
 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | Unit (markdown-invariant) | Every `ASK_POINTS` entry is classified, and each ask point's routing line in its workflow writes the choice record (`decisions apply --by=headless --point=`, `decisions record`) before it narrates; a new ask point without a record fails. |
@@ -975,7 +975,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `commands/workflow/tests-base.integration.test.ts` | Integration (real git, real subprocess) | `bkit tests base` and `--diagnose`: local run at the base commit in a worktree, CI evidence at the base sha, pinned recursive nested-report order and numeric values, run mode and install setting; immutable `localEvidence` capture at completion, a complete capture read as recorded with no hash or resolved-path re-check and a capture file shorter than its manifest read as unknown, overlapping executed gates and raw-75 queue-only contenders sharing requested output paths, unambiguous report-replacement isolation, two distinct classes in one file run once, incomplete/legacy/tampered `failedTestsTruncated` unknown handling with preserved formal denominators, over-100-failure captures, same-journal same-log ambiguity and resume/retry boundary separation, producer-backed lock-wait and refusal preservation with runner-entry proof, and exact output provenance for passing-only XML, custom log suffixes, repeated `--out` receipts, `--artifact` tamper under `docs/plans/`, pre-existing source collisions, unsafe files and mid-run mutations. |
 | `commands/workflow/tests.test.ts` | Unit (boundary: real subprocess) | Run-start slop bases stay fixed when local dev advances or merges; debug runs, empty overrides, missing or invalid parents, non-ancestors, no file and mutable refs retain their specified behavior. Closed and superseded runs supply no slop base; a newer active debug run supplies its own start only to a matching debug call. `bkit tests run`: deepest declared gate wins, an empty script is not declared; PASS / FAIL with the log always saved; no gate declared → exit 3; runner could not run → exit 4 (never FAIL); runs at the checkout top; `--tail`; `--changed-since=<sha>` runs `bkit:gate:changed` on the files changed since that commit (the resolved gate whole when it is undeclared; no changed file → PASS row, nothing run; a sha naming no commit → exit 2; a lock wait read from the status file → exit 81, no row; exit 75 with no status file → a gate failure; a deleted file runs the gate on the files that mention it, a failed search runs it whole; `--changed-since=feature-base`; `--since-pass-of` measures from the newest passing run's `tested` snapshot, falling back to `--changed-since`). A `--file` row records its `tested` snapshot and optional `localEvidence` reference (preserving the formal verdict and count when capture is unavailable and leaving the formal `FAIL` row unchanged after a passing diagnostic); a FAIL row records `failedTests` (at most 100, `failedTestsTruncated` when cut); a CI evidence row lists each failed job as `job:{name}`. A passing run of the exact required push gate records a push-gate receipt for HEAD (uncommitted changes inside the min-push paths are tolerated, any other uncommitted change records none), a failing run leaves the `.failed` marker, a lock wait or a gate other than the required push gate records none. `bkit tests plan-check`: the group and task blocks, `DONE WHEN` / `TEST FIRST`, `DEPENDS ON` order, a `Reuse Inventory` `NEW` row per `CREATE` file, a `Supersession Inventory` row per `DELETE`, the matrix header exactly `Test description \| Type \| Target file \| Task` and a row per test-bearing task (a header with a missing, extra or reordered column or no closing pipe, a row without exactly 4 cells or with anything but task numbers in its `Task` cell, an unmapped row, two tasks, an undefined task and a test-bearing task with no row each refused), the caps from `bkit.workflows.tasks`, `packing` of adjacent unticked authored groups whose combined tasks and `TEST FIRST` tests fit within those caps including 0-test tail groups while ignoring groups with a ticked task or an engine-appended title, `--no-packing` skipping `packing` while keeping cap, format, matrix and supersession checks, symbol existence skipped on a ticked task, the change-issue form example accepted. `bkit tests red` / `green`: the named test decides, never the exit code alone; one red row per group run with a state and blob per planned test, a test an earlier row proved red skipped while its file is unchanged; green merges the group's rows per test, prints `verdict` and a `fixable` per gap, an empty `gaps` on a clean plan, and folds a multi-line failure message onto its gap line so a `## ` line never ends the `## Gaps` section. Takeovers: `plan-check` lists `takeovers` (a later task naming an earlier task's test, a suite-path name matched on its last segment); the red records `from` and `taken-over`; green lists `takenOver` with its diff, never a gap or `unproven`. `plan-check --ledger-rows`: a key on the `**Ledger rows:**` line with no row on disk is refused and named, a missing or unfilled line is refused, a plan whose keys all have a decision or deferral row passes, and the line stays unchecked without the flag. |
 | `commands/workflow/tasks.test.ts` | Unit (boundary: real temp git repo for `currency`) | `bkit tasks tick / open / currency`: `tick` marks only the named group tasks, refuses another group's task, a plan with no task blocks, a non-number and a missing file, narrows the group by `--tasks`, reads `--green` gaps only from the report's `## Gaps` section (a task listed only under `## Updated tests` or `## Already landed` is ticked; an empty section ticks every named task; a report with no `## Gaps` heading, or fewer gap lines than its `Gaps: N` header, exits 2 and ticks nothing), treats `--tasks=none` (the verify header's empty form) as nothing to tick, `--decision` ticks only the task each item with an `Accept` or assumed `Accept` row names at the start of its title (`Task {N}`, any case; a title that only mentions a task and a `Fix now` item's task stay open), still refuses an unknown or other-group `--tasks` number, refuses a file with no or another `From`, a `Gate: FAIL` header, or a verify `Group` that is missing or not `--group`, and ticks a `From: holistic` file's accepted tasks in their own groups without `--group` (twice ticks nothing new), leaves every other plan line byte-identical, idempotent on a ticked task; `open` lists each task holding neither a `DONE` nor a `BLOCKED` line and sets `handover` only when one is open; `currency` matches a task on a moved symbol, emits no hunk outside the matched set, judges `{base}...{against}`, exits 0 with no match, refuses a plan with no task blocks; `addTakeoverTasks` output passing `checkPlanText` under default caps after an open tail group or an earlier red-recorded takeover group. |
-| `commands/workflow/decisions.test.ts` | Unit (boundary: real temp git repo) | `bkit decisions check / counts / apply / answers / skip / pending` (`check` refuses an orchestrator file without lettered options, a Recommended or a Default line, exit 6, and a `Decision`, `Fix task`, `Rejected` or `Deferred` line, a file no `decision-counts` row names, one numbered from `Q2` whose row holds no loop question, and one whose row's loop question was built for a different question count, while a `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause numbered from `Q1` passes with a bare row; `counts` appends a `decision-counts` row to the `status.jsonl` beside the file; `apply` appends `decision-answer` rows and never edits the decision file, and on a file `check` refuses writes no row and exits 6: each form (`--by=headless`; `--by=owner` with `--answer`, `--confirm` or `--reject`; `--by=rerun`; `--fix-task` alone with no `--by`, and refused with `--by`) on a file no counts row names; headless on a loop question built for a different question count, and each owner form and rerun on a counted file whose loop question no longer fits its item count (the owner forms with an item against a `Stop` loop, rerun with no item against a `Decide` loop); owner `--answer` on a file that gained a `Decision:` line after the check, and rerun on one that gained a `Source changed:` header line, which leaves a later `decision-counts` row with no answer, while a checked counted file takes the owner's answers and reads `DECIDED`, and stays checked and `DECIDED` after an `Owner ({date}):` block of `> `-quoted lines is appended, even lines that quote `Decision:` or a `**Qn — …:**` item; an answer row written before the file's first `decision-counts` row answers nothing; `answers` prints the row appended last for each question, its `by` and flags and writes nothing): `skip` exits 0 with `route: continue` only for a `From: verify` / `holistic` pause whose items are all `Accept` / `Accept (assumed)`, whose loop question is `Decide`, with no `Gate: FAIL` header and `Source changed: false`; exit 1 names the first failing fact (`From`, an item not `Accept`, the loop question, `Gate: FAIL`, a missing `Source changed`), exit 2 for a missing file; `pending` refuses a `--fid` that is not a lowercase slug (exit 2); a holistic limit pause given `--attempt` above `--max` prints the rounds run (`attempt 2 of 2`), never above max. `decisions route` covers every route in `DECISION_ROUTES` (exit 6 for an open or invalid pause, exit 2 with nothing written for a missing or unknown `From` or a verify pause with no `Group`, on the settled path and with `--rerun`, grants once, ticks once, `--rerun`, takeover and missing-commit recovery, including a pause counted with no `Source changed`); `decisions counts` derives `sourceChanged` from the code files committed since the verification's commit and rejects `--source-changed`; `decisions counts --loop=fix\|soak` prints the debug Loop Question with nothing written. |
+| `commands/workflow/decisions.test.ts` | Unit (boundary: real temp git repo) | `bkit decisions check / counts / apply / answers / skip / pending` (`check` refuses an orchestrator file without lettered options, a Recommended or a Default line, exit 6, and a `Decision`, `Fix task`, `Rejected` or `Deferred` line, a file no `decision-counts` row names, one numbered from `Q2` whose row holds no loop question, and one whose row's loop question was built for a different question count, while a `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause numbered from `Q1` passes with a bare row; `counts` appends a `decision-counts` row to the `status.jsonl` beside the file; `apply` appends `decision-answer` rows and never edits the decision file, and on a file `check` refuses writes no row and exits 6: each form (`--by=headless`; `--by=owner` with `--answer`, `--confirm` or `--reject`; `--by=rerun`; `--fix-task` alone with no `--by`, and refused with `--by`) on a file no counts row names; headless on a loop question built for a different question count, and each owner form and rerun on a counted file whose loop question no longer fits its item count (the owner forms with an item against a `Stop` loop, rerun with no item against a `Decide` loop); owner `--answer` on a file that gained a `Decision:` line after the check, and rerun on one that gained a `Source changed:` header line, which leaves a later `decision-counts` row with no answer, while a checked counted file takes the owner's answers and reads `DECIDED`, and stays checked and `DECIDED` after an `Owner ({date}):` block of `> `-quoted lines is appended, even lines that quote `Decision:` or a `**Qn — …:**` item; an answer row written before the file's first `decision-counts` row answers nothing; `answers` prints the row appended last for each question, its `by` and flags and writes nothing): `skip` exits 0 with `route: continue` only for a `From: verify` / `holistic` pause whose items are all `Accept` / `Accept (assumed)`, whose loop question is `Decide`, with no `Gate: FAIL` header and `Source changed: false`; exit 1 names the first failing fact (`From`, an item not `Accept`, the loop question, `Gate: FAIL`, a missing `Source changed`), exit 2 for a missing file; `pending` refuses a `--fid` that is not a lowercase slug (exit 2); a holistic limit pause given `--attempt` above `--max` prints the rounds run (`attempt 2 of 2`), never above max. `decisions route` covers every route in `DECISION_ROUTES` (exit 6 for an open or invalid pause, exit 2 with nothing written for a missing or unknown `From` or a verify pause with no `Group`, on the settled path and with `--rerun`, grants once, ticks once, `--rerun`, takeover and missing-commit recovery, including a pause counted with no `Source changed`); `decisions counts` derives `sourceChanged` from the code files committed since the verification's commit and rejects `--source-changed`; `decisions counts --loop=fix\|soak` prints the debug Loop Question with nothing written; `decisions record` writes settled-question rows for `design.questions` and `plan.questions` with required, checked `--evidence` and `why: "settled"`. |
 | `commands/workflow/open-decision.test.ts` | Unit | The decision-file readers: `decisionHeader` reads the header block only, `parseDecisionItems` each item's number, title and answer, `optionAnswer` a letter reply; one reader folds a decision file's `decision-counts` and `decision-answer` rows (the row appended last for a question wins, computed `Status`; a file with no readable question reads `OPEN` with `questions` 0); `openDecision` skips a file `unwrittenPause` reads as never written (`questions` 0, no `decision-counts` row names it, and its `Question` is not `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN`) (an old file with questions stays), so a lower open pause is found as if the file were absent; `gateRerun` true only for an open red-gate pause whose one undecided question is the loop question; `skipProblem` null when all five conditions hold, else the first failing fact; `sourceChangedSinceVerify` counts only code files committed between the commit that holds the verify row (or the same verification's gate row, when one follows it) and `HEAD`, finds that commit's rebased copy, and reads unknown when no commit holds the row; `settledPause`, `isPauseSettled`, `sourceChangedSinceVerify`, `skipProblem` and `gateRerunAtCounts` share one rule across missing `Source changed`, Gate FAIL, rejected items, 0-gap pauses, Q1 Decide and verify Fix now tasks. |
 | `commands/workflow/loops.test.ts` | Unit | The build fix loops: `loopGateStep` per group for a grouped loop, `fixTestStep` for each fix step (the gate, else the check; debug's diagnose gives `debug-run-tests`), `gatedCheckStep` only for a loop with a gate Loop names for `decisions counts --loop` (verify, holistic, tests, fix, soak) come from this table. |
 | `commands/workflow/plan-blocks.test.ts` | Unit (no file-system access) | `parsePlanBlocks`: group and task order, one `TEST FIRST` test per sub-bullet, `DEPENDS ON` bare numbers, CRLF plans read like LF, markers inside a fence ignored, a fence line with an info string, an unclosed fence, the file-only form, a repeated field keeping the first, task-like text outside a block, TASK 0 and GROUP 0, duplicate task numbers, mismatched markers; `reuseInventory`, `outOfScope` and `derivedTestMatrix` read the table under their own heading, never a later section's. |
