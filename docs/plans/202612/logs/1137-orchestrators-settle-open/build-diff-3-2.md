diff --git a/.agents/plugins/bkit/skills/bkit-design/SKILL.md b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
index 7b29faac2..b26fd9277 100644
--- a/.agents/plugins/bkit/skills/bkit-design/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
@@ -470,15 +470,15 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
    Hold `final` as `DESIGN_FINAL`.
 2. Run each `Risks & Open Questions` item of `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md` through `Decision order` (`.agents/rules.md`).
    - **If** any item settles on steps 3-6:
-     - Write `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:`, `Goal:` for step 6, `Reason:` and `Evidence:`.
      - **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-design-update.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):
        Context: You are a subagent in the Design phase applying settled questions. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls).
        Read: `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md`.
        Update: `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md`.
        **If** `Verdict` = FAIL → **Failure Path**.
-     - Record each settled question, adding `--goal="{goal}"` for step 6:
+     - Record every settled question from that file in status:
        ```bash
-       "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md" >/dev/null || exit 1
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.questions --from-settled="docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md" >/dev/null || exit 1
        ```
        **If** exit non-zero → **Failure Path**.
 3. Write `design-summary.md` from this run's status rows and the organised plans:
diff --git a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
index 2a094ca19..07026d140 100644
--- a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
@@ -404,7 +404,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    Hold `final` as `PLAN_FINAL`.
 3. Run each `Open Questions & Assumptions` item of `{PLAN_FINAL}` through `Decision order` (`.agents/rules.md`).
    - **If** any item settles on steps 3-6:
-     - Write `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:`, `Goal:` for step 6, `Reason:` and `Evidence:`.
      - Hold `invocation` of `"{BKIT}" status invocation --workflow=plan --step=plan-summary --file="{STATUS}" --agent=bkit-plan-update` as `UPDATE_INVOCATION`.
      - **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-plan-update.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):
        Context: You are a subagent in the Plan phase applying settled questions. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls). Invocation id: `{UPDATE_INVOCATION}`. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
@@ -420,9 +420,9 @@ Before generating, ask the engine for this step's invocation id and keep the pri
        - **If** this is the second exit 1 → **Failure Path**.
        - **If** exit 1 → invoke `.agents/plugins/bkit/agents/bkit-plan-update.md` (via `send_message` / `@name` to continue the active subagent, or a fresh `invoke_subagent` / `swarm` spawn per **Subagent spawns**) again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-settled-check.md' names; edit only those lines, do not seed the file again. Invocation id: {UPDATE_INVOCATION}."` with those plan caps, Update: `{PLAN_FINAL}` → re-run this check.
        - **Else** → **Failure Path**.
-     - Record each settled question, adding `--goal="{goal}"` for step 6:
+     - Record every settled question from that file in status:
        ```bash
-       "{BKIT}" decisions record --file="{STATUS}" --workflow=plan --point=plan.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md" >/dev/null || exit 1
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=plan --point=plan.questions --from-settled="docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md" >/dev/null || exit 1
        ```
        **If** exit non-zero → **Failure Path**.
 4. Write `plan-summary.md` from this run's status rows and the final plan:
diff --git a/.agents/skills/bkit-design/SKILL.md b/.agents/skills/bkit-design/SKILL.md
index e1b489fa8..ba332a885 100644
--- a/.agents/skills/bkit-design/SKILL.md
+++ b/.agents/skills/bkit-design/SKILL.md
@@ -471,15 +471,15 @@ description: "Design Feature — Autonomous design phase (Codex)"
    Hold `final` as `DESIGN_FINAL`.
 2. Run each `Risks & Open Questions` item of `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md` through `Decision order` (`.agents/rules.md`).
    - **If** any item settles on steps 3-6:
-     - Write `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:`, `Goal:` for step 6, `Reason:` and `Evidence:`.
      - **Subagent:** Invoke `@bkit-design-update` using `spawn_agent` tool (`fork_turns: "none"`):
        Context: You are a subagent in the Design phase applying settled questions. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
        Read: `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md`.
        Update: `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md`.
        **If** `Verdict` = FAIL → **Failure Path**.
-     - Record each settled question, adding `--goal="{goal}"` for step 6:
+     - Record every settled question from that file in status:
        ```bash
-       "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md" >/dev/null || exit 1
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.questions --from-settled="docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md" >/dev/null || exit 1
        ```
        **If** exit non-zero → **Failure Path**.
 3. Write `design-summary.md` from this run's status rows and the organised plans:
diff --git a/.agents/skills/bkit-plan/SKILL.md b/.agents/skills/bkit-plan/SKILL.md
index f8004cb44..f32289e80 100644
--- a/.agents/skills/bkit-plan/SKILL.md
+++ b/.agents/skills/bkit-plan/SKILL.md
@@ -405,7 +405,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    Hold `final` as `PLAN_FINAL`.
 3. Run each `Open Questions & Assumptions` item of `{PLAN_FINAL}` through `Decision order` (`.agents/rules.md`).
    - **If** any item settles on steps 3-6:
-     - Write `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:`, `Goal:` for step 6, `Reason:` and `Evidence:`.
      - Hold `invocation` of `"{BKIT}" status invocation --workflow=plan --step=plan-summary --file="{STATUS}" --agent=bkit-plan-update` as `UPDATE_INVOCATION`.
      - **Subagent:** Invoke `@bkit-plan-update` using `spawn_agent` tool (`fork_turns: "none"`):
        Context: You are a subagent in the Plan phase applying settled questions. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Invocation id: `{UPDATE_INVOCATION}`. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
@@ -421,9 +421,9 @@ Before generating, ask the engine for this step's invocation id and keep the pri
        - **If** this is the second exit 1 → **Failure Path**.
        - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-settled-check.md' names; edit only those lines, do not seed the file again. Invocation id: {UPDATE_INVOCATION}."` with those plan caps, Update: `{PLAN_FINAL}` → re-run this check.
        - **Else** → **Failure Path**.
-     - Record each settled question, adding `--goal="{goal}"` for step 6:
+     - Record every settled question from that file in status:
        ```bash
-       "{BKIT}" decisions record --file="{STATUS}" --workflow=plan --point=plan.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md" >/dev/null || exit 1
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=plan --point=plan.questions --from-settled="docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md" >/dev/null || exit 1
        ```
        **If** exit non-zero → **Failure Path**.
 4. Write `plan-summary.md` from this run's status rows and the final plan:
