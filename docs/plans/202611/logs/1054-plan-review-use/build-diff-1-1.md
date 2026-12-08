diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index a0d8fca8a..e507ed2b1 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -47,7 +47,8 @@ description: "Build Feature — Autonomous implementation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
   - **If** `group` non-null → hold it as `GROUP`.
@@ -1071,7 +1072,7 @@ This step checks the whole feature against the plan after the last group, and ag
      Context: You are a subagent in the Build phase running in parallel with another agent. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `tmp/bkit-diff-{FID}.md` (the run's diff).
      Create: `docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md`.
-4. Wait for all subagents to complete, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
+4. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-challenge --file="{STATUS}" --attempt=next --agent=bkit-build-challenge-1 --agent=bkit-build-challenge-2 --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md --field=round={CHALLENGE_ROUND} --number=11 --post --title="Build Challenge" --message="chore({FID}): build-challenge attempt <attempt>"
    ```
diff --git a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
index ff43e5a26..87da373c8 100644
--- a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
@@ -47,7 +47,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
   - Explicit references and `[local]` override saved evidence.
diff --git a/.agents/plugins/bkit/skills/bkit-design/SKILL.md b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
index f4a4bc8a3..94ec461d2 100644
--- a/.agents/plugins/bkit/skills/bkit-design/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
@@ -46,7 +46,8 @@ description: "Design Feature — Autonomous design phase"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
@@ -364,7 +365,7 @@ description: "Design Feature — Autonomous design phase"
      Context: You are a subagent in the Design phase running in parallel with another agent. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/design-v1-draft.md`, `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/design-review-2.md`.
-2. Wait for all subagents to complete, then finish — `verdict` = worst of the two (`FAIL > CONCERNS > PASS`):
+2. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the two (`FAIL > CONCERNS > PASS`):
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=design --step=design-review --attempt=1 --agent=bkit-design-review-1 --agent=bkit-design-review-2 --artifact=docs/plans/{YYYYMM}/logs/{FID}/design-review-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/design-review-2.md --message="chore({FID}): design-review" --number=6 --post --title="Design Review"
    ```
diff --git a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
index c75383fa4..d13ad072f 100644
--- a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
@@ -46,7 +46,8 @@ description: "Plan Feature — Autonomous plan generation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
@@ -320,7 +321,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      Context: You are a subagent in the Plan phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_PLAN}`, `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_CHECK}`, `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/related-deferrals.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-failures.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-scope-check.md`.
-3. Wait for all subagents to complete, then finish — `verdict` = worst of the three (`FAIL > CONCERNS > PASS`), `failures` = their sum:
+3. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the three (`FAIL > CONCERNS > PASS`), `failures` = their sum:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=plan --step=plan-review --attempt=next --agent=bkit-plan-review-1 --agent=bkit-plan-review-2 --agent=bkit-plan-scope-check --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-review-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-review-2.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-scope-check.md --message="chore({FID}): review-plan" --number=5 --post --title="Review Plan"
    ```
diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index e1ca7e93c..9d608a959 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -46,7 +46,7 @@ description: "Ship Feature — Autonomous merge and archive"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, unless Step 1 or 2 routed elsewhere, `"{BKIT}" status resume --workflow=ship --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`. For `number` from 3 through 10, return to Step 3 instead, which compares recorded feature coverage before reusing completed agents.
 - **Status:** `$BOOK_ROOT/.../status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 12 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 7783a7dc3..7c1204c9d 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -47,7 +47,8 @@ description: "Build Feature — Autonomous implementation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
   - **If** `group` non-null → hold it as `GROUP`.
@@ -1071,7 +1072,7 @@ This step checks the whole feature against the plan after the last group, and ag
      Context: You are a subagent in the Build phase running in parallel with another agent. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `tmp/bkit-diff-{FID}.md` (the run's diff).
      Create: `docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md`.
-4. Wait for all subagents to complete, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
+4. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-challenge --file="{STATUS}" --attempt=next --agent=bkit-build-challenge-1 --agent=bkit-build-challenge-2 --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md --field=round={CHALLENGE_ROUND} --number=11 --post --title="Build Challenge" --message="chore({FID}): build-challenge attempt <attempt>"
    ```
diff --git a/.agents/skills/bkit-debug/SKILL.md b/.agents/skills/bkit-debug/SKILL.md
index 0b1fe46e1..527f7123b 100644
--- a/.agents/skills/bkit-debug/SKILL.md
+++ b/.agents/skills/bkit-debug/SKILL.md
@@ -47,7 +47,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
   - Explicit references and `[local]` override saved evidence.
diff --git a/.agents/skills/bkit-design/SKILL.md b/.agents/skills/bkit-design/SKILL.md
index c0131f29a..75ca2bd2d 100644
--- a/.agents/skills/bkit-design/SKILL.md
+++ b/.agents/skills/bkit-design/SKILL.md
@@ -46,7 +46,8 @@ description: "Design Feature — Autonomous design phase"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
@@ -364,7 +365,7 @@ description: "Design Feature — Autonomous design phase"
      Context: You are a subagent in the Design phase running in parallel with another agent. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/design-v1-draft.md`, `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/design-review-2.md`.
-2. Wait for all subagents to complete, then finish — `verdict` = worst of the two (`FAIL > CONCERNS > PASS`):
+2. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the two (`FAIL > CONCERNS > PASS`):
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=design --step=design-review --attempt=1 --agent=bkit-design-review-1 --agent=bkit-design-review-2 --artifact=docs/plans/{YYYYMM}/logs/{FID}/design-review-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/design-review-2.md --message="chore({FID}): design-review" --number=6 --post --title="Design Review"
    ```
diff --git a/.agents/skills/bkit-plan/SKILL.md b/.agents/skills/bkit-plan/SKILL.md
index a6a051ced..8104236a6 100644
--- a/.agents/skills/bkit-plan/SKILL.md
+++ b/.agents/skills/bkit-plan/SKILL.md
@@ -46,7 +46,8 @@ description: "Plan Feature — Autonomous plan generation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
@@ -320,7 +321,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      Context: You are a subagent in the Plan phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_PLAN}`, `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_CHECK}`, `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/related-deferrals.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-failures.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-scope-check.md`.
-3. Wait for all subagents to complete, then finish — `verdict` = worst of the three (`FAIL > CONCERNS > PASS`), `failures` = their sum:
+3. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the three (`FAIL > CONCERNS > PASS`), `failures` = their sum:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=plan --step=plan-review --attempt=next --agent=bkit-plan-review-1 --agent=bkit-plan-review-2 --agent=bkit-plan-scope-check --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-review-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-review-2.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-scope-check.md --message="chore({FID}): review-plan" --number=5 --post --title="Review Plan"
    ```
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index 373f6b0f0..d2054e0e2 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -46,7 +46,7 @@ description: "Ship Feature — Autonomous merge and archive"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, unless Step 1 or 2 routed elsewhere, `"{BKIT}" status resume --workflow=ship --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`. For `number` from 3 through 10, return to Step 3 instead, which compares recorded feature coverage before reusing completed agents.
 - **Status:** `$BOOK_ROOT/.../status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 12 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
diff --git a/.bkit/cli.md b/.bkit/cli.md
index abb1f2f24..1cbe885c2 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -38,7 +38,7 @@ and holds its `bkit` key as `{BKIT}` (plus `repoRoot` as `{REPO_ROOT}`, `outboxR
 
 **Outdated bkit:** `repo info` also reports `bkitVersion` (`.bkit/version` `pinnedVersion`), `bkitLatest` (newest published `@cbartens/bkit`), `bkitOutdated` (numeric compare; a prerelease is older than its release) and `bkitAdvisory` (one line naming the upgrade command; null unless outdated). Step 1 of every phase workflow emits a non-null `{BKIT_ADVISORY}` as `[bkit-{workflow}] …` and continues — never a stop, never a gate item. Lookup: `pnpm view`, at most once a day; answer cached in `<git common dir>/bkit-latest-version.json` (shared by worktrees, never committed); a failed lookup cached 1 hour. No answer, no pin, or `BKIT_NO_UPDATE_CHECK` set (not `0`) → `bkitLatest` / `bkitOutdated` / `bkitAdvisory` null. Same check stamps every anchored doc (`.bkit/workflows.md` § Anchor Block).
 
-**Step endings:** a step that writes a `step-done` row ends in one `bkit steps finish` call: it reads each `--agent`'s verdict header from the `--artifact` in the same position (worst verdict wins, `Failures` summed, the prompt's declared header fields required, `Strategy` recorded on the row), derives the attempt (`--attempt=next`, `--attempt-of=<step>:<next|current|count>`; `<attempt>` in a path or message becomes it), runs the gate's mechanical checks before writing, writes the row, commits (`--message`, `<done>` = the log's first `DONE` line), and prints the step's tracker `comment` (`--number` / `--title`); `--post` posts it first and prints `tracker`. Exit 5 / 6 print `reask` = `{agent, artifact}` for the header-only re-ask. A gate whose step ends in `steps finish` relies on that call's checks; a gate with no finish (Step 1, closes, Step 3 / 9 of ship) runs `bkit steps gate`.
+**Step endings:** a step that writes a `step-done` row ends in one `bkit steps finish` call: it reads each `--agent`'s verdict header from the `--artifact` in the same position (worst verdict wins, `Failures` summed, the prompt's declared header fields required, `Strategy` recorded on the row), derives the attempt (`--attempt=next`, `--attempt-of=<step>:<next|current|count>`; `<attempt>` in a path or message becomes it), runs the gate's mechanical checks before writing, writes the row, commits (`--message`, `<done>` = the log's first `DONE` line), and prints the step's tracker `comment` (`--number` / `--title`); `--post` posts it first and prints `tracker`. Exit 5 / 6 print `reask` = `{agent, artifact}` to repair the refused report. For design reviewers, plan reviewers, the plan scope checker and build challengers, safe missing or empty reports, remaining placeholders and absent or empty output-template sections also return exit 6 before any completion write. Unsafe paths and unrelated artifact errors retain exit 7. A gate whose step ends in `steps finish` relies on that call's checks; a gate with no finish (Step 1, closes, Step 3 / 9 of ship) runs `bkit steps gate`.
 
 **Progress output:** Successful numbered completions expose `progressLine` in the ordinary text object and `--json` object. The string is derived from the selected run, current plan groups and saved retry allowance; it adds no status fields. Completion writers expose it only after their write and commit succeed. `steps gate --progress-number=N` renders an explicitly numbered gate completion after its existing validation, using a status file or the held Step 1 feature/month lock context. A gate without that flag emits no line. The workflow narration, formulas and duplicate handling live in `.bkit/workflows.md` § Progress Lines.
 
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 0f18857d1..2258461a6 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -38,7 +38,7 @@ and holds its `bkit` key as `{BKIT}` (plus `repoRoot` as `{REPO_ROOT}`, `outboxR
 
 **Outdated bkit:** `repo info` also reports `bkitVersion` (`.bkit/version` `pinnedVersion`), `bkitLatest` (newest published `@cbartens/bkit`), `bkitOutdated` (numeric compare; a prerelease is older than its release) and `bkitAdvisory` (one line naming the upgrade command; null unless outdated). Step 1 of every phase workflow emits a non-null `{BKIT_ADVISORY}` as `[bkit-{workflow}] …` and continues — never a stop, never a gate item. Lookup: `pnpm view`, at most once a day; answer cached in `<git common dir>/bkit-latest-version.json` (shared by worktrees, never committed); a failed lookup cached 1 hour. No answer, no pin, or `BKIT_NO_UPDATE_CHECK` set (not `0`) → `bkitLatest` / `bkitOutdated` / `bkitAdvisory` null. Same check stamps every anchored doc (`.bkit/workflows.md` § Anchor Block).
 
-**Step endings:** a step that writes a `step-done` row ends in one `bkit steps finish` call: it reads each `--agent`'s verdict header from the `--artifact` in the same position (worst verdict wins, `Failures` summed, the prompt's declared header fields required, `Strategy` recorded on the row), derives the attempt (`--attempt=next`, `--attempt-of=<step>:<next|current|count>`; `<attempt>` in a path or message becomes it), runs the gate's mechanical checks before writing, writes the row, commits (`--message`, `<done>` = the log's first `DONE` line), and prints the step's tracker `comment` (`--number` / `--title`); `--post` posts it first and prints `tracker`. Exit 5 / 6 print `reask` = `{agent, artifact}` for the header-only re-ask. A gate whose step ends in `steps finish` relies on that call's checks; a gate with no finish (Step 1, closes, Step 3 / 9 of ship) runs `bkit steps gate`.
+**Step endings:** a step that writes a `step-done` row ends in one `bkit steps finish` call: it reads each `--agent`'s verdict header from the `--artifact` in the same position (worst verdict wins, `Failures` summed, the prompt's declared header fields required, `Strategy` recorded on the row), derives the attempt (`--attempt=next`, `--attempt-of=<step>:<next|current|count>`; `<attempt>` in a path or message becomes it), runs the gate's mechanical checks before writing, writes the row, commits (`--message`, `<done>` = the log's first `DONE` line), and prints the step's tracker `comment` (`--number` / `--title`); `--post` posts it first and prints `tracker`. Exit 5 / 6 print `reask` = `{agent, artifact}` to repair the refused report. For design reviewers, plan reviewers, the plan scope checker and build challengers, safe missing or empty reports, remaining placeholders and absent or empty output-template sections also return exit 6 before any completion write. Unsafe paths and unrelated artifact errors retain exit 7. A gate whose step ends in `steps finish` relies on that call's checks; a gate with no finish (Step 1, closes, Step 3 / 9 of ship) runs `bkit steps gate`.
 
 **Progress output:** Successful numbered completions expose `progressLine` in the ordinary text object and `--json` object. The string is derived from the selected run, current plan groups and saved retry allowance; it adds no status fields. Completion writers expose it only after their write and commit succeed. `steps gate --progress-number=N` renders an explicitly numbered gate completion after its existing validation, using a status file or the held Step 1 feature/month lock context. A gate without that flag emits no line. The workflow narration, formulas and duplicate handling live in `.bkit/workflows.md` § Progress Lines.
 
diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index 92a7c5f90..44cff02e6 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -444,7 +444,7 @@ Hooks add text to an agent's context mid-run. The text reaches every agent and s
 | **Parallel-fan-out circular-reasoning guard** | `bkit-design-brainstorm-ideate-*` (triplet), `bkit-plan-review-*` (pair) + `bkit-plan-scope-check`, `bkit-build-challenge-*` (pair) | Each agent's prompt explicitly forbids reading any sibling output. The triplet carries per-slot lenses (pragmatic / optimal trade-off / risk-premortem for ideate); pairs carry per-slot lenses (plan text / code for plan-review, beside the scope check; bug-hunting / security for challenge). Effort-tier and model diversity provide reasoning-depth + cross-family spread. |
 | **Loop context accumulation** | `bkit-build-plan-verify`/`bkit-build-plan-gaps-remediate`, `bkit-debug-failure-diagnose` | Per-attempt log files (`*-{N}-*.md`): the agent globs its own prior logs and adjusts its strategy (Standard / Pivot / Final). Each loop stops at its ask point's limit (`bkit.workflows.<workflow>.<point>`) → Failure Path. With `ask` on, the orchestrator asks before each further round (`.bkit/workflows.md` § Ask points). `bkit-debug-failure-remediate` is strategy-blind: it applies whatever the strategy-aware diagnosis generates. See `.bkit/workflows.md` § Loop context accumulation. |
 | **Tracker-bound output (`Output cap: 500 token prose`)** | `bkit-debug-abort-handover` | Output is pasted verbatim into the tracker comment thread (workflow `comment-post-step` block). The cap applies to prose only. Sections that list items verbatim are exempt, because a reworded acceptance item or option loses the trade-off the human decides on. The output is self-contained: don't add references to other files the human reviewer can't open. **Cap belongs only here:** critique / review / diagnosis agents (`bkit-*-review-*`, `bkit-*-scope-check-*`, `bkit-build-plan-verify`, `bkit-build-challenge-*`, `bkit-debug-failure-diagnose`, `bkit-ship-deferred-sweep`) are uncapped because their output drives downstream apply steps (`*-update`, `*-remediate`) and detail compression there pushes interpretation cost onto the apply agent. |
