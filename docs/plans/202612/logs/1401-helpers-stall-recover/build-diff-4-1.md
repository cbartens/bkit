diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index f37a50eca..2b2b81b92 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -51,7 +51,7 @@ description: "Build Feature — Autonomous implementation (Antigravity)"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
@@ -127,7 +127,7 @@ For a routed loop pause, before numbering pause questions, hold the routing outp
   ```bash
   "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
   ```
-  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs, listing names only (`ps -Ao pid,comm`). Stop one only by its process ID.
+  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs: `lsof -d cwd | grep "{WORKTREE_PATH}"` lists the processes that run in its checkout. Stop only one that the helper started, by its process ID, and leave any other alone. Without `lsof`, `ps -Ao pid,comm` lists names only, so stop none that you cannot tie to the helper.
 - At final verdict, end the wait and remove its snapshot.
 
 An unconfigured host keeps its wait mechanism.
diff --git a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
index 8f9ab27f7..188d7718b 100644
--- a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
@@ -51,7 +51,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
diff --git a/.agents/plugins/bkit/skills/bkit-design/SKILL.md b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
index 2673d0a87..4efd93aa5 100644
--- a/.agents/plugins/bkit/skills/bkit-design/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
@@ -50,7 +50,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
index e296f1d09..dd6cb9fb5 100644
--- a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
@@ -50,7 +50,7 @@ description: "Plan Feature — Autonomous plan generation (Antigravity)"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index c97641e7b..dac0262dd 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -50,7 +50,7 @@ description: "Build Feature — Autonomous implementation (Codex)"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
@@ -126,7 +126,7 @@ For a routed loop pause, before numbering pause questions, hold the routing outp
   ```bash
   "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
   ```
-  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs, listing names only (`ps -Ao pid,comm`). Stop one only by its process ID.
+  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs: `lsof -d cwd | grep "{WORKTREE_PATH}"` lists the processes that run in its checkout. Stop only one that the helper started, by its process ID, and leave any other alone. Without `lsof`, `ps -Ao pid,comm` lists names only, so stop none that you cannot tie to the helper.
 - At final verdict, end the wait and remove its snapshot.
 
 An unconfigured host keeps its wait mechanism.