diff --git a/.bkit/cli.md b/.bkit/cli.md
index d8df58e58..e2d266fa9 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -175,7 +175,7 @@ Build decision files: check the orchestrator's questions, write the engine's cou
 | --- | --- | --- | --- |
 | `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question. |
 | `counts` | workflow | `--decision` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule. |
-| `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--step` `--goal` `--evidence` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file. |
+| `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--from-settled` `--step` `--goal` `--evidence` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file, and --from-settled writes one row per entry of a settled-questions file. |
 | `apply` | workflow | **`--file`** `--by` `--point` `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item or answers questions; --by=rerun answers the loop question Try again; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index e24a5e853..b1afee55a 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -175,7 +175,7 @@ Build decision files: check the orchestrator's questions, write the engine's cou
 | --- | --- | --- | --- |
 | `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question. |
 | `counts` | workflow | `--decision` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule. |
-| `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--step` `--goal` `--evidence` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file. |
+| `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--from-settled` `--step` `--goal` `--evidence` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file, and --from-settled writes one row per entry of a settled-questions file. |
 | `apply` | workflow | **`--file`** `--by` `--point` `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item or answers questions; --by=rerun answers the loop question Try again; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index e4d6244ba..dc1281e60 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -945,7 +945,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 7 — Spike | `@bkit-design-spike` (only if `REVIEW_SPIKE` = true) | `design-v1-draft.md`, `design-review-1.md` | `design-spike.md` (opinion-only log), throwaway probes under `logs/{FID}/spike/` | Settles review-named unknowns by running code, before the design locks. `SPIKE_VERDICT` in `PASS\|CONCERNS\|FAIL` — every value continues to Step 8; the step informs, never gates. Probe files confined to `docs/plans/` (the close squash's stray guard would otherwise abort the phase five steps later). |
 | 8 — Apply Review | `@bkit-design-update` | `design-v1-draft.md`, both reviews, `design-spike.md` (if present) | `design-v2-reviewed.md` (versioned draft) | CRITICAL items always applied; OPTIONAL applied by `Decision order`; `OUT OF SCOPE` items → `docs/deferrals.jsonl` via `bkit ledgers append`, never into the design. `APPLY_VERDICT` other than PASS / CONCERNS → Failure Path. Spike evidence outranks review opinion — a FAIL claim revises the design element resting on it. |
 | 9 — Design Organise | `@bkit-design-organise` | `design-v2-reviewed.md` | `design-v3-organised.md` (versioned draft) | Decompose design into dependency-annotated workstreams (`WS-N`), then group them into plans (`P-N`) by the deliverable test. `ORGANISE_VERDICT` other than PASS / CONCERNS (a self-verify check, such as a workstream or plan cycle, still failing after 2 fix iterations) → Failure Path. |
-| 10 — Summary | `bkit workflows summary` | `status.jsonl` + `design-v3-organised.md` | `design-settled-{RUN}.md` (when any settle), `design-summary.md` | Before writing the summary, runs each `Risks & Open Questions` item through `Decision order`; when at least one settles on steps 3-6, writes `design-settled-{RUN}.md`, invokes `@bkit-design-update` once to turn settled items into assumptions, and records one `decisions record --point=design.questions` row with checked `--evidence` per settled question. Commit `chore({FID}): summary bkit [skip ci]`, no push. `SUMMARY_VERDICT` = FAIL → Failure Path. A spike FAIL answered by apply-review is a CONCERNS reason. |
+| 10 — Summary | `bkit workflows summary` | `status.jsonl` + `design-v3-organised.md` | `design-settled-{RUN}.md` (when any settle), `design-summary.md` | Before writing the summary, runs each `Risks & Open Questions` item through `Decision order`; when at least one settles on steps 3-6, writes `design-settled-{RUN}.md`, invokes `@bkit-design-update` once to turn settled items into assumptions, and records settled rows via `decisions record --point=design.questions --from-settled`. Commit `chore({FID}): summary bkit [skip ci]`, no push. `SUMMARY_VERDICT` = FAIL → Failure Path. A spike FAIL answered by apply-review is a CONCERNS reason. |
 | 11 — Suggest Plans | — | `design-v3-organised.md` | parent-issue comment, `status.jsonl` | `bkit plans comment` reads `## Suggested Workstreams` (none parsed → exit 3 → Failure Path) and `## Suggested Plans` (absent → one plan per workstream) and builds one advisory comment for the parent issue: one line per `P-N` (covered `WS-N` and `Requires` included); 2+ plans → the `**Parent design:**` and `**Workstreams:**` lines each plan issue carries; 1 plan → planned on the parent issue; plus the design link. `NEVER auto-trigger`. Never creates an issue, never comments on another issue, never sets blockers. |
 | 12 — Close Workflow | — | — | `{YYYYMM}/{FID}-design.md` (copy of v3), `{YYYYMM}/archive/` (superseded, re-run only) | `bkit workflows promote` (anchor stamped from the runtime-resolved base commit, any changed canonical archived, v3 copied to the canonical bucket) → `bkit workflows close --record-step --outbox --message=` (compliance grade, close row, telemetry, `chore({FID}): close-workflow` commit in the worktree) → `cd {REPO_ROOT}` → `bkit branches land` (§ Close squash). Direct: stray-artifact check (runtime pushes dev) → squash `{BRANCH}` in `.worktrees/_land-{FID}` off `origin/dev` → non-doc and canonical-blob checks → roadmap row → `docs({FID}): design DONE` commit (`--squash-of`) → `git push origin HEAD:dev`, rebuilt and retried with backoff when `dev` moved. Push refused → PR mode: roadmap commit → push → open or reuse the PR → squash-merge it, merge `origin/dev` into the branch locally, push and retry when refused (exit 80 hands either stage to MCP; re-run with `--pr` / `--merged-sha`). Both: local `dev` fast-forward and worktree / branch removal (runtime pushes dev), landed-body scan, transport cross-check, `close-transport` row, lock release; Gate 12 reads the status row from `origin/dev` → `bkit workflows links --ref={CANONICAL_REF} --outbox` prints the close comment. Set state `In Review`; phase label `Design` persists. Final return displays `design-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. The open questions come from `## Open Questions` in `logs/{FID}/design-summary.md`. Owner answers to them or overrides of `design.questions` items under `## Decisions Taken Without You` after close (the one-by-one pass or free chat) are recorded per round: decision rows, `logs/{FID}/design-answers-{RUN}.md` (question, answer, decision key), `@bkit-design-update` editing the canonical design in place from the round's answers file, one `Owner Answers` comment on the issue per round, and a named-file commit on `dev` with no push. |
 
@@ -968,7 +968,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 4 — Fetch Context | — | Related-issues tracker search (keyed on the generated plan's surfaces) + `bkit context ledger-scan` over `docs/{deferrals,failures}.jsonl` → `related-issues.md` (tracker-gated; `Search inconclusive.` with no hits), `related-deferrals.md`, `related-failures.md` (each `None.` when empty). Advisory context for review; never gates, never auto-expands scope. |
 | 5 — Review Plan | `@bkit-plan-review-1`, `@bkit-plan-review-2`, `@bkit-plan-scope-check` (parallel) | One review round on `plan-v1-draft.md`; each reads the draft + the `related-*.md` context files (review-1 also `related-decisions.md`, the active decision rows) and writes a critique log. Review-1 reads the plan (tightness, dependency order, design coverage); review-2 reads the code (regression risk — a check current code cannot pass → CRITICAL). The scope check owns the template checks; a task missing `DONE WHEN` or `TEST FIRST` is refused by `tests plan-check`, not the scope check. Worst verdict FAIL with header `Redesign: true` (a finding needs a design change; true when any reviewer sets it) → Failure Path (§ Verdict vocabulary); any other FAIL → Step 6, then exactly one re-review of `plan-v2-reviewed.md` (round counted by `counters route --max=2`); a FAIL on that re-review → Failure Path. |
 | 6 — Apply Review | `@bkit-plan-update` | A missing Step 5 report → back to Step 5. One pass over all three reports and `plan-generate-check.md` → `plan-v2-reviewed.md`; after the re-review, a second pass edits `plan-v2-reviewed.md` in place (`Update`, no new version); the reports' `OUT OF SCOPE` items → `Out of Scope` `Exempt` rows; `Exempt` rows → `docs/deferrals.jsonl`, added / changed decisions → `docs/decisions.jsonl`, both via `bkit ledgers append`. Preserves every task's `DONE WHEN` field (may tighten, never remove / weaken). Then `bkit tests plan-check --existence=refuse --ledger-rows` → `plan-update-check.md` (its `--ledger-rows` check is the last ledger-row gate on the final plan), exit 1 → one corrective plan-update pass on only the named lines, then repeat the full check; a second exit 1 → Failure Path. Only exit 0 proceeds. `APPLY_VERDICT` other than PASS / CONCERNS → Failure Path. |
-| 7 — Summary | `bkit workflows summary --plan={PLAN_FINAL}` | The latest `plan-review` row still `FAIL` (a resume after the first apply round) → back to Step 5 for the re-review. Before writing the summary, runs each `Open Questions & Assumptions` item of `{PLAN_FINAL}` through `Decision order`; when at least one settles on steps 3-6, writes `plan-settled-{RUN}.md`, invokes `@bkit-plan-update` once, checks `{PLAN_FINAL}` with `tests plan-check --existence=refuse`, and records one `decisions record --point=plan.questions` row with checked `--evidence` per settled question. Copies the plan's `Acceptance Scenario` and `Open Questions` verbatim. Commit `chore({FID}): summary bkit [skip ci]`, no push. |
+| 7 — Summary | `bkit workflows summary --plan={PLAN_FINAL}` | The latest `plan-review` row still `FAIL` (a resume after the first apply round) → back to Step 5 for the re-review. Before writing the summary, runs each `Open Questions & Assumptions` item of `{PLAN_FINAL}` through `Decision order`; when at least one settles on steps 3-6, writes `plan-settled-{RUN}.md`, invokes `@bkit-plan-update` once, checks `{PLAN_FINAL}` with `tests plan-check --existence=refuse`, and records settled rows via `decisions record --point=plan.questions --from-settled`. Copies the plan's `Acceptance Scenario` and `Open Questions` verbatim. Commit `chore({FID}): summary bkit [skip ci]`, no push. |
 | 8 — Close Workflow | — | Archive any existing canonical → copy the highest version → sync to `dev`, remove worktree, delete branches (same as `/bkit-design` Step 12, except `workflows promote` stamps `designPath` / `designBaseSha` into the anchor). Set state `In Review`; phase label `bkit:plan` persists. Final return displays `plan-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. The open questions come from `## Open Questions` in `logs/{FID}/plan-summary.md`. Owner answers to them or overrides of `plan.questions` items under `## Decisions Taken Without You` after close (the one-by-one pass or free chat) are recorded per round: decision rows, `logs/{FID}/plan-answers-{RUN}.md` (question, answer, decision key), `@bkit-plan-update` editing the canonical plan in place from the round's answers file, one `Owner Answers` comment on the issue per round, and a named-file commit on `dev` with no push. |
 
 **Hard stop in Step 8 final return:** "**HARD STOP** — do not invoke `/bkit-build`."
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 21f9d8eda..8e1b0d2b5 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -4247,9 +4247,9 @@ describe("orchestrators settle open questions before close", () => {
     expect(recordLine, "no decisions record --point=design.questions line").toBeDefined();
     expect(recordLine).toContain('--file="{STATUS}"');
     expect(recordLine).toContain("--workflow=design");
-    expect(recordLine).toContain("--reason=");
-    expect(recordLine).toContain("--evidence=");
-    expect(recordLine).toContain("--artifact=");
+    expect(recordLine).toContain(
+      '--from-settled="docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md"',
+    );
 
     const gateIdx = step10.indexOf("### 🔒 Gate 10 — Summary");
     expect(gateIdx).toBeGreaterThan(-1);
@@ -4296,9 +4296,9 @@ describe("orchestrators settle open questions before close", () => {
     expect(recordLine, "no decisions record --point=plan.questions line").toBeDefined();
     expect(recordLine).toContain('--file="{STATUS}"');
     expect(recordLine).toContain("--workflow=plan");
-    expect(recordLine).toContain("--reason=");
-    expect(recordLine).toContain("--evidence=");
-    expect(recordLine).toContain("--artifact=");
+    expect(recordLine).toContain(
+      '--from-settled="docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md"',
+    );
 
     const gateIdx = step7.indexOf("### 🔒 Gate 7 — Summary");
     expect(gateIdx).toBeGreaterThan(-1);
@@ -4338,4 +4338,39 @@ describe("orchestrators settle open questions before close", () => {
       expect(subStep8).toContain("## Owner answers");
     }
   });
+
+  it("design Step 10 and plan Step 7 pass settled questions to decisions record via a file rather than double-quoted shell placeholders", () => {
+    for (const [name, heading, point, settledFile] of [
+      [
+        "design",
+        /Step 10 — Summary/,
+        "design.questions",
+        "docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md",
+      ],
+      [
+        "plan",
+        /Step 7 — Summary/,
+        "plan.questions",
+        "docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md",
+      ],
+    ] as const) {
+      const step = stepBody(workflow(name), heading);
+      const resolveIdx = step.indexOf(`workflows promote --workflow=${name}`);
+      const summaryIdx = step.indexOf(`workflows summary --workflow=${name}`);
+      expect(resolveIdx, `${name}: no promote --resolve`).toBeGreaterThan(-1);
+      expect(summaryIdx, `${name}: no workflows summary`).toBeGreaterThan(resolveIdx);
+
+      const settle = step.slice(resolveIdx, summaryIdx);
+      const recordLines = commandLines(settle, "decisions record");
+      const recordLine = recordLines.find((line) => line.includes(`--point=${point}`));
+      expect(recordLine, `${name}: no decisions record --point=${point} line`).toBeDefined();
+      expect(recordLine).toContain('--file="{STATUS}"');
+      expect(recordLine).toContain(`--workflow=${name}`);
+      expect(recordLine).toMatch(
+        new RegExp(`--from-settled="?(?:${settledFile.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})"?`),
+      );
+      expect(recordLine).not.toMatch(/--(?:question|chose|reason|evidence|goal)=/);
+      expect(settle).not.toMatch(/--(?:question|chose|reason|evidence|goal)="\{[^}]+\}"/);
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 9e1dc35e5..17b24c890 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -3756,6 +3756,192 @@ describe("bkit decisions record", () => {
       }),
     ]);
   });
+
+  it("records settled rows from a settled-questions file holding backticks, dollar expansions and double quotes without shell interpolation", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    fs.mkdirSync(path.join(root, "src"), { recursive: true });
+    fs.writeFileSync(path.join(root, "src/a.ts"), "line 1\nline 2\nline 3\n");
+    fs.mkdirSync(path.join(root, ".agents"), { recursive: true });
+    fs.writeFileSync(
+      path.join(root, ".agents/rules.md"),
+      "<!-- bkit:end -->\n\n## Project Goals\n\n- **Fewer tokens:** Keep prompts short.\n",
+    );
+    const settled = path.join(logs, "plan-settled-1.md");
+    fs.writeFileSync(
+      settled,
+      [
+        "## Settled questions",
+        "",
+        '- Should `bkit` expand `$HOME` or "$(whoami)" in `config`?',
+        '  - Settled: Keep `"$HOME"` and `$(whoami)` literal',
+        "  - Step: 3",
+        '  - Reason: Existing parser treats `$HOME` and "$(whoami)" as literal strings',
+        "  - Evidence: src/a.ts:2",
+        "",
+        "- Which goal breaks the tie for `prompt` wording?",
+        '  - Settled: Keep `"short"` copy',
+        "  - Step: 6",
+        "  - Goal: Fewer tokens",
+        "  - Reason: Shorter copy uses fewer tokens (`$TOKEN` stays literal)",
+        "  - Evidence: goal:Fewer tokens",
+        "",
+      ].join("\n"),
+    );
+    process.env.BKIT_RUNTIME = "LOCAL";
+
+    const r = await run(
+      [
+        "decisions",
+        "record",
+        `--file=${status}`,
+        "--workflow=plan",
+        "--point=plan.questions",
+        `--from-settled=${settled}`,
+      ],
+      root,
+    );
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({ recorded: 2 });
+
+    const rows = answerRows(status);
+    expect(rows).toHaveLength(2);
+    expect(rows[0]).toMatchObject({
+      workflow: "plan",
+      point: "plan.questions",
+      question: 'Should `bkit` expand `$HOME` or "$(whoami)" in `config`?',
+      chose: 'Keep `"$HOME"` and `$(whoami)` literal',
+      step: 3,
+      reason: 'Existing parser treats `$HOME` and "$(whoami)" as literal strings',
+      evidence: "src/a.ts:2",
+      why: "settled",
+      assumed: false,
+      runtime: "LOCAL",
+    });
+    expect(String(rows[0]!.artifact)).toContain("plan-settled-1.md");
+    expect(rows[1]).toMatchObject({
+      workflow: "plan",
+      point: "plan.questions",
+      question: "Which goal breaks the tie for `prompt` wording?",
+      chose: 'Keep `"short"` copy',
+      step: 6,
+      goal: "Fewer tokens",
+      reason: "Shorter copy uses fewer tokens (`$TOKEN` stays literal)",
+      evidence: "goal:Fewer tokens",
+      why: "settled",
+      assumed: false,
+      runtime: "LOCAL",
+    });
+    expect(String(rows[1]!.artifact)).toContain("plan-settled-1.md");
+
+    // Refuses invalid evidence inside the settled file and writes nothing.
+    const before = fs.readFileSync(status, "utf-8");
+    const badSettled = path.join(logs, "plan-settled-bad.md");
+    fs.writeFileSync(
+      badSettled,
+      [
+        "## Settled questions",
+        "",
+        "- Which file holds the schema?",
+        "  - Settled: Use the existing file",
+        "  - Step: 3",
+        "  - Reason: Already on disk",
+        "  - Evidence: src/missing.ts:1",
+        "",
+      ].join("\n"),
+    );
+    const bad = await run(
+      [
+        "decisions",
+        "record",
+        `--file=${status}`,
+        "--workflow=plan",
+        "--point=plan.questions",
+        `--from-settled=${badSettled}`,
+      ],
+      root,
+    );
+    expect(bad.code).toBe(2);
+    expect(fs.readFileSync(status, "utf-8")).toBe(before);
+
+    // Refuses --from-settled with a non-settle point or conflicting direct flags.
+    const wrongPoint = await run(
+      [
+        "decisions",
+        "record",
+        `--file=${status}`,
+        "--workflow=design",
+        "--point=design.grill",
+        `--from-settled=${settled}`,
+      ],
+      root,
+    );
+    expect(wrongPoint.code).toBe(2);
+    const withDirect = await run(
+      [
+        "decisions",
+        "record",
+        `--file=${status}`,
+        "--workflow=plan",
+        "--point=plan.questions",
+        `--from-settled=${settled}`,
+        "--question=Duplicate?",
+      ],
+      root,
+    );
+    expect(withDirect.code).toBe(2);
+    expect(fs.readFileSync(status, "utf-8")).toBe(before);
+  });
+
+  it("refuses http(s):// --evidence URLs with embedded credentials or whitespace and redacts credentials from the error", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    const before = fs.readFileSync(status, "utf-8");
+    process.env.BKIT_RUNTIME = "LOCAL";
+
+    const base = [
+      "decisions",
+      "record",
+      `--file=${status}`,
+      "--workflow=plan",
+      "--point=plan.questions",
+      "--question=Which API docs?",
+      "--chose=A) Official docs",
+      "--reason=matches runtime docs",
+    ];
+
+    const badUrls: Array<{ url: string; secrets: string[] }> = [
+      { url: "https://user:secret@example.com/docs", secrets: ["secret", "user:secret"] },
+      { url: "https://:token@github.com/org/repo", secrets: ["token", ":token"] },
+      { url: "https://user-only@example.com/docs", secrets: ["user-only"] },
+      { url: "https://example.com/docs extra text", secrets: [] },
+      { url: "https://example.com/docs\tmore", secrets: [] },
+      { url: "https://example.com/docs\u0007bell", secrets: [] },
+      { url: "https://user:topsecret@:badport/docs", secrets: ["topsecret", "user:topsecret"] },
+    ];
+
+    for (const { url, secrets } of badUrls) {
+      const r = await run([...base, `--evidence=${url}`], root);
+      expect(r.code, `expected exit 2 for ${JSON.stringify(url)}`).toBe(2);
+      const text = `${JSON.stringify(r.json)}${r.err}`;
+      expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
+      expect(text).toMatch(/evidence/i);
+      for (const secret of secrets) {
+        expect(text, `error leaked secret "${secret}" for ${url}`).not.toContain(secret);
+      }
+      expect(fs.readFileSync(status, "utf-8")).toBe(before);
+    }
+
+    const clean = await run([...base, "--evidence=https://example.com/docs/guide?v=1#top"], root);
+    expect(clean.code, clean.err).toBe(0);
+    expect(answerRows(status)).toEqual([
+      expect.objectContaining({
+        workflow: "plan",
+        point: "plan.questions",
+        evidence: "https://example.com/docs/guide?v=1#top",
+      }),
+    ]);
+  });
 });
 
 /** A grill file whose `### Assumed, not confirmed` section holds `lines`. */
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 404aa0718..1537c9d4e 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -583,17 +583,34 @@ function hasDecisionKey(top: string, target: string): boolean {
   return false;
 }
 
