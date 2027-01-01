diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate-raised.md b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate-raised.md
index 900756b4f..c16540438 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate-raised.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate-raised.md
@@ -95,7 +95,7 @@ tools:
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
-   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
+   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
      - Identify why each earlier attempt failed and try a different approach.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
index b730fc083..5f706cc61 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
@@ -95,7 +95,7 @@ tools:
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
-   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
+   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
      - Identify why each earlier attempt failed and try a different approach.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
index 064034141..2ad43a108 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
@@ -126,8 +126,8 @@ tools:
 9. **If** `package.json` declares `bkit:generate` → run `pnpm bkit:generate` once after your last code edit. With a supplied helper identity, use `LOCAL_STACK_LOCK_WHO="{HELPER_WHO}" pnpm bkit:generate`. The caller commits the outputs.
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
 10. Run your tasks' `TEST FIRST` files and every other test file you changed, by name, then lint the files you changed and run the repo's typecheck. All must pass.
-    - Use `bkit:test:file` and `bkit:lint:file` when `package.json` declares them, else the repo's own tools with the file paths. NEVER run `bkit tests changed` or a `bkit:gate:*` script: the workflow runs the gate.
-    - Before each run, append `RUN — {command}` to the log with Bash `echo >>`. The helper timer counts a new log line as progress.
+    - Use `BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file {file}` and `bkit:lint:file` when `package.json` declares them, else the repo's own tools with the file paths. NEVER run `bkit tests changed` or a `bkit:gate:*` script: the workflow runs the gate.
+    - Before each run, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`. The helper timer counts a new log line as progress.
     - Before you set `Verdict`, wait for every run you started to end, or stop it by its process ID. NEVER hand back while one is alive.
 11. **If** the tasks are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 12. Set `Verdict` in **Create** with `Edit`:
diff --git a/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md b/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
index a2f908e45..5b0f3eabd 100644
--- a/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
+++ b/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
@@ -90,7 +90,7 @@ tools:
    - Task-runner / build config → merge both sides' task definitions.
    - Ordered database migrations → resequence each new file to sort after every migration applied upstream.
 7. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
-   - Before each run, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
+   - Before each run, and before each run again after exit 81, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
 8. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
diff --git a/.agents/plugins/bkit/agents/bkit-debug-failure-soak.md b/.agents/plugins/bkit/agents/bkit-debug-failure-soak.md
index 10443653d..c4d7c1e3c 100644
--- a/.agents/plugins/bkit/agents/bkit-debug-failure-soak.md
+++ b/.agents/plugins/bkit/agents/bkit-debug-failure-soak.md
@@ -100,7 +100,7 @@ tools:
    - Run web searches only after an instrument-and-observe pass, never before.
 6. **If** this iteration applied a fix:
    - Verify that `git grep --untracked -F '[DEBUG-OBSERVE]'` over the source returns nothing.
-   - Before each run, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
+   - Before each run, and before each run again after exit 81, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`.
    - Run `bkit tests changed --fallback=bkit:gate:static-unit`, and record pass or fail in the log entry.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
 7. Log the step: append the entry at EOF with Bash `echo {log entry} >> {output}`.
diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index ef90d665c..f37a50eca 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -51,7 +51,7 @@ description: "Build Feature — Autonomous implementation (Antigravity)"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
@@ -127,7 +127,7 @@ For a routed loop pause, before numbering pause questions, hold the routing outp
   ```bash
   "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
   ```
-  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs. Stop one only by its process ID.
+  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs, listing names only (`ps -Ao pid,comm`). Stop one only by its process ID.
 - At final verdict, end the wait and remove its snapshot.
 
 An unconfigured host keeps its wait mechanism.
diff --git a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
index 215ecca87..8f9ab27f7 100644
--- a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
@@ -51,7 +51,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
diff --git a/.agents/plugins/bkit/skills/bkit-design/SKILL.md b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
index db6583b3d..2673d0a87 100644
--- a/.agents/plugins/bkit/skills/bkit-design/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
@@ -50,7 +50,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
index 1e3dd2132..e296f1d09 100644
--- a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
@@ -50,7 +50,7 @@ description: "Plan Feature — Autonomous plan generation (Antigravity)"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 6262c4957..c97641e7b 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -50,7 +50,7 @@ description: "Build Feature — Autonomous implementation (Codex)"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
@@ -126,7 +126,7 @@ For a routed loop pause, before numbering pause questions, hold the routing outp
   ```bash
   "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
   ```
-  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs. Stop one only by its process ID.
+  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs, listing names only (`ps -Ao pid,comm`). Stop one only by its process ID.
 - At final verdict, end the wait and remove its snapshot.
 
 An unconfigured host keeps its wait mechanism.
