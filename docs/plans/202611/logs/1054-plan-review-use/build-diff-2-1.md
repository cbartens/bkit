diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index e507ed2b1..7fa0a5e2c 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -47,7 +47,7 @@ description: "Build Feature — Autonomous implementation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
diff --git a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
index 87da373c8..9a5cbd2ec 100644
--- a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
@@ -47,7 +47,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
   - Explicit references and `[local]` override saved evidence.
diff --git a/.agents/plugins/bkit/skills/bkit-design/SKILL.md b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
index 94ec461d2..db1aca3a0 100644
--- a/.agents/plugins/bkit/skills/bkit-design/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
@@ -46,7 +46,7 @@ description: "Design Feature — Autonomous design phase"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
diff --git a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
index d13ad072f..418b1b25e 100644
--- a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
@@ -46,7 +46,7 @@ description: "Plan Feature — Autonomous plan generation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index 9d608a959..16eb1ab7c 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -46,7 +46,7 @@ description: "Ship Feature — Autonomous merge and archive"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, unless Step 1 or 2 routed elsewhere, `"{BKIT}" status resume --workflow=ship --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`. For `number` from 3 through 10, return to Step 3 instead, which compares recorded feature coverage before reusing completed agents.
 - **Status:** `$BOOK_ROOT/.../status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 12 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 7c1204c9d..7da7d5e15 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -47,7 +47,7 @@ description: "Build Feature — Autonomous implementation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
diff --git a/.agents/skills/bkit-debug/SKILL.md b/.agents/skills/bkit-debug/SKILL.md
index 527f7123b..f85004dc4 100644
--- a/.agents/skills/bkit-debug/SKILL.md
+++ b/.agents/skills/bkit-debug/SKILL.md
@@ -47,7 +47,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
   - Explicit references and `[local]` override saved evidence.
diff --git a/.agents/skills/bkit-design/SKILL.md b/.agents/skills/bkit-design/SKILL.md
index 75ca2bd2d..18c121734 100644
--- a/.agents/skills/bkit-design/SKILL.md
+++ b/.agents/skills/bkit-design/SKILL.md
@@ -46,7 +46,7 @@ description: "Design Feature — Autonomous design phase"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
diff --git a/.agents/skills/bkit-plan/SKILL.md b/.agents/skills/bkit-plan/SKILL.md
index 8104236a6..579099123 100644
--- a/.agents/skills/bkit-plan/SKILL.md
+++ b/.agents/skills/bkit-plan/SKILL.md
@@ -46,7 +46,7 @@ description: "Plan Feature — Autonomous plan generation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index d2054e0e2..192933a22 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -46,7 +46,7 @@ description: "Ship Feature — Autonomous merge and archive"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, unless Step 1 or 2 routed elsewhere, `"{BKIT}" status resume --workflow=ship --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`. For `number` from 3 through 10, return to Step 3 instead, which compares recorded feature coverage before reusing completed agents.
 - **Status:** `$BOOK_ROOT/.../status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 12 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index c9e8a911c..5014300e8 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -234,7 +234,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 | **Commands** | Protocol | all 6 | Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info` (before it, the lookup expression); stdout is `key: value` text (see `.bkit/cli.md`); exit non-zero with no `Route:` → **Failure Path**; exit 80 → mapped MCP tool (auto: **Failure Path**); exit 81 → end turn, re-run block; a flag still holding a literal `{PLACEHOLDER}` exits 2. |
 | **CI wait turn-loop** | Protocol | build, debug | CI-wait block exits 81 (or 80) → resolve the poll in the agent turn loop, then re-run the block with the result. |
 | **Friction** | Contract | all 6 | Manual installs, rework, repeated tool failures, destructive backouts → append `.bkit/friction.jsonl` rows → continue or escalate; never replaces **Failure Path**. Owner pauses are not the agent's to log: `status row --type=owner-pause` writes their `human-confirm` row. |
-| **Finish** | Contract | design, plan, build, debug, ship | `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt, checks what the gate checks, writes the row, commits, prints `comment`. Across agents: the worst verdict, `Failures` summed, a `true \| false` field true when any agent sets it true, any other field from the first agent that sets it. Exit 5 or 6 → re-ask `reask.agent` to repair its refused report, re-run the block; still non-zero → **Failure Path**. Review fan-in requires successful current-dispatch host completion and shares one continuation per reviewer across turn-limit interruption and report repair, preserving the existing report, findings, siblings and round. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run the block; the attempt is unchanged. Exit 82 → the commit failed and the row stays in `status.jsonl` (another writer appended after it) → **Failure Path**. |
+| **Finish** | Contract | design, plan, build, debug, ship | `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt, checks what the gate checks, writes the row, commits, prints `comment`. Across agents: the worst verdict, `Failures` summed, a `true \| false` field true when any agent sets it true, any other field from the first agent that sets it. Exit 5 or 6 → re-ask `reask.agent` to repair its refused report and retry once. Continue after success; a failed retry takes **Failure Path**. Review fan-in requires successful current-dispatch host completion and shares one continuation per reviewer across turn-limit interruption and report repair, preserving the existing report, findings, siblings and round. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run the block; the attempt is unchanged. Exit 82 → the commit failed and the row stays in `status.jsonl` (another writer appended after it) → **Failure Path**. |
 | **Resume** | Contract | design, plan, build, debug, ship | After Step 2, `bkit status resume` folds status.jsonl and names the step after the last `DONE` step of the active `IN_PROGRESS` run; for build, `workflows start` also prints the run's `OPEN` decision, or a `DECIDED` / `ASSUMED` one no `build-decision` row names, as `openDecision`; for debug, `status resume` also prints Step 3's test round (`testVerdict`, `testSource`, `normalAttempt`). |
 | **Plan** | Contract | build | The plan path, in task-block form, with the `bkit.workflows.tasks` group caps held at Step 1; one group per pass of the execute-verify loop; tasks tick `[x]` only in verify. |
 | **Status** | Contract | design, plan, build, debug, ship | `status.jsonl` = append-only NDJSON event log, folded to the run array; `step-done` carries `parentSha` captured at step start plus optional `verdict`, `failures`, `attempt`, `strategy`; build adds `group`, debug a `workflow-meta` `debugAttempt`. |
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 824be6ba6..0c1612394 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -63,6 +63,28 @@ describe("interrupted reviewers", () => {
   });
 });
 
+describe("finish repair", () => {
+  it("continues after a successful finish repair in every phase", () => {
+    const failedRetry =
+      /\b(?:if|when)\b[^.!?]*(?:\b(?:fail|fails|failed|unsuccessful)\b|non[- ]?zero)[^.!?]*\bFailure Path\b/i;
+    const unlessSuccessful =
+      /\bunless\b[^.!?]*(?:\b(?:succeeds?|successful)\b|\b(?:exit|returns?)\s+0\b)[^.!?]*\bFailure Path\b/i;
+    for (const phase of PHASES) {
+      const finish = bulletBlock(workflow(phase), "Finish").replace(/[*`]/g, "");
+      const repair = finish.slice(finish.indexOf("Exit 5"), finish.indexOf("Exit 8"));
+      expect(repair, phase).toContain("reask.agent");
+      const retryAt = repair.search(/\b(?:retry|re-run)\b/i);
+      expect(retryAt, phase).toBeGreaterThanOrEqual(0);
+      const afterRetry = repair.slice(retryAt);
+      expect(afterRetry, phase).toContain("Failure Path");
+      expect(
+        [failedRetry, unlessSuccessful].some((condition) => condition.test(afterRetry)),
+        `${phase}: a successful repair must continue`,
+      ).toBe(true);
+    }
+  });
+});
+
 /** The text of one `## ` section, found by a pattern on its heading line. */
 function section(text: string, heading: RegExp): string {
   const lines = text.split("\n");
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index c7032f9ff..cda251993 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -45,7 +45,7 @@ description: "Build Feature — Autonomous implementation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
index 05047fcde..45640bb29 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
@@ -45,7 +45,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
   - Explicit references and `[local]` override saved evidence.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
index de6e264fb..94fab07a1 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
@@ -44,7 +44,7 @@ description: "Design Feature — Autonomous design phase"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
index abb793118..a14da9461 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
@@ -44,7 +44,7 @@ description: "Plan Feature — Autonomous plan generation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
index 4f827156e..c392a5e91 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
@@ -44,7 +44,7 @@ description: "Ship Feature — Autonomous merge and archive"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, unless Step 1 or 2 routed elsewhere, `"{BKIT}" status resume --workflow=ship --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`. For `number` from 3 through 10, return to Step 3 instead, which compares recorded feature coverage before reusing completed agents.
 - **Status:** `$BOOK_ROOT/.../status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 12 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 6f1bebb41..8e8c19a88 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -45,7 +45,7 @@ description: "Build Feature — Autonomous implementation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
diff --git a/.bkit/core/workflows/bkit-debug.md b/.bkit/core/workflows/bkit-debug.md
index 7853e156c..c6728cd64 100644
--- a/.bkit/core/workflows/bkit-debug.md
+++ b/.bkit/core/workflows/bkit-debug.md
@@ -45,7 +45,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
   - Explicit references and `[local]` override saved evidence.
diff --git a/.bkit/core/workflows/bkit-design.md b/.bkit/core/workflows/bkit-design.md
index 4734f9608..f0083a036 100644
--- a/.bkit/core/workflows/bkit-design.md
+++ b/.bkit/core/workflows/bkit-design.md
@@ -44,7 +44,7 @@ description: "Design Feature — Autonomous design phase"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
diff --git a/.bkit/core/workflows/bkit-plan.md b/.bkit/core/workflows/bkit-plan.md
index ea364f293..d2ef24fce 100644
--- a/.bkit/core/workflows/bkit-plan.md
+++ b/.bkit/core/workflows/bkit-plan.md
@@ -44,7 +44,7 @@ description: "Plan Feature — Autonomous plan generation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index 9f29f7a01..755e321b6 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -44,7 +44,7 @@ description: "Ship Feature — Autonomous merge and archive"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, unless Step 1 or 2 routed elsewhere, `"{BKIT}" status resume --workflow=ship --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`. For `number` from 3 through 10, return to Step 3 instead, which compares recorded feature coverage before reusing completed agents.
 - **Status:** `$BOOK_ROOT/.../status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 12 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index b0c77aa29..ae8fca126 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -3081,10 +3081,11 @@ Continue from the interrupted sub-step only after the retry is verified.
 - carriers: workflow all except `bkit-auto`
 
 ```text
-**Finish:** `bkit steps finish` {{work}}, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`{{attempt?}}.
+**Finish:** `bkit steps finish` {{work}}, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`{{attempt?}}.
 ```
 
 ```retired
+**Finish:** `bkit steps finish` {{work}}, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`{{attempt?}}.
 **Finish:** `bkit steps finish` validates reports, {{work}}, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Repair '<reask.artifact>': <problem>. Preserve work."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook error, retry unchanged attempt. Hold `verdict`, `fields`{{attempt?}}.
 **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, {{work}}, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' was refused: <problem>. Fix that in the file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields{{attempt?}}.
 **Finish:** `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, {{work}}, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again with `"Your prior output '<reask.artifact>' has an invalid header. Re-emit only its header fields + '<!-- verdict:end -->' at top of that file. Do not redo work."` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run this block — the step's attempt is unchanged. Hold `verdict` as the step's verdict, `fields` as its other header fields{{attempt?}}.
@@ -9832,7 +9833,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 | **Commands** | Protocol | all 6 | Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info` (before it, the lookup expression); stdout is `key: value` text (see `.bkit/cli.md`); exit non-zero with no `Route:` → **Failure Path**; exit 80 → mapped MCP tool (auto: **Failure Path**); exit 81 → end turn, re-run block; a flag still holding a literal `{PLACEHOLDER}` exits 2. |
 | **CI wait turn-loop** | Protocol | build, debug | CI-wait block exits 81 (or 80) → resolve the poll in the agent turn loop, then re-run the block with the result. |
 | **Friction** | Contract | all 6 | Manual installs, rework, repeated tool failures, destructive backouts → append `.bkit/friction.jsonl` rows → continue or escalate; never replaces **Failure Path**. Owner pauses are not the agent's to log: `status row --type=owner-pause` writes their `human-confirm` row. |
-| **Finish** | Contract | design, plan, build, debug, ship | `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt, checks what the gate checks, writes the row, commits, prints `comment`. Across agents: the worst verdict, `Failures` summed, a `true \| false` field true when any agent sets it true, any other field from the first agent that sets it. Exit 5 or 6 → re-ask `reask.agent` to repair its refused report, re-run the block; still non-zero → **Failure Path**. Review fan-in requires successful current-dispatch host completion and shares one continuation per reviewer across turn-limit interruption and report repair, preserving the existing report, findings, siblings and round. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run the block; the attempt is unchanged. Exit 82 → the commit failed and the row stays in `status.jsonl` (another writer appended after it) → **Failure Path**. |
+| **Finish** | Contract | design, plan, build, debug, ship | `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt, checks what the gate checks, writes the row, commits, prints `comment`. Across agents: the worst verdict, `Failures` summed, a `true \| false` field true when any agent sets it true, any other field from the first agent that sets it. Exit 5 or 6 → re-ask `reask.agent` to repair its refused report and retry once. Continue after success; a failed retry takes **Failure Path**. Review fan-in requires successful current-dispatch host completion and shares one continuation per reviewer across turn-limit interruption and report repair, preserving the existing report, findings, siblings and round. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run the block; the attempt is unchanged. Exit 82 → the commit failed and the row stays in `status.jsonl` (another writer appended after it) → **Failure Path**. |
 | **Resume** | Contract | design, plan, build, debug, ship | After Step 2, `bkit status resume` folds status.jsonl and names the step after the last `DONE` step of the active `IN_PROGRESS` run; for build, `workflows start` also prints the run's `OPEN` decision, or a `DECIDED` / `ASSUMED` one no `build-decision` row names, as `openDecision`; for debug, `status resume` also prints Step 3's test round (`testVerdict`, `testSource`, `normalAttempt`). |
 | **Plan** | Contract | build | The plan path, in task-block form, with the `bkit.workflows.tasks` group caps held at Step 1; one group per pass of the execute-verify loop; tasks tick `[x]` only in verify. |
 | **Status** | Contract | design, plan, build, debug, ship | `status.jsonl` = append-only NDJSON event log, folded to the run array; `step-done` carries `parentSha` captured at step start plus optional `verdict`, `failures`, `attempt`, `strategy`; build adds `group`, debug a `workflow-meta` `debugAttempt`. |
diff --git a/.bkit/version b/.bkit/version
index aced7061f..1ca42f039 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,11 +12,11 @@
     ".bkit/.env.example": "6bf0e90fae894711f951811a122424eb8eaec00bcc0c0bfdafcc2750927b4daf",
     ".opencode/opencode.json": "37a299e11dd7e9d28fd3a212fdf3ac990ba656998263d47731285d30192f0397",
     ".claude/commands/bkit-auto.md": "023c394a82a09e02bd7cc28affba340720bfc193807366b1d560e189d542b560",
-    ".claude/commands/bkit-build.md": "5234fb9bcda669ef3835ae905113b0572a0583726a1f4773fb115d65742c9fd0",
-    ".claude/commands/bkit-debug.md": "882f32e7de530e05d404228bc8ffab333ed26fdf7f2470ed7e97cabfccdc3347",
-    ".claude/commands/bkit-design.md": "6ed38649c4e38a91a580ba5efadab1d04dc774bf9d2d76ea560143b7fd99686e",
-    ".claude/commands/bkit-plan.md": "e672d66e32e171a8398dfd33031de82c3954831565725932f9bd235110ef512a",
-    ".claude/commands/bkit-ship.md": "0c0922b57a641a3681efd4950a986bcde5c38417d2f0316cef7fc4bb2d28e9bb",
+    ".claude/commands/bkit-build.md": "e1aa965cd3c8b67c9b1b49b67a43d37876a011c3e4e5bc55568cb6246f8911a5",
+    ".claude/commands/bkit-debug.md": "ed070f82a678123bd749a2eb918bb8df4518dcb930bedffbd163ab2d1de79f36",
+    ".claude/commands/bkit-design.md": "46f0180a3ff5b34752baf92702fa1f3f1aae7867d874d281cfac7a3ade4853e5",
+    ".claude/commands/bkit-plan.md": "9e01f6b68e6d0f9854cb08d1730f727940ff1be04c5463db6a162cc7e9a822e8",
+    ".claude/commands/bkit-ship.md": "5767366ac36dfbeb212fe9712cab1be0b88cf36188840f870857034fbf51aaa0",
     ".claude/agents/bkit-build-challenge-1.md": "513e6ce823b227acf36afb4a9b53e3ba750707f2be8d48df7b8467c37627a60d",
     ".claude/agents/bkit-build-challenge-2.md": "e3e9919c8e5ee8c9e1eb38c7e354b3f72ac7e7c4255000b31e589bf6d00d2d86",
     ".claude/agents/bkit-build-install-skills.md": "e2e1138d445ff7e052821b96a2d2801e4bb1558400fbf4f68d664b4e20284a7e",
@@ -44,11 +44,11 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "d1ebe87268a53f6a6e73dbfc530c3a383fa2c9c67a6a4165d3d302fc3034605d",
     ".claude/agents/bkit-utility-update-documentation.md": "8fad1b7393ebd43d35b5f4205e5608639d51e18f7a1e8efcf8f0ffb21ca61cd9",
     ".cursor/commands/bkit-auto.md": "215bd415eed342587ed2af5c15de381cf58831f461ff8d7bcea76cb0dfd88728",
-    ".cursor/commands/bkit-build.md": "ce7a2cb365770f55883e772b43f2f3fb147097e19dce93e46012c891dfbf5e21",
-    ".cursor/commands/bkit-debug.md": "321d9b19852e755397b0da15149d82460347e2661d582e43b052d2bafb8e558c",
-    ".cursor/commands/bkit-design.md": "f5b31d95ff6a4349111a7e883a72435d6234cc494f23c7f087595c1508a41ff5",
-    ".cursor/commands/bkit-plan.md": "6fa7e966f789ec51d725f398c4bb7ae4fe879a787de32602f8f41121ee60d131",
-    ".cursor/commands/bkit-ship.md": "f8dfe805396566a9251fe330a7149f13c0f4e6e1eda953d3ce58931200b0236c",
+    ".cursor/commands/bkit-build.md": "02f64800471ce49778b591f2ee443e4e24b010973b29595a15d21c6cc812cbc5",
+    ".cursor/commands/bkit-debug.md": "f82d4d252f3f1c08608b08159f7756a6fbdc5b2b2a27a05a467cbf408090ae37",
+    ".cursor/commands/bkit-design.md": "7d87abb83f0ecd68632337226a3d403304b72f0dd57abc2ee067d25d1ca3d79f",
+    ".cursor/commands/bkit-plan.md": "28bed6dd3f07d34def080ccc9e09e3c21ac2f7252d238265fe1609d2f63c758c",
+    ".cursor/commands/bkit-ship.md": "b7d4dc605d83bf98c6c22fa05df73243f8a193a28c87f26c145bdc818bdfbff9",
     ".cursor/agents/bkit-build-challenge-1.md": "1c015fe14d6fb1ab88b07f76c8203b4df87e53f9219c2054a125df9fcfc3faa3",
     ".cursor/agents/bkit-build-challenge-2.md": "8704d2681348c8147b2c630ac182f4f4c324d1097dc2e8bb6d43059fc31abaa8",
     ".cursor/agents/bkit-build-install-skills.md": "82b0b0cb142aa8bbba872dd63cc778142ab6095043dc121253e4d60c573c6d29",
@@ -102,11 +102,11 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "330190e848f57ab86c9a70f004680a4229d3e350ef33fae3a0b3207cccfde03a",
     ".opencode/agents/bkit-utility-update-documentation.md": "0f7bbea9649d339d1c0f658c05f37bf2573666e482b411422c874d15c3867b7c",
     ".opencode/commands/bkit-auto.md": "a4cc36d6b9e87eb9c9f54d7d8cc98ed5ca0ca2d1ccf77d4747b33dd165dc472e",
-    ".opencode/commands/bkit-build.md": "8392feec3ad9d1874b8d552e7b10438db26eda2aa72afa8b8d5abab219b7d053",
-    ".opencode/commands/bkit-debug.md": "f496e330dd6ae2838885d47d225d0e2f432deac34b530bb99c16e606adc016aa",
-    ".opencode/commands/bkit-design.md": "31a5920fb8a5d2893db8da607023eeb067968720b8d469578f1c5e1fca61cf2d",
-    ".opencode/commands/bkit-plan.md": "71d0b86c6277b0e61f92e0796a8352edfa5543f3e06958888ea962c1e7cc1237",
-    ".opencode/commands/bkit-ship.md": "c4ef81995350f2c3611edaed0d113ee7718db12fe331fb06eafc67d8243242e7",
+    ".opencode/commands/bkit-build.md": "d3c6a517f4f0d6375421c231eedc9f3ad2af6a4f7e0161915d3522b2ed086e1d",
+    ".opencode/commands/bkit-debug.md": "f2376b925aa8ce83780ce35d12057c63ccf488f0949ab8cd5bd5ce5c7109785b",
+    ".opencode/commands/bkit-design.md": "9e477a9141dbcd3dc81eb4460b36520ac836de76239ab35b2c80051e65eae15b",
+    ".opencode/commands/bkit-plan.md": "b4df0fc92051cfeb14a3ff2a9f53186bc4d2537b8cc61b2da36bfee8015b0bdf",
+    ".opencode/commands/bkit-ship.md": "2801054f96d53b87614fceeed0ad63c442ec2aeae41e8fcbd20f1bcb6e43fbee",
     ".claude/agents/bkit-design-spike.md": "8b7a554bba8c71ea87b6c7f2bd03040eba935c5e43c4b9a5aae95aba38ae9b97",
     ".cursor/agents/bkit-design-spike.md": "48b55be3ef17eb0511d96464242a0e9bad6fc8001bbda91e6e44968d8ec48719",
     ".opencode/agents/bkit-design-spike.md": "6f74bb71e7b4423f96babc72f129202d2a232fc3c227886c4430a87f9ab471ba",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "beb175bb3d2c95d53a292da7dc1d22b481d19820e5d73bce92d4ea8a99c7fb42",
     ".bkit/prompts.md": "719c020965b46c6b1e7b9baa4dbc9bc44122b749633f2012b18a49504ae2e267",
     ".bkit/trackers.md": "489175623dcfeb76714039dd334024797f1a3a22fd57be1ea2ca7c06f32f9623",
-    ".bkit/workflows.md": "16bdb204127edb14b729ffa48d952c89ccf0101d4ec2033d43c7fffe7538dacd",
+    ".bkit/workflows.md": "f18ffaae09ea638c7a9ffd2f814b172df41c27d719e35d9c5ff0a9ac1c93372e",
     ".bkit/README.md": "76da76193945362dbf7908c9ede6ffc456f783218c110e6ad98d0e737475d98a",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "ae6358523d8033cf3ccdb6bb306e91f3feaa702effd8b73ecd838c1ace04fa87",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 499393b2f..43cef1cfa 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -234,7 +234,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 | **Commands** | Protocol | all 6 | Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info` (before it, the lookup expression); stdout is `key: value` text (see `.bkit/cli.md`); exit non-zero with no `Route:` → **Failure Path**; exit 80 → mapped MCP tool (auto: **Failure Path**); exit 81 → end turn, re-run block; a flag still holding a literal `{PLACEHOLDER}` exits 2. |
 | **CI wait turn-loop** | Protocol | build, debug | CI-wait block exits 81 (or 80) → resolve the poll in the agent turn loop, then re-run the block with the result. |
 | **Friction** | Contract | all 6 | Manual installs, rework, repeated tool failures, destructive backouts → append `.bkit/friction.jsonl` rows → continue or escalate; never replaces **Failure Path**. Owner pauses are not the agent's to log: `status row --type=owner-pause` writes their `human-confirm` row. |
-| **Finish** | Contract | design, plan, build, debug, ship | `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt, checks what the gate checks, writes the row, commits, prints `comment`. Across agents: the worst verdict, `Failures` summed, a `true \| false` field true when any agent sets it true, any other field from the first agent that sets it. Exit 5 or 6 → re-ask `reask.agent` to repair its refused report, re-run the block; still non-zero → **Failure Path**. Review fan-in requires successful current-dispatch host completion and shares one continuation per reviewer across turn-limit interruption and report repair, preserving the existing report, findings, siblings and round. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run the block; the attempt is unchanged. Exit 82 → the commit failed and the row stays in `status.jsonl` (another writer appended after it) → **Failure Path**. |
+| **Finish** | Contract | design, plan, build, debug, ship | `bkit steps finish` reads each `--agent`'s header from the `--artifact` in the same position, derives the attempt, checks what the gate checks, writes the row, commits, prints `comment`. Across agents: the worst verdict, `Failures` summed, a `true \| false` field true when any agent sets it true, any other field from the first agent that sets it. Exit 5 or 6 → re-ask `reask.agent` to repair its refused report and retry once. Continue after success; a failed retry takes **Failure Path**. Review fan-in requires successful current-dispatch host completion and shares one continuation per reviewer across turn-limit interruption and report repair, preserving the existing report, findings, siblings and round. Exit 8 → nothing written, nothing committed: fix what the hook's message names, then re-run the block; the attempt is unchanged. Exit 82 → the commit failed and the row stays in `status.jsonl` (another writer appended after it) → **Failure Path**. |
 | **Resume** | Contract | design, plan, build, debug, ship | After Step 2, `bkit status resume` folds status.jsonl and names the step after the last `DONE` step of the active `IN_PROGRESS` run; for build, `workflows start` also prints the run's `OPEN` decision, or a `DECIDED` / `ASSUMED` one no `build-decision` row names, as `openDecision`; for debug, `status resume` also prints Step 3's test round (`testVerdict`, `testSource`, `normalAttempt`). |
 | **Plan** | Contract | build | The plan path, in task-block form, with the `bkit.workflows.tasks` group caps held at Step 1; one group per pass of the execute-verify loop; tasks tick `[x]` only in verify. |
 | **Status** | Contract | design, plan, build, debug, ship | `status.jsonl` = append-only NDJSON event log, folded to the run array; `step-done` carries `parentSha` captured at step start plus optional `verdict`, `failures`, `attempt`, `strategy`; build adds `group`, debug a `workflow-meta` `debugAttempt`. |
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index cb53b23aa..a2db26651 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -46,7 +46,7 @@ description: "Build Feature — Autonomous implementation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
diff --git a/.claude/commands/bkit-debug.md b/.claude/commands/bkit-debug.md
index 2b536246a..382aad12b 100644
--- a/.claude/commands/bkit-debug.md
+++ b/.claude/commands/bkit-debug.md
@@ -46,7 +46,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
   - Explicit references and `[local]` override saved evidence.
diff --git a/.claude/commands/bkit-design.md b/.claude/commands/bkit-design.md
index 3553dcbd3..2179b977b 100644
--- a/.claude/commands/bkit-design.md
+++ b/.claude/commands/bkit-design.md
@@ -45,7 +45,7 @@ description: "Design Feature — Autonomous design phase"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
diff --git a/.claude/commands/bkit-plan.md b/.claude/commands/bkit-plan.md
index 615956d73..08ba73d54 100644
--- a/.claude/commands/bkit-plan.md
+++ b/.claude/commands/bkit-plan.md
@@ -45,7 +45,7 @@ description: "Plan Feature — Autonomous plan generation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index c2ac58ab1..e8cb7944d 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -45,7 +45,7 @@ description: "Ship Feature — Autonomous merge and archive"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, unless Step 1 or 2 routed elsewhere, `"{BKIT}" status resume --workflow=ship --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`. For `number` from 3 through 10, return to Step 3 instead, which compares recorded feature coverage before reusing completed agents.
 - **Status:** `$BOOK_ROOT/.../status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 12 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 3f0655b13..360ffceb7 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -45,7 +45,7 @@ Build Feature — Autonomous implementation
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
diff --git a/.cursor/commands/bkit-debug.md b/.cursor/commands/bkit-debug.md
index 6a4474eb1..8a71141f9 100644
--- a/.cursor/commands/bkit-debug.md
+++ b/.cursor/commands/bkit-debug.md
@@ -45,7 +45,7 @@ Debug Feature — Autonomous diagnosis and remediation
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
   - Explicit references and `[local]` override saved evidence.
diff --git a/.cursor/commands/bkit-design.md b/.cursor/commands/bkit-design.md
index 0da55270a..99407b014 100644
--- a/.cursor/commands/bkit-design.md
+++ b/.cursor/commands/bkit-design.md
@@ -44,7 +44,7 @@ Design Feature — Autonomous design phase
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
diff --git a/.cursor/commands/bkit-plan.md b/.cursor/commands/bkit-plan.md
index df27560a6..770538671 100644
--- a/.cursor/commands/bkit-plan.md
+++ b/.cursor/commands/bkit-plan.md
@@ -44,7 +44,7 @@ Plan Feature — Autonomous plan generation
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index 1f6c7320a..cca82bcce 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -44,7 +44,7 @@ Ship Feature — Autonomous merge and archive
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, unless Step 1 or 2 routed elsewhere, `"{BKIT}" status resume --workflow=ship --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`. For `number` from 3 through 10, return to Step 3 instead, which compares recorded feature coverage before reusing completed agents.
 - **Status:** `$BOOK_ROOT/.../status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 12 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 95192cd7b..23926ecce 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -49,7 +49,7 @@ $ARGUMENTS
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DONE`.
diff --git a/.opencode/commands/bkit-debug.md b/.opencode/commands/bkit-debug.md
index 193a13257..c003f6f4d 100644
--- a/.opencode/commands/bkit-debug.md
+++ b/.opencode/commands/bkit-debug.md
@@ -49,7 +49,7 @@ $ARGUMENTS
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
   - Explicit references and `[local]` override saved evidence.
diff --git a/.opencode/commands/bkit-design.md b/.opencode/commands/bkit-design.md
index 060c40d45..ec73f7d54 100644
--- a/.opencode/commands/bkit-design.md
+++ b/.opencode/commands/bkit-design.md
@@ -48,7 +48,7 @@ $ARGUMENTS
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
diff --git a/.opencode/commands/bkit-plan.md b/.opencode/commands/bkit-plan.md
index 82fe7093d..db7c0e56f 100644
--- a/.opencode/commands/bkit-plan.md
+++ b/.opencode/commands/bkit-plan.md
@@ -48,7 +48,7 @@ $ARGUMENTS
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`.
+- **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Require successful host completion of each current reviewer dispatch before `steps finish`, including early verdicts and reused reports. Share **Finish**'s one continuation allowance per agent for a turn-limit interruption or report repair. Resume that agent: `"Complete the same report from collected evidence, preserve findings, disclose evidence gaps, then stop."` Preserve completed siblings and the round. A second interruption, invalid continuation or unproven completion → **Failure Path**.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index d3bf431a8..7c6fa4951 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -48,7 +48,7 @@ $ARGUMENTS
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; `status row --type=owner-pause` logs each owner pause itself, so do not log one; logging does not replace **Failure Path**.
-- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once, then **Failure Path**. Share **Interrupted review**'s allowance when present. Exit 8 → nothing written or committed: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
+- **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Share any **Interrupted review** allowance. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, unless Step 1 or 2 routed elsewhere, `"{BKIT}" status resume --workflow=ship --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`. For `number` from 3 through 10, return to Step 3 instead, which compares recorded feature coverage before reusing completed agents.
 - **Status:** `$BOOK_ROOT/.../status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`, `strategy` (`STANDARD|PIVOT|FINAL`). **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
 - **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 12 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