+/** Redact any `user:pass@` or `user@` authority credentials from an `http(s)://` URL before echoing it in errors. */
+function redactUrlCredentials(raw: string): string {
+  return raw.replace(/^(https?:\/\/)([^/?#]*)@/i, "$1***@");
+}
+
 /** Validate `--evidence` for a settle point: repo `{path}:{line}`, decision key, http(s) URL, `ladder:{rung}` or `goal:{name}`. */
 function validateEvidence(top: string, value: unknown): string {
   const ev = lineFlag("evidence", value);
   if (/^https?:\/\//i.test(ev)) {
+    const safe = redactUrlCredentials(ev);
+    if (/[\s\u0000-\u001f\u007f]/.test(ev))
+      throw new CommandError(
+        EXIT.USAGE,
+        `--evidence ${safe} must not contain whitespace or control characters`,
+      );
+    let u: URL;
     try {
-      const u = new URL(ev);
-      if ((u.protocol === "http:" || u.protocol === "https:") && u.hostname !== "") return ev;
+      u = new URL(ev);
     } catch {
-      // fall through to refusal
+      throw new CommandError(EXIT.USAGE, `--evidence ${safe} is not a valid http(s):// URL`);
     }
-    throw new CommandError(EXIT.USAGE, `--evidence ${ev} is not a valid http(s):// URL`);
+    if (u.username !== "" || u.password !== "" || /^https?:\/\/[^/?#]*@/i.test(ev))
+      throw new CommandError(
+        EXIT.USAGE,
+        `--evidence ${safe} must not contain embedded URL credentials`,
+      );
+    if ((u.protocol === "http:" || u.protocol === "https:") && u.hostname !== "") return ev;
+    throw new CommandError(EXIT.USAGE, `--evidence ${safe} is not a valid http(s):// URL`);
   }
   if (ev.startsWith("ladder:")) {
     const rung = ev.slice("ladder:".length);
@@ -721,6 +738,81 @@ function assumedGrillLines(file: string, text: string): AssumedGrill[] {
   });
 }
 
+/** One settled question parsed from a `## Settled questions` file. */
+interface SettledEntry {
+  question: string;
+  chose: string;
+  reason: string;
+  evidence: string;
+  step?: number;
+  goal?: string;
+}
+
+/**
+ * Parse `## Settled questions` entries from a `{phase}-settled-{RUN}.md` file and validate every
+ * entry's fields and evidence before any row is written.
+ */
+function settledQuestionEntries(top: string, file: string, text: string): SettledEntry[] {
+  const lines = text.replace(/\r\n/g, "\n").split("\n");
+  const at = lines.findIndex((l) => /^##\s+Settled questions\s*$/.test(l));
+  if (at < 0) throw new CommandError(EXIT.USAGE, `${file} has no "## Settled questions" heading`);
+  const section: string[] = [];
+  for (const l of lines.slice(at + 1)) {
+    if (/^#{1,6}\s/.test(l)) break;
+    if (l.trim() !== "") section.push(l);
+  }
+  if (section.length === 1 && section[0]!.trim() === "None.") return [];
+  const raw: Array<{ question: string; fields: Record<string, string> }> = [];
+  for (const l of section) {
+    if (/^- /.test(l)) {
+      raw.push({ question: l.slice(2).trim(), fields: {} });
+      continue;
+    }
+    const sub = /^\s+-\s+([A-Za-z]+):\s*(.*)$/.exec(l);
+    if (sub !== null) {
+      const current = raw.at(-1);
+      if (current === undefined)
+        throw new CommandError(
+          EXIT.USAGE,
+          `${file}: "${l.trim()}" appears before any settled question bullet`,
+        );
+      const key = sub[1]!.toLowerCase();
+      if (!["settled", "step", "goal", "reason", "evidence"].includes(key))
+        throw new CommandError(
+          EXIT.USAGE,
+          `${file}: unknown field "${sub[1]}" under "${current.question}"`,
+        );
+      if (current.fields[key] !== undefined)
+        throw new CommandError(
+          EXIT.USAGE,
+          `${file}: duplicate field "${sub[1]}" under "${current.question}"`,
+        );
+      current.fields[key] = sub[2]!.trim();
+      continue;
+    }
+    throw new CommandError(
+      EXIT.USAGE,
+      `${file}: unexpected line "${l.trim()}" under "## Settled questions"`,
+    );
+  }
+  return raw.map(({ question, fields }) => {
+    const q = lineFlag("question", question);
+    const chose = lineFlag("chose", fields.settled);
+    const reason = lineFlag("reason", fields.reason);
+    if (fields.evidence === undefined)
+      throw new CommandError(EXIT.USAGE, `${file}: missing "Evidence:" under "${q}"`);
+    const evidence = validateEvidence(top, fields.evidence);
+    const step = stepFlags(fields.step, fields.goal);
+    return {
+      question: q,
+      chose,
+      reason,
+      evidence,
+      ...step,
+    };
+  });
+}
+
 const root = (cwd: string, flag: unknown) =>
   path.resolve(
     cwd,
@@ -968,7 +1060,7 @@ export const decisionsCommand: CommandSpec = {
     },
     record: {
       summary:
-        "Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file.",
+        "Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file, and --from-settled writes one row per entry of a settled-questions file.",
       use: "workflow",
       flags: [
         { name: "file", type: "string", required: true, help: "the run's status.jsonl" },
@@ -991,10 +1083,15 @@ export const decisionsCommand: CommandSpec = {
           type: "string",
           help: "a design grill file: one row per `### Assumed, not confirmed` line; needs --point=design.grill and no --question, --chose or --reason",
         },
+        {
+          name: "from-settled",
+          type: "string",
+          help: "a settled-questions file: one row per entry under `## Settled questions`; needs a settle point (design.questions, plan.questions) and no --question, --chose, --reason, --evidence, --step or --goal",
+        },
         {
           name: "step",
           type: "string",
-          help: "the Decision order step (1-6) that picked the choice; with --from-grill each line carries its own",
+          help: "the Decision order step (1-6) that picked the choice; with --from-grill or --from-settled each entry carries its own",
         },
         {
           name: "goal",
@@ -1004,7 +1101,7 @@ export const decisionsCommand: CommandSpec = {
         {
           name: "evidence",
           type: "string",
-          help: "required for a settle point (design.questions, plan.questions): repo {path}:{line}, docs/decisions.jsonl key, http(s):// URL, ladder:{rung} or goal:{name}",
+          help: "required for a settle point (design.questions, plan.questions) unless --from-settled is given: repo {path}:{line}, docs/decisions.jsonl key, http(s):// URL, ladder:{rung} or goal:{name}",
         },
       ],
       output: { recorded: "the number of rows appended" },
@@ -1015,6 +1112,7 @@ export const decisionsCommand: CommandSpec = {
         const f = ctx.flags;
         const status = path.resolve(ctx.cwd, String(f.file));
         const fromGrill = f.fromGrill as string | undefined;
+        const fromSettled = f.fromSettled as string | undefined;
         if (typeof f.point !== "string" || f.point === "")
           throw new CommandError(EXIT.USAGE, "--point is required");
         const isSettle = (SETTLE_POINTS as readonly string[]).includes(f.point);
@@ -1026,6 +1124,8 @@ export const decisionsCommand: CommandSpec = {
             EXIT.USAGE,
             `--evidence is only for settle points (${SETTLE_POINTS.join(", ")}), not ${point}`,
           );
+        if (fromGrill !== undefined && fromSettled !== undefined)
+          throw new CommandError(EXIT.USAGE, "--from-settled cannot be given with --from-grill");
         if (fromGrill !== undefined) {
           if (point !== "design.grill")
             throw new CommandError(
@@ -1036,20 +1136,31 @@ export const decisionsCommand: CommandSpec = {
             if (f[flag] !== undefined)
               throw new CommandError(EXIT.USAGE, `--${flag} cannot be given with --from-grill`);
         }
+        if (fromSettled !== undefined) {
+          if (!isSettle)
+            throw new CommandError(
+              EXIT.USAGE,
+              `--from-settled needs a settle point (${SETTLE_POINTS.join(", ")}), not ${point}`,
+            );
+          for (const flag of ["question", "chose", "reason", "evidence", "step", "goal"])
+            if (f[flag] !== undefined)
+              throw new CommandError(EXIT.USAGE, `--${flag} cannot be given with --from-settled`);
+        }
         const workflow = typeof f.workflow === "string" ? f.workflow : "";
         if (workflow !== point.split(".")[0])
           throw new CommandError(EXIT.USAGE, `--workflow=${workflow} does not own point ${point}`);
         const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
-        const evidence = isSettle
-          ? (() => {
-              if (f.evidence === undefined)
-                throw new CommandError(
-                  EXIT.USAGE,
-                  `--evidence is required for settle point ${point}`,
-                );
-              return validateEvidence(top, f.evidence);
-            })()
-          : undefined;
+        const evidence =
+          isSettle && fromSettled === undefined
+            ? (() => {
+                if (f.evidence === undefined)
+                  throw new CommandError(
+                    EXIT.USAGE,
+                    `--evidence is required for settle point ${point}`,
+                  );
+                return validateEvidence(top, f.evidence);
+              })()
+            : undefined;
         const relArtifact = (value: string): string => {
           const rel = path.relative(top, path.resolve(top, value));
           if (path.isAbsolute(value) || rel.startsWith("..") || path.isAbsolute(rel))
@@ -1087,6 +1198,28 @@ export const decisionsCommand: CommandSpec = {
             ...(g.step === undefined ? {} : { step: g.step }),
             ...(g.goal === undefined ? {} : { goal: g.goal }),
           }));
+        } else if (fromSettled !== undefined) {
+          const settled = path.resolve(ctx.cwd, fromSettled);
+          const artifact =
+            f.artifact !== undefined
+              ? relArtifact(lineFlag("artifact", f.artifact))
+              : relArtifact(
+                  path.relative(
+                    fs.realpathSync(top),
+                    fs.existsSync(settled) ? fs.realpathSync(settled) : settled,
+                  ),
+                );
+          rows = settledQuestionEntries(top, artifact, readText(settled)).map((s) => ({
+            ...base,
+            question: s.question,
+            chose: s.chose,
+            reason: s.reason,
+            evidence: s.evidence,
+            artifact,
+            assumed: false,
+            ...(s.step === undefined ? {} : { step: s.step }),
+            ...(s.goal === undefined ? {} : { goal: s.goal }),
+          }));
         } else {
           const row: Record<string, unknown> = {
             ...base,
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
index d1a41f488..588501b68 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
@@ -424,15 +424,15 @@ _No tracker connected, skip step._
    Hold `final` as `DESIGN_FINAL`.
 2. Run each `Risks & Open Questions` item of `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md` through `Decision order` (`.agents/rules.md`).
    - **If** any item settles on steps 3-6:
-     - Write `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:`, `Goal:` for step 6, `Reason:` and `Evidence:`.
      - **Subagent:** Invoke `@bkit-design-update` using `Agent` tool:
        Context: You are a subagent in the Design phase applying settled questions. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
        Read: `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md`.
        Update: `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md`.
        **If** `Verdict` = FAIL → **Failure Path**.
-     - Record each settled question, adding `--goal="{goal}"` for step 6:
+     - Record every settled question from that file in status:
        ```bash
-       "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md" >/dev/null || exit 1
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.questions --from-settled="docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md" >/dev/null || exit 1
        ```
        **If** exit non-zero → **Failure Path**.
 3. Write `design-summary.md` from this run's status rows and the organised plans:
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
index 59e3105e8..023a119d4 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
@@ -356,7 +356,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    Hold `final` as `PLAN_FINAL`.
 3. Run each `Open Questions & Assumptions` item of `{PLAN_FINAL}` through `Decision order` (`.agents/rules.md`).
    - **If** any item settles on steps 3-6:
-     - Write `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:`, `Goal:` for step 6, `Reason:` and `Evidence:`.
      - Hold `invocation` of `"{BKIT}" status invocation --workflow=plan --step=plan-summary --file="{STATUS}" --agent=bkit-plan-update` as `UPDATE_INVOCATION`.
      - **Subagent:** Invoke `@bkit-plan-update` using `Agent` tool:
        Context: You are a subagent in the Plan phase applying settled questions. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Invocation id: `{UPDATE_INVOCATION}`. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
@@ -372,9 +372,9 @@ Before generating, ask the engine for this step's invocation id and keep the pri
        - **If** this is the second exit 1 → **Failure Path**.
        - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-settled-check.md' names; edit only those lines, do not seed the file again. Invocation id: {UPDATE_INVOCATION}."` with those plan caps, Update: `{PLAN_FINAL}` → re-run this check.
        - **Else** → **Failure Path**.
-     - Record each settled question, adding `--goal="{goal}"` for step 6:
+     - Record every settled question from that file in status:
        ```bash
-       "{BKIT}" decisions record --file="{STATUS}" --workflow=plan --point=plan.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md" >/dev/null || exit 1
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=plan --point=plan.questions --from-settled="docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md" >/dev/null || exit 1
        ```
        **If** exit non-zero → **Failure Path**.
 4. Write `plan-summary.md` from this run's status rows and the final plan:
diff --git a/.bkit/core/workflows/bkit-design.md b/.bkit/core/workflows/bkit-design.md
index cc9af594b..ffba7ced1 100644
--- a/.bkit/core/workflows/bkit-design.md
+++ b/.bkit/core/workflows/bkit-design.md
@@ -522,15 +522,15 @@ description: "Design Feature — Autonomous design phase"
    Hold `final` as `DESIGN_FINAL`.
 2. Run each `Risks & Open Questions` item of `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md` through `Decision order` (`.agents/rules.md`).
    - **If** any item settles on steps 3-6:
-     - Write `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:`, `Goal:` for step 6, `Reason:` and `Evidence:`.
      - **Subagent:** Invoke `@bkit-design-update` using `Agent` tool:
        Context: You are a subagent in the Design phase applying settled questions. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
        Read: `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md`.
        Update: `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md`.
        **If** `Verdict` = FAIL → **Failure Path**.
-     - Record each settled question, adding `--goal="{goal}"` for step 6:
+     - Record every settled question from that file in status:
        ```bash
-       "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md" >/dev/null || exit 1
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.questions --from-settled="docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md" >/dev/null || exit 1
        ```
        **If** exit non-zero → **Failure Path**.
 3. Write `design-summary.md` from this run's status rows and the organised plans:
diff --git a/.bkit/core/workflows/bkit-plan.md b/.bkit/core/workflows/bkit-plan.md
index 83ab1f144..ad2ac71f5 100644
--- a/.bkit/core/workflows/bkit-plan.md
+++ b/.bkit/core/workflows/bkit-plan.md
@@ -458,7 +458,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    Hold `final` as `PLAN_FINAL`.
 3. Run each `Open Questions & Assumptions` item of `{PLAN_FINAL}` through `Decision order` (`.agents/rules.md`).
    - **If** any item settles on steps 3-6:
-     - Write `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:`, `Goal:` for step 6, `Reason:` and `Evidence:`.
      - Hold `invocation` of `"{BKIT}" status invocation --workflow=plan --step=plan-summary --file="{STATUS}" --agent=bkit-plan-update` as `UPDATE_INVOCATION`.
      - **Subagent:** Invoke `@bkit-plan-update` using `Agent` tool:
        Context: You are a subagent in the Plan phase applying settled questions. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Invocation id: `{UPDATE_INVOCATION}`. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
@@ -474,9 +474,9 @@ Before generating, ask the engine for this step's invocation id and keep the pri
        - **If** this is the second exit 1 → **Failure Path**.
        - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-settled-check.md' names; edit only those lines, do not seed the file again. Invocation id: {UPDATE_INVOCATION}."` with those plan caps, Update: `{PLAN_FINAL}` → re-run this check.
        - **Else** → **Failure Path**.
-     - Record each settled question, adding `--goal="{goal}"` for step 6:
+     - Record every settled question from that file in status:
        ```bash
-       "{BKIT}" decisions record --file="{STATUS}" --workflow=plan --point=plan.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md" >/dev/null || exit 1
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=plan --point=plan.questions --from-settled="docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md" >/dev/null || exit 1
        ```
        **If** exit non-zero → **Failure Path**.
 4. Write `plan-summary.md` from this run's status rows and the final plan:
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 12160702a..897b7d1c9 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -7687,7 +7687,7 @@ Run each `{{section}}` item of `{{target}}` through `Decision order` (`.agents/r
 - carriers: workflow `bkit-design`, `bkit-plan`
 
 ```text
-Write `docs/plans/{YYYYMM}/logs/{FID}/{{workflow}}-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:` and `Evidence:`.
+Write `docs/plans/{YYYYMM}/logs/{FID}/{{workflow}}-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:`, `Goal:` for step 6, `Reason:` and `Evidence:`.
 ```
 
 ### workflow-settle-record-row
@@ -7696,7 +7696,7 @@ Write `docs/plans/{YYYYMM}/logs/{FID}/{{workflow}}-settled-{RUN}.md` under `## S
 - carriers: workflow `bkit-design`, `bkit-plan`
 
 ```text
-Record each settled question, adding `--goal="{goal}"` for step 6:
+Record every settled question from that file in status:
 ```
 
 ### workflow-settle-gate-item
diff --git a/.bkit/version b/.bkit/version
index d25268326..ef57e4f18 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -14,8 +14,8 @@
     ".claude/commands/bkit-auto.md": "2c300fbc7535e789c855bf65f0732c98362257f19052137b5dfd6311f1af7127",
     ".claude/commands/bkit-build.md": "bfbaf5a5958802fd8e74937c0e594cbb8acab310b4093ddc44369bef150e5fd2",
     ".claude/commands/bkit-debug.md": "06cc475a9eee0a776d859fe000abbf04c316b1d90dd61ff3fe39e1e23f1cd139",
-    ".claude/commands/bkit-design.md": "5b014b96841314b20c2a9bc1a79938338ffcca4761524b7d66930007ea734bbd",
-    ".claude/commands/bkit-plan.md": "034ba03087136f0b3f9fb9e88821ffef661133b0425b952b0be6e6ca445c6165",
+    ".claude/commands/bkit-design.md": "8f8268cbc1b18a69b425ee2fc52c53b82f4422dc9fde1757121e41ea7ba5e7d7",
+    ".claude/commands/bkit-plan.md": "b7cfac707316150085617935c62e81c8ac45172947596dd28dc137ba4d7e48a7",
     ".claude/commands/bkit-ship.md": "7bda52c94d670b75a5b83dbe663ae6ffbdfd95a23625608dcf2d4ca3aa62d1af",
     ".claude/agents/bkit-build-challenge-1.md": "4ac63f52402cdbdd2a179bf0c9a5105b0d50a2bf9ae9ef0c784be2c672ef816a",
     ".claude/agents/bkit-build-challenge-2.md": "6a6014f77125017d4affe1e69e3f0b4341043da78f720897f3ff26dd2f7d9311",
@@ -46,8 +46,8 @@
     ".cursor/commands/bkit-auto.md": "3f060dd5776b5bb7ba87cd6dd070a454baad42d8b75726aed456d4206272106b",
     ".cursor/commands/bkit-build.md": "5e67514b1d439b27a51bffa063fedc55a814905aa21313b943a2e6d94e5f9f90",
     ".cursor/commands/bkit-debug.md": "4fcfe00239e4b3db4919927e01896bdf57d478254581e161f55b59a6510471d9",
-    ".cursor/commands/bkit-design.md": "92f4f3681e7b8104622209f23aa9af03ac5e00b656167e8271680a2bf21c42cd",
-    ".cursor/commands/bkit-plan.md": "7bd0c268ac3aea4a95f8c6dd7c91d25102cf6517b513aaa8732a65eb8f8fc98c",
+    ".cursor/commands/bkit-design.md": "ba2f1f149cc734916968e2dd0c288ef4058f420202900aa2f6032eb7442d7de8",
+    ".cursor/commands/bkit-plan.md": "0b7e01486adde496f2700e94060b31d23b194248514c7397b706043cb3f11400",
     ".cursor/commands/bkit-ship.md": "e613df5a04a89488aafa4eab07c5d745219892740841c67a4147128361f40a65",
     ".cursor/agents/bkit-build-challenge-1.md": "2ff3ebbf85be59ad4c1ffda3ccc3c576c064e24f9314fd8d67e4676a43fd5d1e",
     ".cursor/agents/bkit-build-challenge-2.md": "4e54ba1da9af0c65cadd41005c2760f9041b93ce85f0aa1743f4de72a8da8bd8",
@@ -104,8 +104,8 @@
     ".opencode/commands/bkit-auto.md": "77965a2b31df89e1a9fbd1b49dfbe3586dc2c1d4f1cf6fa5391172f78372cebf",
     ".opencode/commands/bkit-build.md": "d0d875c20b94b2c2009e5fa3747682e2eee5ac5b042adcc8bad7b2a7006f22dd",
     ".opencode/commands/bkit-debug.md": "0c90512580cb6f1e253133ba858cef35b25c240907ae4dcbd5deb56beaa042e4",
-    ".opencode/commands/bkit-design.md": "a04f7ea462e6d126c8aba2b32a7e00be6d759a438c620977b04197cad2a8f286",
-    ".opencode/commands/bkit-plan.md": "a576b3d050f6909b284370005a81f86aadee687e9fc0791f32caf4913beac42d",
+    ".opencode/commands/bkit-design.md": "747478a73af484f25c1b4ee02e201e825e8991bd90bc8b04ae6a36e64c305b43",
+    ".opencode/commands/bkit-plan.md": "18537da71625b9da2358628b110a20c57535b6bddd604247d4b8103c775fdfdb",
     ".opencode/commands/bkit-ship.md": "c9261b6ad2973d2049833e2fbb91efc7254db3052dfa23899809a26d4636e2fe",
     ".claude/agents/bkit-design-spike.md": "6acfabe57fef9612a88771edd8f67d1008e7845e33da44f4097d39af4296b7c2",
     ".cursor/agents/bkit-design-spike.md": "29ce7e3ea5335b3a2e3bdc90e977db80e918d879877bb12d989347a06d1588e8",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "ac2dc8d820a7bef5e9738a2b8e6ca9e1dc53b9e32c5b3fc057c4118703ee5778",
     ".bkit/prompts.md": "e2ed4c51ea16b2665ca77b1890420ad8251f0e842cdde0ff123029bc877c7e0d",
     ".bkit/trackers.md": "fc5e4dfd2328c855ee14f9608c7f09110accd4308fbf4ed8139ccab8f5922ee4",
-    ".bkit/workflows.md": "342facb0f5baff6b248fdf43ebbadf28e352ab775d5007c0ed501a4c6fdb6894",
+    ".bkit/workflows.md": "8551b9489ffbc804ca5cad1f73c9b5b60eccde9ad61e271231978300e66feae4",
     ".bkit/README.md": "c8c8be03352cc02bda3c79ba521791bc99489decc01d2eb6761f1407188cb626",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "5978964cd303076f8ae49e8be4cb0f19084159cf70a5b555925d247cd9d0372f",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
     ".opencode/plugin/bkit-rules.js": "7b86e2f97ae16d1e6354ae94b16bad10e65b7758148d23331c20bf053e86949c",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "c1759cd0a23ea267f784c636e961ca0bf76308fa8b4b87434a335a72e4c9f27a",
+    ".bkit/cli.md": "6976ce4c051f6e13ad5ec0933bc5fa1d682e5e93d4541ee1785f39b40c2ec760",
     ".claude/agents/bkit-build-plan-tests.md": "bf418b62506ac6d2d1f68b70a0d684f896be36975f7aa9100a703cd42ec702ea",
     ".cursor/agents/bkit-build-plan-tests.md": "7ce5eb1625525a7559b09815757c8ff99fdf390d89282ebc9c13a772f6b43bdc",
     ".opencode/agents/bkit-build-plan-tests.md": "f4a08c8bc06a42fc80c172c4375a6d9809095e6b75971bdd609962ee8db6a005",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 1dd579322..b00324b42 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -945,7 +945,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 7 — Spike | `@bkit-design-spike` (only if `REVIEW_SPIKE` = true) | `design-v1-draft.md`, `design-review-1.md` | `design-spike.md` (opinion-only log), throwaway probes under `logs/{FID}/spike/` | Settles review-named unknowns by running code, before the design locks. `SPIKE_VERDICT` in `PASS\|CONCERNS\|FAIL` — every value continues to Step 8; the step informs, never gates. Probe files confined to `docs/plans/` (the close squash's stray guard would otherwise abort the phase five steps later). |
 | 8 — Apply Review | `@bkit-design-update` | `design-v1-draft.md`, both reviews, `design-spike.md` (if present) | `design-v2-reviewed.md` (versioned draft) | CRITICAL items always applied; OPTIONAL applied by `Decision order`; `OUT OF SCOPE` items → `docs/deferrals.jsonl` via `bkit ledgers append`, never into the design. `APPLY_VERDICT` other than PASS / CONCERNS → Failure Path. Spike evidence outranks review opinion — a FAIL claim revises the design element resting on it. |
 | 9 — Design Organise | `@bkit-design-organise` | `design-v2-reviewed.md` | `design-v3-organised.md` (versioned draft) | Decompose design into dependency-annotated workstreams (`WS-N`), then group them into plans (`P-N`) by the deliverable test. `ORGANISE_VERDICT` other than PASS / CONCERNS (a self-verify check, such as a workstream or plan cycle, still failing after 2 fix iterations) → Failure Path. |
-| 10 — Summary | `bkit workflows summary` | `status.jsonl` + `design-v3-organised.md` | `design-settled-{RUN}.md` (when any settle), `design-summary.md` | Before writing the summary, runs each `Risks & Open Questions` item through `Decision order`; when at least one settles on steps 3-6, writes `design-settled-{RUN}.md`, invokes `@bkit-design-update` once to turn settled items into assumptions, and records one `decisions record --point=design.questions` row with checked `--evidence` per settled question. Commit `chore({FID}): summary bkit [skip ci]`, no push. `SUMMARY_VERDICT` = FAIL → Failure Path. A spike FAIL answered by apply-review is a CONCERNS reason. |
+| 10 — Summary | `bkit workflows summary` | `status.jsonl` + `design-v3-organised.md` | `design-settled-{RUN}.md` (when any settle), `design-summary.md` | Before writing the summary, runs each `Risks & Open Questions` item through `Decision order`; when at least one settles on steps 3-6, writes `design-settled-{RUN}.md`, invokes `@bkit-design-update` once to turn settled items into assumptions, and records settled rows via `decisions record --point=design.questions --from-settled`. Commit `chore({FID}): summary bkit [skip ci]`, no push. `SUMMARY_VERDICT` = FAIL → Failure Path. A spike FAIL answered by apply-review is a CONCERNS reason. |
 | 11 — Suggest Plans | — | `design-v3-organised.md` | parent-issue comment, `status.jsonl` | `bkit plans comment` reads `## Suggested Workstreams` (none parsed → exit 3 → Failure Path) and `## Suggested Plans` (absent → one plan per workstream) and builds one advisory comment for the parent issue: one line per `P-N` (covered `WS-N` and `Requires` included); 2+ plans → the `**Parent design:**` and `**Workstreams:**` lines each plan issue carries; 1 plan → planned on the parent issue; plus the design link. `NEVER auto-trigger`. Never creates an issue, never comments on another issue, never sets blockers. |
 | 12 — Close Workflow | — | — | `{YYYYMM}/{FID}-design.md` (copy of v3), `{YYYYMM}/archive/` (superseded, re-run only) | `bkit workflows promote` (anchor stamped from the runtime-resolved base commit, any changed canonical archived, v3 copied to the canonical bucket) → `bkit workflows close --record-step --outbox --message=` (compliance grade, close row, telemetry, `chore({FID}): close-workflow` commit in the worktree) → `cd {REPO_ROOT}` → `bkit branches land` (§ Close squash). Direct: stray-artifact check (runtime pushes dev) → squash `{BRANCH}` in `.worktrees/_land-{FID}` off `origin/dev` → non-doc and canonical-blob checks → roadmap row → `docs({FID}): design DONE` commit (`--squash-of`) → `git push origin HEAD:dev`, rebuilt and retried with backoff when `dev` moved. Push refused → PR mode: roadmap commit → push → open or reuse the PR → squash-merge it, merge `origin/dev` into the branch locally, push and retry when refused (exit 80 hands either stage to MCP; re-run with `--pr` / `--merged-sha`). Both: local `dev` fast-forward and worktree / branch removal (runtime pushes dev), landed-body scan, transport cross-check, `close-transport` row, lock release; Gate 12 reads the status row from `origin/dev` → `bkit workflows links --ref={CANONICAL_REF} --outbox` prints the close comment. Set state `In Review`; phase label `Design` persists. Final return displays `design-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. The open questions come from `## Open Questions` in `logs/{FID}/design-summary.md`. Owner answers to them or overrides of `design.questions` items under `## Decisions Taken Without You` after close (the one-by-one pass or free chat) are recorded per round: decision rows, `logs/{FID}/design-answers-{RUN}.md` (question, answer, decision key), `@bkit-design-update` editing the canonical design in place from the round's answers file, one `Owner Answers` comment on the issue per round, and a named-file commit on `dev` with no push. |
 
@@ -968,7 +968,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 4 — Fetch Context | — | Related-issues tracker search (keyed on the generated plan's surfaces) + `bkit context ledger-scan` over `docs/{deferrals,failures}.jsonl` → `related-issues.md` (tracker-gated; `Search inconclusive.` with no hits), `related-deferrals.md`, `related-failures.md` (each `None.` when empty). Advisory context for review; never gates, never auto-expands scope. |
 | 5 — Review Plan | `@bkit-plan-review-1`, `@bkit-plan-review-2`, `@bkit-plan-scope-check` (parallel) | One review round on `plan-v1-draft.md`; each reads the draft + the `related-*.md` context files (review-1 also `related-decisions.md`, the active decision rows) and writes a critique log. Review-1 reads the plan (tightness, dependency order, design coverage); review-2 reads the code (regression risk — a check current code cannot pass → CRITICAL). The scope check owns the template checks; a task missing `DONE WHEN` or `TEST FIRST` is refused by `tests plan-check`, not the scope check. Worst verdict FAIL with header `Redesign: true` (a finding needs a design change; true when any reviewer sets it) → Failure Path (§ Verdict vocabulary); any other FAIL → Step 6, then exactly one re-review of `plan-v2-reviewed.md` (round counted by `counters route --max=2`); a FAIL on that re-review → Failure Path. |
 | 6 — Apply Review | `@bkit-plan-update` | A missing Step 5 report → back to Step 5. One pass over all three reports and `plan-generate-check.md` → `plan-v2-reviewed.md`; after the re-review, a second pass edits `plan-v2-reviewed.md` in place (`Update`, no new version); the reports' `OUT OF SCOPE` items → `Out of Scope` `Exempt` rows; `Exempt` rows → `docs/deferrals.jsonl`, added / changed decisions → `docs/decisions.jsonl`, both via `bkit ledgers append`. Preserves every task's `DONE WHEN` field (may tighten, never remove / weaken). Then `bkit tests plan-check --existence=refuse --ledger-rows` → `plan-update-check.md` (its `--ledger-rows` check is the last ledger-row gate on the final plan), exit 1 → one corrective plan-update pass on only the named lines, then repeat the full check; a second exit 1 → Failure Path. Only exit 0 proceeds. `APPLY_VERDICT` other than PASS / CONCERNS → Failure Path. |
-| 7 — Summary | `bkit workflows summary --plan={PLAN_FINAL}` | The latest `plan-review` row still `FAIL` (a resume after the first apply round) → back to Step 5 for the re-review. Before writing the summary, runs each `Open Questions & Assumptions` item of `{PLAN_FINAL}` through `Decision order`; when at least one settles on steps 3-6, writes `plan-settled-{RUN}.md`, invokes `@bkit-plan-update` once, checks `{PLAN_FINAL}` with `tests plan-check --existence=refuse`, and records one `decisions record --point=plan.questions` row with checked `--evidence` per settled question. Copies the plan's `Acceptance Scenario` and `Open Questions` verbatim. Commit `chore({FID}): summary bkit [skip ci]`, no push. |
+| 7 — Summary | `bkit workflows summary --plan={PLAN_FINAL}` | The latest `plan-review` row still `FAIL` (a resume after the first apply round) → back to Step 5 for the re-review. Before writing the summary, runs each `Open Questions & Assumptions` item of `{PLAN_FINAL}` through `Decision order`; when at least one settles on steps 3-6, writes `plan-settled-{RUN}.md`, invokes `@bkit-plan-update` once, checks `{PLAN_FINAL}` with `tests plan-check --existence=refuse`, and records settled rows via `decisions record --point=plan.questions --from-settled`. Copies the plan's `Acceptance Scenario` and `Open Questions` verbatim. Commit `chore({FID}): summary bkit [skip ci]`, no push. |
 | 8 — Close Workflow | — | Archive any existing canonical → copy the highest version → sync to `dev`, remove worktree, delete branches (same as `/bkit-design` Step 12, except `workflows promote` stamps `designPath` / `designBaseSha` into the anchor). Set state `In Review`; phase label `bkit:plan` persists. Final return displays `plan-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. The open questions come from `## Open Questions` in `logs/{FID}/plan-summary.md`. Owner answers to them or overrides of `plan.questions` items under `## Decisions Taken Without You` after close (the one-by-one pass or free chat) are recorded per round: decision rows, `logs/{FID}/plan-answers-{RUN}.md` (question, answer, decision key), `@bkit-plan-update` editing the canonical plan in place from the round's answers file, one `Owner Answers` comment on the issue per round, and a named-file commit on `dev` with no push. |
 
 **Hard stop in Step 8 final return:** "**HARD STOP** — do not invoke `/bkit-build`."
diff --git a/.claude/commands/bkit-design.md b/.claude/commands/bkit-design.md
index 8ce1774f2..b0749cdad 100644
--- a/.claude/commands/bkit-design.md
+++ b/.claude/commands/bkit-design.md
@@ -467,15 +467,15 @@ description: "Design Feature — Autonomous design phase"
    Hold `final` as `DESIGN_FINAL`.
 2. Run each `Risks & Open Questions` item of `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md` through `Decision order` (`.agents/rules.md`).
    - **If** any item settles on steps 3-6:
-     - Write `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:`, `Goal:` for step 6, `Reason:` and `Evidence:`.
      - **Subagent:** Invoke `@bkit-design-update` using `Agent` tool:
        Context: You are a subagent in the Design phase applying settled questions. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
        Read: `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md`.
        Update: `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md`.
        **If** `Verdict` = FAIL → **Failure Path**.
-     - Record each settled question, adding `--goal="{goal}"` for step 6:
+     - Record every settled question from that file in status:
        ```bash
-       "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md" >/dev/null || exit 1
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.questions --from-settled="docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md" >/dev/null || exit 1
        ```
        **If** exit non-zero → **Failure Path**.
 3. Write `design-summary.md` from this run's status rows and the organised plans:
diff --git a/.claude/commands/bkit-plan.md b/.claude/commands/bkit-plan.md
index b5c274cf7..385d035eb 100644
--- a/.claude/commands/bkit-plan.md
+++ b/.claude/commands/bkit-plan.md
@@ -401,7 +401,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    Hold `final` as `PLAN_FINAL`.
 3. Run each `Open Questions & Assumptions` item of `{PLAN_FINAL}` through `Decision order` (`.agents/rules.md`).
    - **If** any item settles on steps 3-6:
-     - Write `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:`, `Goal:` for step 6, `Reason:` and `Evidence:`.
      - Hold `invocation` of `"{BKIT}" status invocation --workflow=plan --step=plan-summary --file="{STATUS}" --agent=bkit-plan-update` as `UPDATE_INVOCATION`.
      - **Subagent:** Invoke `@bkit-plan-update` using `Agent` tool:
        Context: You are a subagent in the Plan phase applying settled questions. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Invocation id: `{UPDATE_INVOCATION}`. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
@@ -417,9 +417,9 @@ Before generating, ask the engine for this step's invocation id and keep the pri
        - **If** this is the second exit 1 → **Failure Path**.
        - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-settled-check.md' names; edit only those lines, do not seed the file again. Invocation id: {UPDATE_INVOCATION}."` with those plan caps, Update: `{PLAN_FINAL}` → re-run this check.
        - **Else** → **Failure Path**.
-     - Record each settled question, adding `--goal="{goal}"` for step 6:
+     - Record every settled question from that file in status:
        ```bash
-       "{BKIT}" decisions record --file="{STATUS}" --workflow=plan --point=plan.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md" >/dev/null || exit 1
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=plan --point=plan.questions --from-settled="docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md" >/dev/null || exit 1
        ```
        **If** exit non-zero → **Failure Path**.
 4. Write `plan-summary.md` from this run's status rows and the final plan:
diff --git a/.cursor/commands/bkit-design.md b/.cursor/commands/bkit-design.md
index b80fbe565..f7f2f231e 100644
--- a/.cursor/commands/bkit-design.md
+++ b/.cursor/commands/bkit-design.md
@@ -466,15 +466,15 @@ Design Feature — Autonomous design phase
    Hold `final` as `DESIGN_FINAL`.
 2. Run each `Risks & Open Questions` item of `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md` through `Decision order` (`.agents/rules.md`).
    - **If** any item settles on steps 3-6:
-     - Write `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:`, `Goal:` for step 6, `Reason:` and `Evidence:`.
      - **Subagent:** Invoke `/bkit-design-update` using `Task` tool:
        Context: You are a subagent in the Design phase applying settled questions. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
        Read: `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md`.
        Update: `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md`.
        **If** `Verdict` = FAIL → **Failure Path**.
-     - Record each settled question, adding `--goal="{goal}"` for step 6:
+     - Record every settled question from that file in status:
        ```bash
-       "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md" >/dev/null || exit 1
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.questions --from-settled="docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md" >/dev/null || exit 1
        ```
        **If** exit non-zero → **Failure Path**.
 3. Write `design-summary.md` from this run's status rows and the organised plans:
diff --git a/.cursor/commands/bkit-plan.md b/.cursor/commands/bkit-plan.md
index d66981530..a69191ca1 100644
--- a/.cursor/commands/bkit-plan.md
+++ b/.cursor/commands/bkit-plan.md
@@ -400,7 +400,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    Hold `final` as `PLAN_FINAL`.
 3. Run each `Open Questions & Assumptions` item of `{PLAN_FINAL}` through `Decision order` (`.agents/rules.md`).
    - **If** any item settles on steps 3-6:
-     - Write `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:`, `Goal:` for step 6, `Reason:` and `Evidence:`.
      - Hold `invocation` of `"{BKIT}" status invocation --workflow=plan --step=plan-summary --file="{STATUS}" --agent=bkit-plan-update` as `UPDATE_INVOCATION`.
      - **Subagent:** Invoke `/bkit-plan-update` using `Task` tool:
        Context: You are a subagent in the Plan phase applying settled questions. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Invocation id: `{UPDATE_INVOCATION}`. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
@@ -416,9 +416,9 @@ Before generating, ask the engine for this step's invocation id and keep the pri
        - **If** this is the second exit 1 → **Failure Path**.
        - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-settled-check.md' names; edit only those lines, do not seed the file again. Invocation id: {UPDATE_INVOCATION}."` with those plan caps, Update: `{PLAN_FINAL}` → re-run this check.
        - **Else** → **Failure Path**.
-     - Record each settled question, adding `--goal="{goal}"` for step 6:
+     - Record every settled question from that file in status:
        ```bash
-       "{BKIT}" decisions record --file="{STATUS}" --workflow=plan --point=plan.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md" >/dev/null || exit 1
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=plan --point=plan.questions --from-settled="docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md" >/dev/null || exit 1
        ```
        **If** exit non-zero → **Failure Path**.
 4. Write `plan-summary.md` from this run's status rows and the final plan:
diff --git a/.opencode/commands/bkit-design.md b/.opencode/commands/bkit-design.md
index b1614f797..954895a63 100644
--- a/.opencode/commands/bkit-design.md
+++ b/.opencode/commands/bkit-design.md
@@ -470,15 +470,15 @@ $ARGUMENTS
    Hold `final` as `DESIGN_FINAL`.
 2. Run each `Risks & Open Questions` item of `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md` through `Decision order` (`.agents/rules.md`).
    - **If** any item settles on steps 3-6:
-     - Write `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:`, `Goal:` for step 6, `Reason:` and `Evidence:`.
      - **Subagent:** Invoke `/bkit-design-update` using `subagent` tool:
        Context: You are a subagent in the Design phase applying settled questions. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
        Read: `docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md`.
        Update: `docs/plans/{YYYYMM}/logs/{FID}/design-v3-organised.md`.
        **If** `Verdict` = FAIL → **Failure Path**.
-     - Record each settled question, adding `--goal="{goal}"` for step 6:
+     - Record every settled question from that file in status:
        ```bash
-       "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md" >/dev/null || exit 1
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.questions --from-settled="docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md" >/dev/null || exit 1
        ```
        **If** exit non-zero → **Failure Path**.
 3. Write `design-summary.md` from this run's status rows and the organised plans:
diff --git a/.opencode/commands/bkit-plan.md b/.opencode/commands/bkit-plan.md
index 83ae0395d..2bbf441d0 100644
--- a/.opencode/commands/bkit-plan.md
+++ b/.opencode/commands/bkit-plan.md
@@ -404,7 +404,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    Hold `final` as `PLAN_FINAL`.
 3. Run each `Open Questions & Assumptions` item of `{PLAN_FINAL}` through `Decision order` (`.agents/rules.md`).
    - **If** any item settles on steps 3-6:
-     - Write `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:` and `Evidence:`.
+     - Write `docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md` under `## Settled questions` with each settled question verbatim, `Settled:`, `Step:`, `Goal:` for step 6, `Reason:` and `Evidence:`.
      - Hold `invocation` of `"{BKIT}" status invocation --workflow=plan --step=plan-summary --file="{STATUS}" --agent=bkit-plan-update` as `UPDATE_INVOCATION`.
      - **Subagent:** Invoke `/bkit-plan-update` using `subagent` tool:
        Context: You are a subagent in the Plan phase applying settled questions. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Invocation id: `{UPDATE_INVOCATION}`. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
@@ -420,9 +420,9 @@ Before generating, ask the engine for this step's invocation id and keep the pri
        - **If** this is the second exit 1 → **Failure Path**.
        - **If** exit 1 → invoke `@bkit-plan-update` again with Context `"Fix only what 'docs/plans/{YYYYMM}/logs/{FID}/plan-settled-check.md' names; edit only those lines, do not seed the file again. Invocation id: {UPDATE_INVOCATION}."` with those plan caps, Update: `{PLAN_FINAL}` → re-run this check.
        - **Else** → **Failure Path**.
-     - Record each settled question, adding `--goal="{goal}"` for step 6:
+     - Record every settled question from that file in status:
        ```bash
-       "{BKIT}" decisions record --file="{STATUS}" --workflow=plan --point=plan.questions --question="{question}" --chose="{chose}" --step={step} --reason="{reason}" --evidence="{evidence}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md" >/dev/null || exit 1
+       "{BKIT}" decisions record --file="{STATUS}" --workflow=plan --point=plan.questions --from-settled="docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md" >/dev/null || exit 1
        ```
        **If** exit non-zero → **Failure Path**.
 4. Write `plan-summary.md` from this run's status rows and the final plan:
diff --git a/DETAILS.md b/DETAILS.md
index 956a2419e..06545659d 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2514 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2517 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>277 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 0fcea0759..c56889d1f 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -422,19 +422,29 @@ function hasDecisionKey(top, target) {
     }
     return false;
 }
+/** Redact any `user:pass@` or `user@` authority credentials from an `http(s)://` URL before echoing it in errors. */
+function redactUrlCredentials(raw) {
+    return raw.replace(/^(https?:\/\/)([^/?#]*)@/i, "$1***@");
+}
 /** Validate `--evidence` for a settle point: repo `{path}:{line}`, decision key, http(s) URL, `ladder:{rung}` or `goal:{name}`. */
 function validateEvidence(top, value) {
     const ev = lineFlag("evidence", value);
     if (/^https?:\/\//i.test(ev)) {
+        const safe = redactUrlCredentials(ev);
+        if (/[\s\u0000-\u001f\u007f]/.test(ev))
+            throw new CommandError(EXIT.USAGE, `--evidence ${safe} must not contain whitespace or control characters`);
+        let u;
         try {
-            const u = new URL(ev);
-            if ((u.protocol === "http:" || u.protocol === "https:") && u.hostname !== "")
-                return ev;
+            u = new URL(ev);
         }
         catch {
-            // fall through to refusal
+            throw new CommandError(EXIT.USAGE, `--evidence ${safe} is not a valid http(s):// URL`);
         }
-        throw new CommandError(EXIT.USAGE, `--evidence ${ev} is not a valid http(s):// URL`);
+        if (u.username !== "" || u.password !== "" || /^https?:\/\/[^/?#]*@/i.test(ev))
+            throw new CommandError(EXIT.USAGE, `--evidence ${safe} must not contain embedded URL credentials`);
+        if ((u.protocol === "http:" || u.protocol === "https:") && u.hostname !== "")
+            return ev;
+        throw new CommandError(EXIT.USAGE, `--evidence ${safe} is not a valid http(s):// URL`);
     }
     if (ev.startsWith("ladder:")) {
         const rung = ev.slice("ladder:".length);
@@ -532,6 +542,62 @@ function assumedGrillLines(file, text) {
         };
     });
 }
+/**
+ * Parse `## Settled questions` entries from a `{phase}-settled-{RUN}.md` file and validate every
+ * entry's fields and evidence before any row is written.
+ */
+function settledQuestionEntries(top, file, text) {
+    const lines = text.replace(/\r\n/g, "\n").split("\n");
+    const at = lines.findIndex((l) => /^##\s+Settled questions\s*$/.test(l));
+    if (at < 0)
+        throw new CommandError(EXIT.USAGE, `${file} has no "## Settled questions" heading`);
+    const section = [];
+    for (const l of lines.slice(at + 1)) {
+        if (/^#{1,6}\s/.test(l))
+            break;
+        if (l.trim() !== "")
+            section.push(l);
+    }
+    if (section.length === 1 && section[0].trim() === "None.")
+        return [];
+    const raw = [];
+    for (const l of section) {
+        if (/^- /.test(l)) {
+            raw.push({ question: l.slice(2).trim(), fields: {} });
+            continue;
+        }
+        const sub = /^\s+-\s+([A-Za-z]+):\s*(.*)$/.exec(l);
+        if (sub !== null) {
+            const current = raw.at(-1);
+            if (current === undefined)
+                throw new CommandError(EXIT.USAGE, `${file}: "${l.trim()}" appears before any settled question bullet`);
+            const key = sub[1].toLowerCase();
+            if (!["settled", "step", "goal", "reason", "evidence"].includes(key))
+                throw new CommandError(EXIT.USAGE, `${file}: unknown field "${sub[1]}" under "${current.question}"`);
+            if (current.fields[key] !== undefined)
+                throw new CommandError(EXIT.USAGE, `${file}: duplicate field "${sub[1]}" under "${current.question}"`);
+            current.fields[key] = sub[2].trim();
+            continue;
+        }
+        throw new CommandError(EXIT.USAGE, `${file}: unexpected line "${l.trim()}" under "## Settled questions"`);
+    }
+    return raw.map(({ question, fields }) => {
+        const q = lineFlag("question", question);
+        const chose = lineFlag("chose", fields.settled);
+        const reason = lineFlag("reason", fields.reason);
+        if (fields.evidence === undefined)
+            throw new CommandError(EXIT.USAGE, `${file}: missing "Evidence:" under "${q}"`);
+        const evidence = validateEvidence(top, fields.evidence);
+        const step = stepFlags(fields.step, fields.goal);
+        return {
+            question: q,
+            chose,
+            reason,
+            evidence,
+            ...step,
+        };
+    });
+}
 const root = (cwd, flag) => path.resolve(cwd, str(flag) ?? git(cwd, ["rev-parse", "--show-toplevel"]) ?? ".");
 // ---------------------------------------------------------------------------
 // Command
@@ -755,7 +821,7 @@ export const decisionsCommand = {
             },
         },
         record: {
-            summary: "Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file.",
+            summary: "Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file, and --from-settled writes one row per entry of a settled-questions file.",
             use: "workflow",
             flags: [
                 { name: "file", type: "string", required: true, help: "the run's status.jsonl" },
@@ -778,10 +844,15 @@ export const decisionsCommand = {
                     type: "string",
                     help: "a design grill file: one row per `### Assumed, not confirmed` line; needs --point=design.grill and no --question, --chose or --reason",
                 },
+                {
+                    name: "from-settled",
+                    type: "string",
+                    help: "a settled-questions file: one row per entry under `## Settled questions`; needs a settle point (design.questions, plan.questions) and no --question, --chose, --reason, --evidence, --step or --goal",
+                },
                 {
                     name: "step",
                     type: "string",
-                    help: "the Decision order step (1-6) that picked the choice; with --from-grill each line carries its own",
+                    help: "the Decision order step (1-6) that picked the choice; with --from-grill or --from-settled each entry carries its own",
                 },
                 {
                     name: "goal",
@@ -791,7 +862,7 @@ export const decisionsCommand = {
                 {
                     name: "evidence",
                     type: "string",
-                    help: "required for a settle point (design.questions, plan.questions): repo {path}:{line}, docs/decisions.jsonl key, http(s):// URL, ladder:{rung} or goal:{name}",
+                    help: "required for a settle point (design.questions, plan.questions) unless --from-settled is given: repo {path}:{line}, docs/decisions.jsonl key, http(s):// URL, ladder:{rung} or goal:{name}",
                 },
             ],
             output: { recorded: "the number of rows appended" },
@@ -802,6 +873,7 @@ export const decisionsCommand = {
                 const f = ctx.flags;
                 const status = path.resolve(ctx.cwd, String(f.file));
                 const fromGrill = f.fromGrill;
+                const fromSettled = f.fromSettled;
                 if (typeof f.point !== "string" || f.point === "")
                     throw new CommandError(EXIT.USAGE, "--point is required");
                 const isSettle = SETTLE_POINTS.includes(f.point);
@@ -810,6 +882,8 @@ export const decisionsCommand = {
                     : askPoint(f.point);
                 if (!isSettle && f.evidence !== undefined)
                     throw new CommandError(EXIT.USAGE, `--evidence is only for settle points (${SETTLE_POINTS.join(", ")}), not ${point}`);
+                if (fromGrill !== undefined && fromSettled !== undefined)
+                    throw new CommandError(EXIT.USAGE, "--from-settled cannot be given with --from-grill");
                 if (fromGrill !== undefined) {
                     if (point !== "design.grill")
                         throw new CommandError(EXIT.USAGE, `--from-grill needs --point=design.grill, not ${point}`);
@@ -817,11 +891,18 @@ export const decisionsCommand = {
                         if (f[flag] !== undefined)
                             throw new CommandError(EXIT.USAGE, `--${flag} cannot be given with --from-grill`);
                 }
+                if (fromSettled !== undefined) {
+                    if (!isSettle)
+                        throw new CommandError(EXIT.USAGE, `--from-settled needs a settle point (${SETTLE_POINTS.join(", ")}), not ${point}`);
+                    for (const flag of ["question", "chose", "reason", "evidence", "step", "goal"])
+                        if (f[flag] !== undefined)
+                            throw new CommandError(EXIT.USAGE, `--${flag} cannot be given with --from-settled`);
+                }
                 const workflow = typeof f.workflow === "string" ? f.workflow : "";
                 if (workflow !== point.split(".")[0])
                     throw new CommandError(EXIT.USAGE, `--workflow=${workflow} does not own point ${point}`);
                 const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
-                const evidence = isSettle
+                const evidence = isSettle && fromSettled === undefined
                     ? (() => {
                         if (f.evidence === undefined)
                             throw new CommandError(EXIT.USAGE, `--evidence is required for settle point ${point}`);
@@ -858,6 +939,23 @@ export const decisionsCommand = {
                         ...(g.goal === undefined ? {} : { goal: g.goal }),
                     }));
                 }
+                else if (fromSettled !== undefined) {
+                    const settled = path.resolve(ctx.cwd, fromSettled);
+                    const artifact = f.artifact !== undefined
+                        ? relArtifact(lineFlag("artifact", f.artifact))
+                        : relArtifact(path.relative(fs.realpathSync(top), fs.existsSync(settled) ? fs.realpathSync(settled) : settled));
+                    rows = settledQuestionEntries(top, artifact, readText(settled)).map((s) => ({
+                        ...base,
+                        question: s.question,
+                        chose: s.chose,
+                        reason: s.reason,
+                        evidence: s.evidence,
+                        artifact,
+                        assumed: false,
+                        ...(s.step === undefined ? {} : { step: s.step }),
+                        ...(s.goal === undefined ? {} : { goal: s.goal }),
+                    }));
+                }
                 else {
                     const row = {
                         ...base,
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 8d1b64ac1..aca4b9f18 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2514 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2517 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>277 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -281,7 +281,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>101 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_counters["counters<br/>39 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>42 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>45 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_fids["fids<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_guard["guard<br/>12 symbols · 1 files"]
@@ -391,9 +391,9 @@ flowchart LR
   n_bkit_core_engine_tools_instructions -->|22| n_bkit_core_engine_tools_instructions_sources
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
   n_bkit_core_engine_checks_before_index -->|21| n_bkit_core_engine_checks_before_repo
+  n_bkit_core_engine_commands_workflow_decisions -->|21| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_land
-  n_bkit_core_engine_commands_workflow_decisions -->|20| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_locks -->|20| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tasks -->|20| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_tests -->|20| n_bkit_core_engine_commands_workflow_tests_changed