diff --git a/.agents/skills/bkit-debug/SKILL.md b/.agents/skills/bkit-debug/SKILL.md
index cefa92cf7..9837da667 100644
--- a/.agents/skills/bkit-debug/SKILL.md
+++ b/.agents/skills/bkit-debug/SKILL.md
@@ -50,7 +50,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
diff --git a/.agents/skills/bkit-design/SKILL.md b/.agents/skills/bkit-design/SKILL.md
index f7b2e643b..8a572cb2a 100644
--- a/.agents/skills/bkit-design/SKILL.md
+++ b/.agents/skills/bkit-design/SKILL.md
@@ -49,7 +49,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.agents/skills/bkit-plan/SKILL.md b/.agents/skills/bkit-plan/SKILL.md
index c94eac606..b6512e234 100644
--- a/.agents/skills/bkit-plan/SKILL.md
+++ b/.agents/skills/bkit-plan/SKILL.md
@@ -49,7 +49,7 @@ description: "Plan Feature — Autonomous plan generation (Codex)"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index f7ac5d70d..4807202bd 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -50,7 +50,7 @@ A host with a helper fallback budget initializes `tests progress` before dispatc
 bkit tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
 ```
 
-The dispatch, local check and supplied group or holistic remediation gate share one unique name through `--who`. Continuous verified waiting for that invocation's tests lock excludes time. A changed checkout (new log lines included) or a running test restores the whole budget, and a budget at 0 stays at 0. Before a restart, confirm that the old helper has ended and that no command it started still runs, and stop one only by its process ID. A final report ends the helper. Hosts without a configured fallback keep their own wait mechanism. A red build gate also gets one optional failed-file diagnostic through `tests base --diagnose`, which requires one unambiguous failed local `test-run` candidate in the active workflow boundary for the normalized `--log`, verifies its bound `localEvidence` capture and unchanged source (exempting proven command-owned formal outputs and unchanged prior diagnostic `--out` receipts), runs each safe failed file once and matches original occurrences one-to-one without changing the formal red verdict, count or routing; competing candidates, missing or changed captures, or changed source return `unknown` without running a file.
+The dispatch, local check and supplied group or holistic remediation gate share one unique name through `--who`. Continuous verified waiting for that invocation's tests lock excludes time. A changed checkout (new log lines included) or a running test restores the whole budget, and a budget at 0 stays at 0. Before a restart, confirm that the old helper has ended and that no command it started still runs, listing names only (`ps -Ao pid,comm`), and stop one only by its process ID. A final report ends the helper. Hosts without a configured fallback keep their own wait mechanism. A red build gate also gets one optional failed-file diagnostic through `tests base --diagnose`, which requires one unambiguous failed local `test-run` candidate in the active workflow boundary for the normalized `--log`, verifies its bound `localEvidence` capture and unchanged source (exempting proven command-owned formal outputs and unchanged prior diagnostic `--out` receipts), runs each safe failed file once and matches original occurrences one-to-one without changing the formal red verdict, count or routing; competing candidates, missing or changed captures, or changed source return `unknown` without running a file.
 
 ## Tracker reporting
 
diff --git a/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts b/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts
index 3527971d3..896536eaf 100644
--- a/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts
+++ b/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts
@@ -505,6 +505,58 @@ describe("bkit-local-gate-audit (#437)", () => {
     expect(fixer).toMatch(/holistic gate/i);
   });
 
+  it("the code helper sets a report path for each single-file test run", () => {
+    const name = "bkit-build-plan-tasks";
+    const command = 'BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file {file}';
+    for (const rel of [
+      `.bkit/core/prompts/${name}.md`,
+      `.claude/agents/${name}.md`,
+      `.cursor/agents/${name}.md`,
+      `.opencode/agents/${name}.md`,
+      `.codex/agents/${name}.toml`,
+      `.agents/plugins/bkit/agents/${name}.md`,
+    ]) {
+      const body = fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");
+      const steps = body.slice(body.indexOf("**Process:**")).split("**Output format:**")[0]!;
+      const lines = steps.split("\n").filter((line) => line.includes("bkit:test:file"));
+      expect(lines.length, `${rel}: no single-file test step`).toBeGreaterThan(0);
+      // Without a report path, the shipped Vitest example writes its report over the test file.
+      for (const line of lines) expect(line, rel).toContain(command);
+    }
+  });
+
+  it("every run log line leaves out environment values", () => {
+    const line = "`RUN — {command}` without secret values to the log with Bash `echo '…'>>`";
+    // Each prompt and its installed agent names; the gap fixer also ships a raised-limit copy.
+    for (const [name, ...copies] of [
+      ["bkit-build-plan-tasks", "bkit-build-plan-tasks"],
+      [
+        "bkit-build-plan-gaps-remediate",
+        "bkit-build-plan-gaps-remediate",
+        "bkit-build-plan-gaps-remediate-raised",
+      ],
+      ["bkit-debug-failure-remediate", "bkit-debug-failure-remediate"],
+      ["bkit-debug-failure-soak", "bkit-debug-failure-soak"],
+    ]) {
+      for (const rel of [
+        `.bkit/core/prompts/${name}.md`,
+        ...copies.flatMap((copy) => [
+          `.claude/agents/${copy}.md`,
+          `.cursor/agents/${copy}.md`,
+          `.opencode/agents/${copy}.md`,
+          `.codex/agents/${copy}.toml`,
+          `.agents/plugins/bkit/agents/${copy}.md`,
+        ]),
+      ]) {
+        const body = fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");
+        const asks = body.split("\n").filter((text) => text.includes("append `RUN — {command}`"));
+        expect(asks.length, `${rel}: no RUN log line`).toBeGreaterThan(0);
+        // Single quotes keep the shell from filling a value into the committed report.
+        for (const ask of asks) expect(ask, rel).toContain(line);
+      }
+    }
+  });
+
   describe("no toolchain command is inlined at a call site", () => {
     for (const { pattern, why } of BANNED) {
       it(`\`${pattern}\` appears nowhere unexempted — ${why}`, () => {
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 3c5aad38c..7437b332a 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -506,6 +506,23 @@ it("every workflow routes a helper the provider stopped", () => {
   expect(route).toMatch(/stopped again[^.]*Failure Path[^.]*provider's message/i);
 });
 
+it("the check for leftover commands lists processes by name only", () => {
+  const catalog = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/.bkit/workflows.md"), "utf-8");
+  const places = [
+    ...["build", "debug", "design", "plan"].map(
+      (phase) =>
+        [`bkit-${phase} Provider stop`, bulletBlock(workflow(phase), "Provider stop")] as const,
+    ),
+    ["bkit-build § Helper fallback", section(workflow("build"), /Helper fallback/)] as const,
+    ["catalog § Helper fallback", section(catalog, /Helper fallback/)] as const,
+  ];
+  for (const [place, text] of places) {
+    // A listing with full command lines can print a key passed as an argument.
+    const listings = [...text.matchAll(/`(ps [^`]*)`/g)].map((match) => match[1]);
+    expect(listings, place).toEqual(["ps -Ao pid,comm"]);
+  }
+});
+
 it("every manage prompt takes the helper budget from tests progress", () => {
   for (const rel of [
     ".claude/commands/manage.md",
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index 340ec8341..2baa55d77 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -712,6 +712,56 @@ describe("helper timer follows activity", () => {
     expect(await h.progress(1400)).toMatchObject({ state: "unknown", remainingMs: 0 });
     expect(JSON.parse(fs.readFileSync(h.snapshot, "utf8"))).toMatchObject({ schema: 2 });
   });
+
+  it("progress ignores the snapshot of another helper", async () => {
+    const checkout = gitCheckout({ "src/a.ts": "one\n" });
+    let nowMs = 0;
+    const clock = vi
+      .spyOn(process.hrtime, "bigint")
+      .mockImplementation(() => BigInt(nowMs) * BigInt(1_000_000));
+    const queue = vi.spyOn(testsJump, "lockScript").mockImplementation(() => ({
+      status: 0,
+      stdout: JSON.stringify({ entries: [], holders: [] }),
+      stderr: "",
+    }));
+    restores.push(() => {
+      clock.mockRestore();
+      queue.mockRestore();
+    });
+    /** One of two idle helpers whose snapshots share the checkout. */
+    const idle = (name: string, file: string) => async (at: number) => {
+      nowMs = at;
+      const result = await run(
+        [
+          `--who=${name}`,
+          `--checkout=${checkout}`,
+          `--invocation=${name}-invocation`,
+          "--budget-ms=1000",
+          `--snapshot=${path.join(checkout, "timers", file)}`,
+        ],
+        checkout,
+        "progress",
+      );
+      expect(result.code, result.err).toBe(0);
+      return result.json;
+    };
+    // One snapshot has no `.json` name: its marker, not its name, says what it is.
+    const both = [idle("helper-a", "a.json"), idle("helper-b", "b.snapshot")] as const;
+    const check = async (at: number, expected: Record<string, number>) => {
+      for (const progress of both) expect(await progress(at), `at ${at}`).toMatchObject(expected);
+    };
+    // The second round sees both snapshot files.
+    await check(1000, { remainingMs: 1000 });
+    await check(1000, { remainingMs: 1000 });
+    await check(1400, { chargedMs: 400, remainingMs: 600, extendedMs: 0 });
+    await check(1800, { chargedMs: 800, remainingMs: 200, extendedMs: 0 });
+    // An ordinary JSON file is work.
+    put(checkout, "src/data.json", '{"kind":"fixture"}\n');
+    await check(1900, { chargedMs: 0, remainingMs: 1000, extendedMs: 900 });
+    await check(2500, { remainingMs: 400, extendedMs: 900 });
+    await check(3100, { remainingMs: 0, extendedMs: 900 });
+    await check(3700, { remainingMs: 0, extendedMs: 900 });
+  });
 });
 
 it("helper progress charges an unknown holder matching its verified waiter", async () => {
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index abe1ce137..de25241d5 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -2728,9 +2728,31 @@ const ENGINE_RECORDS = [
   /^\.bkit\/[^/]+\.jsonl$/,
 ];
 
+/** The bytes a helper progress snapshot starts with. */
+const SNAPSHOT_MARKER = Buffer.from('{"kind":"bkit-helper-progress",');
+
+/** Whether the regular file at `file` starts with the marker; no further byte is read. */
+function isHelperSnapshot(file: string, log: (message: string) => void): boolean {
+  let descriptor: number | undefined;
+  try {
+    descriptor = fs.openSync(file, "r");
+    const head = Buffer.alloc(SNAPSHOT_MARKER.length);
+    const length = fs.readSync(descriptor, head, 0, head.length, 0);
+    return length === head.length && head.equals(SNAPSHOT_MARKER);
+  } catch (error) {
+    log(
+      `counting ${file} as helper activity: ${error instanceof Error ? error.message : String(error)}`,
+    );
+    return false;
+  } finally {
+    if (descriptor !== undefined) fs.closeSync(descriptor);
+  }
+}
+
 /**
  * `HEAD` plus the path, size and modification time of every changed or untracked file
- * that git does not ignore in `checkout`, hashed; null when git cannot read them.
+ * that git does not ignore in `checkout`, hashed, without any helper progress snapshot;
+ * null when git cannot read them.
  */
 function helperActivity(
   checkout: string,
@@ -2750,6 +2772,7 @@ function helperActivity(
   for (const file of [...new Set(`${edited}\0${untracked}`.split("\0"))].sort()) {
     if (!file || file === own || ENGINE_RECORDS.some((record) => record.test(file))) continue;
     const stat = lstatIfThere(path.join(top, file));
+    if (stat?.isFile() && isHelperSnapshot(path.join(top, file), log)) continue;
     hash.update(`\0${file}\0${stat ? `${stat.size} ${stat.mtimeMs}` : "gone"}`);
   }
   return hash.digest("hex");
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index dea34f752..f5e7a3290 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -45,7 +45,7 @@ description: "Build Feature — Autonomous implementation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
@@ -113,7 +113,7 @@ For a routed loop pause, before numbering pause questions, hold the routing outp
   ```bash
   "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
   ```
-  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs. Stop one only by its process ID.
+  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs, listing names only (`ps -Ao pid,comm`). Stop one only by its process ID.
 - At final verdict, end the wait and remove its snapshot.
 
 An unconfigured host keeps its wait mechanism.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
index 1d0ab5bf7..bac5f83d3 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
@@ -45,7 +45,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
index 2aa663389..2c4f8c31f 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
@@ -44,7 +44,7 @@ description: "Design Feature — Autonomous design phase"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
index ba826a866..cc7ea5ea0 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
@@ -44,7 +44,7 @@ description: "Plan Feature — Autonomous plan generation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
index 776a486c7..37e1604b2 100644
--- a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
+++ b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
@@ -96,7 +96,7 @@ maxTurns: 100
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
-   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
+   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
      - Identify why each earlier attempt failed and try a different approach.
diff --git a/.bkit/core/prompts/bkit-build-plan-tasks.md b/.bkit/core/prompts/bkit-build-plan-tasks.md
index 7a338df37..a7149829f 100644
--- a/.bkit/core/prompts/bkit-build-plan-tasks.md
+++ b/.bkit/core/prompts/bkit-build-plan-tasks.md
@@ -127,8 +127,8 @@ maxTurns: 100
 9. **If** `package.json` declares `bkit:generate` → run `pnpm bkit:generate` once after your last code edit. With a supplied helper identity, use `LOCAL_STACK_LOCK_WHO="{HELPER_WHO}" pnpm bkit:generate`. The caller commits the outputs.
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
 10. Run your tasks' `TEST FIRST` files and every other test file you changed, by name, then lint the files you changed and run the repo's typecheck. All must pass.
-    - Use `bkit:test:file` and `bkit:lint:file` when `package.json` declares them, else the repo's own tools with the file paths. NEVER run `bkit tests changed` or a `bkit:gate:*` script: the workflow runs the gate.
-    - Before each run, append `RUN — {command}` to the log with Bash `echo >>`. The helper timer counts a new log line as progress.
+    - Use `BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file {file}` and `bkit:lint:file` when `package.json` declares them, else the repo's own tools with the file paths. NEVER run `bkit tests changed` or a `bkit:gate:*` script: the workflow runs the gate.
+    - Before each run, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`. The helper timer counts a new log line as progress.
     - Before you set `Verdict`, wait for every run you started to end, or stop it by its process ID. NEVER hand back while one is alive.
 11. **If** the tasks are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 12. Set `Verdict` in **Create** with `Edit`:
diff --git a/.bkit/core/prompts/bkit-debug-failure-remediate.md b/.bkit/core/prompts/bkit-debug-failure-remediate.md
index 6ddce6941..4c807ea01 100644
--- a/.bkit/core/prompts/bkit-debug-failure-remediate.md
+++ b/.bkit/core/prompts/bkit-debug-failure-remediate.md
@@ -91,7 +91,7 @@ maxTurns: 200
    - Task-runner / build config → merge both sides' task definitions.
    - Ordered database migrations → resequence each new file to sort after every migration applied upstream.
 7. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
-   - Before each run, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
+   - Before each run, and before each run again after exit 81, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
 8. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
diff --git a/.bkit/core/prompts/bkit-debug-failure-soak.md b/.bkit/core/prompts/bkit-debug-failure-soak.md
index 195ca7f88..05455f6cb 100644
--- a/.bkit/core/prompts/bkit-debug-failure-soak.md
+++ b/.bkit/core/prompts/bkit-debug-failure-soak.md
@@ -101,7 +101,7 @@ maxTurns: 200
    - Run web searches only after an instrument-and-observe pass, never before.
 6. **If** this iteration applied a fix:
    - Verify that `git grep --untracked -F '[DEBUG-OBSERVE]'` over the source returns nothing.
-   - Before each run, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
+   - Before each run, and before each run again after exit 81, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`.
    - Run `bkit tests changed --fallback=bkit:gate:static-unit`, and record pass or fail in the log entry.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
 7. Log the step: append the entry at EOF with Bash `echo {log entry} >> {output}`.
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index beef2a589..25b0c3875 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -45,7 +45,7 @@ description: "Build Feature — Autonomous implementation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
@@ -139,7 +139,7 @@ For a routed loop pause, before numbering pause questions, hold the routing outp
   ```bash
   "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
   ```
-  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs. Stop one only by its process ID.
+  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs, listing names only (`ps -Ao pid,comm`). Stop one only by its process ID.
 - At final verdict, end the wait and remove its snapshot.
 
 An unconfigured host keeps its wait mechanism.
diff --git a/.bkit/core/workflows/bkit-debug.md b/.bkit/core/workflows/bkit-debug.md
index 2570163b7..49f7c33cc 100644
--- a/.bkit/core/workflows/bkit-debug.md
+++ b/.bkit/core/workflows/bkit-debug.md
@@ -45,7 +45,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
diff --git a/.bkit/core/workflows/bkit-design.md b/.bkit/core/workflows/bkit-design.md
index d519dcdd6..eba3b3c22 100644
--- a/.bkit/core/workflows/bkit-design.md
+++ b/.bkit/core/workflows/bkit-design.md
@@ -44,7 +44,7 @@ description: "Design Feature — Autonomous design phase"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.bkit/core/workflows/bkit-plan.md b/.bkit/core/workflows/bkit-plan.md
index 920619412..aed4df2a5 100644
--- a/.bkit/core/workflows/bkit-plan.md
+++ b/.bkit/core/workflows/bkit-plan.md
@@ -44,7 +44,7 @@ description: "Plan Feature — Autonomous plan generation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 8806b8b59..c0d37ee36 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -2957,7 +2957,7 @@ Continue from the interrupted sub-step only after the retry is verified.
 - carriers: workflow all except `bkit-auto`, `bkit-ship`
 
 ```text
-**Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+**Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 ```
 
 ### workflow-finish
@@ -4642,7 +4642,7 @@ Run `pnpm bkit:gate:static-unit`. Every local test must pass.
 - carriers: prompt `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-remediate`, `bkit-debug-failure-soak`
 
 ```text
-Before each run{{runs?}}, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
+Before each run{{runs?}}, and before each run again after exit 81, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`.
 ```
 
 ### tests-changed-lock-wait
@@ -12414,8 +12414,8 @@ Honour the brief's `Reuse Inventory rows` and `Architecture entries`:
 **If** the brief says rows or entries were left out → read the plan section it names.
 [improve-over-duplicate] **If** you find a reusable artifact mid-build → fold it in and log it, and never fork it.
 [local-tests] Run your tasks' `TEST FIRST` files and every other test file you changed, by name, then lint the files you changed and run the repo's typecheck. All must pass.
-[local-tests] Use `bkit:test:file` and `bkit:lint:file` when `package.json` declares them, else the repo's own tools with the file paths. NEVER run `bkit tests changed` or a `bkit:gate:*` script: the workflow runs the gate.
-Before each run, append `RUN — {command}` to the log with Bash `echo >>`. The helper timer counts a new log line as progress.
+[local-tests] Use `BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file {file}` and `bkit:lint:file` when `package.json` declares them, else the repo's own tools with the file paths. NEVER run `bkit tests changed` or a `bkit:gate:*` script: the workflow runs the gate.
+Before each run, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`. The helper timer counts a new log line as progress.
 Before you set `Verdict`, wait for every run you started to end, or stop it by its process ID. NEVER hand back while one is alive.
 `PASS` = every pending task has a `DONE` log entry, and your own test files, lint and typecheck pass.
 `HANDOVER` = at least one pending task has neither a `DONE` nor a `BLOCKED` log entry, whether or not another task ended `BLOCKED`. When the turn cap is near, stop after the current task's log line and set this verdict. The caller re-runs with a fresh brief.
diff --git a/.bkit/version b/.bkit/version
index 92184c49e..4760fdb78 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,20 +12,20 @@
     ".bkit/.env.example": "c6a902cd11499b0ddf1120d8e7763889dda91a29836b59616ad4fa6e0cf09e38",
     ".opencode/opencode.json": "2410e8470f7ee77be151c4b7c38394363a0f18abbf892b6abe8a7adb9bb34458",
     ".claude/commands/bkit-auto.md": "ccce70c076a053a391f0ca897e1e8f525cbbbed8f16eb66afec331e40fc367e3",
-    ".claude/commands/bkit-build.md": "137acd8f2c71cbd207aeed0d606024eb01ad9b202a6caf15963734f3ebd7067f",
-    ".claude/commands/bkit-debug.md": "76966f4d73f2d884af80d9c20b1a5d0e7519006eec5bc09eb15537cc6aa03963",
-    ".claude/commands/bkit-design.md": "e119a7145cc43c9e679bc5f576c41ca79af66baf551658a7fc7804df30be90cf",
-    ".claude/commands/bkit-plan.md": "6542d6ddef22ae669626e3c7acc2a86d05653dbbe6ecf57637f386ee5c4496b4",
+    ".claude/commands/bkit-build.md": "4c51d39e0f138794af235ef9c4ea8ecf09ffaeacc0c3faaae6ac39bc159cf42a",
+    ".claude/commands/bkit-debug.md": "33722c82a20cb38600199d4391e87915408e84be78b0a7afdea7baa2e41f779b",
+    ".claude/commands/bkit-design.md": "61ee4c4dc08b795b84abd52aa6bc243c37020f86937e9a0b524d036fbb173d8e",
+    ".claude/commands/bkit-plan.md": "cccc9f8a51e72735baad3031a60cdd60e24dda83e3e0a5bf11db553501010046",
     ".claude/commands/bkit-ship.md": "99a27170c785fa794274f62b60e249cd6dc5df89a42eb481f0d9e8584a756973",
     ".claude/agents/bkit-build-challenge-1.md": "5b7aa8148cf730c258bfd964aa6490a287999f7c4a567c60fdbfd745fffc8efe",
     ".claude/agents/bkit-build-challenge-2.md": "3e536c3ccd239d6a7b445eb222f863a6c341240001c9f9532e43d5f066d15bef",
     ".claude/agents/bkit-build-install-skills.md": "c1b42440efb961be87b118c4ecc8a15e86140bac52e343bd3cbdc49d2c32ef74",
-    ".claude/agents/bkit-build-plan-gaps-remediate.md": "75323898ac14cad85881d51def75f4c2b0ff92011242ea84db10825b1db5db40",
+    ".claude/agents/bkit-build-plan-gaps-remediate.md": "ac390ac04c1902144d0ec87556a75294c1965224db6b80f5911bda25dbf73098",
     ".claude/agents/bkit-build-plan-verify.md": "d297dceae633be28ca9dd74e4964e084ff0d62a1d5ea7b12c886c810af97181d",
     ".claude/agents/bkit-debug-abort-handover.md": "7bc7f9554dae466f961633ae9e76d7e5269eb35b026f9e3e921b63ff2c437bce",
     ".claude/agents/bkit-debug-failure-diagnose.md": "ff05b6037416f78d913741bad4627d4c68a6d350ab5cd517433ae95b96aced4e",
-    ".claude/agents/bkit-debug-failure-remediate.md": "460edd5e17fde0cf811fc7ee8510dd19e4101a94c9fd714699f6341eb5edfe3a",
-    ".claude/agents/bkit-debug-failure-soak.md": "bdd5ab6ecb88ede4e81515711186a1261b02efafd866191a5aa6defae470a9e0",
+    ".claude/agents/bkit-debug-failure-remediate.md": "693785119e319b7f579f8761a142ba427445349ece07e839377a5bbc911ad28c",
+    ".claude/agents/bkit-debug-failure-soak.md": "b27d8e940fd155fe22862d6c91d6b3c7fa76640a3cbcdb6b3e1c086693e275b6",
     ".claude/agents/bkit-design-brainstorm-ideate-1.md": "2fbfa458b334932ba2254e32b2fb35565af87eedc9be0738349f6381cae72460",
     ".claude/agents/bkit-design-brainstorm-ideate-2.md": "de2239c3304e266baa2f53f102052b94230a79acf9c93dc73b9302f3f98f4861",
     ".claude/agents/bkit-design-brainstorm-ideate-3.md": "68d5c3a3e3cbe3fbda8889631bf2dc1b41cd42a0128f1f741af6cc7726be551c",
@@ -44,20 +44,20 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "fe03b235b10f00509e019ef48f9d1fdf16c6d330e3f68266e20ac6caafa8b92d",
     ".claude/agents/bkit-utility-update-documentation.md": "504d4981a2aa36e2da5028045cf67cd33ca12c06a7209cdfea1ae408fa25c24e",
     ".cursor/commands/bkit-auto.md": "bf86464aa4587805083ea9f25dca44baef129330e3047ee82b247f527668c6a4",
-    ".cursor/commands/bkit-build.md": "ca14e01b8c30f1540f416798aa54c7859e71475c3eeb60e3ead7acba09a20e67",
-    ".cursor/commands/bkit-debug.md": "431ee975119aaab262f4677cd66fbe26ea05ef38e345eb94b76997cde425614d",
-    ".cursor/commands/bkit-design.md": "3498c4c7be695cb55401a8fd1f487c1782d00759f256302e25d31d068d7c1a3d",
-    ".cursor/commands/bkit-plan.md": "b9075431bb1e0577b822bc0723a535f3df6277e18c83928fd53fc5812026f170",
+    ".cursor/commands/bkit-build.md": "c4494e08b4fbe822e3e1ccdba4ceb22d6e5011447ff27797bd2253a3edf5c51b",
+    ".cursor/commands/bkit-debug.md": "90f51ff72c141fce7c00b99dc8f33a060ba588433f8c34f581497dee634a7726",
+    ".cursor/commands/bkit-design.md": "41b67d7c8a0571242b3ad5b4d4e4d06f874699996cb7f6ca3cf06295863f7000",
+    ".cursor/commands/bkit-plan.md": "c62aa6b6bcbec1987a431dd8d51dbea7347ee69e6cb2c3831b2de41953e8af5d",
     ".cursor/commands/bkit-ship.md": "0b5576c461708767de28e60eeb05ff2a3c1fbf44cec1e2cd95b3efcd930bb46a",
     ".cursor/agents/bkit-build-challenge-1.md": "00717b14771683ab32d44cbba11772d78fcbd5ca3a3d916be97a9c4686339fa5",
     ".cursor/agents/bkit-build-challenge-2.md": "af16d94a7c04396b73513affb7942234b68b578c9a67d68083ad6078fc7f04e3",
     ".cursor/agents/bkit-build-install-skills.md": "593b29a9b385763ccc35869ae75b881777455218bd131e74009d6a87649b6c00",
-    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "69b13a43bb784ad689ec93eb8417b5fe120c7254f996658555c0cd5a3c3d8591",
+    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "5652de2ce98e9ef1311de9556a5f1a6a8954228bc3d4be6d1d76b9c56b0f4b07",
     ".cursor/agents/bkit-build-plan-verify.md": "9507a3c7aa28b0a97daec14d3d135da2fd542e169bc4f79a92e6e8b28bc72239",
     ".cursor/agents/bkit-debug-abort-handover.md": "a3298314f956a405743b4eee6f79865be654d37097df942ff681ced8feb9120e",
     ".cursor/agents/bkit-debug-failure-diagnose.md": "f9e0044747878013ff08e385febbbce4b121c02f1064bb4a0786811e5ce4bd54",
-    ".cursor/agents/bkit-debug-failure-remediate.md": "19c1f3b201fde469e88fee84d034eeacb8b2197b417f83cd4bff3e4c510ab2b3",
-    ".cursor/agents/bkit-debug-failure-soak.md": "6e759e51d61002d99e9192ccd5a2a6402407bcc3915275f59995f3d8a1dbcdfd",
+    ".cursor/agents/bkit-debug-failure-remediate.md": "354017e1b4941e447c1b35ce8528a3298509fbaa48b0b6982674e4e9ee10f158",
+    ".cursor/agents/bkit-debug-failure-soak.md": "d83b45538ed344f7a65358c9c76d2bd08803894ac07dec29d036e2e381f9e02e",
     ".cursor/agents/bkit-design-brainstorm-ideate-1.md": "3c385e260f9f9f794d07615c07f2eae5a5c444e4330845bcaea6a29806e0555a",
     ".cursor/agents/bkit-design-brainstorm-ideate-2.md": "6cd57e2e6b2db473adfd98973965bbf8e2f1554e1b17820fb617a762feec0a7d",
     ".cursor/agents/bkit-design-brainstorm-ideate-3.md": "3f4170ae7f6201e04c1ad6ad2cc237df7d426ed61dc4b442fa7270a2a1ccee4e",
@@ -78,12 +78,12 @@
     ".opencode/agents/bkit-build-challenge-1.md": "8ffc78d6709e4d0a8eead3fb5042e81009cd9c074596caf8addb4a270f8d26e7",
     ".opencode/agents/bkit-build-challenge-2.md": "56b43d891258af8970f2445c1758c15807c2cdf672ebfed5576b0fa43ab19bff",
     ".opencode/agents/bkit-build-install-skills.md": "a15e5643de6145a329917045fdfdc631a6ff77bcede1cc65ae0b647e771f6ec0",
-    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "8aff0445e1802504e8ff83b8aa37a0816ac44b7663e2a9087430e1c82f8dcf78",
+    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "972f4befcc53e03be5eec295a7fed3aff15c35827ae7fb70b9a537f88403fd30",
     ".opencode/agents/bkit-build-plan-verify.md": "71529fbb2c20831689d656326e5185e28517a0c3af929fefe7ce368520ac794d",
     ".opencode/agents/bkit-debug-abort-handover.md": "fbcd3ab94a83e4da1bb5904a6725d4067eca7b9cf47573c4a4f9a7286f03e878",
     ".opencode/agents/bkit-debug-failure-diagnose.md": "f31acaea0afeee96450b3c110c3a504db2d6a5b68000192d6ff4c244b9c59840",
-    ".opencode/agents/bkit-debug-failure-remediate.md": "4920bcca02c338df6bc27595710d2d32706e4f7e44b55e3b9fe5047387ce5c3a",
-    ".opencode/agents/bkit-debug-failure-soak.md": "db95e97d918218c1e2c42f3e65abfb6b31bca30cf39d9b51b952e062be26d664",
+    ".opencode/agents/bkit-debug-failure-remediate.md": "bdb0d257dc2960303d80ee0458814ae401e7fa3895ac87277a75342d2ad40843",
+    ".opencode/agents/bkit-debug-failure-soak.md": "752ef52cc40f1130ed34b35d9a6299a39ff343c29698e1d7bb454128dddd0f62",
     ".opencode/agents/bkit-design-brainstorm-ideate-1.md": "73268925a85c586b0420beb260a44903d9aa890f355271af4d4d03158710f0e9",
     ".opencode/agents/bkit-design-brainstorm-ideate-2.md": "38d2f44707fb6f27ef4145d3f56212cb84ffdd82898aabd2771f8b51c96ce16f",
     ".opencode/agents/bkit-design-brainstorm-ideate-3.md": "3956deb4d8df1f9845532d8e27d13494056d657179b7d109e20a4b949973ed70",
@@ -102,10 +102,10 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "62dd5522ccee70a6a5c84079c17e3a8334e78498170c0de653661f3f6ef87781",
     ".opencode/agents/bkit-utility-update-documentation.md": "520ab12eedf596babac1aa71f3d00332f3e74ffa0e0b6f34ebf1a19c53acfad0",
     ".opencode/commands/bkit-auto.md": "63ece1a8156d4e21e08b7e286241b9c44b2f390edf9f8c2f67c4e0b9aa5de8f8",
-    ".opencode/commands/bkit-build.md": "085c7390ad7a2a66774ef0808006f61845a3ddd1ad48beded86760bf5539e32f",
-    ".opencode/commands/bkit-debug.md": "30a07c1652f0cf04252a7cbcb24fa4b13324d4676baac52f69873b312bd17ca0",
-    ".opencode/commands/bkit-design.md": "9701304158f4d8427250d7a8c12a5fb5154d6b09949a89988b764659de315b0d",
-    ".opencode/commands/bkit-plan.md": "033006a903c57ba1120384b7f70e85b716b68a75deb650413957b57007e94f6f",
+    ".opencode/commands/bkit-build.md": "0df49951373d9cb46dd019ff3931f362e9ff355784247ae858f611c32638d236",
+    ".opencode/commands/bkit-debug.md": "b64e4e37cc9ce1e72d33bf41ae98fe6a829f4ce6028c422d65cbc87c6a06e604",
+    ".opencode/commands/bkit-design.md": "f87a5c9459e3e3aa611d61561823ddd783fcf1caf9fac91e309eb8c4e9d5df41",
+    ".opencode/commands/bkit-plan.md": "15b61e47f2b54e66baa7c6c3140dd70508c3722da0a46cdce77dec3c72fa7e8f",
     ".opencode/commands/bkit-ship.md": "fee37f06a8cde05cdf68b3a2cb15320ae09ce320b93ea429e6a840fdaa314296",
     ".claude/agents/bkit-design-spike.md": "3eaf7eafc2c8637f957ef55a9a796606c24c730358a2a1c25a46cbb223f064e7",
     ".cursor/agents/bkit-design-spike.md": "a7375f1f687c593f5f2777ebaddadfb8e6e8ef9682751895e2130bb0c506e556",
@@ -118,12 +118,12 @@
     ".codex/agents/bkit-build-challenge-2.toml": "f6b00b23b338025f6ed4e0e3547d5d889eb13cc30ff1f69c427679b233a34e34",
     ".codex/agents/bkit-build-install-skills.toml": "86541655fa96dd120b1bd36b9ad56d73026ef4bdd12f66d852cb0b0922977095",
     ".codex/agents/bkit-build-plan-current.toml": "fa7064452469d42b0fd14bcf34b59a31b44457f7ed23a62a6fa8f024b7b71564",
-    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "682306c22edfb0529952d047eb084053aad549fe829b58c5dee3dc5017a11f44",
+    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "8a5912d4341b124ffce691eef41f4ae02af9bc29ad74c276292a0c60ded2c5ff",
     ".codex/agents/bkit-build-plan-verify.toml": "245c9f277097ed004a0a170941c15971f1ce5770c1dc7c8869bdc0b135f81507",
     ".codex/agents/bkit-debug-abort-handover.toml": "ab0a8447f9ab5c2e86c2a7f7869bccbd0156a1851096fc7657bb7beeafb4fb1a",
     ".codex/agents/bkit-debug-failure-diagnose.toml": "5539515595f4b5711fb55b2c17263a9439eccfc31584e50247d958f41aa02667",
-    ".codex/agents/bkit-debug-failure-remediate.toml": "433966539108fec86a83dc623afdb298f17e14607fbab17fe04d8ae5032955f3",
-    ".codex/agents/bkit-debug-failure-soak.toml": "1e5eee20b485536b579e96201ef271198abf5cba2eda5a02ce9230a0bf936f03",
+    ".codex/agents/bkit-debug-failure-remediate.toml": "04f8b806189391b104e3a0624110599764e92c1e576d2d7c4d39952b51715ba3",
+    ".codex/agents/bkit-debug-failure-soak.toml": "5b40bcbf1e8bfa25b5b60970f9f1ddf94672c1b688738c9588ca867c354d522e",
     ".codex/agents/bkit-design-brainstorm-ideate-1.toml": "24106e5c8e6ef961d5bc611677d48fed56c10e6321b77903843e05222b2a25e6",
     ".codex/agents/bkit-design-brainstorm-ideate-2.toml": "48ecbc8d9166d8e260323507ba92f3237c806ac19bbe95a1c975e51d57862b1e",
     ".codex/agents/bkit-design-brainstorm-ideate-3.toml": "bf96281346f14be9575abe63f5e8c73f3bc3783088e4d066927cc32d8dd9454c",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "8304a5814b516fb1712d728933f97dce94de6525038a1125d617e764dc252963",
     ".bkit/prompts.md": "89aac58ab10524df8b557b4c9692106b9fac8ef24b51ade6a33ed5bf9d8849be",
     ".bkit/trackers.md": "f501a3a345e46aeefda36b5938843d2ac1bb765cb8f1ded3c77e30ae964f5d4d",
-    ".bkit/workflows.md": "c0ccc3ddf6d8251eaf0966351bd698abade6de6ecbe972f9d3c42354c94250b8",
+    ".bkit/workflows.md": "1b9263e029a83547db2926e279e3e2ec40167b489136c64599127fdf2e043423",
     ".bkit/README.md": "dd9ae748c358bb9385196cbae48f4d50c4d51db6906a6a655085510246dea167",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
@@ -256,23 +256,23 @@
     ".cursor/agents/bkit-build-plan-tests.md": "2a4fe0424acd0532e4162d2ec5be96d598ed0f88b5772c7f65c250be37ad0d08",
     ".opencode/agents/bkit-build-plan-tests.md": "23f35bf12b346df47eb91627a329f31c47b067f8553d608d6adf0cb5a640e50c",
     ".codex/agents/bkit-build-plan-tests.toml": "b3a9b641ca107762772061738f885f19dec82597b02ee6ac6afb718bc4d25f3d",
-    ".claude/agents/bkit-build-plan-tasks.md": "460522a19b278377221a39f02268e28e005061a8c24b262651f2887a5d6ea62f",
-    ".cursor/agents/bkit-build-plan-tasks.md": "107df0fad88ce966b979d8ccff24a54624035e18dbb10e4a2730f879eb47791b",
-    ".opencode/agents/bkit-build-plan-tasks.md": "c78410493bbb5f8c3502ab5c8d31ef50ee041b32a451984b5984a57ca60d7129",
-    ".codex/agents/bkit-build-plan-tasks.toml": "179f02f3aeb343c9606037babc0ea18ec7140d5bcd7e68e9c7817b552536cb2c",
+    ".claude/agents/bkit-build-plan-tasks.md": "6ee9ff409b2f79d7a1f90ea38e0addbc4c6fce4a34aea2cd3cf33ab8af485b9e",
+    ".cursor/agents/bkit-build-plan-tasks.md": "d487c1eb67ac40299ba39ade6eb9ad26557061043affd308b4fb5c672f0d8589",
+    ".opencode/agents/bkit-build-plan-tasks.md": "e4b0ad1ee0891a2d23712ff022b7de5f056e789e904cb6232ee4607ea8459133",
+    ".codex/agents/bkit-build-plan-tasks.toml": "967f734ed98e286de8b96e574d5e9632ada388a8b916c0ce039df9e1e752d470",
     ".opencode/plugin/bkit-guardrails.js": "20f93c9ba5e4dd0c36085812d36af54b62d7d082609f1565fa6db0a04a222b75",
     ".codex/rules/bkit.rules": "ac1aff75f99d7bc37b5f55362937a8d97f9e87b02fa1f3302983aa842ea69c53",
     ".claude/agents/bkit-build-test-proof.md": "0f6a1e5d84998b8e7cea3be00d020a8075c4cf1a2b48c52f2a4927cb7967c764",
     ".cursor/agents/bkit-build-test-proof.md": "803503429d42479c03619cb0fe1b0d0fc4299dfc090dad0c1d8e7fbd5eb85601",
     ".opencode/agents/bkit-build-test-proof.md": "a49321b3b93a5d7b265aea5799e6e34a4fa6ab295a031bf720d769422edab65d",
     ".codex/agents/bkit-build-test-proof.toml": "abe718d46fddb48da5b7d7b40a43a2cd48e1e52f04fbd95fedaac32be24ae4da",
-    ".claude/agents/bkit-build-plan-gaps-remediate-raised.md": "f4130e3ba6311f3675f78323472aa0a7734fa2c8ae41e556d9f6709b6a821b3f",
+    ".claude/agents/bkit-build-plan-gaps-remediate-raised.md": "54b4ef68246a7ef6afc7bda595b490f6e192ab313458ac009a96225ee0ab439e",
     ".claude/agents/bkit-debug-failure-diagnose-raised.md": "a4da3192696e94fc787aa039ba3d48ec9062da53c59e6950ac2a48dc6080f3d7",
-    ".cursor/agents/bkit-build-plan-gaps-remediate-raised.md": "8ef09b1a5fb5fe996d9ae8cec10e11c7b3d9cd4324d5198f66a27c0368d7087c",
+    ".cursor/agents/bkit-build-plan-gaps-remediate-raised.md": "40c6408b6523f1b9631c7263f2fc3b1e81c1610ad73425c4803c0a2c4537bf9e",
     ".cursor/agents/bkit-debug-failure-diagnose-raised.md": "aa9116d9a80357b7ee77be43fa4932f5cf693f53e7b9bcb7159a3fdf37c0adc1",
-    ".opencode/agents/bkit-build-plan-gaps-remediate-raised.md": "083e04f8b35a6f6647b811faaa0119d0df992a8c3cfba001a2e6100c33a7d724",
+    ".opencode/agents/bkit-build-plan-gaps-remediate-raised.md": "2ed830c13af64948c146f005a1c7432cca416a95d44dd9542c678635c5d8890d",
     ".opencode/agents/bkit-debug-failure-diagnose-raised.md": "606edb1b447217f0345e87097da3b7c1f9ad410229793002085fade1cb266b7f",
-    ".codex/agents/bkit-build-plan-gaps-remediate-raised.toml": "4910e1a23fd9c12a8612278d4881c943fe769fa89fa5a8e638c84c5f4533c6db",
+    ".codex/agents/bkit-build-plan-gaps-remediate-raised.toml": "4be62c2630d2df9f3c1864f82868a7010681a7bf99d5bcf9c2faf9df7b583e5e",
     ".codex/agents/bkit-debug-failure-diagnose-raised.toml": "a8e8a97f4f41c610136a0ca512514c9cc0f45125a0052542f3a7e7e1221791d6"
   },
   "claudeAllowDerived": [
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 5ded6e816..d67e89ad9 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -50,7 +50,7 @@ A host with a helper fallback budget initializes `tests progress` before dispatc
 bkit tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
 ```
 
-The dispatch, local check and supplied group or holistic remediation gate share one unique name through `--who`. Continuous verified waiting for that invocation's tests lock excludes time. A changed checkout (new log lines included) or a running test restores the whole budget, and a budget at 0 stays at 0. Before a restart, confirm that the old helper has ended and that no command it started still runs, and stop one only by its process ID. A final report ends the helper. Hosts without a configured fallback keep their own wait mechanism. A red build gate also gets one optional failed-file diagnostic through `tests base --diagnose`, which requires one unambiguous failed local `test-run` candidate in the active workflow boundary for the normalized `--log`, verifies its bound `localEvidence` capture and unchanged source (exempting proven command-owned formal outputs and unchanged prior diagnostic `--out` receipts), runs each safe failed file once and matches original occurrences one-to-one without changing the formal red verdict, count or routing; competing candidates, missing or changed captures, or changed source return `unknown` without running a file.
+The dispatch, local check and supplied group or holistic remediation gate share one unique name through `--who`. Continuous verified waiting for that invocation's tests lock excludes time. A changed checkout (new log lines included) or a running test restores the whole budget, and a budget at 0 stays at 0. Before a restart, confirm that the old helper has ended and that no command it started still runs, listing names only (`ps -Ao pid,comm`), and stop one only by its process ID. A final report ends the helper. Hosts without a configured fallback keep their own wait mechanism. A red build gate also gets one optional failed-file diagnostic through `tests base --diagnose`, which requires one unambiguous failed local `test-run` candidate in the active workflow boundary for the normalized `--log`, verifies its bound `localEvidence` capture and unchanged source (exempting proven command-owned formal outputs and unchanged prior diagnostic `--out` receipts), runs each safe failed file once and matches original occurrences one-to-one without changing the formal red verdict, count or routing; competing candidates, missing or changed captures, or changed source return `unknown` without running a file.
 
 ## Tracker reporting
 
diff --git a/.claude/agents/bkit-build-plan-gaps-remediate-raised.md b/.claude/agents/bkit-build-plan-gaps-remediate-raised.md
index 19fa7e3ee..4d924986e 100644
--- a/.claude/agents/bkit-build-plan-gaps-remediate-raised.md
+++ b/.claude/agents/bkit-build-plan-gaps-remediate-raised.md
@@ -98,7 +98,7 @@ autoCompactWindow: 400000
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
-   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
+   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
      - Identify why each earlier attempt failed and try a different approach.
diff --git a/.claude/agents/bkit-build-plan-gaps-remediate.md b/.claude/agents/bkit-build-plan-gaps-remediate.md
index 1ff8fcc28..266b44bc2 100644
--- a/.claude/agents/bkit-build-plan-gaps-remediate.md
+++ b/.claude/agents/bkit-build-plan-gaps-remediate.md
@@ -98,7 +98,7 @@ autoCompactWindow: 400000
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
-   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
+   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
      - Identify why each earlier attempt failed and try a different approach.
diff --git a/.claude/agents/bkit-build-plan-tasks.md b/.claude/agents/bkit-build-plan-tasks.md
index fe9dc9af5..7870b0662 100644
--- a/.claude/agents/bkit-build-plan-tasks.md
+++ b/.claude/agents/bkit-build-plan-tasks.md
@@ -129,8 +129,8 @@ autoCompactWindow: 400000
 9. **If** `package.json` declares `bkit:generate` → run `pnpm bkit:generate` once after your last code edit. With a supplied helper identity, use `LOCAL_STACK_LOCK_WHO="{HELPER_WHO}" pnpm bkit:generate`. The caller commits the outputs.
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
 10. Run your tasks' `TEST FIRST` files and every other test file you changed, by name, then lint the files you changed and run the repo's typecheck. All must pass.
-    - Use `bkit:test:file` and `bkit:lint:file` when `package.json` declares them, else the repo's own tools with the file paths. NEVER run `bkit tests changed` or a `bkit:gate:*` script: the workflow runs the gate.
-    - Before each run, append `RUN — {command}` to the log with Bash `echo >>`. The helper timer counts a new log line as progress.
+    - Use `BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file {file}` and `bkit:lint:file` when `package.json` declares them, else the repo's own tools with the file paths. NEVER run `bkit tests changed` or a `bkit:gate:*` script: the workflow runs the gate.
+    - Before each run, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`. The helper timer counts a new log line as progress.
     - Before you set `Verdict`, wait for every run you started to end, or stop it by its process ID. NEVER hand back while one is alive.
 11. **If** the tasks are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 12. Set `Verdict` in **Create** with `Edit`:
diff --git a/.claude/agents/bkit-debug-failure-remediate.md b/.claude/agents/bkit-debug-failure-remediate.md
index cf268596b..e0081bcff 100644
--- a/.claude/agents/bkit-debug-failure-remediate.md
+++ b/.claude/agents/bkit-debug-failure-remediate.md
@@ -93,7 +93,7 @@ autoCompactWindow: 400000
    - Task-runner / build config → merge both sides' task definitions.
    - Ordered database migrations → resequence each new file to sort after every migration applied upstream.
 7. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
-   - Before each run, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
+   - Before each run, and before each run again after exit 81, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
 8. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
diff --git a/.claude/agents/bkit-debug-failure-soak.md b/.claude/agents/bkit-debug-failure-soak.md
index 339ce6561..e43f4b796 100644
--- a/.claude/agents/bkit-debug-failure-soak.md
+++ b/.claude/agents/bkit-debug-failure-soak.md
@@ -103,7 +103,7 @@ autoCompactWindow: 400000
    - Run web searches only after an instrument-and-observe pass, never before.
 6. **If** this iteration applied a fix:
    - Verify that `git grep --untracked -F '[DEBUG-OBSERVE]'` over the source returns nothing.
-   - Before each run, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
+   - Before each run, and before each run again after exit 81, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`.
    - Run `bkit tests changed --fallback=bkit:gate:static-unit`, and record pass or fail in the log entry.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
 7. Log the step: append the entry at EOF with Bash `echo {log entry} >> {output}`.
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 738f4e838..4a3fcd114 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -46,7 +46,7 @@ description: "Build Feature — Autonomous implementation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
@@ -122,7 +122,7 @@ For a routed loop pause, before numbering pause questions, hold the routing outp
   ```bash
   "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
   ```
-  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs. Stop one only by its process ID.
+  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs, listing names only (`ps -Ao pid,comm`). Stop one only by its process ID.
 - At final verdict, end the wait and remove its snapshot.
 
 An unconfigured host keeps its wait mechanism.
diff --git a/.claude/commands/bkit-debug.md b/.claude/commands/bkit-debug.md
index debfc09aa..b0dd1a0dd 100644
--- a/.claude/commands/bkit-debug.md
+++ b/.claude/commands/bkit-debug.md
@@ -46,7 +46,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
diff --git a/.claude/commands/bkit-design.md b/.claude/commands/bkit-design.md
index 98e356af8..37c363146 100644
--- a/.claude/commands/bkit-design.md
+++ b/.claude/commands/bkit-design.md
@@ -45,7 +45,7 @@ description: "Design Feature — Autonomous design phase"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.claude/commands/bkit-plan.md b/.claude/commands/bkit-plan.md
index 8bfc148d7..6b452d22b 100644
--- a/.claude/commands/bkit-plan.md
+++ b/.claude/commands/bkit-plan.md
@@ -45,7 +45,7 @@ description: "Plan Feature — Autonomous plan generation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.codex/agents/bkit-build-plan-gaps-remediate-raised.toml b/.codex/agents/bkit-build-plan-gaps-remediate-raised.toml
index 3db810341..bc16f05d1 100644
--- a/.codex/agents/bkit-build-plan-gaps-remediate-raised.toml
+++ b/.codex/agents/bkit-build-plan-gaps-remediate-raised.toml
@@ -85,7 +85,7 @@ developer_instructions = """
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
-   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
+   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
      - Identify why each earlier attempt failed and try a different approach.
diff --git a/.codex/agents/bkit-build-plan-gaps-remediate.toml b/.codex/agents/bkit-build-plan-gaps-remediate.toml
index 257762593..d3a8bc084 100644
--- a/.codex/agents/bkit-build-plan-gaps-remediate.toml
+++ b/.codex/agents/bkit-build-plan-gaps-remediate.toml
@@ -85,7 +85,7 @@ developer_instructions = """
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
-   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
+   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
      - Identify why each earlier attempt failed and try a different approach.
diff --git a/.codex/agents/bkit-build-plan-tasks.toml b/.codex/agents/bkit-build-plan-tasks.toml
index 79ed6f9b0..9b6d188ab 100644
--- a/.codex/agents/bkit-build-plan-tasks.toml
+++ b/.codex/agents/bkit-build-plan-tasks.toml
@@ -116,8 +116,8 @@ developer_instructions = """
 9. **If** `package.json` declares `bkit:generate` → run `pnpm bkit:generate` once after your last code edit. With a supplied helper identity, use `LOCAL_STACK_LOCK_WHO="{HELPER_WHO}" pnpm bkit:generate`. The caller commits the outputs.
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
 10. Run your tasks' `TEST FIRST` files and every other test file you changed, by name, then lint the files you changed and run the repo's typecheck. All must pass.
-    - Use `bkit:test:file` and `bkit:lint:file` when `package.json` declares them, else the repo's own tools with the file paths. NEVER run `bkit tests changed` or a `bkit:gate:*` script: the workflow runs the gate.
-    - Before each run, append `RUN — {command}` to the log with Bash `echo >>`. The helper timer counts a new log line as progress.
+    - Use `BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file {file}` and `bkit:lint:file` when `package.json` declares them, else the repo's own tools with the file paths. NEVER run `bkit tests changed` or a `bkit:gate:*` script: the workflow runs the gate.
+    - Before each run, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`. The helper timer counts a new log line as progress.
     - Before you set `Verdict`, wait for every run you started to end, or stop it by its process ID. NEVER hand back while one is alive.
 11. **If** the tasks are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 12. Set `Verdict` in **Create** with `Edit`:
diff --git a/.codex/agents/bkit-debug-failure-remediate.toml b/.codex/agents/bkit-debug-failure-remediate.toml
index 2d2b1a515..d8af7c275 100644
--- a/.codex/agents/bkit-debug-failure-remediate.toml
+++ b/.codex/agents/bkit-debug-failure-remediate.toml
@@ -80,7 +80,7 @@ developer_instructions = """
    - Task-runner / build config → merge both sides' task definitions.
    - Ordered database migrations → resequence each new file to sort after every migration applied upstream.
 7. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
-   - Before each run, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
+   - Before each run, and before each run again after exit 81, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
 8. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
diff --git a/.codex/agents/bkit-debug-failure-soak.toml b/.codex/agents/bkit-debug-failure-soak.toml
index 20206160e..66362f035 100644
--- a/.codex/agents/bkit-debug-failure-soak.toml
+++ b/.codex/agents/bkit-debug-failure-soak.toml
@@ -88,7 +88,7 @@ developer_instructions = """
    - Run web searches only after an instrument-and-observe pass, never before.
 6. **If** this iteration applied a fix:
    - Verify that `git grep --untracked -F '[DEBUG-OBSERVE]'` over the source returns nothing.
-   - Before each run, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
+   - Before each run, and before each run again after exit 81, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`.
    - Run `bkit tests changed --fallback=bkit:gate:static-unit`, and record pass or fail in the log entry.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
 7. Log the step: append the entry at EOF with Bash `echo {log entry} >> {output}`.
diff --git a/.cursor/agents/bkit-build-plan-gaps-remediate-raised.md b/.cursor/agents/bkit-build-plan-gaps-remediate-raised.md
index 9f210fd9e..1c130a62c 100644
--- a/.cursor/agents/bkit-build-plan-gaps-remediate-raised.md
+++ b/.cursor/agents/bkit-build-plan-gaps-remediate-raised.md
@@ -95,7 +95,7 @@ tools:
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
-   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
+   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
      - Identify why each earlier attempt failed and try a different approach.
diff --git a/.cursor/agents/bkit-build-plan-gaps-remediate.md b/.cursor/agents/bkit-build-plan-gaps-remediate.md
index 01338bd10..ceea47ff7 100644
--- a/.cursor/agents/bkit-build-plan-gaps-remediate.md
+++ b/.cursor/agents/bkit-build-plan-gaps-remediate.md
@@ -95,7 +95,7 @@ tools:
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
-   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
+   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
      - Identify why each earlier attempt failed and try a different approach.
diff --git a/.cursor/agents/bkit-build-plan-tasks.md b/.cursor/agents/bkit-build-plan-tasks.md
index fb67d5cbe..488143ce8 100644
--- a/.cursor/agents/bkit-build-plan-tasks.md
+++ b/.cursor/agents/bkit-build-plan-tasks.md
@@ -126,8 +126,8 @@ tools:
 9. **If** `package.json` declares `bkit:generate` → run `pnpm bkit:generate` once after your last code edit. With a supplied helper identity, use `LOCAL_STACK_LOCK_WHO="{HELPER_WHO}" pnpm bkit:generate`. The caller commits the outputs.
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
 10. Run your tasks' `TEST FIRST` files and every other test file you changed, by name, then lint the files you changed and run the repo's typecheck. All must pass.
-    - Use `bkit:test:file` and `bkit:lint:file` when `package.json` declares them, else the repo's own tools with the file paths. NEVER run `bkit tests changed` or a `bkit:gate:*` script: the workflow runs the gate.
-    - Before each run, append `RUN — {command}` to the log with Bash `echo >>`. The helper timer counts a new log line as progress.
+    - Use `BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file {file}` and `bkit:lint:file` when `package.json` declares them, else the repo's own tools with the file paths. NEVER run `bkit tests changed` or a `bkit:gate:*` script: the workflow runs the gate.
+    - Before each run, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`. The helper timer counts a new log line as progress.
     - Before you set `Verdict`, wait for every run you started to end, or stop it by its process ID. NEVER hand back while one is alive.
 11. **If** the tasks are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 12. Set `Verdict` in **Create** with `Edit`:
diff --git a/.cursor/agents/bkit-debug-failure-remediate.md b/.cursor/agents/bkit-debug-failure-remediate.md
index 13f530dbf..5a5843fbc 100644
--- a/.cursor/agents/bkit-debug-failure-remediate.md
+++ b/.cursor/agents/bkit-debug-failure-remediate.md
@@ -90,7 +90,7 @@ tools:
    - Task-runner / build config → merge both sides' task definitions.
    - Ordered database migrations → resequence each new file to sort after every migration applied upstream.
 7. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
-   - Before each run, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
+   - Before each run, and before each run again after exit 81, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
 8. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
diff --git a/.cursor/agents/bkit-debug-failure-soak.md b/.cursor/agents/bkit-debug-failure-soak.md
index 5734bcb95..842db0308 100644
--- a/.cursor/agents/bkit-debug-failure-soak.md
+++ b/.cursor/agents/bkit-debug-failure-soak.md
@@ -100,7 +100,7 @@ tools:
    - Run web searches only after an instrument-and-observe pass, never before.
 6. **If** this iteration applied a fix:
    - Verify that `git grep --untracked -F '[DEBUG-OBSERVE]'` over the source returns nothing.
-   - Before each run, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
+   - Before each run, and before each run again after exit 81, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`.
    - Run `bkit tests changed --fallback=bkit:gate:static-unit`, and record pass or fail in the log entry.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
 7. Log the step: append the entry at EOF with Bash `echo {log entry} >> {output}`.
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 5273959d8..51a5fb5ab 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -45,7 +45,7 @@ Build Feature — Autonomous implementation
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
@@ -121,7 +121,7 @@ For a routed loop pause, before numbering pause questions, hold the routing outp
   ```bash
   "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
   ```
-  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs. Stop one only by its process ID.
+  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs, listing names only (`ps -Ao pid,comm`). Stop one only by its process ID.
 - At final verdict, end the wait and remove its snapshot.
 
 An unconfigured host keeps its wait mechanism.
diff --git a/.cursor/commands/bkit-debug.md b/.cursor/commands/bkit-debug.md
index 1e2d6838d..6c368726d 100644
--- a/.cursor/commands/bkit-debug.md
+++ b/.cursor/commands/bkit-debug.md
@@ -45,7 +45,7 @@ Debug Feature — Autonomous diagnosis and remediation
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
diff --git a/.cursor/commands/bkit-design.md b/.cursor/commands/bkit-design.md
index e01984d9f..c723cd542 100644
--- a/.cursor/commands/bkit-design.md
+++ b/.cursor/commands/bkit-design.md
@@ -44,7 +44,7 @@ Design Feature — Autonomous design phase
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.cursor/commands/bkit-plan.md b/.cursor/commands/bkit-plan.md
index 76b79470a..8b2e0abda 100644
--- a/.cursor/commands/bkit-plan.md
+++ b/.cursor/commands/bkit-plan.md
@@ -44,7 +44,7 @@ Plan Feature — Autonomous plan generation
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.opencode/agents/bkit-build-plan-gaps-remediate-raised.md b/.opencode/agents/bkit-build-plan-gaps-remediate-raised.md
index a4a32ee29..9f602f68b 100644
--- a/.opencode/agents/bkit-build-plan-gaps-remediate-raised.md
+++ b/.opencode/agents/bkit-build-plan-gaps-remediate-raised.md
@@ -96,7 +96,7 @@ tools:
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
-   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
+   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
      - Identify why each earlier attempt failed and try a different approach.
diff --git a/.opencode/agents/bkit-build-plan-gaps-remediate.md b/.opencode/agents/bkit-build-plan-gaps-remediate.md
index 49bbdb48a..a1534ade9 100644
--- a/.opencode/agents/bkit-build-plan-gaps-remediate.md
+++ b/.opencode/agents/bkit-build-plan-gaps-remediate.md
@@ -96,7 +96,7 @@ tools:
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
-   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
+   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
      - Identify why each earlier attempt failed and try a different approach.
diff --git a/.opencode/agents/bkit-build-plan-tasks.md b/.opencode/agents/bkit-build-plan-tasks.md
index 008725579..3b0c2f242 100644
--- a/.opencode/agents/bkit-build-plan-tasks.md
+++ b/.opencode/agents/bkit-build-plan-tasks.md
@@ -127,8 +127,8 @@ tools:
 9. **If** `package.json` declares `bkit:generate` → run `pnpm bkit:generate` once after your last code edit. With a supplied helper identity, use `LOCAL_STACK_LOCK_WHO="{HELPER_WHO}" pnpm bkit:generate`. The caller commits the outputs.
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
 10. Run your tasks' `TEST FIRST` files and every other test file you changed, by name, then lint the files you changed and run the repo's typecheck. All must pass.
-    - Use `bkit:test:file` and `bkit:lint:file` when `package.json` declares them, else the repo's own tools with the file paths. NEVER run `bkit tests changed` or a `bkit:gate:*` script: the workflow runs the gate.
-    - Before each run, append `RUN — {command}` to the log with Bash `echo >>`. The helper timer counts a new log line as progress.
+    - Use `BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file {file}` and `bkit:lint:file` when `package.json` declares them, else the repo's own tools with the file paths. NEVER run `bkit tests changed` or a `bkit:gate:*` script: the workflow runs the gate.
+    - Before each run, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`. The helper timer counts a new log line as progress.
     - Before you set `Verdict`, wait for every run you started to end, or stop it by its process ID. NEVER hand back while one is alive.
 11. **If** the tasks are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 12. Set `Verdict` in **Create** with `Edit`:
diff --git a/.opencode/agents/bkit-debug-failure-remediate.md b/.opencode/agents/bkit-debug-failure-remediate.md
index b263b34eb..30d14d346 100644
--- a/.opencode/agents/bkit-debug-failure-remediate.md
+++ b/.opencode/agents/bkit-debug-failure-remediate.md
@@ -91,7 +91,7 @@ tools:
    - Task-runner / build config → merge both sides' task definitions.
    - Ordered database migrations → resequence each new file to sort after every migration applied upstream.
 7. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
-   - Before each run, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
+   - Before each run, and before each run again after exit 81, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
 8. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
diff --git a/.opencode/agents/bkit-debug-failure-soak.md b/.opencode/agents/bkit-debug-failure-soak.md
index 1f48530c2..28e3e2267 100644
--- a/.opencode/agents/bkit-debug-failure-soak.md
+++ b/.opencode/agents/bkit-debug-failure-soak.md
@@ -101,7 +101,7 @@ tools:
    - Run web searches only after an instrument-and-observe pass, never before.
 6. **If** this iteration applied a fix:
    - Verify that `git grep --untracked -F '[DEBUG-OBSERVE]'` over the source returns nothing.
-   - Before each run, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
+   - Before each run, and before each run again after exit 81, append `RUN — {command}` without secret values to the log with Bash `echo '…'>>`.
    - Run `bkit tests changed --fallback=bkit:gate:static-unit`, and record pass or fail in the log entry.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
 7. Log the step: append the entry at EOF with Bash `echo {log entry} >> {output}`.
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 8857a7862..846a49dd4 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -49,7 +49,7 @@ $ARGUMENTS
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
@@ -125,7 +125,7 @@ For a routed loop pause, before numbering pause questions, hold the routing outp
   ```bash
   "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
   ```
-  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs. Stop one only by its process ID.
+  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs, listing names only (`ps -Ao pid,comm`). Stop one only by its process ID.
 - At final verdict, end the wait and remove its snapshot.
 
 An unconfigured host keeps its wait mechanism.
diff --git a/.opencode/commands/bkit-debug.md b/.opencode/commands/bkit-debug.md
index 36562bdab..1783393fb 100644
--- a/.opencode/commands/bkit-debug.md
+++ b/.opencode/commands/bkit-debug.md
@@ -49,7 +49,7 @@ $ARGUMENTS
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
diff --git a/.opencode/commands/bkit-design.md b/.opencode/commands/bkit-design.md
index bc4fcd73c..97c7c65b7 100644
--- a/.opencode/commands/bkit-design.md
+++ b/.opencode/commands/bkit-design.md
@@ -48,7 +48,7 @@ $ARGUMENTS
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.opencode/commands/bkit-plan.md b/.opencode/commands/bkit-plan.md
index 0501fd155..3f5f159bf 100644
--- a/.opencode/commands/bkit-plan.md
+++ b/.opencode/commands/bkit-plan.md
@@ -48,7 +48,7 @@ $ARGUMENTS
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/DETAILS.md b/DETAILS.md
index 5f55e09f1..3b7784a14 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>384 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3190 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3192 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index 8c22a9127..0a797ee00 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -2066,9 +2066,30 @@ const ENGINE_RECORDS = [
     /^docs\/plans\/(?:.*\/)?(?:status\.jsonl|\.lock)$/,
     /^\.bkit\/[^/]+\.jsonl$/,
 ];
+/** The bytes a helper progress snapshot starts with. */
+const SNAPSHOT_MARKER = Buffer.from('{"kind":"bkit-helper-progress",');
+/** Whether the regular file at `file` starts with the marker; no further byte is read. */
+function isHelperSnapshot(file, log) {
+    let descriptor;
+    try {
+        descriptor = fs.openSync(file, "r");
+        const head = Buffer.alloc(SNAPSHOT_MARKER.length);
+        const length = fs.readSync(descriptor, head, 0, head.length, 0);
+        return length === head.length && head.equals(SNAPSHOT_MARKER);
+    }
+    catch (error) {
+        log(`counting ${file} as helper activity: ${error instanceof Error ? error.message : String(error)}`);
+        return false;
+    }
+    finally {
+        if (descriptor !== undefined)
+            fs.closeSync(descriptor);
+    }
+}
 /**
  * `HEAD` plus the path, size and modification time of every changed or untracked file
- * that git does not ignore in `checkout`, hashed; null when git cannot read them.
+ * that git does not ignore in `checkout`, hashed, without any helper progress snapshot;
+ * null when git cannot read them.
  */
 function helperActivity(checkout, snapshot, log) {
     const top = git(checkout, ["rev-parse", "--show-toplevel"]);
@@ -2085,6 +2106,8 @@ function helperActivity(checkout, snapshot, log) {
         if (!file || file === own || ENGINE_RECORDS.some((record) => record.test(file)))
             continue;
         const stat = lstatIfThere(path.join(top, file));
+        if (stat?.isFile() && isHelperSnapshot(path.join(top, file), log))
+            continue;
         hash.update(`\0${file}\0${stat ? `${stat.size} ${stat.mtimeMs}` : "gone"}`);
     }
     return hash.digest("hex");
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 02f547d35..6edbf278f 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -89,7 +89,7 @@ Not scanned; run the rollup with `--reachability`.
 
 ## Import-time side effects
 
-17 module-scope side effects in 8 of 142 source files. A call here runs on **import**, not on first use, so every file downstream pays for it, and a test that never touches the thing still has to stub it. Sorted by reach.
+18 module-scope side effects in 9 of 142 source files. A call here runs on **import**, not on first use, so every file downstream pays for it, and a test that never touches the thing still has to stub it. Sorted by reach.
 
 <!-- prettier-ignore -->
 | File | Evaluates at import | Downstream files | of which tests |
@@ -100,6 +100,7 @@ Not scanned; run the rollup with `--reachability`.
 | `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 255 | 158 |
 | `.bkit/core/engine/commands/workflow/counters.ts` | `ESCALATE_WORKFLOWS.map` | 255 | 158 |
 | `.bkit/core/engine/commands/workflow/decisions.ts` | `HOOK_CASE_DIR.replace` | 255 | 158 |
+| `.bkit/core/engine/commands/workflow/tests.ts` | `Buffer.from` | 255 | 158 |
 | `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 255 | 158 |
 
 1 further file nothing imports, though an entrypoint is supposed to do work when it loads. In the JSON report only.
@@ -128,7 +129,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>384 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3190 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3192 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -328,7 +329,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>39 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_test_identity["test-identity<br/>34 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_test_proof["test-proof<br/>42 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_tests["tests<br/>146 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_tests["tests<br/>148 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>49 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>22 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
diff --git a/docs/data-schema.md b/docs/data-schema.md
index 0ff5a0769..ee96b290b 100644
--- a/docs/data-schema.md
+++ b/docs/data-schema.md
@@ -74,7 +74,7 @@ flowchart LR
 
 ## Private outbox records
 
-Helper progress snapshots are private per-dispatch files marked `kind: bkit-helper-progress`. Schema 2 binds `who`, `checkout`, `invocation`, `budgetMs`, host and monotonic clock domain to the latest state and process identity. It stores `startedMs`, `nowMs`, `creditedWaitMs`, `chargedMs`, `extendedMs` (charged time given back for progress), `remainingMs` and `activity`, a hash of `HEAD` and the changed and untracked files that Git does not ignore, without the engine's own records (null when Git cannot read the checkout). Initialize before dispatch, poll during host waits and remove after the helper ends. A fresh invocation starts fresh accounting. Unknown or ambiguous identity cannot earn waiting credit.
+Helper progress snapshots are private per-dispatch files marked `kind: bkit-helper-progress`. Schema 2 binds `who`, `checkout`, `invocation`, `budgetMs`, host and monotonic clock domain to the latest state and process identity. It stores `startedMs`, `nowMs`, `creditedWaitMs`, `chargedMs`, `extendedMs` (charged time given back for progress), `remainingMs` and `activity`, a hash of `HEAD` and the changed and untracked files that Git does not ignore, without the engine's own records and every helper snapshot (null when Git cannot read the checkout). Initialize before dispatch, poll during host waits and remove after the helper ends. A fresh invocation starts fresh accounting. Unknown or ambiguous identity cannot earn waiting credit.
 
 Each local `bkit tests run` allocates invocation-private execution log and report paths before waiting on the tests lock or running the gate. On completion, `--file` seals the raw log and every JUnit report into `bkit-outbox/gate-evidence/{id}/` with `manifest.json` before appending the formal `test-run` row and publishing the requested `--log`, `{log}.reports/` and `--artifact` compatibility views; a raw-75 queue-only contender writes neither a capture nor compatibility views. Optional failed-file diagnosis (`bkit tests base --diagnose`) adds `diagnostic` to the base-check output while leaving top-level plain-base counts on `{log}.reports/`. When the journal, workflow, active-run boundary and normalized `--log` match multiple formal candidates, `diagnostic` returns `verdict: "unknown"`, `sourceStatus: "unverified"`, `evidenceStatus: "unverified"`, `formalFailures: null`, `originalCases: []` and `files: []`, preserving every candidate row and capture. For a single selected candidate, `sourceCommit` names its `tested` snapshot, `sourceStatus` is `verified`, `changed` or `unverified` (exempting proven command-owned formal outputs and unchanged recorded `--out` receipts), `evidenceStatus` is `complete` when the bound capture verifies and accounts for `formalFailures`, `originalCases` preserves captured JUnit failure occurrences in inventory order, and `bkit-outbox/gate-diagnostics/{id}/` stores `runs/diag-*/` per-file logs and `result.json` plus timestamp-sequence-random `receipts/*.json` provenance. Its cause remains `unknown`.
 
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 4b825cc45..30a28f4a7 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -4,11 +4,11 @@
     "reason": "Q42 A: #1376 lets the manager decide what passes the three-part test (owner, 30 December 2026)"
   },
   "prompts": {
-    "ceiling": 90024,
+    "ceiling": 90039,
     "reason": "Q45 A: #1401 adds the Provider stop route, the helper budget rule and the run log lines, within the 400 words for workflows and 200 for prompts that the owner approved (owner, 30 December 2026, https://github.com/cbartens/bkit/issues/1401#issuecomment-8208369064)"
   },
   "workflows": {
-    "ceiling": 59139,
+    "ceiling": 59145,
     "reason": "Q45 A: #1401 adds the Provider stop route, the helper budget rule and the run log lines, within the 400 words for workflows and 200 for prompts that the owner approved (owner, 30 December 2026, https://github.com/cbartens/bkit/issues/1401#issuecomment-8208369064)"
   },
   "managerRaises": {