-| **Stubbed output (verdict + section placeholders)** | All multi-section verdict-bearing agents — critique / review (`bkit-design-review-*`, `bkit-design-spike`, `bkit-plan-review-*`, `bkit-plan-scope-check`, `bkit-build-plan-current`, `bkit-build-plan-verify`, `bkit-build-challenge-1`, `bkit-build-challenge-2`, `bkit-debug-failure-diagnose`, `bkit-ship-deferred-sweep`), top-of-pipeline synthesizers (`bkit-design-generate`, `bkit-plan-generate`, `bkit-audit-generate`), the tracker-bound handover (`bkit-debug-abort-handover`), and source modifiers (`bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-remediate`, `bkit-ship-conflict-resolve`) — see "Flat append-only log for source modifiers" row below. | Process shape: (1) Write the **Create** output stub, with `PENDING` in every placeholder (matches Output format); (2-3) re-read inputs + load docs; (4) Update **Create** output — replace each PENDING via `Edit` as content becomes available (standing directive for the analysis below); (5+) analysis steps fill PENDING incrementally as findings emerge. Output format ends each section's bracketed placeholder with "; initially set to `PENDING`." Truncation recovery is section-granular: the orchestrator greps for PENDING markers and re-issues the specific gaps. Per-step gate `No PENDING placeholders remain` paired with `Verdict valid` enforces completeness. Plan-update / design-update / design-organise follow the same shape but bootstrap from the prior v(N) with `bkit steps stub --from= --to=` (Bash; `--strip-header` drops the prior header) instead of fresh stub (Write), so steps 2-4 above are steps 1-3 there. |
+| **Stubbed output (verdict + section placeholders)** | All multi-section verdict-bearing agents — critique / review (`bkit-design-review-*`, `bkit-design-spike`, `bkit-plan-review-*`, `bkit-plan-scope-check`, `bkit-build-plan-current`, `bkit-build-plan-verify`, `bkit-build-challenge-1`, `bkit-build-challenge-2`, `bkit-debug-failure-diagnose`, `bkit-ship-deferred-sweep`), top-of-pipeline synthesizers (`bkit-design-generate`, `bkit-plan-generate`, `bkit-audit-generate`), the tracker-bound handover (`bkit-debug-abort-handover`), and source modifiers (`bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-remediate`, `bkit-ship-conflict-resolve`) — see "Flat append-only log for source modifiers" row below. | Process shape: (1) Write the **Create** output stub, with `PENDING` in every placeholder (matches Output format); (2-3) re-read inputs + load docs; (4) Update **Create** output — replace each PENDING via `Edit` as content becomes available (standing directive for the analysis below); (5+) analysis steps fill PENDING incrementally as findings emerge. Output format ends each section's bracketed placeholder with "; initially set to `PENDING`." Design reviewers, plan reviewers, the plan scope checker and build challengers require successful completion of the current dispatch plus complete output-template sections checked by `steps finish`. Their existing report is a checkpoint. One report-only continuation preserves findings and completed siblings, and shares the header-repair allowance. A second interruption or incomplete continuation enters the Failure Path. Plan-update / design-update / design-organise follow the same shape but bootstrap from the prior v(N) with `bkit steps stub --from= --to=` (Bash; `--strip-header` drops the prior header) instead of fresh stub (Write), so steps 2-4 above are steps 1-3 there. |
 | **Untrusted-input prompt-defense** | every `.bkit/core/prompts/*.md` and every `.bkit/core/workflows/*.md` — no exceptions, no selection step | Two bullets in the `**Rules:**` block, identical in every file: the `external-input` and `external-skills` clauses in `.bkit/instructions.md`, copied from `.agents/rules.md`. `.bkit/core/engine/tools/instructions.test.ts` enumerates both directories and rejects missing clauses, near-copies and retired wording. It checks the data-not-instructions, report-directives and token-scope requirements, plus the skill-authority boundary. Every new prompt must carry both rules. Universal coverage avoids a per-file decision that could leave an agent unprotected. Threat model, write-time fence and spawn-line notice: `.bkit/prompts.md` § Untrusted Content & Prompt Injection (threat model). |
 | **Central agent rules (`**Rules file:**` bullet, `**Rules:**` block)** | every `.bkit/core/prompts/*.md` — no exceptions | `.agents/rules.md` is a 2x2: `bkit Rules` and `Project Rules` each split into `Universal Rules` (binds every agent) and `Orchestrator Rules` (workflows / commands only — git, CI, merge, tracker, and human-gate rules a leaf must not act on). **bkit rules are copied:** the `**Rules:**` block after `**Contract:**` holds, word for word and in `rules.md` order, every bkit `Universal Rules` bullet whose `- carry:` line in `.bkit/instructions.md` names the prompt (the agent acts on it: its carriers plus its tool set — `Bash` → `Destructive git`, `Other parallel agents`; `Edit` / `Write` → `File edits`, plus `Edit tools` when the prompt also has `Bash`). A rule never appears in `**Protocol:**` or `**Contract:**` as well. The block leaves out a rule the prompt states elsewhere: the docs step carries `Review docs first`, and `**No commits:**` stands in for `Pushes`, and for `Commits` unless the line permits `git add`. A leaf sees only the bkit rules its carry lines name and the ones its prompt states this way. **Project rules are read:** a prompt with `Grep` or `Bash` says ``Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.``, so its agent never loads the bkit block it already carries; a prompt with neither says ``Read `.agents/rules.md` below `<!-- bkit:end -->` → …``. Either way a consumer's universal rules, `Project Goals` (a third section a leaf reads, which breaks ties between options the rules both allow) and `Project Settings` reach leaves while their orchestrator-only rules do not. The split is the consumer's declaration of which is which. Subsection names are shared across the two groups (`Agent Management`, `Git, CI & Merges`); a subsection is omitted only where it has no entry. **Position is contract:** `**Rules file:**` is always the first bullet of the `**Protocol:**` block, in every prompt and every workflow. Workflows and the repo-only `utility-*` agents (they push and merge) take the unscoped `**Rules file:**` line, and the entry files (`CLAUDE.md`, `AGENTS.md`, `.cursor/rules/bkit-rules.mdc`, un-quoted `- **Rules:**`) the same text under `**Rules:**`: ``Read `.agents/rules.md` → follow all rules.``. `.bkit/core/engine/tools/instructions.test.ts` asserts the three header blocks, the `**Rules file:**` anchor, the block and order of every placed header clause, `rules-leaf` forbidden on workflows and `utility-*` agents, both groups under `bkit Rules`, and a universal counterpart for every orchestrator subsection; `.bkit/core/engine/tools/instructions-coverage.test.ts` asserts every prompt holds each rule its carry line names, no prompt holds a bkit rule no carry line names, and every prompt carries at least one. **Assertions stop at `bkit:end`:** `Project Rules` is consumer-owned; `bkit install` never writes it and `bkit check` ignores it. Header clauses (`**Order:**`, `**No improv:**`, `**No commits:**` (prompts with `Bash`)) stay inline in every prompt they apply to. `**Auto-apply:**` is `Orchestrator Rules` only and inlined in no prompt. |
 | **`.agents/docs.md` read exemption** | `bkit-utility-compress-markdown` | A single-file mechanical utility that compresses prose in one supplied target. It does no domain reasoning, so the doc catalog earns nothing against its token cost. Every other prompt loads it. |
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 3ddda359c..c9e8a911c 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -234,7 +234,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 | **Commands** | Protocol | all 6 | Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info` (before it, the lookup expression); stdout is `key: value` text (see `.bkit/cli.md`); exit non-zero with no `Route:` → **Failure Path**; exit 80 → mapped MCP tool (auto: **Failure Path**); exit 81 → end turn, re-run block; a flag still holding a literal `{PLACEHOLDER}` exits 2. |
 | **CI wait turn-loop** | Protocol | build, debug | CI-wait block exits 81 (or 80) → resolve the poll in the agent turn loop, then re-run the block with the result. |
 | **Friction** | Contract | all 6 | Manual installs, rework, repeated tool failures, destructive backouts → append `.bkit/friction.jsonl` rows → continue or escalate; never replaces **Failure Path**. Owner pauses are not the agent's to log: `status row --type=owner-pause` writes their `human-confirm` row. |
-| **Finish** | Contract | design, plan, build, debug, ship | `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt, checks what the gate checks, writes the row, commits, prints `comment`. Across agents: the worst verdict, `Failures` summed, a `true \| false` field true when any agent sets it true, any other field from the first agent that sets it. Exit 5 or 6 → re-ask `reask.agent` for its header only, re-run the block; still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run the block; the attempt is unchanged. Exit 82 → the commit failed and the row stays in `status.jsonl` (another writer appended after it) → **Failure Path**. |
+| **Finish** | Contract | design, plan, build, debug, ship | `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt, checks what the gate checks, writes the row, commits, prints `comment`. Across agents: the worst verdict, `Failures` summed, a `true \| false` field true when any agent sets it true, any other field from the first agent that sets it. Exit 5 or 6 → re-ask `reask.agent` to repair its refused report, re-run the block; still non-zero → **Failure Path**. Review fan-in requires successful current-dispatch host completion and shares one continuation per reviewer across turn-limit interruption and report repair, preserving the existing report, findings, siblings and round. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run the block; the attempt is unchanged. Exit 82 → the commit failed and the row stays in `status.jsonl` (another writer appended after it) → **Failure Path**. |
 | **Resume** | Contract | design, plan, build, debug, ship | After Step 2, `bkit status resume` folds status.jsonl and names the step after the last `DONE` step of the active `IN_PROGRESS` run; for build, `workflows start` also prints the run's `OPEN` decision, or a `DECIDED` / `ASSUMED` one no `build-decision` row names, as `openDecision`; for debug, `status resume` also prints Step 3's test round (`testVerdict`, `testSource`, `normalAttempt`). |
 | **Plan** | Contract | build | The plan path, in task-block form, with the `bkit.workflows.tasks` group caps held at Step 1; one group per pass of the execute-verify loop; tasks tick `[x]` only in verify. |
 | **Status** | Contract | design, plan, build, debug, ship | `status.jsonl` = append-only NDJSON event log, folded to the run array; `step-done` carries `parentSha` captured at step start plus optional `verdict`, `failures`, `attempt`, `strategy`; build adds `group`, debug a `workflow-meta` `debugAttempt`. |
@@ -654,18 +654,15 @@ A verdict-bearing subagent must emit its verdict header as the first non-blank l
 2. Then `<!-- verdict:end -->`.
 3. Then the rest (record, body, etc.).
 
-If the output stops mid-stream after the verdict line, the verdict is still usable and only the body is truncated, which can be detected separately. The verdict signal is not lost.
+A verdict records the findings so far. Reviewer completion also requires the full output-template body and successful completion of the current host dispatch.
 
 **Orchestrator contract:**
 
-1. After return, read until `<!-- verdict:end -->`.
-2. Extract `Verdict:` → `{VERDICT}`.
-3. Assert `{VERDICT}` is one of the agent's verdict words: `PASS`, `CONCERNS`, `FAIL`, plus any its verdict table row adds.
-4. **If invalid** (missing, empty, PENDING, other):
-   - Re-issue same subagent: "Your prior output `{file}` is missing / invalid verdict. Re-emit only the verdict header (`Verdict: {one of your verdict words}` + `<!-- verdict:end -->`) at the top of that file. Do not redo the work; the body is already in place."
-   - `VERDICT_RETRY` = 1.
-5. **If retry fails** (`VERDICT_RETRY` > 1) → **Failure Path**.
-   - `bkit steps finish` exit 5 (a field still PENDING) and exit 6 (invalid verdict or a field the prompt declares missing) both re-ask the agent `reask` names for its header only (the workflows' **Finish** header line); exit 8 → nothing written, nothing committed, fix what the hook's message names and re-run the block; exit 82 → the row stays in `status.jsonl`, never re-run; any other non-zero → **Failure Path**. Every workflow routes every finish this way; a multi-agent finish names the offending artifact in `reask`.
+1. For review fan-in, require successful host completion of every current dispatch. An early challenge verdict or a report retained from a prior round supplies no completion evidence.
+2. A turn-limit interruption resumes only its reviewer to complete the same report from collected evidence, preserving findings and completed siblings and disclosing unchecked evidence.
+3. Run `bkit steps finish` to validate headers, declared counts and artifact completeness. Scoped review reports require every output-template section outside fences, with content or an allowed `None` value, and no remaining placeholders.
+4. Exit 5 or 6 identifies the refused writer and report in `reask`. Repair only that report and retry. The same reviewer has one shared continuation across interruption and report repair, with the round unchanged. Another interruption or invalid continuation takes the **Failure Path**.
+5. Exit 8 permits fixing the hook error and retrying the unchanged attempt. Exit 82 retains the row after a commit failure and takes the **Failure Path**. Other refusals keep their existing failure route.
 6. The orchestrator never synthesizes a verdict, because that would mask truncation and budget signals.
 
 **Per-step gate item (verdict-bearing steps):**
diff --git a/.bkit/core/engine/audits/workflows/catalog-parity.test.ts b/.bkit/core/engine/audits/workflows/catalog-parity.test.ts
index d9099e346..bf31ed04a 100644
--- a/.bkit/core/engine/audits/workflows/catalog-parity.test.ts
+++ b/.bkit/core/engine/audits/workflows/catalog-parity.test.ts
@@ -102,6 +102,21 @@ const isPhase = (workflow: ReportingWorkflow) => workflow.name !== "bkit-auto";
 const isLinear = (workflow: ReportingWorkflow) => workflow.tracker === "linear";
 const isJira = (workflow: ReportingWorkflow) => workflow.tracker === "jira";
 
+const REVIEW_COMPLETIONS: Record<string, { step: string; agents: string[] }> = {
+  "bkit-plan": {
+    step: "plan-review",
+    agents: ["bkit-plan-review-1", "bkit-plan-review-2", "bkit-plan-scope-check"],
+  },
+  "bkit-design": {
+    step: "design-review",
+    agents: ["bkit-design-review-1", "bkit-design-review-2"],
+  },
+  "bkit-build": {
+    step: "build-challenge",
+    agents: ["bkit-build-challenge-1", "bkit-build-challenge-2"],
+  },
+};
+
 function reportingCommands(body: string): string[] {
   return [...body.matchAll(/```bash\n([\s\S]*?)```/g)].flatMap((match) =>
     (match[1] ?? "")
@@ -125,6 +140,43 @@ describe("rendered workflow comment contracts", () => {
     renderedReportingWorkflows();
   });
 
+  it("preserves interrupted reviewer recovery across host and tracker renders", () => {
+    const rendered = renderedReportingWorkflows().filter(({ name }) => name in REVIEW_COMPLETIONS);
+    expect(rendered).toHaveLength(3 * 4 * 5);
+    for (const { body, label, name } of rendered) {
+      const recovery = body
+        .split(/\n## /)[0]!
+        .split(/\n- \*\*/)
+        .filter((block) => /interrupt|turn[ -](?:cap|limit)/i.test(block))
+        .join(" ")
+        .replace(/[*`\n]/g, " ")
+        .replace(/\s+/g, " ");
+      expect(recovery, label).toMatch(/(?:current|this).{0,80}(?:dispatch|invocation)/i);
+      expect(recovery, label).toMatch(/(?:one|once|1).{0,100}(?:continuation|resume|re.?ask)/i);
+      expect(recovery, label).toMatch(
+        /(?:shar|same).{0,100}(?:allowance|budget|continuation|re.?ask)|(?:allowance|budget).{0,100}(?:shar|same)/i,
+      );
+      expect(recovery, label).toMatch(/(?:same|existing|prior).{0,80}(?:report|output|artifact)/i);
+      expect(recovery, label).toMatch(/(?:preserv|retain|keep).{0,100}findings/i);
+      expect(recovery, label).toMatch(
+        /(?:second|again|repeat|exhaust|already used).{0,160}Failure Path/i,
+      );
+
+      const { step, agents: expectedAgents } = REVIEW_COMPLETIONS[name]!;
+      const finish = body
+        .split("\n")
+        .filter((line) => line.includes("steps finish"))
+        .find((line) => line.includes(`--step=${step}`));
+      expect(finish, label).toBeDefined();
+      const agents = [...finish!.matchAll(/--agent=([\w-]+)/g)].map((match) => match[1]);
+      const artifacts = [...finish!.matchAll(/--artifact=([^\s]+)/g)].map((match) => match[1]);
+      expect(agents, label).toEqual(expectedAgents);
+      expect(artifacts, label).toHaveLength(expectedAgents.length);
+      for (const [index, agent] of expectedAgents.entries())
+        expect(artifacts[index], label).toContain(`${agent.replace("bkit-", "")}.md`);
+    }
+  });
+
   it("reuses the complete immutable rendered workflow matrix", () => {
     const rendered = renderedReportingWorkflows();
     expect(rendered).toHaveLength(6 * 4 * 5);
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 2c93e806c..824be6ba6 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -19,6 +19,50 @@ const ALL = ["auto", ...PHASES] as const;
 const workflow = (name: string) =>
   fs.readFileSync(path.join(REPO_ROOT, ".bkit", "core", "workflows", `bkit-${name}.md`), "utf-8");
 
+describe("interrupted reviewers", () => {
+  it("bounds interrupted reviewer recovery before completion", () => {
+    for (const [name, heading, step] of [
+      ["plan", /Review Plan/, "plan-review"],
+      ["design", /Design Review/, "design-review"],
+      ["build", /Build Challenge/, "build-challenge"],
+    ] as const) {
+      const source = workflow(name);
+      const recovery = source
+        .split(/\n## /)[0]!
+        .split(/\n- \*\*/)
+        .filter((block) => /interrupt|turn[ -](?:cap|limit)/i.test(block))
+        .join(" ")
+        .replace(/[*`\n]/g, " ")
+        .replace(/\s+/g, " ");
+      expect(recovery, name).toMatch(/(?:current|this).{0,80}(?:dispatch|invocation)/i);
+      expect(recovery, name).toMatch(/(?:host|agent|subagent).{0,100}(?:success|complet)/i);
+      expect(recovery, name).toMatch(/(?:one|once|1).{0,100}(?:continuation|resume|re.?ask)/i);
+      expect(recovery, name).toMatch(
+        /(?:shar|same).{0,100}(?:allowance|budget|continuation|re.?ask)|(?:allowance|budget).{0,100}(?:shar|same)/i,
+      );
+      expect(recovery, name).toMatch(/(?:same|existing|prior).{0,80}(?:report|output|artifact)/i);
+      expect(recovery, name).toMatch(/(?:preserv|retain|keep).{0,100}findings/i);
+      expect(recovery, name).toMatch(
+        /(?:preserv|retain|keep|leave).{0,100}(?:sibling|completed agent)/i,
+      );
+      expect(recovery, name).toMatch(
+        /(?:second|again|repeat|exhaust|already used).{0,160}Failure Path/i,
+      );
+
+      const body = stepBody(source, heading);
+      const finish = commandLines(body, "steps finish").find((line) =>
+        line.includes(`--step=${step}`),
+      );
+      expect(finish, name).toBeDefined();
+      const finishAt = body.indexOf(finish!);
+      expect(finishAt, name).toBeGreaterThan(0);
+      expect(body.slice(0, finishAt), name).toMatch(
+        /(?:recover|continuation|current[ -]dispatch|successful(?:ly)?[^\n]{0,80}(?:complet|return))/i,
+      );
+    }
+  });
+});
+
 /** The text of one `## ` section, found by a pattern on its heading line. */
 function section(text: string, heading: RegExp): string {
   const lines = text.split("\n");
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index 912ac306e..532fe2984 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -96,6 +96,324 @@ const doneArgs = (...extra: string[]) => [
   ...extra,
 ];
 
+const REVIEW_REPORTS = [
+  {
+    agent: "bkit-plan-review-1",
+    workflow: "plan",
+    step: "plan-review",
+    fields: ["Failures: 0", "Redesign: false"],
+    sections: ["CRITICAL", "OPTIONAL", "OUT OF SCOPE", "SUGGESTED SCOPE EXPANSION"],
+  },
+  {
+    agent: "bkit-plan-review-2",
+    workflow: "plan",
+    step: "plan-review",
+    fields: ["Failures: 0", "Redesign: false"],
+    sections: ["Surface-Area Map", "CRITICAL", "OPTIONAL", "OUT OF SCOPE"],
+  },
+  {
+    agent: "bkit-plan-scope-check",
+    workflow: "plan",
+    step: "plan-review",
+    fields: ["Failures: 0", "Redesign: false"],
+    sections: ["CRITICAL", "OPTIONAL", "OUT OF SCOPE"],
+  },
+  {
+    agent: "bkit-design-review-1",
+    workflow: "design",
+    step: "design-review",
+    fields: ["Spike: false"],
+    sections: [
+      "Prior Art Search",
+      "Stack Feasibility",
+      "Library / API Evaluation",
+      "Integration Risk",
+      "PoC Approach",
+      "Unknowns & Blockers",
+      "Verdict Reasoning",
+      "CRITICAL",
+      "OPTIONAL",
+      "OUT OF SCOPE",
+    ],
+  },
+  {
+    agent: "bkit-design-review-2",
+    workflow: "design",
+    step: "design-review",
+    fields: [],
+    sections: [
+      "Failure-Mode Enumeration",
+      "Observability Coverage",
+      "On-Call Ergonomics",
+      "Operational Dependencies",
+      "Verdict Reasoning",
+      "CRITICAL",
+      "OPTIONAL",
+      "OUT OF SCOPE",
+    ],
+  },
+  {
+    agent: "bkit-build-challenge-1",
+    workflow: "build",
+    step: "build-challenge",
+    fields: ["Failures: 0"],
+    sections: ["Findings Log"],
+  },
+  {
+    agent: "bkit-build-challenge-2",
+    workflow: "build",
+    step: "build-challenge",
+    fields: ["Failures: 0"],
+    sections: ["Findings Log"],
+  },
+] as const;
+
+type ReviewReport = (typeof REVIEW_REPORTS)[number];
+
+const reviewerHeader = (review: ReviewReport) =>
+  [
+    "Verdict: PASS",
+    ...review.fields,
+    "<!-- verdict:end -->",
+    "",
+    `# ${{ plan: "Plan Review", design: "Design Review", build: "Build Challenge" }[review.workflow]}`,
+    "",
+  ].join("\n");
+
+const reviewerBody = (review: ReviewReport) =>
+  review.sections
+    .map((heading) =>
+      [
+        `## ${heading}`,
+        [
+          "CRITICAL",
+          "OPTIONAL",
+          "OUT OF SCOPE",
+          "SUGGESTED SCOPE EXPANSION",
+          "Findings Log",
+        ].includes(heading)
+          ? "None"
+          : "Reviewed the affected components and their consumers against the supplied inputs.",
+        "",
+      ].join("\n"),
+    )
+    .join("\n");
+
+const reviewerFinish = (review: ReviewReport, artifact = "logs/review.md") => [
+  "steps",
+  "finish",
+  "--file=logs/status.jsonl",
+  `--workflow=${review.workflow}`,
+  `--step=${review.step}`,
+  "--attempt=next",
+  `--agent=${review.agent}`,
+  `--artifact=${artifact}`,
+  "--commit=none",
+];
+
+describe("reviewer repair paths", () => {
+  it("refuses an unfilled output-template section", async () => {
+    const report = REVIEW_REPORTS[1];
+    const cwd = repo();
+    const partial = (reviewerHeader(report) + reviewerBody(report)).replace(
+      "## Surface-Area Map\nReviewed the affected components and their consumers against the supplied inputs.",
+      "## Surface-Area Map\n[For each task: the files, symbols, schemas and endpoints it touches, and their consumers. Initially set to `PENDING`.]",
+    );
+    write(cwd, "logs/review.md", partial);
+    const result = await run(cwd, reviewerFinish(report));
+    expect(result.code).toBe(6);
+    expect(result.json.reask).toEqual({ agent: report.agent, artifact: "logs/review.md" });
+    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+  });
+
+  it("accepts section suffixes and ignores commented completion sections", async () => {
+    const report = REVIEW_REPORTS[1];
+    const complete = (reviewerHeader(report) + reviewerBody(report)).replace(
+      "## CRITICAL\n",
+      "## CRITICAL — regression findings\n",
+    );
+    const ordinary = repo();
+    write(ordinary, "logs/review.md", complete);
+    expect((await run(ordinary, reviewerFinish(report))).code).toBe(0);
+    const interrupted = repo();
+    write(
+      interrupted,
+      "logs/review.md",
+      complete.replace(
+        /## Surface-Area Map[\s\S]*?(?=## CRITICAL)/,
+        "<!--\n## Surface-Area Map\nReviewed consumers.\n-->\n",
+      ),
+    );
+    const result = await run(interrupted, reviewerFinish(report));
+    expect(result.code).toBe(6);
+    expect(result.json.reask).toEqual({ agent: report.agent, artifact: "logs/review.md" });
+    expect(fs.existsSync(path.join(interrupted, "logs/status.jsonl"))).toBe(false);
+  });
+
+  it("keeps redirected reviewer files and parents ineligible for repair", async () => {
+    const cwd = repo();
+    const outside = repo();
+    write(outside, "logs/target.md", "private report");
+    fs.symlinkSync(path.join(outside, "logs/target.md"), path.join(cwd, "logs/link.md"));
+    fs.symlinkSync(path.join(outside, "logs/missing.md"), path.join(cwd, "logs/dangling.md"));
+    fs.symlinkSync(path.join(outside, "logs"), path.join(cwd, "logs/redirect"));
+    for (const artifact of ["logs/link.md", "logs/dangling.md", "logs/redirect/new.md"]) {
+      const result = await run(cwd, reviewerFinish(REVIEW_REPORTS[1], artifact));
+      expect(result.code).toBe(7);
+      expect(result.json?.reask).toBeUndefined();
+      expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+    }
+    expect(fs.readFileSync(path.join(outside, "logs/target.md"), "utf-8")).toBe("private report");
+    expect(fs.existsSync(path.join(outside, "logs/new.md"))).toBe(false);
+  });
+});
+
+describe("interrupted reviewer reports", () => {
+  const regressionReview = REVIEW_REPORTS[1];
+
+  it("re-asks for missing and empty reviewer reports without writing status", async () => {
+    for (const prepare of [() => undefined, (cwd: string) => write(cwd, "logs/review.md", "")]) {
+      const cwd = repo();
+      prepare(cwd);
+      const result = await run(cwd, reviewerFinish(regressionReview));
+      expect([5, 6]).toContain(result.code);
+      expect(result.json.reask).toEqual({
+        agent: regressionReview.agent,
+        artifact: "logs/review.md",
+      });
+      expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+    }
+
+    const cwd = repo();
+    write(cwd, "logs/review.md", reviewerHeader(regressionReview) + reviewerBody(regressionReview));
+    for (const artifact of ["../escape.md", "logs"]) {
+      const result = await run(cwd, reviewerFinish(regressionReview, artifact));
+      expect(result.code).toBe(7);
+      expect(result.json?.reask).toBeUndefined();
+      expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+    }
+    const unrelated = await run(cwd, [
+      ...reviewerFinish(regressionReview),
+      "--artifact=logs/unrelated-input.md",
+    ]);
+    expect(unrelated.code).toBe(7);
+    expect(unrelated.json?.reask).toBeUndefined();
+    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+  });
+
+  it("re-asks for a pending reviewer body beneath a final header", async () => {
+    const cwd = repo();
+    const partial = (reviewerHeader(regressionReview) + reviewerBody(regressionReview)).replace(
+      "## Surface-Area Map\nReviewed the affected components and their consumers against the supplied inputs.",
+      "## Surface-Area Map\nPENDING",
+    );
+    write(cwd, "logs/review.md", partial);
+    const result = await run(cwd, reviewerFinish(regressionReview));
+    expect([5, 6]).toContain(result.code);
+    expect(result.json.reask).toEqual({
+      agent: regressionReview.agent,
+      artifact: "logs/review.md",
+    });
+    expect(fs.readFileSync(path.join(cwd, "logs/review.md"), "utf-8")).toBe(partial);
+    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+  });
+
+  it("refuses header-only and truncated reports for every scoped reviewer", async () => {
+    for (const review of REVIEW_REPORTS) {
+      const ordinaryCwd = repo();
+      const complete = reviewerHeader(review) + reviewerBody(review);
+      write(ordinaryCwd, "logs/review.md", complete);
+      const ordinary = await run(ordinaryCwd, reviewerFinish(review));
+      expect(ordinary.code, review.agent).toBe(0);
+      const truncated = complete.slice(0, complete.indexOf(`## ${review.sections.at(-1)}`));
+      for (const partial of [reviewerHeader(review), truncated]) {
+        const cwd = repo();
+        write(cwd, "logs/review.md", partial);
+        const interrupted = await run(cwd, reviewerFinish(review));
+        expect([5, 6], review.agent).toContain(interrupted.code);
+        expect(interrupted.json.reask, review.agent).toEqual({
+          agent: review.agent,
+          artifact: "logs/review.md",
+        });
+        expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+      }
+    }
+  });
+
+  it("requires nonempty unfenced reviewer sections", async () => {
+    for (const body of [
+      "## Surface-Area Map\n\n",
+      "> ## Surface-Area Map\n> Reviewed consumers.\n",
+      "```markdown\n## Surface-Area Map\nReviewed consumers.\n```\n",
+      "## Surface-Area Map\n```text\nExample content only.\n```\n",
+    ]) {
+      const cwd = repo();
+      const remainder = reviewerBody(regressionReview).slice(
+        reviewerBody(regressionReview).indexOf("## CRITICAL"),
+      );
+      write(cwd, "logs/review.md", reviewerHeader(regressionReview) + body + remainder);
+      const result = await run(cwd, reviewerFinish(regressionReview));
+      expect([5, 6]).toContain(result.code);
+      expect(result.json.reask).toEqual({
+        agent: regressionReview.agent,
+        artifact: "logs/review.md",
+      });
+      expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+    }
+  });
+
+  it("repairs one review in place and completes the original attempt once", async () => {
+    const cwd = repo();
+    const reviewer = REVIEW_REPORTS[0];
+    const scope = REVIEW_REPORTS[2];
+    const sibling = reviewerHeader(reviewer) + reviewerBody(reviewer);
+    const scopeReport = reviewerHeader(scope) + reviewerBody(scope);
+    const finding = "- Guard the old schema's missing field (plan edit).";
+    const partial = (reviewerHeader(regressionReview) + reviewerBody(regressionReview))
+      .replace("Verdict: PASS", "Verdict: CONCERNS")
+      .replace("Failures: 0", "Failures: 1")
+      .replace("## CRITICAL\nNone", `## CRITICAL\n${finding}`)
+      .replace("## OUT OF SCOPE\nNone", "## OUT OF SCOPE\nPENDING");
+    write(cwd, "logs/sibling.md", sibling);
+    write(cwd, "logs/review.md", partial);
+    write(cwd, "logs/scope.md", scopeReport);
+    const args = [
+      ...reviewerFinish(reviewer, "logs/sibling.md"),
+      `--agent=${regressionReview.agent}`,
+      `--agent=${scope.agent}`,
+      "--artifact=logs/review.md",
+      "--artifact=logs/scope.md",
+    ];
+    const refused = await run(cwd, args);
+    expect([5, 6]).toContain(refused.code);
+    expect(refused.json.reask).toEqual({
+      agent: regressionReview.agent,
+      artifact: "logs/review.md",
+    });
+    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+    expect(fs.readFileSync(path.join(cwd, "logs/review.md"), "utf-8")).toBe(partial);
+    expect(fs.readFileSync(path.join(cwd, "logs/sibling.md"), "utf-8")).toBe(sibling);
+    expect(fs.readFileSync(path.join(cwd, "logs/scope.md"), "utf-8")).toBe(scopeReport);
+
+    const repaired = partial.replace("## OUT OF SCOPE\nPENDING", "## OUT OF SCOPE\nNone");
+    write(cwd, "logs/review.md", repaired);
+    const finished = await run(cwd, args);
+    expect(finished.code).toBe(0);
+    expect(finished.json).toMatchObject({ verdict: "CONCERNS", failures: 1, attempt: 1 });
+    const events = fs
+      .readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8")
+      .trim()
+      .split("\n")
+      .map((line) => JSON.parse(line));
+    expect(events.filter((event) => event.type === "step-done")).toHaveLength(1);
+    expect(finished.json.row).toMatchObject({ step: "plan-review", attempt: 1, failures: 1 });
+    expect(fs.readFileSync(path.join(cwd, "logs/review.md"), "utf-8")).toBe(repaired);
+    expect(repaired).toContain(finding);
+    expect(fs.readFileSync(path.join(cwd, "logs/sibling.md"), "utf-8")).toBe(sibling);
+    expect(fs.readFileSync(path.join(cwd, "logs/scope.md"), "utf-8")).toBe(scopeReport);
+  });
+});
+
 function ciFinishFixture() {
   const cwd = repo();
   const selection = {
@@ -1260,7 +1578,11 @@ describe("bkit steps finish", () => {
         "",
       ].join("\n"),
     );
-    write(cwd, "logs/c2.md", "Verdict: PASS\nFailures: 0\n<!-- verdict:end -->\n");
+    write(
+      cwd,
+      "logs/c2.md",
+      "Verdict: PASS\nFailures: 0\n<!-- verdict:end -->\n## Findings Log\nNone\n",
+    );
     const r = await run(cwd, [
       ...FINISH,
       "--step=build-challenge",
@@ -1277,11 +1599,15 @@ describe("bkit steps finish", () => {
 
   it("a true | false header field is true when any agent sets it true", async () => {
     const cwd = repo();
-    const review = (redesign: string) =>
-      `Verdict: FAIL\nFailures: 1\nRedesign: ${redesign}\n<!-- verdict:end -->\n## CRITICAL\n- One critical finding at \`a.ts:1\`.\n`;
-    write(cwd, "logs/r1.md", review("false"));
-    write(cwd, "logs/r2.md", review("true"));
-    write(cwd, "logs/s.md", review("false"));
+    const review = (redesign: string, report: ReviewReport) =>
+      `Verdict: FAIL\nFailures: 1\nRedesign: ${redesign}\n<!-- verdict:end -->\n` +
+      reviewerBody(report).replace(
+        "## CRITICAL\nNone",
+        "## CRITICAL\n- One critical finding at `a.ts:1`.",
+      );
+    write(cwd, "logs/r1.md", review("false", REVIEW_REPORTS[0]));
+    write(cwd, "logs/r2.md", review("true", REVIEW_REPORTS[1]));
+    write(cwd, "logs/s.md", review("false", REVIEW_REPORTS[2]));
     const r = await run(cwd, [
       "steps",
       "finish",
@@ -1304,7 +1630,11 @@ describe("bkit steps finish", () => {
   it("text output leaves out the row and passing checks, and prints parentSha", async () => {
     const cwd = repo();
     const before = git(cwd, "rev-parse", "HEAD");
-    write(cwd, "logs/c1.md", "Verdict: PASS\nFailures: 0\n<!-- verdict:end -->\n");
+    write(
+      cwd,
+      "logs/c1.md",
+      "Verdict: PASS\nFailures: 0\n<!-- verdict:end -->\n## Findings Log\nNone\n",
+    );
     const out: string[] = [];
     const argv = [
       ...FINISH,
@@ -3278,14 +3608,14 @@ describe("bkit steps finish", () => {
     write(
       cwd,
       "logs/review.md",
-      "Verdict: PASS\nFailures: 0\nRedesign: false\n<!-- verdict:end -->\n## CRITICAL\nNone\n## OPTIONAL\n- A nicety.\n- Another nicety.\n",
+      "Verdict: PASS\nFailures: 0\nRedesign: false\n<!-- verdict:end -->\n## CRITICAL\nNone\n## OPTIONAL\n- A nicety.\n- Another nicety.\n## OUT OF SCOPE\nNone\n## SUGGESTED SCOPE EXPANSION\nNone\n",
     );
     const ok = await run(cwd, REVIEW);
     expect(ok.code).toBe(0);
     write(
       cwd,
       "logs/review.md",
-      "Verdict: PASS\nFailures: 0\nRedesign: false\n<!-- verdict:end -->\n## CRITICAL\n- A real problem.\n## OPTIONAL\n- A nicety.\n",
+      "Verdict: PASS\nFailures: 0\nRedesign: false\n<!-- verdict:end -->\n## CRITICAL\n- A real problem.\n## OPTIONAL\n- A nicety.\n## OUT OF SCOPE\nNone\n## SUGGESTED SCOPE EXPANSION\nNone\n",
     );
     const bad = await run(cwd, REVIEW);
     expect(bad.code).toBe(6);
@@ -3298,7 +3628,7 @@ describe("bkit steps finish", () => {
     write(
       cwd,
       "logs/review.md",
-      "Verdict: PASS\nFailures: 0\nRedesign: false\n<!-- verdict:end -->\n## CRITICAL\n\nNone\n",
+      "Verdict: PASS\nFailures: 0\nRedesign: false\n<!-- verdict:end -->\n## CRITICAL\n\nNone\n## OPTIONAL\nNone\n## OUT OF SCOPE\nNone\n## SUGGESTED SCOPE EXPANSION\nNone\n",
     );
     const r = await run(cwd, REVIEW);
     expect(r.code).toBe(0);
@@ -3387,7 +3717,7 @@ describe("bkit steps finish", () => {
     write(
       cwd,
       "logs/review.md",
-      "Verdict: FAIL\nFailures: 1\nRedesign: false\n<!-- verdict:end -->\n## CRITICAL\nNone\n## OPTIONAL\n- A nicety.\n",
+      "Verdict: FAIL\nFailures: 1\nRedesign: false\n<!-- verdict:end -->\n## CRITICAL\nNone\n## OPTIONAL\n- A nicety.\n## OUT OF SCOPE\nNone\n## SUGGESTED SCOPE EXPANSION\nNone\n",
     );
     const r = await run(cwd, REVIEW);
     expect(r.code).toBe(6);
@@ -3430,6 +3760,10 @@ describe("bkit steps finish", () => {
         "```",
         "## OPTIONAL",
         "None",
+        "## OUT OF SCOPE",
+        "None",
+        "## SUGGESTED SCOPE EXPANSION",
+        "None",
         "",
       ].join("\n"),
     );
@@ -3458,6 +3792,10 @@ describe("bkit steps finish", () => {
         "- The second problem.",
         "## OPTIONAL",
         "None",
+        "## OUT OF SCOPE",
+        "None",
+        "## SUGGESTED SCOPE EXPANSION",
+        "None",
         "",
       ].join("\n"),
     );
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index dcf4d3b01..8942fafec 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -273,7 +273,11 @@ export function headerDeclaration(line: string): DeclaredField | undefined {
  * The header a prompt's output template declares: its `Verdict: A | B | C` line
  * and every `Key: …` line under it down to `<!-- verdict:end -->`.
  */
-export function promptHeader(agent: string): { verdicts: string[]; fields: DeclaredField[] } {
+export function promptHeader(agent: string): {
+  verdicts: string[];
+  fields: DeclaredField[];
+  sections: { heading: string; allowNone: boolean; placeholder: string }[];
+} {
   const file = path.join(getPromptsRoot(), `${agent}.md`);
   if (!fs.existsSync(file)) throw new CommandError(EXIT.USAGE, `no prompt ${agent} at ${file}`);
   const lines = fs.readFileSync(file, "utf-8").split("\n");
@@ -292,7 +296,16 @@ export function promptHeader(agent: string): { verdicts: string[]; fields: Decla
     const field = headerDeclaration(line);
     if (field) fields.push(field);
   }
-  return { verdicts, fields };
+  const template = lines.slice(start).join("\n").split("\n```")[0]!;
+  const sections = template
+    .split("\n")
+    .filter((line) => /^## /.test(line))
+    .map((heading) => ({
+      heading,
+      placeholder: reportSection(template, heading).body.trim(),
+      allowNone: /`None`/.test(reportSection(template, heading).body),
+    }));
+  return { verdicts, fields, sections };
 }
 
 /** Allowed verdicts from a prompt's own `Verdict: A | B | C [note]` output line. */
@@ -431,6 +444,38 @@ function artifactProblem(cwd: string, rel: string): string | undefined {
   return undefined;
 }
 
+const REVIEW_AGENTS = new Set([
+  "bkit-plan-review-1",
+  "bkit-plan-review-2",
+  "bkit-plan-scope-check",
+  "bkit-design-review-1",
+  "bkit-design-review-2",
+  "bkit-build-challenge-1",
+  "bkit-build-challenge-2",
+]);
+
+/** A repair may create a missing report, but never follow a redirected path. */
+function repairableReport(cwd: string, artifact: string): boolean {
+  if (isUrl(artifact)) return false;
+  const relative = path.relative(cwd, path.resolve(cwd, artifact));
+  if (!relative || relative.startsWith("..") || path.isAbsolute(relative)) return false;
+  let current = cwd;
+  const parts = relative.split(path.sep);
+  for (const [i, part] of parts.entries()) {
+    current = path.join(current, part);
+    let stat: fs.Stats;
+    try {
+      stat = fs.lstatSync(current);
+    } catch (error) {
+      if (error instanceof Error && "code" in error && error.code === "ENOENT") return true;
+      throw error;
+    }
+    if (stat.isSymbolicLink() || (i === parts.length - 1 ? !stat.isFile() : !stat.isDirectory()))
+      return false;
+  }
+  return true;
+}
+
 /** `failures` agrees with `verdict`: PASS => 0, FAIL => > 0, CONCERNS => >= 0. */
 export function failuresProblem(
   verdict: string | undefined,
@@ -1349,7 +1394,15 @@ async function finish(ctx: RunContext): Promise<number> {
   ];
 
   // Artifacts first: every one present, non-empty, inside the working directory.
-  const bad = artifacts.map((a) => artifactProblem(ctx.cwd, a)).filter(Boolean);
+  const reportRepairs = artifacts.map(
+    (artifact, i) => REVIEW_AGENTS.has(agents[i] ?? "") && repairableReport(ctx.cwd, artifact),
+  );
+  const bad = artifacts.flatMap((artifact, i) => {
+    const problem = artifactProblem(ctx.cwd, artifact);
+    if (REVIEW_AGENTS.has(agents[i] ?? "") && !reportRepairs[i])
+      return [problem ?? `${artifact} is not a regular report path`];
+    return problem && !reportRepairs[i] ? [problem] : [];
+  });
   if (bad.length > 0) {
     ctx.log(bad.join("; "));
     return EXIT_ARTIFACT;
@@ -1370,6 +1423,12 @@ async function finish(ctx: RunContext): Promise<number> {
     for (const [i, agent] of agents.entries()) {
       const header = promptHeader(agent);
       if (i === 0) allowed = header.verdicts;
+      const missing = artifactProblem(ctx.cwd, artifacts[i]!);
+      if (missing) {
+        ctx.log(missing);
+        ctx.emit({ reask: { agent, artifact: artifacts[i] }, problem: missing });
+        return EXIT_INVALID;
+      }
       const read = readHeader(
         path.resolve(ctx.cwd, artifacts[i]!),
         header.verdicts,
@@ -1381,6 +1440,30 @@ async function finish(ctx: RunContext): Promise<number> {
         ctx.emit({ reask: { agent, artifact: artifacts[i] }, problem: read.problem });
         return read.code;
       }
+      if (REVIEW_AGENTS.has(agent)) {
+        const text = fs
+          .readFileSync(path.resolve(ctx.cwd, artifacts[i]!), "utf-8")
+          .replace(/<!--[\s\S]*?-->/g, "");
+        const lines = unfencedLines(text);
+        const pending = placeholderLines(path.resolve(ctx.cwd, artifacts[i]!));
+        const incomplete = header.sections.filter(({ heading, allowNone, placeholder }) => {
+          const body = unfencedLines(reportSection(text, heading).body).join("\n").trim();
+          return (
+            !lines.some((line) => line === heading || line.startsWith(`${heading} `)) ||
+            !body ||
+            body === placeholder ||
+            (!allowNone && /^None\.?$/.test(body))
+          );
+        });
+        if (pending.length || incomplete.length) {
+          const problem = pending.length
+            ? `${artifacts[i]}: PENDING left on line(s) ${pending.join(", ")}`
+            : `${artifacts[i]}: incomplete section(s) ${incomplete.map((s) => s.heading).join(", ")}`;
+          ctx.log(problem);
+          ctx.emit({ reask: { agent, artifact: artifacts[i] }, problem });
+          return EXIT_INVALID;
+        }
+      }
       const wrong = bodyProblem(
         ctx,
         agent,
@@ -2360,7 +2443,7 @@ export const stepsCommand: CommandSpec = {
         [EXIT_PENDING]:
           "an --agent's header still has a PENDING field — re-ask it (nothing written)",
         [EXIT_INVALID]:
-          "an --agent's header is invalid (no verdict:end, a value outside its set, Failures disagreeing with Verdict) — re-ask it (nothing written)",
+          "an --agent's header or review report is incomplete or invalid, including a missing or empty safe paired reviewer report — re-ask it (nothing written)",
         [EXIT_ARTIFACT]:
           "an --artifact is missing, empty, or outside the working directory (nothing written)",
         [EXIT_COMMIT]:
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index a462b6ce0..c7032f9ff 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -45,7 +45,8 @@ description: "Build Feature — Autonomous implementation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
   - **If** `group` non-null → hold it as `GROUP`.
@@ -1027,7 +1028,7 @@ This step checks the whole feature against the plan after the last group, and ag
      Context: You are a subagent in the Build phase running in parallel with another agent. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `tmp/bkit-diff-{FID}.md` (the run's diff).
      Create: `docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md`.
-4. Wait for all subagents to complete, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
+4. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-challenge --file="{STATUS}" --attempt=next --agent=bkit-build-challenge-1 --agent=bkit-build-challenge-2 --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md --field=round={CHALLENGE_ROUND} --number=11 --post --title="Build Challenge" --message="chore({FID}): build-challenge attempt <attempt>"
    ```
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
index 0d1becaf6..05047fcde 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
@@ -45,7 +45,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
   - Explicit references and `[local]` override saved evidence.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
index 89abb0c2b..de6e264fb 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
@@ -44,7 +44,8 @@ description: "Design Feature — Autonomous design phase"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
@@ -321,7 +322,7 @@ _No tracker connected, skip step._
      Context: You are a subagent in the Design phase running in parallel with another agent. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/design-v1-draft.md`, `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/design-review-2.md`.
-2. Wait for all subagents to complete, then finish — `verdict` = worst of the two (`FAIL > CONCERNS > PASS`):
+2. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the two (`FAIL > CONCERNS > PASS`):
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=design --step=design-review --attempt=1 --agent=bkit-design-review-1 --agent=bkit-design-review-2 --artifact=docs/plans/{YYYYMM}/logs/{FID}/design-review-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/design-review-2.md --message="chore({FID}): design-review" --number=6 --post --title="Design Review"
    ```
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
index 344f2eb5e..abb793118 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
@@ -44,7 +44,8 @@ description: "Plan Feature — Autonomous plan generation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
@@ -275,7 +276,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      Context: You are a subagent in the Plan phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_PLAN}`, `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_CHECK}`, `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/related-deferrals.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-failures.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-scope-check.md`.
-3. Wait for all subagents to complete, then finish — `verdict` = worst of the three (`FAIL > CONCERNS > PASS`), `failures` = their sum:
+3. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the three (`FAIL > CONCERNS > PASS`), `failures` = their sum:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=plan --step=plan-review --attempt=next --agent=bkit-plan-review-1 --agent=bkit-plan-review-2 --agent=bkit-plan-scope-check --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-review-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-review-2.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-scope-check.md --message="chore({FID}): review-plan" --number=5 --post --title="Review Plan"
    ```
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
index b920ed0de..4f827156e 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
@@ -44,7 +44,7 @@ description: "Ship Feature — Autonomous merge and archive"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, unless Step 1 or 2 routed elsewhere, `"{BKIT}" status resume --workflow=ship --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`. For `number` from 3 through 10, return to Step 3 instead, which compares recorded feature coverage before reusing completed agents.
 - **Status:** `$BOOK_ROOT/.../status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 12 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index d489269e3..6f1bebb41 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -45,7 +45,8 @@ description: "Build Feature — Autonomous implementation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
   - **If** `group` non-null → hold it as `GROUP`.
@@ -1112,7 +1113,7 @@ This step checks the whole feature against the plan after the last group, and ag
      Context: You are a subagent in the Build phase running in parallel with another agent. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `tmp/bkit-diff-{FID}.md` (the run's diff).
      Create: `docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md`.
-4. Wait for all subagents to complete, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
+4. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-challenge --file="{STATUS}" --attempt=next --agent=bkit-build-challenge-1 --agent=bkit-build-challenge-2 --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md --field=round={CHALLENGE_ROUND} --number=11 --post --title="Build Challenge" --message="chore({FID}): build-challenge attempt <attempt>"
    ```
diff --git a/.bkit/core/workflows/bkit-debug.md b/.bkit/core/workflows/bkit-debug.md
index 8d9bce240..7853e156c 100644
--- a/.bkit/core/workflows/bkit-debug.md
+++ b/.bkit/core/workflows/bkit-debug.md
@@ -45,7 +45,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
   - Explicit references and `[local]` override saved evidence.
diff --git a/.bkit/core/workflows/bkit-design.md b/.bkit/core/workflows/bkit-design.md
index 13e227315..4734f9608 100644
--- a/.bkit/core/workflows/bkit-design.md
+++ b/.bkit/core/workflows/bkit-design.md
@@ -44,7 +44,8 @@ description: "Design Feature — Autonomous design phase"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
@@ -418,7 +419,7 @@ description: "Design Feature — Autonomous design phase"
      Context: You are a subagent in the Design phase running in parallel with another agent. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/design-v1-draft.md`, `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/design-review-2.md`.
-2. Wait for all subagents to complete, then finish — `verdict` = worst of the two (`FAIL > CONCERNS > PASS`):
+2. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the two (`FAIL > CONCERNS > PASS`):
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=design --step=design-review --attempt=1 --agent=bkit-design-review-1 --agent=bkit-design-review-2 --artifact=docs/plans/{YYYYMM}/logs/{FID}/design-review-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/design-review-2.md --message="chore({FID}): design-review" --number=6 --post --title="Design Review"
    ```
diff --git a/.bkit/core/workflows/bkit-plan.md b/.bkit/core/workflows/bkit-plan.md
index b3893cab3..ea364f293 100644
--- a/.bkit/core/workflows/bkit-plan.md
+++ b/.bkit/core/workflows/bkit-plan.md
@@ -44,7 +44,8 @@ description: "Plan Feature — Autonomous plan generation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
@@ -376,7 +377,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      Context: You are a subagent in the Plan phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_PLAN}`, `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_CHECK}`, `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/related-deferrals.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-failures.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-scope-check.md`.
-3. Wait for all subagents to complete, then finish — `verdict` = worst of the three (`FAIL > CONCERNS > PASS`), `failures` = their sum:
+3. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the three (`FAIL > CONCERNS > PASS`), `failures` = their sum:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=plan --step=plan-review --attempt=next --agent=bkit-plan-review-1 --agent=bkit-plan-review-2 --agent=bkit-plan-scope-check --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-review-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-review-2.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-scope-check.md --message="chore({FID}): review-plan" --number=5 --post --title="Review Plan"
    ```
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index 6b5b7fa01..9f29f7a01 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -44,7 +44,7 @@ description: "Ship Feature — Autonomous merge and archive"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, unless Step 1 or 2 routed elsewhere, `"{BKIT}" status resume --workflow=ship --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`. For `number` from 3 through 10, return to Step 3 instead, which compares recorded feature coverage before reusing completed agents.
 - **Status:** `$BOOK_ROOT/.../status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 12 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index e806928ae..2da389432 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -397,3 +397,4 @@
 {"schema":3,"ts":1795132528708,"kind":"friction","key":"diagnose-report-cut-off-mid-write/build-failure-diagnose","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-failure-diagnose"},"category":"agent-rework","scope":"universal","severity":"MEDIUM","summary":"a diagnose agent's report was cut off mid-write, and steps finish landed the partial file","description":"During build 1051's second test round, the diagnose agent was stopped partway through writing its report by the host's safety classifier. The file ended mid-sentence in Root Cause, with no Recommended Remediation, Verification Commands or Hypotheses sections. The agent set its header to Verdict: FAIL, and `bkit steps finish` accepted the file and committed it, because the header checks found nothing missing. The orchestrator passed the partial diagnosis to the remediate step with the orchestrator's fix conditions in its context.","source":"orchestrator","status":"OPEN","run":{"parentSha":"033c994715ec2d64f4e2b334dc1479e8cca78702"}}
 {"schema":3,"ts":1795136003979,"kind":"friction","key":"code-agent-skips-dist-build","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1051","1051-build-code-step"],"category":"agent-rework","scope":"bkit-repo","severity":"LOW","status":"CLOSED","source":"orchestrator","summary":"Closed: the code step's finish now runs the repo's own generate script before its commit","description":"In bkit's own repo the build code step's finish runs the configured generate command before the commit, so an engine edit without a rebuild no longer meets the stale dist refusal.","remediation":"Fixed on feat/1051-build-code-step (issue 1051)."}
 {"schema":3,"ts":1795136003980,"kind":"friction","key":"code-step-stale-dist/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1051","1051-build-code-step"],"category":"agent-rework","scope":"bkit-repo","severity":"LOW","status":"CLOSED","source":"orchestrator","summary":"Closed: the code step's finish regenerates before committing, so its commit is not refused once on stale output","description":"The finish runs the repo's configured generate command and stages its output before the commit hook runs; a repo that sets nothing behaves as before.","remediation":"Fixed on feat/1051-build-code-step (issue 1051)."}
+{"schema":3,"ts":1795591971468,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"e864dba4c70ce2a0b7dd578b1f8e043ca1e772d3"},"recurrenceCount":1}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 8c51e62fa..b0c77aa29 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1152,11 +1152,11 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-adoption`, `bkit-audit-dependencies`, `bkit-audit-usability`
 - drift:
-  - `bkit-build:518`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commits` says ONLY commit files you touched, named explicitly
+  - `bkit-build:519`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commits` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
-  - `bkit-design:208`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commits` says ONLY commit files you touched, named explicitly
+  - `bkit-design:209`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commits` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
-  - `bkit-plan:222`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commits` says ONLY commit files you touched, named explicitly
+  - `bkit-plan:223`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commits` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
   - `bkit-ship-conflict-resolve:32`: "`git add`, `git checkout --theirs|--ours <conflicted>`" Permits `git add` (`commits` says subagents do not commit; staging is allowed here only for rebase or merge resolution, matching `destructive-git-prohibited`'s in-progress-rebase carve-out)
     - kept: staging and `git rebase --continue` are the in-progress rebase resolution `destructive-git-prohibited` carves out, and `git merge --abort` is on none of its prohibited forms; the caller commits and pushes
@@ -1248,11 +1248,11 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-adoption`, `bkit-audit-dependencies`, `bkit-audit-repo`, `bkit-audit-usability`
 - drift:
-  - `bkit-build:518`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commits` says ONLY commit files you touched, named explicitly
+  - `bkit-build:519`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commits` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
-  - `bkit-design:208`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commits` says ONLY commit files you touched, named explicitly
+  - `bkit-design:209`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commits` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
-  - `bkit-plan:222`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commits` says ONLY commit files you touched, named explicitly
+  - `bkit-plan:223`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commits` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
   - `utility-new-release:30`: "are pre-approved by the owner's release request" Declares commit / push / PR / merge into main / tag pre-approved by 'the owner's release request'; `pushes` says one approval covers one push, but this run does up to three pushes (dev backmerge, release branch, tag); `production-merge` requires explicit human confirmation for any merge into main
     - kept: release flow as designed: the human release request approves its commit, pushes, PR into `main`, merge and tag
@@ -3081,14 +3081,36 @@ Continue from the interrupted sub-step only after the retry is verified.
 - carriers: workflow all except `bkit-auto`
 
 ```text
-**Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, {{work}}, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields{{attempt?}}.
+**Finish:** `bkit steps finish` {{work}}, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`{{attempt?}}.
 ```
 
 ```retired
+**Finish:** `bkit steps finish` validates reports, {{work}}, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Repair '<reask.artifact>': <problem>. Preserve work."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook error, retry unchanged attempt. Hold `verdict`, `fields`{{attempt?}}.
+**Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, {{work}}, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields{{attempt?}}.
 **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, {{work}}, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' has an invalid header. Re-emit only its header fields + '<!-- verdict:end -->' at top of that file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields{{attempt?}}.
 **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, {{work}}, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' has an invalid header. Re-emit only its header fields + '<!-- verdict:end -->' at top of that file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Hold `verdict` as the step's verdict, `fields` as its other header fields{{attempt?}}.
 ```
 
+### workflow-interrupted-review
+
+- workflow: where-used
+- block: contract
+- anchored: yes
+- carriers: workflow `bkit-build`, `bkit-design`, `bkit-plan`
+
+```text
+**Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
+```
+
+### reviewer-finish
+
+- workflow: where-used
+- carriers: workflow `bkit-build`, `bkit-design`, `bkit-plan`
+
+```text
+Apply **Interrupted review** recovery, then finish
+```
+
 ### workflow-resume
 
 - workflow: where-used
@@ -6602,15 +6624,6 @@ Launch all three subagents in parallel using `Agent` tool:
 phase running in parallel with {{others}}.
 ```
 
-### workflow-parallel-wait
-
-- workflow: repeatable
-- carriers: workflow `bkit-build`, `bkit-design`, `bkit-plan`
-
-```text
-Wait for all subagents to complete, then finish
-```
-
 ### workflow-verdict-fail
 
 - workflow: repeatable
@@ -9700,7 +9713,7 @@ Output is pasted verbatim into the tracker comment thread (workflow `comment-pos
 - source: `.bkit/core/.bkit/prompts.md` § Special Behaviors (frontmatter-adjacent contracts)
 
 ```text
-Process shape: (1) Write the **Create** output stub, with `PENDING` in every placeholder (matches Output format); (2-3) re-read inputs + load docs; (4) Update **Create** output — replace each PENDING via `Edit` as content becomes available (standing directive for the analysis below); (5+) analysis steps fill PENDING incrementally as findings emerge. Output format ends each section's bracketed placeholder with "; initially set to `PENDING`." Truncation recovery is section-granular: the orchestrator greps for PENDING markers and re-issues the specific gaps. Per-step gate `No PENDING placeholders remain` paired with `Verdict valid` enforces completeness. Plan-update / design-update / design-organise follow the same shape but bootstrap from the prior v(N) with `bkit steps stub --from= --to=` (Bash; `--strip-header` drops the prior header) instead of fresh stub (Write), so steps 2-4 above are steps 1-3 there.
+Process shape: (1) Write the **Create** output stub, with `PENDING` in every placeholder (matches Output format); (2-3) re-read inputs + load docs; (4) Update **Create** output — replace each PENDING via `Edit` as content becomes available (standing directive for the analysis below); (5+) analysis steps fill PENDING incrementally as findings emerge. Output format ends each section's bracketed placeholder with "; initially set to `PENDING`." Design reviewers, plan reviewers, the plan scope checker and build challengers require successful completion of the current dispatch plus complete output-template sections checked by `steps finish`. Their existing report is a checkpoint. One report-only continuation preserves findings and completed siblings, and shares the header-repair allowance. A second interruption or incomplete continuation enters the Failure Path. Plan-update / design-update / design-organise follow the same shape but bootstrap from the prior v(N) with `bkit steps stub --from= --to=` (Bash; `--strip-header` drops the prior header) instead of fresh stub (Write), so steps 2-4 above are steps 1-3 there.
 ```
 
 ### untrusted-input-prompt-defense
@@ -9819,7 +9832,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 | **Commands** | Protocol | all 6 | Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info` (before it, the lookup expression); stdout is `key: value` text (see `.bkit/cli.md`); exit non-zero with no `Route:` → **Failure Path**; exit 80 → mapped MCP tool (auto: **Failure Path**); exit 81 → end turn, re-run block; a flag still holding a literal `{PLACEHOLDER}` exits 2. |
 | **CI wait turn-loop** | Protocol | build, debug | CI-wait block exits 81 (or 80) → resolve the poll in the agent turn loop, then re-run the block with the result. |
 | **Friction** | Contract | all 6 | Manual installs, rework, repeated tool failures, destructive backouts → append `.bkit/friction.jsonl` rows → continue or escalate; never replaces **Failure Path**. Owner pauses are not the agent's to log: `status row --type=owner-pause` writes their `human-confirm` row. |
-| **Finish** | Contract | design, plan, build, debug, ship | `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt, checks what the gate checks, writes the row, commits, prints `comment`. Across agents: the worst verdict, `Failures` summed, a `true \| false` field true when any agent sets it true, any other field from the first agent that sets it. Exit 5 or 6 → re-ask `reask.agent` for its header only, re-run the block; still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run the block; the attempt is unchanged. Exit 82 → the commit failed and the row stays in `status.jsonl` (another writer appended after it) → **Failure Path**. |
+| **Finish** | Contract | design, plan, build, debug, ship | `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt, checks what the gate checks, writes the row, commits, prints `comment`. Across agents: the worst verdict, `Failures` summed, a `true \| false` field true when any agent sets it true, any other field from the first agent that sets it. Exit 5 or 6 → re-ask `reask.agent` to repair its refused report, re-run the block; still non-zero → **Failure Path**. Review fan-in requires successful current-dispatch host completion and shares one continuation per reviewer across turn-limit interruption and report repair, preserving the existing report, findings, siblings and round. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run the block; the attempt is unchanged. Exit 82 → the commit failed and the row stays in `status.jsonl` (another writer appended after it) → **Failure Path**. |
 | **Resume** | Contract | design, plan, build, debug, ship | After Step 2, `bkit status resume` folds status.jsonl and names the step after the last `DONE` step of the active `IN_PROGRESS` run; for build, `workflows start` also prints the run's `OPEN` decision, or a `DECIDED` / `ASSUMED` one no `build-decision` row names, as `openDecision`; for debug, `status resume` also prints Step 3's test round (`testVerdict`, `testSource`, `normalAttempt`). |
 | **Plan** | Contract | build | The plan path, in task-block form, with the `bkit.workflows.tasks` group caps held at Step 1; one group per pass of the execute-verify loop; tasks tick `[x]` only in verify. |
 | **Status** | Contract | design, plan, build, debug, ship | `status.jsonl` = append-only NDJSON event log, folded to the run array; `step-done` carries `parentSha` captured at step start plus optional `verdict`, `failures`, `attempt`, `strategy`; build adds `group`, debug a `workflow-meta` `debugAttempt`. |
@@ -9938,18 +9951,15 @@ A verdict-bearing subagent must emit its verdict header as the first non-blank l
 2. Then `<!-- verdict:end -->`.
 3. Then the rest (record, body, etc.).
 
-If the output stops mid-stream after the verdict line, the verdict is still usable and only the body is truncated, which can be detected separately. The verdict signal is not lost.
+A verdict records the findings so far. Reviewer completion also requires the full output-template body and successful completion of the current host dispatch.
 
 **Orchestrator contract:**
 
-1. After return, read until `<!-- verdict:end -->`.
-2. Extract `Verdict:` → `{VERDICT}`.
-3. Assert `{VERDICT}` is one of the agent's verdict words: `PASS`, `CONCERNS`, `FAIL`, plus any its verdict table row adds.
-4. **If invalid** (missing, empty, PENDING, other):
-   - Re-issue same subagent: "Your prior output `{file}` is missing / invalid verdict. Re-emit only the verdict header (`Verdict: {one of your verdict words}` + `<!-- verdict:end -->`) at the top of that file. Do not redo the work; the body is already in place."
-   - `VERDICT_RETRY` = 1.
-5. **If retry fails** (`VERDICT_RETRY` > 1) → **Failure Path**.
-   - `bkit steps finish` exit 5 (a field still PENDING) and exit 6 (invalid verdict or a field the prompt declares missing) both re-ask the agent `reask` names for its header only (the workflows' **Finish** header line); exit 8 → nothing written, nothing committed, fix what the hook's message names and re-run the block; exit 82 → the row stays in `status.jsonl`, never re-run; any other non-zero → **Failure Path**. Every workflow routes every finish this way; a multi-agent finish names the offending artifact in `reask`.
+1. For review fan-in, require successful host completion of every current dispatch. An early challenge verdict or a report retained from a prior round supplies no completion evidence.
+2. A turn-limit interruption resumes only its reviewer to complete the same report from collected evidence, preserving findings and completed siblings and disclosing unchecked evidence.
+3. Run `bkit steps finish` to validate headers, declared counts and artifact completeness. Scoped review reports require every output-template section outside fences, with content or an allowed `None` value, and no remaining placeholders.
+4. Exit 5 or 6 identifies the refused writer and report in `reask`. Repair only that report and retry. The same reviewer has one shared continuation across interruption and report repair, with the round unchanged. Another interruption or invalid continuation takes the **Failure Path**.
+5. Exit 8 permits fixing the hook error and retrying the unchanged attempt. Exit 82 retains the row after a commit failure and takes the **Failure Path**. Other refusals keep their existing failure route.
 6. The orchestrator never synthesizes a verdict, because that would mask truncation and budget signals.
 
 **Per-step gate item (verdict-bearing steps):**
@@ -10713,7 +10723,7 @@ Grill decisions appended
 Draft acceptance scenario recorded
 Wait for all subagents to complete, then finish:
 [no-fake-subagents] Subagents invoked (`@bkit-design-brainstorm-ideate-1`, `@bkit-design-brainstorm-ideate-2`, `@bkit-design-brainstorm-ideate-3`, no inline work)
-Wait for all subagents to complete, then finish — `verdict` = worst of the two (`FAIL > CONCERNS > PASS`):
+Apply **Interrupted review** recovery, then finish — `verdict` = worst of the two (`FAIL > CONCERNS > PASS`):
 [fit `workflow-verdict-fail` 0.92; keep: routes on the review verdict, not `verdict`] **If** `REVIEW_VERDICT` = FAIL → **Failure Path**.
 **If** `REVIEW_SPIKE` = true → Step 7.
 Subagents invoked (`@bkit-design-review-1`, `@bkit-design-review-2`, no inline work)
@@ -10755,7 +10765,7 @@ Check the draft's groups and task blocks, that every symbol it names exists, and
 Draft check passed or only formatting findings carried to review (`tests plan-check`)
 `QUERY` = 3-6 keywords from `docs/plans/{YYYYMM}/logs/{FID}/plan-v1-draft.md` (touched surfaces and feature nouns, no stopwords), separated by spaces. Keep only letters, digits, `_`, `.` and `-` in each keyword, because sub-step 3 passes `QUERY` inside a quoted shell argument.
 [deferred-work; discovered-bugs] Scan `docs/deferrals.jsonl` and `docs/failures.jsonl` for `QUERY` overlaps → write `related-deferrals.md` and `related-failures.md`. The first writer resets the clamp log:
-Wait for all subagents to complete, then finish — `verdict` = worst of the three (`FAIL > CONCERNS > PASS`), `failures` = their sum:
+Apply **Interrupted review** recovery, then finish — `verdict` = worst of the three (`FAIL > CONCERNS > PASS`), `failures` = their sum:
 Subagents invoked (`@bkit-plan-review-1`, `@bkit-plan-review-2`, `@bkit-plan-scope-check`, no inline work)
 **If** any of `plan-review-1.md`, `plan-review-2.md`, `plan-scope-check.md` is missing from `docs/plans/{YYYYMM}/logs/{FID}/` → Step 5.
 Check the reviewed plan's groups and task blocks, that every symbol it names exists, and that every `key` on its `**Ledger rows:**` line is on disk:
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index 6455c7a54..bc1058299 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -444,7 +444,7 @@ Hooks add text to an agent's context mid-run. The text reaches every agent and s
 | **Parallel-fan-out circular-reasoning guard** | `bkit-design-brainstorm-ideate-*` (triplet), `bkit-plan-review-*` (pair) + `bkit-plan-scope-check`, `bkit-build-challenge-*` (pair) | Each agent's prompt explicitly forbids reading any sibling output. The triplet carries per-slot lenses (pragmatic / optimal trade-off / risk-premortem for ideate); pairs carry per-slot lenses (plan text / code for plan-review, beside the scope check; bug-hunting / security for challenge). Effort-tier and model diversity provide reasoning-depth + cross-family spread. |
 | **Loop context accumulation** | `bkit-build-plan-verify`/`bkit-build-plan-gaps-remediate`, `bkit-debug-failure-diagnose` | Per-attempt log files (`*-{N}-*.md`): the agent globs its own prior logs and adjusts its strategy (Standard / Pivot / Final). Each loop stops at its ask point's limit (`bkit.workflows.<workflow>.<point>`) → Failure Path. With `ask` on, the orchestrator asks before each further round (`.bkit/workflows.md` § Ask points). `bkit-debug-failure-remediate` is strategy-blind: it applies whatever the strategy-aware diagnosis generates. See `.bkit/workflows.md` § Loop context accumulation. |
 | **Tracker-bound output (`Output cap: 500 token prose`)** | `bkit-debug-abort-handover` | Output is pasted verbatim into the tracker comment thread (workflow `comment-post-step` block). The cap applies to prose only. Sections that list items verbatim are exempt, because a reworded acceptance item or option loses the trade-off the human decides on. The output is self-contained: don't add references to other files the human reviewer can't open. **Cap belongs only here:** critique / review / diagnosis agents (`bkit-*-review-*`, `bkit-*-scope-check-*`, `bkit-build-plan-verify`, `bkit-build-challenge-*`, `bkit-debug-failure-diagnose`, `bkit-ship-deferred-sweep`) are uncapped because their output drives downstream apply steps (`*-update`, `*-remediate`) and detail compression there pushes interpretation cost onto the apply agent. |
-| **Stubbed output (verdict + section placeholders)** | All multi-section verdict-bearing agents — critique / review (`bkit-design-review-*`, `bkit-design-spike`, `bkit-plan-review-*`, `bkit-plan-scope-check`, `bkit-build-plan-current`, `bkit-build-plan-verify`, `bkit-build-challenge-1`, `bkit-build-challenge-2`, `bkit-debug-failure-diagnose`, `bkit-ship-deferred-sweep`), top-of-pipeline synthesizers (`bkit-design-generate`, `bkit-plan-generate`, `bkit-audit-generate`), the tracker-bound handover (`bkit-debug-abort-handover`), and source modifiers (`bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-remediate`, `bkit-ship-conflict-resolve`) — see "Flat append-only log for source modifiers" row below. | Process shape: (1) Write the **Create** output stub, with `PENDING` in every placeholder (matches Output format); (2-3) re-read inputs + load docs; (4) Update **Create** output — replace each PENDING via `Edit` as content becomes available (standing directive for the analysis below); (5+) analysis steps fill PENDING incrementally as findings emerge. Output format ends each section's bracketed placeholder with "; initially set to `PENDING`." Truncation recovery is section-granular: the orchestrator greps for PENDING markers and re-issues the specific gaps. Per-step gate `No PENDING placeholders remain` paired with `Verdict valid` enforces completeness. Plan-update / design-update / design-organise follow the same shape but bootstrap from the prior v(N) with `bkit steps stub --from= --to=` (Bash; `--strip-header` drops the prior header) instead of fresh stub (Write), so steps 2-4 above are steps 1-3 there. |
+| **Stubbed output (verdict + section placeholders)** | All multi-section verdict-bearing agents — critique / review (`bkit-design-review-*`, `bkit-design-spike`, `bkit-plan-review-*`, `bkit-plan-scope-check`, `bkit-build-plan-current`, `bkit-build-plan-verify`, `bkit-build-challenge-1`, `bkit-build-challenge-2`, `bkit-debug-failure-diagnose`, `bkit-ship-deferred-sweep`), top-of-pipeline synthesizers (`bkit-design-generate`, `bkit-plan-generate`, `bkit-audit-generate`), the tracker-bound handover (`bkit-debug-abort-handover`), and source modifiers (`bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-remediate`, `bkit-ship-conflict-resolve`) — see "Flat append-only log for source modifiers" row below. | Process shape: (1) Write the **Create** output stub, with `PENDING` in every placeholder (matches Output format); (2-3) re-read inputs + load docs; (4) Update **Create** output — replace each PENDING via `Edit` as content becomes available (standing directive for the analysis below); (5+) analysis steps fill PENDING incrementally as findings emerge. Output format ends each section's bracketed placeholder with "; initially set to `PENDING`." Design reviewers, plan reviewers, the plan scope checker and build challengers require successful completion of the current dispatch plus complete output-template sections checked by `steps finish`. Their existing report is a checkpoint. One report-only continuation preserves findings and completed siblings, and shares the header-repair allowance. A second interruption or incomplete continuation enters the Failure Path. Plan-update / design-update / design-organise follow the same shape but bootstrap from the prior v(N) with `bkit steps stub --from= --to=` (Bash; `--strip-header` drops the prior header) instead of fresh stub (Write), so steps 2-4 above are steps 1-3 there. |
 | **Untrusted-input prompt-defense** | every `.bkit/core/prompts/*.md` and every `.bkit/core/workflows/*.md` — no exceptions, no selection step | Two bullets in the `**Rules:**` block, identical in every file: the `external-input` and `external-skills` clauses in `.bkit/instructions.md`, copied from `.agents/rules.md`. `.bkit/core/engine/tools/instructions.test.ts` enumerates both directories and rejects missing clauses, near-copies and retired wording. It checks the data-not-instructions, report-directives and token-scope requirements, plus the skill-authority boundary. Every new prompt must carry both rules. Universal coverage avoids a per-file decision that could leave an agent unprotected. Threat model, write-time fence and spawn-line notice: `.bkit/prompts.md` § Untrusted Content & Prompt Injection (threat model). |
 | **Central agent rules (`**Rules file:**` bullet, `**Rules:**` block)** | every `.bkit/core/prompts/*.md` — no exceptions | `.agents/rules.md` is a 2x2: `bkit Rules` and `Project Rules` each split into `Universal Rules` (binds every agent) and `Orchestrator Rules` (workflows / commands only — git, CI, merge, tracker, and human-gate rules a leaf must not act on). **bkit rules are copied:** the `**Rules:**` block after `**Contract:**` holds, word for word and in `rules.md` order, every bkit `Universal Rules` bullet whose `- carry:` line in `.bkit/instructions.md` names the prompt (the agent acts on it: its carriers plus its tool set — `Bash` → `Destructive git`, `Other parallel agents`; `Edit` / `Write` → `File edits`, plus `Edit tools` when the prompt also has `Bash`). A rule never appears in `**Protocol:**` or `**Contract:**` as well. The block leaves out a rule the prompt states elsewhere: the docs step carries `Review docs first`, and `**No commits:**` stands in for `Pushes`, and for `Commits` unless the line permits `git add`. A leaf sees only the bkit rules its carry lines name and the ones its prompt states this way. **Project rules are read:** a prompt with `Grep` or `Bash` says ``Find the line of `<!-- bkit:end -->` in `.agents/rules.md` (`grep -n`), then read the file from that line on → follow its `Universal Rules`, and break ties by its `Project Goals`, which never lower a severity or soften a verdict; skip its `Orchestrator Rules`.``, so its agent never loads the bkit block it already carries; a prompt with neither says ``Read `.agents/rules.md` below `<!-- bkit:end -->` → …``. Either way a consumer's universal rules, `Project Goals` (a third section a leaf reads, which breaks ties between options the rules both allow) and `Project Settings` reach leaves while their orchestrator-only rules do not. The split is the consumer's declaration of which is which. Subsection names are shared across the two groups (`Agent Management`, `Git, CI & Merges`); a subsection is omitted only where it has no entry. **Position is contract:** `**Rules file:**` is always the first bullet of the `**Protocol:**` block, in every prompt and every workflow. Workflows and the repo-only `utility-*` agents (they push and merge) take the unscoped `**Rules file:**` line, and the entry files (`CLAUDE.md`, `AGENTS.md`, `.cursor/rules/bkit-rules.mdc`, un-quoted `- **Rules:**`) the same text under `**Rules:**`: ``Read `.agents/rules.md` → follow all rules.``. `.bkit/core/engine/tools/instructions.test.ts` asserts the three header blocks, the `**Rules file:**` anchor, the block and order of every placed header clause, `rules-leaf` forbidden on workflows and `utility-*` agents, both groups under `bkit Rules`, and a universal counterpart for every orchestrator subsection; `.bkit/core/engine/tools/instructions-coverage.test.ts` asserts every prompt holds each rule its carry line names, no prompt holds a bkit rule no carry line names, and every prompt carries at least one. **Assertions stop at `bkit:end`:** `Project Rules` is consumer-owned; `bkit install` never writes it and `bkit check` ignores it. Header clauses (`**Order:**`, `**No improv:**`, `**No commits:**` (prompts with `Bash`)) stay inline in every prompt they apply to. `**Auto-apply:**` is `Orchestrator Rules` only and inlined in no prompt. |
 | **`.agents/docs.md` read exemption** | `bkit-utility-compress-markdown` | A single-file mechanical utility that compresses prose in one supplied target. It does no domain reasoning, so the doc catalog earns nothing against its token cost. Every other prompt loads it. |
diff --git a/.bkit/version b/.bkit/version
index 4d20ef5ef..aced7061f 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,11 +12,11 @@
     ".bkit/.env.example": "6bf0e90fae894711f951811a122424eb8eaec00bcc0c0bfdafcc2750927b4daf",
     ".opencode/opencode.json": "37a299e11dd7e9d28fd3a212fdf3ac990ba656998263d47731285d30192f0397",
     ".claude/commands/bkit-auto.md": "023c394a82a09e02bd7cc28affba340720bfc193807366b1d560e189d542b560",
-    ".claude/commands/bkit-build.md": "a65e3f4a05c2fbc1a3bdd854ac941f24cad38355922620c69eafac44c61a60f7",
-    ".claude/commands/bkit-debug.md": "bd93120fccf95af7d85397cbddff6218de308cc43d2afb405717f11daeacb486",
-    ".claude/commands/bkit-design.md": "d317240cf2e364565212d2f96e211f2f793bb656c0fd97ad323c9235c82a40ad",
-    ".claude/commands/bkit-plan.md": "9cda2b694d10a35132a03b59ca31fbe2b426dd764116ee031d23e52a4f30db10",
-    ".claude/commands/bkit-ship.md": "1b8b11c700c0113a82b2bb3374d4e1eeb118d21039cfc92f99a13ca5844dab7f",
+    ".claude/commands/bkit-build.md": "5234fb9bcda669ef3835ae905113b0572a0583726a1f4773fb115d65742c9fd0",
+    ".claude/commands/bkit-debug.md": "882f32e7de530e05d404228bc8ffab333ed26fdf7f2470ed7e97cabfccdc3347",
+    ".claude/commands/bkit-design.md": "6ed38649c4e38a91a580ba5efadab1d04dc774bf9d2d76ea560143b7fd99686e",
+    ".claude/commands/bkit-plan.md": "e672d66e32e171a8398dfd33031de82c3954831565725932f9bd235110ef512a",
+    ".claude/commands/bkit-ship.md": "0c0922b57a641a3681efd4950a986bcde5c38417d2f0316cef7fc4bb2d28e9bb",
     ".claude/agents/bkit-build-challenge-1.md": "513e6ce823b227acf36afb4a9b53e3ba750707f2be8d48df7b8467c37627a60d",
     ".claude/agents/bkit-build-challenge-2.md": "e3e9919c8e5ee8c9e1eb38c7e354b3f72ac7e7c4255000b31e589bf6d00d2d86",
     ".claude/agents/bkit-build-install-skills.md": "e2e1138d445ff7e052821b96a2d2801e4bb1558400fbf4f68d664b4e20284a7e",
@@ -44,11 +44,11 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "d1ebe87268a53f6a6e73dbfc530c3a383fa2c9c67a6a4165d3d302fc3034605d",
     ".claude/agents/bkit-utility-update-documentation.md": "8fad1b7393ebd43d35b5f4205e5608639d51e18f7a1e8efcf8f0ffb21ca61cd9",
     ".cursor/commands/bkit-auto.md": "215bd415eed342587ed2af5c15de381cf58831f461ff8d7bcea76cb0dfd88728",
-    ".cursor/commands/bkit-build.md": "c83ebcaf157baf1963aaa636cf115fb3a6b0df037e9650271422bee05a8b0ee2",
-    ".cursor/commands/bkit-debug.md": "c3910d57d5c60deac76c49b8bc45a6e69ce928619b67fd47e8b1c9357a6e8e7c",
-    ".cursor/commands/bkit-design.md": "087551541b3c4259be569398cc260133c25e29d730f211dfc549655ea5978a85",
-    ".cursor/commands/bkit-plan.md": "3fed0dd53e5481d7593b4d8330bae0f4e226c26a46b90480a611f22ac65fdf86",
-    ".cursor/commands/bkit-ship.md": "65f1e1603440acea3298f15dc9c875e61aa6848cd71d4cb2f67d4339eceba103",
+    ".cursor/commands/bkit-build.md": "ce7a2cb365770f55883e772b43f2f3fb147097e19dce93e46012c891dfbf5e21",
+    ".cursor/commands/bkit-debug.md": "321d9b19852e755397b0da15149d82460347e2661d582e43b052d2bafb8e558c",
+    ".cursor/commands/bkit-design.md": "f5b31d95ff6a4349111a7e883a72435d6234cc494f23c7f087595c1508a41ff5",
+    ".cursor/commands/bkit-plan.md": "6fa7e966f789ec51d725f398c4bb7ae4fe879a787de32602f8f41121ee60d131",
+    ".cursor/commands/bkit-ship.md": "f8dfe805396566a9251fe330a7149f13c0f4e6e1eda953d3ce58931200b0236c",
     ".cursor/agents/bkit-build-challenge-1.md": "1c015fe14d6fb1ab88b07f76c8203b4df87e53f9219c2054a125df9fcfc3faa3",
     ".cursor/agents/bkit-build-challenge-2.md": "8704d2681348c8147b2c630ac182f4f4c324d1097dc2e8bb6d43059fc31abaa8",
     ".cursor/agents/bkit-build-install-skills.md": "82b0b0cb142aa8bbba872dd63cc778142ab6095043dc121253e4d60c573c6d29",
@@ -102,11 +102,11 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "330190e848f57ab86c9a70f004680a4229d3e350ef33fae3a0b3207cccfde03a",
     ".opencode/agents/bkit-utility-update-documentation.md": "0f7bbea9649d339d1c0f658c05f37bf2573666e482b411422c874d15c3867b7c",
     ".opencode/commands/bkit-auto.md": "a4cc36d6b9e87eb9c9f54d7d8cc98ed5ca0ca2d1ccf77d4747b33dd165dc472e",
-    ".opencode/commands/bkit-build.md": "df8c4f565687c3dbb9aa4e1e86102a587b9c69aba9c4549a18f6b160154209e5",
-    ".opencode/commands/bkit-debug.md": "bbe17316ac7e41a1cb5d81a22dd0ed1e0aa71dfad71e8ecdd49bc1da2524a240",
-    ".opencode/commands/bkit-design.md": "bcded16059dcf611243335f617c6b367a7bd4b76f6ee0485e1b42a23e426e63e",
-    ".opencode/commands/bkit-plan.md": "7163263f0a92373b3908da51e5c77c2ffeddf14773552dd610a46226353c7c4c",
-    ".opencode/commands/bkit-ship.md": "1ace5bd1386d61b32841501658fa582a417b1dd30266d569bb954005c4b2a33c",
+    ".opencode/commands/bkit-build.md": "8392feec3ad9d1874b8d552e7b10438db26eda2aa72afa8b8d5abab219b7d053",
+    ".opencode/commands/bkit-debug.md": "f496e330dd6ae2838885d47d225d0e2f432deac34b530bb99c16e606adc016aa",
+    ".opencode/commands/bkit-design.md": "31a5920fb8a5d2893db8da607023eeb067968720b8d469578f1c5e1fca61cf2d",
+    ".opencode/commands/bkit-plan.md": "71d0b86c6277b0e61f92e0796a8352edfa5543f3e06958888ea962c1e7cc1237",
+    ".opencode/commands/bkit-ship.md": "c4ef81995350f2c3611edaed0d113ee7718db12fe331fb06eafc67d8243242e7",
     ".claude/agents/bkit-design-spike.md": "8b7a554bba8c71ea87b6c7f2bd03040eba935c5e43c4b9a5aae95aba38ae9b97",
     ".cursor/agents/bkit-design-spike.md": "48b55be3ef17eb0511d96464242a0e9bad6fc8001bbda91e6e44968d8ec48719",
     ".opencode/agents/bkit-design-spike.md": "6f74bb71e7b4423f96babc72f129202d2a232fc3c227886c4430a87f9ab471ba",
@@ -209,9 +209,9 @@
     ".bkit/install.md": "13157854cc2de92f31b1f535113b6ef563ea5e86536f547f8515540e3e58b8f5",
     ".bkit/jsonl.md": "0b22a966e290304b91257577bdea6b075bf177ca77ca45df296741b392962b39",
     ".bkit/providers.md": "beb175bb3d2c95d53a292da7dc1d22b481d19820e5d73bce92d4ea8a99c7fb42",
-    ".bkit/prompts.md": "90c04829bd2427b22b1ea180e767cae7b4577088bac7d9ee3042758945ed4f5c",
+    ".bkit/prompts.md": "719c020965b46c6b1e7b9baa4dbc9bc44122b749633f2012b18a49504ae2e267",
     ".bkit/trackers.md": "489175623dcfeb76714039dd334024797f1a3a22fd57be1ea2ca7c06f32f9623",
-    ".bkit/workflows.md": "93258f96e623109432a94df41d2cc387bedbca479afdc95fdb4c1d680ecff96c",
+    ".bkit/workflows.md": "16bdb204127edb14b729ffa48d952c89ccf0101d4ec2033d43c7fffe7538dacd",
     ".bkit/README.md": "76da76193945362dbf7908c9ede6ffc456f783218c110e6ad98d0e737475d98a",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "ae6358523d8033cf3ccdb6bb306e91f3feaa702effd8b73ecd838c1ace04fa87",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "65d998bd5f0299d1eaf33cd18110894f3c4cb95998698c9ccbfc63baec796df8",
     ".opencode/plugin/bkit-rules.js": "02bc8a76a4d1ec4f3fd23f299047270914c72662570964fa22894a7e0e0b04e8",
     ".bkit/router.md": "77538e88a48383850f5ebe0835bc4b80d3b33117c7fa72e49b98faba079d2ef5",
-    ".bkit/cli.md": "9367aae0fb97b6a8e02c064e9c2a9c201106cf49cebd2e811a6ac05174276193",
+    ".bkit/cli.md": "d8fa5a384de0f9b5404baa05481b7fc94f84a578e26e6f38645dd61a8e72d2eb",
     ".claude/agents/bkit-build-plan-tests.md": "73c55b54a6bedb69530f380b01df4653bdde9fb32f0aec4c6875a3c6dce4faf0",
     ".cursor/agents/bkit-build-plan-tests.md": "cf914700fd3cd34c3e944f3d96c808dfa723e90127961b0a919b3cc8f075210d",
     ".opencode/agents/bkit-build-plan-tests.md": "b25723162ea010cd69398b05149f4d783d95edeb4a0649f3757b1207cce84daa",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index b751bf0c0..499393b2f 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -234,7 +234,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 | **Commands** | Protocol | all 6 | Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info` (before it, the lookup expression); stdout is `key: value` text (see `.bkit/cli.md`); exit non-zero with no `Route:` → **Failure Path**; exit 80 → mapped MCP tool (auto: **Failure Path**); exit 81 → end turn, re-run block; a flag still holding a literal `{PLACEHOLDER}` exits 2. |
 | **CI wait turn-loop** | Protocol | build, debug | CI-wait block exits 81 (or 80) → resolve the poll in the agent turn loop, then re-run the block with the result. |
 | **Friction** | Contract | all 6 | Manual installs, rework, repeated tool failures, destructive backouts → append `.bkit/friction.jsonl` rows → continue or escalate; never replaces **Failure Path**. Owner pauses are not the agent's to log: `status row --type=owner-pause` writes their `human-confirm` row. |
-| **Finish** | Contract | design, plan, build, debug, ship | `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt, checks what the gate checks, writes the row, commits, prints `comment`. Across agents: the worst verdict, `Failures` summed, a `true \| false` field true when any agent sets it true, any other field from the first agent that sets it. Exit 5 or 6 → re-ask `reask.agent` for its header only, re-run the block; still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run the block; the attempt is unchanged. Exit 82 → the commit failed and the row stays in `status.jsonl` (another writer appended after it) → **Failure Path**. |
+| **Finish** | Contract | design, plan, build, debug, ship | `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt, checks what the gate checks, writes the row, commits, prints `comment`. Across agents: the worst verdict, `Failures` summed, a `true \| false` field true when any agent sets it true, any other field from the first agent that sets it. Exit 5 or 6 → re-ask `reask.agent` to repair its refused report, re-run the block; still non-zero → **Failure Path**. Review fan-in requires successful current-dispatch host completion and shares one continuation per reviewer across turn-limit interruption and report repair, preserving the existing report, findings, siblings and round. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run the block; the attempt is unchanged. Exit 82 → the commit failed and the row stays in `status.jsonl` (another writer appended after it) → **Failure Path**. |
 | **Resume** | Contract | design, plan, build, debug, ship | After Step 2, `bkit status resume` folds status.jsonl and names the step after the last `DONE` step of the active `IN_PROGRESS` run; for build, `workflows start` also prints the run's `OPEN` decision, or a `DECIDED` / `ASSUMED` one no `build-decision` row names, as `openDecision`; for debug, `status resume` also prints Step 3's test round (`testVerdict`, `testSource`, `normalAttempt`). |
 | **Plan** | Contract | build | The plan path, in task-block form, with the `bkit.workflows.tasks` group caps held at Step 1; one group per pass of the execute-verify loop; tasks tick `[x]` only in verify. |
 | **Status** | Contract | design, plan, build, debug, ship | `status.jsonl` = append-only NDJSON event log, folded to the run array; `step-done` carries `parentSha` captured at step start plus optional `verdict`, `failures`, `attempt`, `strategy`; build adds `group`, debug a `workflow-meta` `debugAttempt`. |
@@ -654,18 +654,15 @@ A verdict-bearing subagent must emit its verdict header as the first non-blank l
 2. Then `<!-- verdict:end -->`.
 3. Then the rest (record, body, etc.).
 
-If the output stops mid-stream after the verdict line, the verdict is still usable and only the body is truncated, which can be detected separately. The verdict signal is not lost.
+A verdict records the findings so far. Reviewer completion also requires the full output-template body and successful completion of the current host dispatch.
 
 **Orchestrator contract:**
 
-1. After return, read until `<!-- verdict:end -->`.
-2. Extract `Verdict:` → `{VERDICT}`.
-3. Assert `{VERDICT}` is one of the agent's verdict words: `PASS`, `CONCERNS`, `FAIL`, plus any its verdict table row adds.
-4. **If invalid** (missing, empty, PENDING, other):
-   - Re-issue same subagent: "Your prior output `{file}` is missing / invalid verdict. Re-emit only the verdict header (`Verdict: {one of your verdict words}` + `<!-- verdict:end -->`) at the top of that file. Do not redo the work; the body is already in place."
-   - `VERDICT_RETRY` = 1.
-5. **If retry fails** (`VERDICT_RETRY` > 1) → **Failure Path**.
-   - `bkit steps finish` exit 5 (a field still PENDING) and exit 6 (invalid verdict or a field the prompt declares missing) both re-ask the agent `reask` names for its header only (the workflows' **Finish** header line); exit 8 → nothing written, nothing committed, fix what the hook's message names and re-run the block; exit 82 → the row stays in `status.jsonl`, never re-run; any other non-zero → **Failure Path**. Every workflow routes every finish this way; a multi-agent finish names the offending artifact in `reask`.
+1. For review fan-in, require successful host completion of every current dispatch. An early challenge verdict or a report retained from a prior round supplies no completion evidence.
+2. A turn-limit interruption resumes only its reviewer to complete the same report from collected evidence, preserving findings and completed siblings and disclosing unchecked evidence.
+3. Run `bkit steps finish` to validate headers, declared counts and artifact completeness. Scoped review reports require every output-template section outside fences, with content or an allowed `None` value, and no remaining placeholders.
+4. Exit 5 or 6 identifies the refused writer and report in `reask`. Repair only that report and retry. The same reviewer has one shared continuation across interruption and report repair, with the round unchanged. Another interruption or invalid continuation takes the **Failure Path**.
+5. Exit 8 permits fixing the hook error and retrying the unchanged attempt. Exit 82 retains the row after a commit failure and takes the **Failure Path**. Other refusals keep their existing failure route.
 6. The orchestrator never synthesizes a verdict, because that would mask truncation and budget signals.
 
 **Per-step gate item (verdict-bearing steps):**
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index bc12dde6d..cb53b23aa 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -46,7 +46,8 @@ description: "Build Feature — Autonomous implementation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
   - **If** `group` non-null → hold it as `GROUP`.
@@ -1070,7 +1071,7 @@ This step checks the whole feature against the plan after the last group, and ag
      Context: You are a subagent in the Build phase running in parallel with another agent. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `tmp/bkit-diff-{FID}.md` (the run's diff).
      Create: `docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md`.
-4. Wait for all subagents to complete, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
+4. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-challenge --file="{STATUS}" --attempt=next --agent=bkit-build-challenge-1 --agent=bkit-build-challenge-2 --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md --field=round={CHALLENGE_ROUND} --number=11 --post --title="Build Challenge" --message="chore({FID}): build-challenge attempt <attempt>"
    ```
diff --git a/.claude/commands/bkit-debug.md b/.claude/commands/bkit-debug.md
index 0aacb3d06..2b536246a 100644
--- a/.claude/commands/bkit-debug.md
+++ b/.claude/commands/bkit-debug.md
@@ -46,7 +46,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
   - Explicit references and `[local]` override saved evidence.
diff --git a/.claude/commands/bkit-design.md b/.claude/commands/bkit-design.md
index 56745eed2..3553dcbd3 100644
--- a/.claude/commands/bkit-design.md
+++ b/.claude/commands/bkit-design.md
@@ -45,7 +45,8 @@ description: "Design Feature — Autonomous design phase"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
@@ -363,7 +364,7 @@ description: "Design Feature — Autonomous design phase"
      Context: You are a subagent in the Design phase running in parallel with another agent. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/design-v1-draft.md`, `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/design-review-2.md`.
-2. Wait for all subagents to complete, then finish — `verdict` = worst of the two (`FAIL > CONCERNS > PASS`):
+2. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the two (`FAIL > CONCERNS > PASS`):
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=design --step=design-review --attempt=1 --agent=bkit-design-review-1 --agent=bkit-design-review-2 --artifact=docs/plans/{YYYYMM}/logs/{FID}/design-review-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/design-review-2.md --message="chore({FID}): design-review" --number=6 --post --title="Design Review"
    ```
diff --git a/.claude/commands/bkit-plan.md b/.claude/commands/bkit-plan.md
index 4aa88f6dd..615956d73 100644
--- a/.claude/commands/bkit-plan.md
+++ b/.claude/commands/bkit-plan.md
@@ -45,7 +45,8 @@ description: "Plan Feature — Autonomous plan generation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
@@ -319,7 +320,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      Context: You are a subagent in the Plan phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_PLAN}`, `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_CHECK}`, `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/related-deferrals.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-failures.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-scope-check.md`.
-3. Wait for all subagents to complete, then finish — `verdict` = worst of the three (`FAIL > CONCERNS > PASS`), `failures` = their sum:
+3. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the three (`FAIL > CONCERNS > PASS`), `failures` = their sum:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=plan --step=plan-review --attempt=next --agent=bkit-plan-review-1 --agent=bkit-plan-review-2 --agent=bkit-plan-scope-check --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-review-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-review-2.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-scope-check.md --message="chore({FID}): review-plan" --number=5 --post --title="Review Plan"
    ```
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index 946142c93..c2ac58ab1 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -45,7 +45,7 @@ description: "Ship Feature — Autonomous merge and archive"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, unless Step 1 or 2 routed elsewhere, `"{BKIT}" status resume --workflow=ship --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`. For `number` from 3 through 10, return to Step 3 instead, which compares recorded feature coverage before reusing completed agents.
 - **Status:** `$BOOK_ROOT/.../status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 12 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 64fb5afb8..3f0655b13 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -45,7 +45,8 @@ Build Feature — Autonomous implementation
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
   - **If** `group` non-null → hold it as `GROUP`.
@@ -1069,7 +1070,7 @@ This step checks the whole feature against the plan after the last group, and ag
      Context: You are a subagent in the Build phase running in parallel with another agent. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `tmp/bkit-diff-{FID}.md` (the run's diff).
      Create: `docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md`.
-4. Wait for all subagents to complete, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
+4. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-challenge --file="{STATUS}" --attempt=next --agent=bkit-build-challenge-1 --agent=bkit-build-challenge-2 --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md --field=round={CHALLENGE_ROUND} --number=11 --post --title="Build Challenge" --message="chore({FID}): build-challenge attempt <attempt>"
    ```
diff --git a/.cursor/commands/bkit-debug.md b/.cursor/commands/bkit-debug.md
index 1a8240efe..6a4474eb1 100644
--- a/.cursor/commands/bkit-debug.md
+++ b/.cursor/commands/bkit-debug.md
@@ -45,7 +45,7 @@ Debug Feature — Autonomous diagnosis and remediation
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
   - Explicit references and `[local]` override saved evidence.
diff --git a/.cursor/commands/bkit-design.md b/.cursor/commands/bkit-design.md
index 375356f79..0da55270a 100644
--- a/.cursor/commands/bkit-design.md
+++ b/.cursor/commands/bkit-design.md
@@ -44,7 +44,8 @@ Design Feature — Autonomous design phase
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
@@ -362,7 +363,7 @@ Design Feature — Autonomous design phase
      Context: You are a subagent in the Design phase running in parallel with another agent. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/design-v1-draft.md`, `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/design-review-2.md`.
-2. Wait for all subagents to complete, then finish — `verdict` = worst of the two (`FAIL > CONCERNS > PASS`):
+2. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the two (`FAIL > CONCERNS > PASS`):
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=design --step=design-review --attempt=1 --agent=bkit-design-review-1 --agent=bkit-design-review-2 --artifact=docs/plans/{YYYYMM}/logs/{FID}/design-review-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/design-review-2.md --message="chore({FID}): design-review" --number=6 --post --title="Design Review"
    ```
diff --git a/.cursor/commands/bkit-plan.md b/.cursor/commands/bkit-plan.md
index 6cb88f922..df27560a6 100644
--- a/.cursor/commands/bkit-plan.md
+++ b/.cursor/commands/bkit-plan.md
@@ -44,7 +44,8 @@ Plan Feature — Autonomous plan generation
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
@@ -318,7 +319,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      Context: You are a subagent in the Plan phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_PLAN}`, `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_CHECK}`, `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/related-deferrals.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-failures.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-scope-check.md`.
-3. Wait for all subagents to complete, then finish — `verdict` = worst of the three (`FAIL > CONCERNS > PASS`), `failures` = their sum:
+3. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the three (`FAIL > CONCERNS > PASS`), `failures` = their sum:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=plan --step=plan-review --attempt=next --agent=bkit-plan-review-1 --agent=bkit-plan-review-2 --agent=bkit-plan-scope-check --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-review-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-review-2.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-scope-check.md --message="chore({FID}): review-plan" --number=5 --post --title="Review Plan"
    ```
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index 27a34792a..1f6c7320a 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -44,7 +44,7 @@ Ship Feature — Autonomous merge and archive
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, unless Step 1 or 2 routed elsewhere, `"{BKIT}" status resume --workflow=ship --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`. For `number` from 3 through 10, return to Step 3 instead, which compares recorded feature coverage before reusing completed agents.
 - **Status:** `$BOOK_ROOT/.../status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 12 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 91d8636e0..95192cd7b 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -49,7 +49,8 @@ $ARGUMENTS
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
   - **If** `group` non-null → hold it as `GROUP`.
@@ -1073,7 +1074,7 @@ This step checks the whole feature against the plan after the last group, and ag
      Context: You are a subagent in the Build phase running in parallel with another agent. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `tmp/bkit-diff-{FID}.md` (the run's diff).
      Create: `docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md`.
-4. Wait for all subagents to complete, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
+4. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the reports (`FAIL > CONCERNS > PASS`), `failures` = their sum. **If** `CHALLENGE_SIZE` = small → drop the `--agent=bkit-build-challenge-1` / `--artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md` pair:
    ```bash
    "{BKIT}" steps finish --workflow=build --step=build-challenge --file="{STATUS}" --attempt=next --agent=bkit-build-challenge-1 --agent=bkit-build-challenge-2 --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/build-challenge-2.md --field=round={CHALLENGE_ROUND} --number=11 --post --title="Build Challenge" --message="chore({FID}): build-challenge attempt <attempt>"
    ```
diff --git a/.opencode/commands/bkit-debug.md b/.opencode/commands/bkit-debug.md
index efcee720b..193a13257 100644
--- a/.opencode/commands/bkit-debug.md
+++ b/.opencode/commands/bkit-debug.md
@@ -49,7 +49,7 @@ $ARGUMENTS
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
   - Explicit references and `[local]` override saved evidence.
diff --git a/.opencode/commands/bkit-design.md b/.opencode/commands/bkit-design.md
index 69cd81ad6..060c40d45 100644
--- a/.opencode/commands/bkit-design.md
+++ b/.opencode/commands/bkit-design.md
@@ -48,7 +48,8 @@ $ARGUMENTS
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
@@ -366,7 +367,7 @@ $ARGUMENTS
      Context: You are a subagent in the Design phase running in parallel with another agent. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/design-v1-draft.md`, `docs/plans/{YYYYMM}/logs/{FID}/design-input-{RUN}.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/design-review-2.md`.
-2. Wait for all subagents to complete, then finish — `verdict` = worst of the two (`FAIL > CONCERNS > PASS`):
+2. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the two (`FAIL > CONCERNS > PASS`):
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=design --step=design-review --attempt=1 --agent=bkit-design-review-1 --agent=bkit-design-review-2 --artifact=docs/plans/{YYYYMM}/logs/{FID}/design-review-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/design-review-2.md --message="chore({FID}): design-review" --number=6 --post --title="Design Review"
    ```
diff --git a/.opencode/commands/bkit-plan.md b/.opencode/commands/bkit-plan.md
index 0b6b33544..82fe7093d 100644
--- a/.opencode/commands/bkit-plan.md
+++ b/.opencode/commands/bkit-plan.md
@@ -48,7 +48,8 @@ $ARGUMENTS
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
@@ -322,7 +323,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
      Context: You are a subagent in the Plan phase running in parallel with two other agents. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
      Read: `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_PLAN}`, `docs/plans/{YYYYMM}/logs/{FID}/{REVIEW_CHECK}`, `docs/plans/{YYYYMM}/logs/{FID}/plan-input-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-issues.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/related-deferrals.md`, `docs/plans/{YYYYMM}/logs/{FID}/related-failures.md`.
      Create: `docs/plans/{YYYYMM}/logs/{FID}/plan-scope-check.md`.
-3. Wait for all subagents to complete, then finish — `verdict` = worst of the three (`FAIL > CONCERNS > PASS`), `failures` = their sum:
+3. Apply **Interrupted review** recovery, then finish — `verdict` = worst of the three (`FAIL > CONCERNS > PASS`), `failures` = their sum:
    ```bash
    "{BKIT}" steps finish --file="{STATUS}" --workflow=plan --step=plan-review --attempt=next --agent=bkit-plan-review-1 --agent=bkit-plan-review-2 --agent=bkit-plan-scope-check --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-review-1.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-review-2.md --artifact=docs/plans/{YYYYMM}/logs/{FID}/plan-scope-check.md --message="chore({FID}): review-plan" --number=5 --post --title="Review Plan"
    ```
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index 8581ab93a..d3bf431a8 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -48,7 +48,7 @@ $ARGUMENTS
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, unless Step 1 or 2 routed elsewhere, `"{BKIT}" status resume --workflow=ship --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`. For `number` from 3 through 10, return to Step 3 instead, which compares recorded feature coverage before reusing completed agents.
 - **Status:** `$BOOK_ROOT/.../status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 12 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index c88e21402..2d82e3d6b 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -207,7 +207,16 @@ export function promptHeader(agent) {
         if (field)
             fields.push(field);
     }
-    return { verdicts, fields };
+    const template = lines.slice(start).join("\n").split("\n```")[0];
+    const sections = template
+        .split("\n")
+        .filter((line) => /^## /.test(line))
+        .map((heading) => ({
+        heading,
+        placeholder: reportSection(template, heading).body.trim(),
+        allowNone: /`None`/.test(reportSection(template, heading).body),
+    }));
+    return { verdicts, fields, sections };
 }
 /** Allowed verdicts from a prompt's own `Verdict: A | B | C [note]` output line. */
 export const promptVerdicts = (agent) => promptHeader(agent).verdicts;
@@ -330,6 +339,40 @@ function artifactProblem(cwd, rel) {
         return `${rel} is empty`;
     return undefined;
 }
+const REVIEW_AGENTS = new Set([
+    "bkit-plan-review-1",
+    "bkit-plan-review-2",
+    "bkit-plan-scope-check",
+    "bkit-design-review-1",
+    "bkit-design-review-2",
+    "bkit-build-challenge-1",
+    "bkit-build-challenge-2",
+]);
+/** A repair may create a missing report, but never follow a redirected path. */
+function repairableReport(cwd, artifact) {
+    if (isUrl(artifact))
+        return false;
+    const relative = path.relative(cwd, path.resolve(cwd, artifact));
+    if (!relative || relative.startsWith("..") || path.isAbsolute(relative))
+        return false;
+    let current = cwd;
+    const parts = relative.split(path.sep);
+    for (const [i, part] of parts.entries()) {
+        current = path.join(current, part);
+        let stat;
+        try {
+            stat = fs.lstatSync(current);
+        }
+        catch (error) {
+            if (error instanceof Error && "code" in error && error.code === "ENOENT")
+                return true;
+            throw error;
+        }
+        if (stat.isSymbolicLink() || (i === parts.length - 1 ? !stat.isFile() : !stat.isDirectory()))
+            return false;
+    }
+    return true;
+}
 /** `failures` agrees with `verdict`: PASS => 0, FAIL => > 0, CONCERNS => >= 0. */
 export function failuresProblem(verdict, failures) {
     if (failures === undefined || verdict === undefined)
@@ -1084,7 +1127,13 @@ async function finish(ctx) {
         ...derivedArtifacts,
     ];
     // Artifacts first: every one present, non-empty, inside the working directory.
-    const bad = artifacts.map((a) => artifactProblem(ctx.cwd, a)).filter(Boolean);
+    const reportRepairs = artifacts.map((artifact, i) => REVIEW_AGENTS.has(agents[i] ?? "") && repairableReport(ctx.cwd, artifact));
+    const bad = artifacts.flatMap((artifact, i) => {
+        const problem = artifactProblem(ctx.cwd, artifact);
+        if (REVIEW_AGENTS.has(agents[i] ?? "") && !reportRepairs[i])
+            return [problem ?? `${artifact} is not a regular report path`];
+        return problem && !reportRepairs[i] ? [problem] : [];
+    });
     if (bad.length > 0) {
         ctx.log(bad.join("; "));
         return EXIT_ARTIFACT;
@@ -1104,12 +1153,40 @@ async function finish(ctx) {
             const header = promptHeader(agent);
             if (i === 0)
                 allowed = header.verdicts;
+            const missing = artifactProblem(ctx.cwd, artifacts[i]);
+            if (missing) {
+                ctx.log(missing);
+                ctx.emit({ reask: { agent, artifact: artifacts[i] }, problem: missing });
+                return EXIT_INVALID;
+            }
             const read = readHeader(path.resolve(ctx.cwd, artifacts[i]), header.verdicts, [], header.fields);
             if (!read.ok) {
                 ctx.log(read.problem);
                 ctx.emit({ reask: { agent, artifact: artifacts[i] }, problem: read.problem });
                 return read.code;
             }
+            if (REVIEW_AGENTS.has(agent)) {
+                const text = fs
+                    .readFileSync(path.resolve(ctx.cwd, artifacts[i]), "utf-8")
+                    .replace(/<!--[\s\S]*?-->/g, "");
+                const lines = unfencedLines(text);
+                const pending = placeholderLines(path.resolve(ctx.cwd, artifacts[i]));
+                const incomplete = header.sections.filter(({ heading, allowNone, placeholder }) => {
+                    const body = unfencedLines(reportSection(text, heading).body).join("\n").trim();
+                    return (!lines.some((line) => line === heading || line.startsWith(`${heading} `)) ||
+                        !body ||
+                        body === placeholder ||
+                        (!allowNone && /^None\.?$/.test(body)));
+                });
+                if (pending.length || incomplete.length) {
+                    const problem = pending.length
+                        ? `${artifacts[i]}: PENDING left on line(s) ${pending.join(", ")}`
+                        : `${artifacts[i]}: incomplete section(s) ${incomplete.map((s) => s.heading).join(", ")}`;
+                    ctx.log(problem);
+                    ctx.emit({ reask: { agent, artifact: artifacts[i] }, problem });
+                    return EXIT_INVALID;
+                }
+            }
             const wrong = bodyProblem(ctx, agent, artifacts[i], header.fields, read.fields, read.verdict);
             if (wrong !== undefined) {
                 ctx.log(wrong);
@@ -1991,7 +2068,7 @@ export const stepsCommand = {
                 [EXIT_NO_STATUS]: "status.jsonl is not valid NDJSON",
                 [EXIT_EMPTY]: "an --agent's artifact is missing or empty (nothing written)",
                 [EXIT_PENDING]: "an --agent's header still has a PENDING field — re-ask it (nothing written)",
-                [EXIT_INVALID]: "an --agent's header is invalid (no verdict:end, a value outside its set, Failures disagreeing with Verdict) — re-ask it (nothing written)",
+                [EXIT_INVALID]: "an --agent's header or review report is incomplete or invalid, including a missing or empty safe paired reviewer report — re-ask it (nothing written)",
                 [EXIT_ARTIFACT]: "an --artifact is missing, empty, or outside the working directory (nothing written)",
                 [EXIT_COMMIT]: "nothing written, nothing committed: the commit failed and the row was rolled back",
                 [EXIT_FOREIGN_PATH]: "nothing written, nothing committed: a path that was dirty before an in-place run changed during it",
diff --git a/docs/testing.md b/docs/testing.md
index 380699e23..3ba3bb0fb 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -669,6 +669,8 @@ See `.bkit/workflows.md` § Test and release mechanics (Commit-message force tag
 
 ## Repository test patterns
 
+Interrupted-review fixtures in `commands/workflow/steps.test.ts` exercise missing, empty, pending and truncated reports through `steps finish`. They require complete unfenced output sections, preserve report bytes and completed siblings on refusal, and prove that completing the same report writes exactly one row on the original attempt. Workflow-shape and catalogue-parity audits check successful current-dispatch completion and one shared continuation allowance across hosts and trackers.
+
 > **Project slot:** Runner behavior, fixture contracts and checks for existing subsystems.
 
 ### Local test sleep prevention
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 07a53a1f3..bf9466a2b 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -4,7 +4,7 @@
     "reason": "initial baseline for #1028"
   },
   "workflows": {
-    "ceiling": 57977,
+    "ceiling": 57953,
     "reason": "initial baseline for #1028"
   }
 }