diff --git a/.agents/skills/bkit-debug/SKILL.md b/.agents/skills/bkit-debug/SKILL.md
index 9837da667..dcdb46462 100644
--- a/.agents/skills/bkit-debug/SKILL.md
+++ b/.agents/skills/bkit-debug/SKILL.md
@@ -50,7 +50,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
diff --git a/.agents/skills/bkit-design/SKILL.md b/.agents/skills/bkit-design/SKILL.md
index 8a572cb2a..a475a41e7 100644
--- a/.agents/skills/bkit-design/SKILL.md
+++ b/.agents/skills/bkit-design/SKILL.md
@@ -49,7 +49,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.agents/skills/bkit-plan/SKILL.md b/.agents/skills/bkit-plan/SKILL.md
index b6512e234..3e491f6d6 100644
--- a/.agents/skills/bkit-plan/SKILL.md
+++ b/.agents/skills/bkit-plan/SKILL.md
@@ -49,7 +49,7 @@ description: "Plan Feature — Autonomous plan generation (Codex)"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 4807202bd..b3053bd8c 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -50,7 +50,7 @@ A host with a helper fallback budget initializes `tests progress` before dispatc
 bkit tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
 ```
 
-The dispatch, local check and supplied group or holistic remediation gate share one unique name through `--who`. Continuous verified waiting for that invocation's tests lock excludes time. A changed checkout (new log lines included) or a running test restores the whole budget, and a budget at 0 stays at 0. Before a restart, confirm that the old helper has ended and that no command it started still runs, listing names only (`ps -Ao pid,comm`), and stop one only by its process ID. A final report ends the helper. Hosts without a configured fallback keep their own wait mechanism. A red build gate also gets one optional failed-file diagnostic through `tests base --diagnose`, which requires one unambiguous failed local `test-run` candidate in the active workflow boundary for the normalized `--log`, verifies its bound `localEvidence` capture and unchanged source (exempting proven command-owned formal outputs and unchanged prior diagnostic `--out` receipts), runs each safe failed file once and matches original occurrences one-to-one without changing the formal red verdict, count or routing; competing candidates, missing or changed captures, or changed source return `unknown` without running a file.
+The dispatch, local check and supplied group or holistic remediation gate share one unique name through `--who`. Continuous verified waiting for that invocation's tests lock excludes time. A changed checkout (new log lines included) or a running test restores the whole budget, and a budget at 0 stays at 0. Before a restart, confirm that the old helper has ended and that no command it started still runs: `lsof -d cwd | grep "{WORKTREE_PATH}"` lists the processes that run in its checkout. Stop only one that the helper started, by its process ID, and leave any other alone. Without `lsof`, `ps -Ao pid,comm` lists names only, so stop none that you cannot tie to the helper. A final report ends the helper. Hosts without a configured fallback keep their own wait mechanism. A red build gate also gets one optional failed-file diagnostic through `tests base --diagnose`, which requires one unambiguous failed local `test-run` candidate in the active workflow boundary for the normalized `--log`, verifies its bound `localEvidence` capture and unchanged source (exempting proven command-owned formal outputs and unchanged prior diagnostic `--out` receipts), runs each safe failed file once and matches original occurrences one-to-one without changing the formal red verdict, count or routing; competing candidates, missing or changed captures, or changed source return `unknown` without running a file.
 
 ## Tracker reporting
 
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 7437b332a..be50b0c95 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -500,9 +500,9 @@ it("every workflow routes a helper the provider stopped", () => {
   expect(route).toMatch(/once more[^.]*fresh|fresh[^.]*once more/i);
   // Nothing of the stopped helper may still run when the next one starts.
   expect(route).toMatch(
-    /before the restart[^.]*old helper has ended[^.]*no command it started still runs/i,
+    /check it has ended and none of its commands still run[^.]*\.[^.]*Start fresh once more/i,
   );
-  expect(route).toMatch(/process ID/);
+  expect(route).toMatch(/stop only its own by process ID/);
   expect(route).toMatch(/stopped again[^.]*Failure Path[^.]*provider's message/i);
 });
 
@@ -523,6 +523,30 @@ it("the check for leftover commands lists processes by name only", () => {
   }
 });
 
+it("the check for leftover commands ties a process to the helper's checkout", () => {
+  const catalog = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/.bkit/workflows.md"), "utf-8");
+  const bullets = ["build", "debug", "design", "plan"].map(
+    (phase) =>
+      [`bkit-${phase} Provider stop`, bulletBlock(workflow(phase), "Provider stop")] as const,
+  );
+  const sections = [
+    ["bkit-build § Helper fallback", section(workflow("build"), /Helper fallback/)] as const,
+    ["catalog § Helper fallback", section(catalog, /Helper fallback/)] as const,
+  ];
+  for (const [place, text] of [...bullets, ...sections]) {
+    // A process number and a program name do not show whose command it is.
+    expect(text, place).toContain('`lsof -d cwd | grep "{WORKTREE_PATH}"`');
+    expect(text.replace(/[*`]/g, ""), place).toMatch(
+      /stop only (?:its own|one that the helper started,?) by (?:its )?process ID/i,
+    );
+  }
+  for (const [place, text] of sections) {
+    expect(text.replace(/[*`]/g, ""), place).toMatch(
+      /without lsof,[^.]*ps -Ao pid,comm[^.]*stop none that you cannot tie to the helper/i,
+    );
+  }
+});
+
 it("every manage prompt takes the helper budget from tests progress", () => {
   for (const rel of [
     ".claude/commands/manage.md",
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index f5e7a3290..df9a6a006 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -45,7 +45,7 @@ description: "Build Feature — Autonomous implementation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
@@ -113,7 +113,7 @@ For a routed loop pause, before numbering pause questions, hold the routing outp
   ```bash
   "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
   ```
-  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs, listing names only (`ps -Ao pid,comm`). Stop one only by its process ID.
+  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs: `lsof -d cwd | grep "{WORKTREE_PATH}"` lists the processes that run in its checkout. Stop only one that the helper started, by its process ID, and leave any other alone. Without `lsof`, `ps -Ao pid,comm` lists names only, so stop none that you cannot tie to the helper.
 - At final verdict, end the wait and remove its snapshot.
 
 An unconfigured host keeps its wait mechanism.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
index bac5f83d3..ee4143699 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
@@ -45,7 +45,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
index 2c4f8c31f..d05b31666 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
@@ -44,7 +44,7 @@ description: "Design Feature — Autonomous design phase"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
index cc7ea5ea0..cd5bc869c 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
@@ -44,7 +44,7 @@ description: "Plan Feature — Autonomous plan generation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 25b0c3875..4a37659e3 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -45,7 +45,7 @@ description: "Build Feature — Autonomous implementation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
@@ -139,7 +139,7 @@ For a routed loop pause, before numbering pause questions, hold the routing outp
   ```bash
   "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
   ```
-  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs, listing names only (`ps -Ao pid,comm`). Stop one only by its process ID.
+  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs: `lsof -d cwd | grep "{WORKTREE_PATH}"` lists the processes that run in its checkout. Stop only one that the helper started, by its process ID, and leave any other alone. Without `lsof`, `ps -Ao pid,comm` lists names only, so stop none that you cannot tie to the helper.
 - At final verdict, end the wait and remove its snapshot.
 
 An unconfigured host keeps its wait mechanism.
diff --git a/.bkit/core/workflows/bkit-debug.md b/.bkit/core/workflows/bkit-debug.md
index 49f7c33cc..a20e6ed88 100644
--- a/.bkit/core/workflows/bkit-debug.md
+++ b/.bkit/core/workflows/bkit-debug.md
@@ -45,7 +45,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
diff --git a/.bkit/core/workflows/bkit-design.md b/.bkit/core/workflows/bkit-design.md
index eba3b3c22..b0403d392 100644
--- a/.bkit/core/workflows/bkit-design.md
+++ b/.bkit/core/workflows/bkit-design.md
@@ -44,7 +44,7 @@ description: "Design Feature — Autonomous design phase"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.bkit/core/workflows/bkit-plan.md b/.bkit/core/workflows/bkit-plan.md
index aed4df2a5..fe15d36f8 100644
--- a/.bkit/core/workflows/bkit-plan.md
+++ b/.bkit/core/workflows/bkit-plan.md
@@ -44,7 +44,7 @@ description: "Plan Feature — Autonomous plan generation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index c0d37ee36..69889661e 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -2957,7 +2957,7 @@ Continue from the interrupted sub-step only after the retry is verified.
 - carriers: workflow all except `bkit-auto`, `bkit-ship`
 
 ```text
-**Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+**Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 ```
 
 ### workflow-finish
diff --git a/.bkit/version b/.bkit/version
index 4760fdb78..c6a74eae2 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,10 +12,10 @@
     ".bkit/.env.example": "c6a902cd11499b0ddf1120d8e7763889dda91a29836b59616ad4fa6e0cf09e38",
     ".opencode/opencode.json": "2410e8470f7ee77be151c4b7c38394363a0f18abbf892b6abe8a7adb9bb34458",
     ".claude/commands/bkit-auto.md": "ccce70c076a053a391f0ca897e1e8f525cbbbed8f16eb66afec331e40fc367e3",
-    ".claude/commands/bkit-build.md": "4c51d39e0f138794af235ef9c4ea8ecf09ffaeacc0c3faaae6ac39bc159cf42a",
-    ".claude/commands/bkit-debug.md": "33722c82a20cb38600199d4391e87915408e84be78b0a7afdea7baa2e41f779b",
-    ".claude/commands/bkit-design.md": "61ee4c4dc08b795b84abd52aa6bc243c37020f86937e9a0b524d036fbb173d8e",
-    ".claude/commands/bkit-plan.md": "cccc9f8a51e72735baad3031a60cdd60e24dda83e3e0a5bf11db553501010046",
+    ".claude/commands/bkit-build.md": "97ca2ed3fe7f9d9b443086965cc52ae9031a476005fe1199456acd749a8ca1cf",
+    ".claude/commands/bkit-debug.md": "abf56f211a3a6db8a395d7cd8802d4ed66caecf7c5ea397a0ce62efe06a349e1",
+    ".claude/commands/bkit-design.md": "1d7009fcf7f09b19862c83fb3eae15f6b80a1a225a191ad6550e2f98106554f8",
+    ".claude/commands/bkit-plan.md": "4a3ecc3e838c885ee3459d75efe729ce004d8582ea3b39203c05dd6cc13449f0",
     ".claude/commands/bkit-ship.md": "99a27170c785fa794274f62b60e249cd6dc5df89a42eb481f0d9e8584a756973",
     ".claude/agents/bkit-build-challenge-1.md": "5b7aa8148cf730c258bfd964aa6490a287999f7c4a567c60fdbfd745fffc8efe",
     ".claude/agents/bkit-build-challenge-2.md": "3e536c3ccd239d6a7b445eb222f863a6c341240001c9f9532e43d5f066d15bef",
@@ -44,10 +44,10 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "fe03b235b10f00509e019ef48f9d1fdf16c6d330e3f68266e20ac6caafa8b92d",
     ".claude/agents/bkit-utility-update-documentation.md": "504d4981a2aa36e2da5028045cf67cd33ca12c06a7209cdfea1ae408fa25c24e",
     ".cursor/commands/bkit-auto.md": "bf86464aa4587805083ea9f25dca44baef129330e3047ee82b247f527668c6a4",
-    ".cursor/commands/bkit-build.md": "c4494e08b4fbe822e3e1ccdba4ceb22d6e5011447ff27797bd2253a3edf5c51b",
-    ".cursor/commands/bkit-debug.md": "90f51ff72c141fce7c00b99dc8f33a060ba588433f8c34f581497dee634a7726",
-    ".cursor/commands/bkit-design.md": "41b67d7c8a0571242b3ad5b4d4e4d06f874699996cb7f6ca3cf06295863f7000",
-    ".cursor/commands/bkit-plan.md": "c62aa6b6bcbec1987a431dd8d51dbea7347ee69e6cb2c3831b2de41953e8af5d",
+    ".cursor/commands/bkit-build.md": "e2cb995a5e1e43d5b14ce4d3298c8b5b5d6dbf2374827040a252a2b831efe44e",
+    ".cursor/commands/bkit-debug.md": "02801e04f773ea333e150c50d414c68aa658b5ca9604d3008288c9f9245bccb8",
+    ".cursor/commands/bkit-design.md": "f1a461be20074806c56dfd856a7ec5aad5d7923201f14377982cfb05d6b2fd7d",
+    ".cursor/commands/bkit-plan.md": "8762191bba1a2a40c0311e48b88a1409e7712b79d7d1b7a2f3f2eda936d01ead",
     ".cursor/commands/bkit-ship.md": "0b5576c461708767de28e60eeb05ff2a3c1fbf44cec1e2cd95b3efcd930bb46a",
     ".cursor/agents/bkit-build-challenge-1.md": "00717b14771683ab32d44cbba11772d78fcbd5ca3a3d916be97a9c4686339fa5",
     ".cursor/agents/bkit-build-challenge-2.md": "af16d94a7c04396b73513affb7942234b68b578c9a67d68083ad6078fc7f04e3",
@@ -102,10 +102,10 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "62dd5522ccee70a6a5c84079c17e3a8334e78498170c0de653661f3f6ef87781",
     ".opencode/agents/bkit-utility-update-documentation.md": "520ab12eedf596babac1aa71f3d00332f3e74ffa0e0b6f34ebf1a19c53acfad0",
     ".opencode/commands/bkit-auto.md": "63ece1a8156d4e21e08b7e286241b9c44b2f390edf9f8c2f67c4e0b9aa5de8f8",
-    ".opencode/commands/bkit-build.md": "0df49951373d9cb46dd019ff3931f362e9ff355784247ae858f611c32638d236",
-    ".opencode/commands/bkit-debug.md": "b64e4e37cc9ce1e72d33bf41ae98fe6a829f4ce6028c422d65cbc87c6a06e604",
-    ".opencode/commands/bkit-design.md": "f87a5c9459e3e3aa611d61561823ddd783fcf1caf9fac91e309eb8c4e9d5df41",
-    ".opencode/commands/bkit-plan.md": "15b61e47f2b54e66baa7c6c3140dd70508c3722da0a46cdce77dec3c72fa7e8f",
+    ".opencode/commands/bkit-build.md": "a20b2c52b6e8616487edac8864e6c1d4edc0f90c1d0f52a41726167258c94d58",
+    ".opencode/commands/bkit-debug.md": "d37f8675c77f7d6b0533187b7d25625bfb4e8396becfb76fee8b2218ab4bcafa",
+    ".opencode/commands/bkit-design.md": "e4f5d739912a11d534bf20e10274a29522e52f433625cf758b908f305f77cc03",
+    ".opencode/commands/bkit-plan.md": "0598555b28b19c631738a34675dbb4c21cb8009d13260d09d124cea5cc0c3bb3",
     ".opencode/commands/bkit-ship.md": "fee37f06a8cde05cdf68b3a2cb15320ae09ce320b93ea429e6a840fdaa314296",
     ".claude/agents/bkit-design-spike.md": "3eaf7eafc2c8637f957ef55a9a796606c24c730358a2a1c25a46cbb223f064e7",
     ".cursor/agents/bkit-design-spike.md": "a7375f1f687c593f5f2777ebaddadfb8e6e8ef9682751895e2130bb0c506e556",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "8304a5814b516fb1712d728933f97dce94de6525038a1125d617e764dc252963",
     ".bkit/prompts.md": "89aac58ab10524df8b557b4c9692106b9fac8ef24b51ade6a33ed5bf9d8849be",
     ".bkit/trackers.md": "f501a3a345e46aeefda36b5938843d2ac1bb765cb8f1ded3c77e30ae964f5d4d",
-    ".bkit/workflows.md": "1b9263e029a83547db2926e279e3e2ec40167b489136c64599127fdf2e043423",
+    ".bkit/workflows.md": "413d9c88bae3f3b679cc744ea1f1cba5177f9cb0467a5e2be731ce2c39ff00fd",
     ".bkit/README.md": "dd9ae748c358bb9385196cbae48f4d50c4d51db6906a6a655085510246dea167",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index d67e89ad9..c769b9dc9 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -50,7 +50,7 @@ A host with a helper fallback budget initializes `tests progress` before dispatc
 bkit tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
 ```
 
-The dispatch, local check and supplied group or holistic remediation gate share one unique name through `--who`. Continuous verified waiting for that invocation's tests lock excludes time. A changed checkout (new log lines included) or a running test restores the whole budget, and a budget at 0 stays at 0. Before a restart, confirm that the old helper has ended and that no command it started still runs, listing names only (`ps -Ao pid,comm`), and stop one only by its process ID. A final report ends the helper. Hosts without a configured fallback keep their own wait mechanism. A red build gate also gets one optional failed-file diagnostic through `tests base --diagnose`, which requires one unambiguous failed local `test-run` candidate in the active workflow boundary for the normalized `--log`, verifies its bound `localEvidence` capture and unchanged source (exempting proven command-owned formal outputs and unchanged prior diagnostic `--out` receipts), runs each safe failed file once and matches original occurrences one-to-one without changing the formal red verdict, count or routing; competing candidates, missing or changed captures, or changed source return `unknown` without running a file.
+The dispatch, local check and supplied group or holistic remediation gate share one unique name through `--who`. Continuous verified waiting for that invocation's tests lock excludes time. A changed checkout (new log lines included) or a running test restores the whole budget, and a budget at 0 stays at 0. Before a restart, confirm that the old helper has ended and that no command it started still runs: `lsof -d cwd | grep "{WORKTREE_PATH}"` lists the processes that run in its checkout. Stop only one that the helper started, by its process ID, and leave any other alone. Without `lsof`, `ps -Ao pid,comm` lists names only, so stop none that you cannot tie to the helper. A final report ends the helper. Hosts without a configured fallback keep their own wait mechanism. A red build gate also gets one optional failed-file diagnostic through `tests base --diagnose`, which requires one unambiguous failed local `test-run` candidate in the active workflow boundary for the normalized `--log`, verifies its bound `localEvidence` capture and unchanged source (exempting proven command-owned formal outputs and unchanged prior diagnostic `--out` receipts), runs each safe failed file once and matches original occurrences one-to-one without changing the formal red verdict, count or routing; competing candidates, missing or changed captures, or changed source return `unknown` without running a file.
 
 ## Tracker reporting
 
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 4a3fcd114..ea0743dca 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -46,7 +46,7 @@ description: "Build Feature — Autonomous implementation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
@@ -122,7 +122,7 @@ For a routed loop pause, before numbering pause questions, hold the routing outp
   ```bash
   "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
   ```
-  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs, listing names only (`ps -Ao pid,comm`). Stop one only by its process ID.
+  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs: `lsof -d cwd | grep "{WORKTREE_PATH}"` lists the processes that run in its checkout. Stop only one that the helper started, by its process ID, and leave any other alone. Without `lsof`, `ps -Ao pid,comm` lists names only, so stop none that you cannot tie to the helper.
 - At final verdict, end the wait and remove its snapshot.
 
 An unconfigured host keeps its wait mechanism.
diff --git a/.claude/commands/bkit-debug.md b/.claude/commands/bkit-debug.md
index b0dd1a0dd..fcf202748 100644
--- a/.claude/commands/bkit-debug.md
+++ b/.claude/commands/bkit-debug.md
@@ -46,7 +46,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
diff --git a/.claude/commands/bkit-design.md b/.claude/commands/bkit-design.md
index 37c363146..c25b1bd47 100644
--- a/.claude/commands/bkit-design.md
+++ b/.claude/commands/bkit-design.md
@@ -45,7 +45,7 @@ description: "Design Feature — Autonomous design phase"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.claude/commands/bkit-plan.md b/.claude/commands/bkit-plan.md
index 6b452d22b..44c4c7252 100644
--- a/.claude/commands/bkit-plan.md
+++ b/.claude/commands/bkit-plan.md
@@ -45,7 +45,7 @@ description: "Plan Feature — Autonomous plan generation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 51a5fb5ab..54f8c8ae8 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -45,7 +45,7 @@ Build Feature — Autonomous implementation
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
@@ -121,7 +121,7 @@ For a routed loop pause, before numbering pause questions, hold the routing outp
   ```bash
   "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
   ```
-  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs, listing names only (`ps -Ao pid,comm`). Stop one only by its process ID.
+  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs: `lsof -d cwd | grep "{WORKTREE_PATH}"` lists the processes that run in its checkout. Stop only one that the helper started, by its process ID, and leave any other alone. Without `lsof`, `ps -Ao pid,comm` lists names only, so stop none that you cannot tie to the helper.
 - At final verdict, end the wait and remove its snapshot.
 
 An unconfigured host keeps its wait mechanism.
diff --git a/.cursor/commands/bkit-debug.md b/.cursor/commands/bkit-debug.md
index 6c368726d..87224a080 100644
--- a/.cursor/commands/bkit-debug.md
+++ b/.cursor/commands/bkit-debug.md
@@ -45,7 +45,7 @@ Debug Feature — Autonomous diagnosis and remediation
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
diff --git a/.cursor/commands/bkit-design.md b/.cursor/commands/bkit-design.md
index c723cd542..768e76ee6 100644
--- a/.cursor/commands/bkit-design.md
+++ b/.cursor/commands/bkit-design.md
@@ -44,7 +44,7 @@ Design Feature — Autonomous design phase
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.cursor/commands/bkit-plan.md b/.cursor/commands/bkit-plan.md
index 8b2e0abda..3f0b1f9b5 100644
--- a/.cursor/commands/bkit-plan.md
+++ b/.cursor/commands/bkit-plan.md
@@ -44,7 +44,7 @@ Plan Feature — Autonomous plan generation
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 846a49dd4..603f5f99a 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -49,7 +49,7 @@ $ARGUMENTS
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
@@ -125,7 +125,7 @@ For a routed loop pause, before numbering pause questions, hold the routing outp
   ```bash
   "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
   ```
-  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs, listing names only (`ps -Ao pid,comm`). Stop one only by its process ID.
+  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs: `lsof -d cwd | grep "{WORKTREE_PATH}"` lists the processes that run in its checkout. Stop only one that the helper started, by its process ID, and leave any other alone. Without `lsof`, `ps -Ao pid,comm` lists names only, so stop none that you cannot tie to the helper.
 - At final verdict, end the wait and remove its snapshot.
 
 An unconfigured host keeps its wait mechanism.
diff --git a/.opencode/commands/bkit-debug.md b/.opencode/commands/bkit-debug.md
index 1783393fb..a072d8a08 100644
--- a/.opencode/commands/bkit-debug.md
+++ b/.opencode/commands/bkit-debug.md
@@ -49,7 +49,7 @@ $ARGUMENTS
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
diff --git a/.opencode/commands/bkit-design.md b/.opencode/commands/bkit-design.md
index 97c7c65b7..f7b4781d1 100644
--- a/.opencode/commands/bkit-design.md
+++ b/.opencode/commands/bkit-design.md
@@ -48,7 +48,7 @@ $ARGUMENTS
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.opencode/commands/bkit-plan.md b/.opencode/commands/bkit-plan.md
index 3f5f159bf..6c15f63a8 100644
--- a/.opencode/commands/bkit-plan.md
+++ b/.opencode/commands/bkit-plan.md
@@ -48,7 +48,7 @@ $ARGUMENTS
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
-- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → before the restart, confirm the old helper has ended and no command it started still runs (`ps -Ao pid,comm`); stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+- **Provider stop:** **If** the provider stops a helper (refusal, not turn limit) → check it has ended and none of its commands still run (`lsof -d cwd | grep "{WORKTREE_PATH}"`, else `ps -Ao pid,comm`); stop only its own by process ID. Start fresh once more. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 30a28f4a7..372433995 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -8,7 +8,7 @@
     "reason": "Q45 A: #1401 adds the Provider stop route, the helper budget rule and the run log lines, within the 400 words for workflows and 200 for prompts that the owner approved (owner, 30 December 2026, https://github.com/cbartens/bkit/issues/1401#issuecomment-8208369064)"
   },
   "workflows": {
-    "ceiling": 59145,
+    "ceiling": 59176,
     "reason": "Q45 A: #1401 adds the Provider stop route, the helper budget rule and the run log lines, within the 400 words for workflows and 200 for prompts that the owner approved (owner, 30 December 2026, https://github.com/cbartens/bkit/issues/1401#issuecomment-8208369064)"
   },
   "managerRaises": {
