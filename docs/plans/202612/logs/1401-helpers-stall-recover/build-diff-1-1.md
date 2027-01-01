diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-current.md b/.agents/plugins/bkit/agents/bkit-build-plan-current.md
index 7c5767015..81d96bed9 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-current.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-current.md
@@ -53,10 +53,10 @@ tools:
    - **If** the entry spans several lines → append it with a heredoc instead.
    - **If** any task `Broken` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. For each task block in the plan, record the paths, symbols and commands that its `CREATE`, `READ`, `UPDATE`, `DELETE` and `DONE WHEN` fields depend on. Together they are the task's in-scope set.
-6. Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against={CURRENT_AGAINST}`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, with that task's matched paths, needles and diff hunks.
+6. Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against={CURRENT_AGAINST}`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, with that task's matched paths and needles, and under `files` the diff hunks of each matched path.
    - **If** no task is printed → no task is affected, which ends in `Verdict` = `PASS`. Read no diff.
    - **Else** → continue with the printed tasks only.
-7. For each matched task, read the diff hunks that `currency` printed. Read no path outside that task's matched set.
+7. For each matched task, read the diff of each of its paths under `files`. Read no path outside that task's matched set.
 8. Classify each matched task against the diff:
    - `Executable` = the landed changes leave the task's approach intact. An `Executable` task is not a finding, and is not logged.
    - `Reword` = the task's approach holds, but paths, symbols or commands that the task names have moved, so its wording no longer matches.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate-raised.md b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate-raised.md
index a6c672a86..900756b4f 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate-raised.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate-raised.md
@@ -95,6 +95,7 @@ tools:
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
+   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
      - Identify why each earlier attempt failed and try a different approach.
@@ -143,7 +144,7 @@ Fixed: <integer >= 0>
 
 ## Remediation Log
 
-[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. A run's entry is `RUN — {command}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 
 SKILL — read: `{path}`
 ```
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
index a7ff688fb..b730fc083 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
@@ -95,6 +95,7 @@ tools:
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
+   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
      - Identify why each earlier attempt failed and try a different approach.
@@ -143,7 +144,7 @@ Fixed: <integer >= 0>
 
 ## Remediation Log
 
-[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. A run's entry is `RUN — {command}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 
 SKILL — read: `{path}`
 ```
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
index 6af407528..064034141 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
@@ -125,15 +125,16 @@ tools:
      - **If** you find a reusable artifact mid-build → fold it in and log it, and never fork it.
 9. **If** `package.json` declares `bkit:generate` → run `pnpm bkit:generate` once after your last code edit. With a supplied helper identity, use `LOCAL_STACK_LOCK_WHO="{HELPER_WHO}" pnpm bkit:generate`. The caller commits the outputs.
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
-10. Run `bkit tests changed --fallback=bkit:gate:static`. Every local lint and typecheck must pass.
-    - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static --who="{HELPER_WHO}"` instead.
-    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
+10. Run your tasks' `TEST FIRST` files and every other test file you changed, by name, then lint the files you changed and run the repo's typecheck. All must pass.
+    - Use `bkit:test:file` and `bkit:lint:file` when `package.json` declares them, else the repo's own tools with the file paths. NEVER run `bkit tests changed` or a `bkit:gate:*` script: the workflow runs the gate.
+    - Before each run, append `RUN — {command}` to the log with Bash `echo >>`. The helper timer counts a new log line as progress.
+    - Before you set `Verdict`, wait for every run you started to end, or stop it by its process ID. NEVER hand back while one is alive.
 11. **If** the tasks are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 12. Set `Verdict` in **Create** with `Edit`:
     - Write no attempt number, timestamp, invocation id or model name into the log or the header. The workflow records them.
-    - `PASS` = every pending task has a `DONE` log entry, and local lint and typecheck pass.
+    - `PASS` = every pending task has a `DONE` log entry, and your own test files, lint and typecheck pass.
     - `HANDOVER` = at least one pending task has neither a `DONE` nor a `BLOCKED` log entry, whether or not another task ended `BLOCKED`. When the turn cap is near, stop after the current task's log line and set this verdict. The caller re-runs with a fresh brief.
-    - `FAIL` = every pending task has a `DONE` or `BLOCKED` log entry, and at least one of these holds: a task ends `BLOCKED` with no later `DONE`, **or** the log holds a `BLOCKED — bkit:generate` line, **or** local lint or typecheck fails.
+    - `FAIL` = every pending task has a `DONE` or `BLOCKED` log entry, and at least one of these holds: a task ends `BLOCKED` with no later `DONE`, **or** the log holds a `BLOCKED — bkit:generate` line, **or** one of your own test files, lint or typecheck fails.
 
 **Output format:**
 
@@ -152,6 +153,7 @@ DONE — TASK {N}: {title} — {outcome} ({path or commit ref})
 BLOCKED — TASK {N}: {title} — {reason}
 BLOCKED — TASK {N}: test `{file}` `{name}` — {why}
 BLOCKED — bkit:generate: {first error line}
+RUN — {command}
 SKILL — read: `{path}`
 ```
 
diff --git a/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md b/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
index d9d81740d..a2f908e45 100644
--- a/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
+++ b/.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
@@ -90,6 +90,7 @@ tools:
    - Task-runner / build config → merge both sides' task definitions.
    - Ordered database migrations → resequence each new file to sort after every migration applied upstream.
 7. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
+   - Before each run, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
 8. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
@@ -112,7 +113,7 @@ Verdict: PASS | CONCERNS | FAIL [Initially set to PENDING.]
 
 ## Remediation Log
 
-[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. An entry is `DONE — Step {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Step {N}: {name / description} — {reason}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. An entry is `DONE — Step {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Step {N}: {name / description} — {reason}`. A run's entry is `RUN — {command}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 ```
 
 > ⛔ **STOP** once the diagnosis fixes are applied and `Verdict` is set. Do not re-diagnose the failure.
diff --git a/.agents/plugins/bkit/agents/bkit-debug-failure-soak.md b/.agents/plugins/bkit/agents/bkit-debug-failure-soak.md
index 56347717b..10443653d 100644
--- a/.agents/plugins/bkit/agents/bkit-debug-failure-soak.md
+++ b/.agents/plugins/bkit/agents/bkit-debug-failure-soak.md
@@ -100,6 +100,7 @@ tools:
    - Run web searches only after an instrument-and-observe pass, never before.
 6. **If** this iteration applied a fix:
    - Verify that `git grep --untracked -F '[DEBUG-OBSERVE]'` over the source returns nothing.
+   - Before each run, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
    - Run `bkit tests changed --fallback=bkit:gate:static-unit`, and record pass or fail in the log entry.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
 7. Log the step: append the entry at EOF with Bash `echo {log entry} >> {output}`.
@@ -124,7 +125,7 @@ Verdict: PASS | CONCERNS | FAIL [Initially set to PENDING.]
 
 ## Soak Log
 
-[An append-only flat log with one line per entry, in the order the events happened. An entry is `DONE — {instrument|fix}: {what} — {evidence / expected effect}` or `BLOCKED — {what} — {reason}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened. An entry is `DONE — {instrument|fix}: {what} — {evidence / expected effect}` or `BLOCKED — {what} — {reason}`. A run's entry is `RUN — {command}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 ```
 
 > ⛔ **STOP** once this iteration's single step is applied and `Verdict` is set. Do not commit, push, open PRs or loop.
diff --git a/.agents/plugins/bkit/agents/bkit-plan-review-2.md b/.agents/plugins/bkit/agents/bkit-plan-review-2.md
index 2d43c4abd..03cf76429 100644
--- a/.agents/plugins/bkit/agents/bkit-plan-review-2.md
+++ b/.agents/plugins/bkit/agents/bkit-plan-review-2.md
@@ -60,6 +60,7 @@ tools:
    - The schemas and tables it touches, and their downstream readers (access policies such as RLS, indexes, foreign keys).
    - The public endpoints, event names and queue topics it modifies, and their producers and consumers.
 6. Classify the risk of each surface:
+   - Write each finding to the report as soon as you have it.
    - High-risk surfaces: base classes, shared utilities, schema migrations, auth middleware, billing logic, data-access policies (e.g. RLS), multi-subscriber event payloads and public type exports. Flag each one. A flagged surface that no rule below makes `CRITICAL` is `OPTIONAL`.
    - Backwards-compat boundary: a change to a public signature, schema column or event shape. A missing migration, shim or dual-write → `CRITICAL`.
    - Migration ordering: every intermediate state of a multi-step migration must work. A missing intermediate-state guard → `CRITICAL`.
diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 688560e67..ef90d665c 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -16,7 +16,7 @@ description: "Build Feature — Autonomous implementation (Antigravity)"
 - **Rules file:** Read `.agents/rules.md` → follow all rules.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
-- **Subagent spawns:** Spawn every subagent (including fresh dispatches, retries, and re-asks) in a fresh context, never by reading its prompt into your own context. Resolve one effective `<model>` and `<effort>` first: read the role default `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md`, and let any explicit dispatch pin override that default. Compare both model and effort with your current session: only when the session matches both model and effort, spawn privately with `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`). Whenever the effective model or effort differs from the session, this skill explicitly instructs you to call the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`) with a `<= 24`-character lowercase worker `name` (drop the `bkit-<phase>-` prefix, since bkit prompt names can exceed 24 characters) and repeat that exact `<model>-<effort>` ID in the `brief`, then end your turn or call `swarm_wait` until the worker posts its board reply before calling `swarm` (`action: "kill"`). When the effective model or effort differs and the exact `swarm` route is unavailable, report which `<model>-<effort>` could not be started and leave the role pending; never silently fall back to `invoke_subagent` or an inherited model or effort. NEVER pass `Model: "pro"` to `invoke_subagent` (`"pro"` resolves to Hydrogen, downgrading Carbon and Neon). Tell the subagent in `Prompt` / `brief` to read and follow `.agents/plugins/bkit/agents/<name>.md`, pass the step's `Context` / `Read` / `Update` / `Create` paths, and note that `run_command` does not persist `cd` across calls. Use `send_message` with the returned `conversationId` (or `@name` on the swarm board) to continue or re-ask an already-spawned subagent; any fresh retry or re-ask follows this same rule.
+- **Subagent spawns:** Spawn every subagent (including fresh dispatches, retries, and re-asks) in a fresh context, never by reading its prompt into your own context. Resolve one effective `<model>` and `<effort>` first: read the role default `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md`, and let any explicit dispatch pin override that default. Compare both model and effort with your current session: only when the session matches both model and effort, spawn privately with `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`). Whenever the effective model or effort differs from the session, this skill explicitly instructs you to call the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`) with a `<= 24`-character lowercase worker `name` (drop the `bkit-<phase>-` prefix, since bkit prompt names can exceed 24 characters) and repeat that exact `<model>-<effort>` ID in the `brief`, then end your turn or call `swarm_wait` until the worker posts its board reply before calling `swarm` (`action: "kill"`). Before a `swarm` start, call `swarm` with `action: "models"` and check that the list holds `<model>-<effort>`. If the model list cannot be read, start the helper without this check. When `<model>-<effort>` is not on the model list, `gemini-4-carbon` replaces only a missing `gemini-4-neon`: use its ID at the same effort but at most `high` in the call and the `brief`, and record both IDs with `bkit status row --type=model-fallback` (the run's `--file` and `--workflow`, and `--field=from=<missing ID> --field=to=<fallback ID>`). When that fallback ID is missing from the list too, report both IDs and leave the role pending. For any other model that is not on the list, report its ID and leave the role pending. When the effective model or effort differs and the exact `swarm` route is unavailable, report which `<model>-<effort>` could not be started and leave the role pending; never silently fall back to `invoke_subagent` or an inherited model or effort. NEVER pass `Model: "pro"` to `invoke_subagent` (`"pro"` resolves to Hydrogen, downgrading Carbon and Neon). Tell the subagent in `Prompt` / `brief` to read and follow `.agents/plugins/bkit/agents/<name>.md`, pass the step's `Context` / `Read` / `Update` / `Create` paths, and note that `run_command` does not persist `cd` across calls. Use `send_message` with the returned `conversationId` (or `@name` on the swarm board) to continue or re-ask an already-spawned subagent; any fresh retry or re-ask follows this same rule; give a replacement a new `name`.
 - **Shell cwd:** `run_command` runs each command in a fresh shell (no persistent `cd`). Prefix worktree commands with `cd "{WORKTREE_PATH}" && ...` and do not treat a fresh shell starting in the repository root as a **Failure Path**.
 - **Narrate:** Emit user-visible lines at key points (step start, subagent return, pivot, blocker). After each completed numbered step, show its printed `progressLine` word for word as plain text outside code blocks. Show each completed row's line once; delayed bookkeeping and repeated validation gates add no second line. `/bkit-auto` shows its delegated workflow's lines. Headless runs show the same lines without waiting for acknowledgement. Silence between actions = compliance regression; Auto-apply does not mean silent.
 - **Failures:** Apply explicit recovery routes, including **Sandbox recovery**, **Read-only helper recovery** and **Bounded correction**, before **Failure Path**.
@@ -51,6 +51,7 @@ description: "Build Feature — Autonomous implementation (Antigravity)"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
@@ -126,7 +127,7 @@ For a routed loop pause, before numbering pause questions, hold the routing outp
   ```bash
   "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
   ```
-  Expire at `remainingMs` zero, retaining retries. Unknown, held, running and ambiguous intervals consume budget.
+  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs. Stop one only by its process ID.
 - At final verdict, end the wait and remove its snapshot.
 
 An unconfigured host keeps its wait mechanism.
diff --git a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
index 868dfd7c5..215ecca87 100644
--- a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
@@ -16,7 +16,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
 - **Rules file:** Read `.agents/rules.md` → follow all rules.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
-- **Subagent spawns:** Spawn every subagent (including fresh dispatches, retries, and re-asks) in a fresh context, never by reading its prompt into your own context. Resolve one effective `<model>` and `<effort>` first: read the role default `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md`, and let any explicit dispatch pin override that default. Compare both model and effort with your current session: only when the session matches both model and effort, spawn privately with `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`). Whenever the effective model or effort differs from the session, this skill explicitly instructs you to call the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`) with a `<= 24`-character lowercase worker `name` (drop the `bkit-<phase>-` prefix, since bkit prompt names can exceed 24 characters) and repeat that exact `<model>-<effort>` ID in the `brief`, then end your turn or call `swarm_wait` until the worker posts its board reply before calling `swarm` (`action: "kill"`). When the effective model or effort differs and the exact `swarm` route is unavailable, report which `<model>-<effort>` could not be started and leave the role pending; never silently fall back to `invoke_subagent` or an inherited model or effort. NEVER pass `Model: "pro"` to `invoke_subagent` (`"pro"` resolves to Hydrogen, downgrading Carbon and Neon). Tell the subagent in `Prompt` / `brief` to read and follow `.agents/plugins/bkit/agents/<name>.md`, pass the step's `Context` / `Read` / `Update` / `Create` paths, and note that `run_command` does not persist `cd` across calls. Use `send_message` with the returned `conversationId` (or `@name` on the swarm board) to continue or re-ask an already-spawned subagent; any fresh retry or re-ask follows this same rule.
+- **Subagent spawns:** Spawn every subagent (including fresh dispatches, retries, and re-asks) in a fresh context, never by reading its prompt into your own context. Resolve one effective `<model>` and `<effort>` first: read the role default `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md`, and let any explicit dispatch pin override that default. Compare both model and effort with your current session: only when the session matches both model and effort, spawn privately with `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`). Whenever the effective model or effort differs from the session, this skill explicitly instructs you to call the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`) with a `<= 24`-character lowercase worker `name` (drop the `bkit-<phase>-` prefix, since bkit prompt names can exceed 24 characters) and repeat that exact `<model>-<effort>` ID in the `brief`, then end your turn or call `swarm_wait` until the worker posts its board reply before calling `swarm` (`action: "kill"`). Before a `swarm` start, call `swarm` with `action: "models"` and check that the list holds `<model>-<effort>`. If the model list cannot be read, start the helper without this check. When `<model>-<effort>` is not on the model list, `gemini-4-carbon` replaces only a missing `gemini-4-neon`: use its ID at the same effort but at most `high` in the call and the `brief`, and record both IDs with `bkit status row --type=model-fallback` (the run's `--file` and `--workflow`, and `--field=from=<missing ID> --field=to=<fallback ID>`). When that fallback ID is missing from the list too, report both IDs and leave the role pending. For any other model that is not on the list, report its ID and leave the role pending. When the effective model or effort differs and the exact `swarm` route is unavailable, report which `<model>-<effort>` could not be started and leave the role pending; never silently fall back to `invoke_subagent` or an inherited model or effort. NEVER pass `Model: "pro"` to `invoke_subagent` (`"pro"` resolves to Hydrogen, downgrading Carbon and Neon). Tell the subagent in `Prompt` / `brief` to read and follow `.agents/plugins/bkit/agents/<name>.md`, pass the step's `Context` / `Read` / `Update` / `Create` paths, and note that `run_command` does not persist `cd` across calls. Use `send_message` with the returned `conversationId` (or `@name` on the swarm board) to continue or re-ask an already-spawned subagent; any fresh retry or re-ask follows this same rule; give a replacement a new `name`.
 - **Shell cwd:** `run_command` runs each command in a fresh shell (no persistent `cd`). Prefix worktree commands with `cd "{WORKTREE_PATH}" && ...` and do not treat a fresh shell starting in the repository root as a **Failure Path**.
 - **Narrate:** Emit user-visible lines at key points (step start, subagent return, pivot, blocker). After each completed numbered step, show its printed `progressLine` word for word as plain text outside code blocks. Show each completed row's line once; delayed bookkeeping and repeated validation gates add no second line. `/bkit-auto` shows its delegated workflow's lines. Headless runs show the same lines without waiting for acknowledgement. Silence between actions = compliance regression; Auto-apply does not mean silent.
 - **Failures:** Apply explicit recovery routes, including **Sandbox recovery**, **Read-only helper recovery** and **Bounded correction**, before **Failure Path**.
@@ -51,6 +51,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
diff --git a/.agents/plugins/bkit/skills/bkit-design/SKILL.md b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
index b10005363..db6583b3d 100644
--- a/.agents/plugins/bkit/skills/bkit-design/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
@@ -16,7 +16,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
 - **Rules file:** Read `.agents/rules.md` → follow all rules.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
-- **Subagent spawns:** Spawn every subagent (including fresh dispatches, retries, and re-asks) in a fresh context, never by reading its prompt into your own context. Resolve one effective `<model>` and `<effort>` first: read the role default `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md`, and let any explicit dispatch pin override that default. Compare both model and effort with your current session: only when the session matches both model and effort, spawn privately with `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`). Whenever the effective model or effort differs from the session, this skill explicitly instructs you to call the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`) with a `<= 24`-character lowercase worker `name` (drop the `bkit-<phase>-` prefix, since bkit prompt names can exceed 24 characters) and repeat that exact `<model>-<effort>` ID in the `brief`, then end your turn or call `swarm_wait` until the worker posts its board reply before calling `swarm` (`action: "kill"`). When the effective model or effort differs and the exact `swarm` route is unavailable, report which `<model>-<effort>` could not be started and leave the role pending; never silently fall back to `invoke_subagent` or an inherited model or effort. NEVER pass `Model: "pro"` to `invoke_subagent` (`"pro"` resolves to Hydrogen, downgrading Carbon and Neon). Tell the subagent in `Prompt` / `brief` to read and follow `.agents/plugins/bkit/agents/<name>.md`, pass the step's `Context` / `Read` / `Update` / `Create` paths, and note that `run_command` does not persist `cd` across calls. Use `send_message` with the returned `conversationId` (or `@name` on the swarm board) to continue or re-ask an already-spawned subagent; any fresh retry or re-ask follows this same rule.
+- **Subagent spawns:** Spawn every subagent (including fresh dispatches, retries, and re-asks) in a fresh context, never by reading its prompt into your own context. Resolve one effective `<model>` and `<effort>` first: read the role default `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md`, and let any explicit dispatch pin override that default. Compare both model and effort with your current session: only when the session matches both model and effort, spawn privately with `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`). Whenever the effective model or effort differs from the session, this skill explicitly instructs you to call the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`) with a `<= 24`-character lowercase worker `name` (drop the `bkit-<phase>-` prefix, since bkit prompt names can exceed 24 characters) and repeat that exact `<model>-<effort>` ID in the `brief`, then end your turn or call `swarm_wait` until the worker posts its board reply before calling `swarm` (`action: "kill"`). Before a `swarm` start, call `swarm` with `action: "models"` and check that the list holds `<model>-<effort>`. If the model list cannot be read, start the helper without this check. When `<model>-<effort>` is not on the model list, `gemini-4-carbon` replaces only a missing `gemini-4-neon`: use its ID at the same effort but at most `high` in the call and the `brief`, and record both IDs with `bkit status row --type=model-fallback` (the run's `--file` and `--workflow`, and `--field=from=<missing ID> --field=to=<fallback ID>`). When that fallback ID is missing from the list too, report both IDs and leave the role pending. For any other model that is not on the list, report its ID and leave the role pending. When the effective model or effort differs and the exact `swarm` route is unavailable, report which `<model>-<effort>` could not be started and leave the role pending; never silently fall back to `invoke_subagent` or an inherited model or effort. NEVER pass `Model: "pro"` to `invoke_subagent` (`"pro"` resolves to Hydrogen, downgrading Carbon and Neon). Tell the subagent in `Prompt` / `brief` to read and follow `.agents/plugins/bkit/agents/<name>.md`, pass the step's `Context` / `Read` / `Update` / `Create` paths, and note that `run_command` does not persist `cd` across calls. Use `send_message` with the returned `conversationId` (or `@name` on the swarm board) to continue or re-ask an already-spawned subagent; any fresh retry or re-ask follows this same rule; give a replacement a new `name`.
 - **Shell cwd:** `run_command` runs each command in a fresh shell (no persistent `cd`). Prefix worktree commands with `cd "{WORKTREE_PATH}" && ...` and do not treat a fresh shell starting in the repository root as a **Failure Path**.
 - **Narrate:** Emit user-visible lines at key points (step start, subagent return, pivot, blocker). After each completed numbered step, show its printed `progressLine` word for word as plain text outside code blocks. Show each completed row's line once; delayed bookkeeping and repeated validation gates add no second line. `/bkit-auto` shows its delegated workflow's lines. Headless runs show the same lines without waiting for acknowledgement. Silence between actions = compliance regression; Auto-apply does not mean silent.
 - **Failures:** Apply explicit recovery routes, including **Sandbox recovery**, **Read-only helper recovery** and **Bounded correction**, before **Failure Path**.
@@ -50,6 +50,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
index b7ab41181..1e3dd2132 100644
--- a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
@@ -16,7 +16,7 @@ description: "Plan Feature — Autonomous plan generation (Antigravity)"
 - **Rules file:** Read `.agents/rules.md` → follow all rules.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
-- **Subagent spawns:** Spawn every subagent (including fresh dispatches, retries, and re-asks) in a fresh context, never by reading its prompt into your own context. Resolve one effective `<model>` and `<effort>` first: read the role default `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md`, and let any explicit dispatch pin override that default. Compare both model and effort with your current session: only when the session matches both model and effort, spawn privately with `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`). Whenever the effective model or effort differs from the session, this skill explicitly instructs you to call the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`) with a `<= 24`-character lowercase worker `name` (drop the `bkit-<phase>-` prefix, since bkit prompt names can exceed 24 characters) and repeat that exact `<model>-<effort>` ID in the `brief`, then end your turn or call `swarm_wait` until the worker posts its board reply before calling `swarm` (`action: "kill"`). When the effective model or effort differs and the exact `swarm` route is unavailable, report which `<model>-<effort>` could not be started and leave the role pending; never silently fall back to `invoke_subagent` or an inherited model or effort. NEVER pass `Model: "pro"` to `invoke_subagent` (`"pro"` resolves to Hydrogen, downgrading Carbon and Neon). Tell the subagent in `Prompt` / `brief` to read and follow `.agents/plugins/bkit/agents/<name>.md`, pass the step's `Context` / `Read` / `Update` / `Create` paths, and note that `run_command` does not persist `cd` across calls. Use `send_message` with the returned `conversationId` (or `@name` on the swarm board) to continue or re-ask an already-spawned subagent; any fresh retry or re-ask follows this same rule.
+- **Subagent spawns:** Spawn every subagent (including fresh dispatches, retries, and re-asks) in a fresh context, never by reading its prompt into your own context. Resolve one effective `<model>` and `<effort>` first: read the role default `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md`, and let any explicit dispatch pin override that default. Compare both model and effort with your current session: only when the session matches both model and effort, spawn privately with `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`). Whenever the effective model or effort differs from the session, this skill explicitly instructs you to call the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`) with a `<= 24`-character lowercase worker `name` (drop the `bkit-<phase>-` prefix, since bkit prompt names can exceed 24 characters) and repeat that exact `<model>-<effort>` ID in the `brief`, then end your turn or call `swarm_wait` until the worker posts its board reply before calling `swarm` (`action: "kill"`). Before a `swarm` start, call `swarm` with `action: "models"` and check that the list holds `<model>-<effort>`. If the model list cannot be read, start the helper without this check. When `<model>-<effort>` is not on the model list, `gemini-4-carbon` replaces only a missing `gemini-4-neon`: use its ID at the same effort but at most `high` in the call and the `brief`, and record both IDs with `bkit status row --type=model-fallback` (the run's `--file` and `--workflow`, and `--field=from=<missing ID> --field=to=<fallback ID>`). When that fallback ID is missing from the list too, report both IDs and leave the role pending. For any other model that is not on the list, report its ID and leave the role pending. When the effective model or effort differs and the exact `swarm` route is unavailable, report which `<model>-<effort>` could not be started and leave the role pending; never silently fall back to `invoke_subagent` or an inherited model or effort. NEVER pass `Model: "pro"` to `invoke_subagent` (`"pro"` resolves to Hydrogen, downgrading Carbon and Neon). Tell the subagent in `Prompt` / `brief` to read and follow `.agents/plugins/bkit/agents/<name>.md`, pass the step's `Context` / `Read` / `Update` / `Create` paths, and note that `run_command` does not persist `cd` across calls. Use `send_message` with the returned `conversationId` (or `@name` on the swarm board) to continue or re-ask an already-spawned subagent; any fresh retry or re-ask follows this same rule; give a replacement a new `name`.
 - **Shell cwd:** `run_command` runs each command in a fresh shell (no persistent `cd`). Prefix worktree commands with `cd "{WORKTREE_PATH}" && ...` and do not treat a fresh shell starting in the repository root as a **Failure Path**.
 - **Narrate:** Emit user-visible lines at key points (step start, subagent return, pivot, blocker). After each completed numbered step, show its printed `progressLine` word for word as plain text outside code blocks. Show each completed row's line once; delayed bookkeeping and repeated validation gates add no second line. `/bkit-auto` shows its delegated workflow's lines. Headless runs show the same lines without waiting for acknowledgement. Silence between actions = compliance regression; Auto-apply does not mean silent.
 - **Failures:** Apply explicit recovery routes, including **Sandbox recovery**, **Read-only helper recovery** and **Bounded correction**, before **Failure Path**.
@@ -50,6 +50,7 @@ description: "Plan Feature — Autonomous plan generation (Antigravity)"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index ade256b5e..1d189873a 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -16,7 +16,7 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
 - **Rules file:** Read `.agents/rules.md` → follow all rules.
 - **Order:** Execute steps sequentially unless stated otherwise.
 - **No improv:** Skip no step, and add no step of your own; how deeply you investigate within a step is your call.
-- **Subagent spawns:** Spawn every subagent (including fresh dispatches, retries, and re-asks) in a fresh context, never by reading its prompt into your own context. Resolve one effective `<model>` and `<effort>` first: read the role default `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md`, and let any explicit dispatch pin override that default. Compare both model and effort with your current session: only when the session matches both model and effort, spawn privately with `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`). Whenever the effective model or effort differs from the session, this skill explicitly instructs you to call the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`) with a `<= 24`-character lowercase worker `name` (drop the `bkit-<phase>-` prefix, since bkit prompt names can exceed 24 characters) and repeat that exact `<model>-<effort>` ID in the `brief`, then end your turn or call `swarm_wait` until the worker posts its board reply before calling `swarm` (`action: "kill"`). When the effective model or effort differs and the exact `swarm` route is unavailable, report which `<model>-<effort>` could not be started and leave the role pending; never silently fall back to `invoke_subagent` or an inherited model or effort. NEVER pass `Model: "pro"` to `invoke_subagent` (`"pro"` resolves to Hydrogen, downgrading Carbon and Neon). Tell the subagent in `Prompt` / `brief` to read and follow `.agents/plugins/bkit/agents/<name>.md`, pass the step's `Context` / `Read` / `Update` / `Create` paths, and note that `run_command` does not persist `cd` across calls. Use `send_message` with the returned `conversationId` (or `@name` on the swarm board) to continue or re-ask an already-spawned subagent; any fresh retry or re-ask follows this same rule.
+- **Subagent spawns:** Spawn every subagent (including fresh dispatches, retries, and re-asks) in a fresh context, never by reading its prompt into your own context. Resolve one effective `<model>` and `<effort>` first: read the role default `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md`, and let any explicit dispatch pin override that default. Compare both model and effort with your current session: only when the session matches both model and effort, spawn privately with `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`). Whenever the effective model or effort differs from the session, this skill explicitly instructs you to call the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`) with a `<= 24`-character lowercase worker `name` (drop the `bkit-<phase>-` prefix, since bkit prompt names can exceed 24 characters) and repeat that exact `<model>-<effort>` ID in the `brief`, then end your turn or call `swarm_wait` until the worker posts its board reply before calling `swarm` (`action: "kill"`). Before a `swarm` start, call `swarm` with `action: "models"` and check that the list holds `<model>-<effort>`. If the model list cannot be read, start the helper without this check. When `<model>-<effort>` is not on the model list, `gemini-4-carbon` replaces only a missing `gemini-4-neon`: use its ID at the same effort but at most `high` in the call and the `brief`, and record both IDs with `bkit status row --type=model-fallback` (the run's `--file` and `--workflow`, and `--field=from=<missing ID> --field=to=<fallback ID>`). When that fallback ID is missing from the list too, report both IDs and leave the role pending. For any other model that is not on the list, report its ID and leave the role pending. When the effective model or effort differs and the exact `swarm` route is unavailable, report which `<model>-<effort>` could not be started and leave the role pending; never silently fall back to `invoke_subagent` or an inherited model or effort. NEVER pass `Model: "pro"` to `invoke_subagent` (`"pro"` resolves to Hydrogen, downgrading Carbon and Neon). Tell the subagent in `Prompt` / `brief` to read and follow `.agents/plugins/bkit/agents/<name>.md`, pass the step's `Context` / `Read` / `Update` / `Create` paths, and note that `run_command` does not persist `cd` across calls. Use `send_message` with the returned `conversationId` (or `@name` on the swarm board) to continue or re-ask an already-spawned subagent; any fresh retry or re-ask follows this same rule; give a replacement a new `name`.
 - **Shell cwd:** `run_command` runs each command in a fresh shell (no persistent `cd`). Prefix worktree commands with `cd "{WORKTREE_PATH}" && ...` and do not treat a fresh shell starting in the repository root as a **Failure Path**.
 - **Narrate:** Emit user-visible lines at key points (step start, subagent return, pivot, blocker). After each completed numbered step, show its printed `progressLine` word for word as plain text outside code blocks. Show each completed row's line once; delayed bookkeeping and repeated validation gates add no second line. `/bkit-auto` shows its delegated workflow's lines. Headless runs show the same lines without waiting for acknowledgement. Silence between actions = compliance regression; Auto-apply does not mean silent.
 - **Failures:** Apply explicit recovery routes, including **Sandbox recovery**, **Read-only helper recovery** and **Bounded correction**, before **Failure Path**.
diff --git a/.agents/plugins/bkit/skills/manage/SKILL.md b/.agents/plugins/bkit/skills/manage/SKILL.md
index 690d035c4..5e6cc80e3 100644
--- a/.agents/plugins/bkit/skills/manage/SKILL.md
+++ b/.agents/plugins/bkit/skills/manage/SKILL.md
@@ -583,7 +583,7 @@ Each item routes around a current engine gap:
   - Append your latest `Progress:` line verbatim to each `Build {N}:` message.
   - Run `--by=owner` only when the owner typed the answer in your chat. **If** it is refused → tell the manager, who reads your chat and records it. NEVER run an owner-only override.
   - Give each shell call one purpose, avoid stdin waits, and inspect processes by name only (`ps -o pid,comm`, never `ps aux` or `pgrep -fl`).
-  - Give background helpers a 20-minute timer and one retry. Give the workflow's own gate and `steps finish` commands no kill timer.
+  - Give background helpers a 20-minute budget (one retry): before the helper starts and at each check, run the `bkit tests progress` command in `.bkit/workflows.md` § Helper fallback accounting with `--budget-ms=1200000`. After each check, set the next one at most `remainingMs` later. Stop one only at `remainingMs` 0. Give the workflow's own gate and `steps finish` commands no kill timer.
   - Re-enter machine-lock exit 75 within 120 seconds under the same run name.
   - Start each test run once, and check on it instead of starting another.
   - **If** a gate is red only from timeouts → rerun it once before a fix round.
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 0ca7c864b..6262c4957 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -50,6 +50,7 @@ description: "Build Feature — Autonomous implementation (Codex)"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
@@ -125,7 +126,7 @@ For a routed loop pause, before numbering pause questions, hold the routing outp
   ```bash
   "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
   ```
-  Expire at `remainingMs` zero, retaining retries. Unknown, held, running and ambiguous intervals consume budget.
+  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs. Stop one only by its process ID.
 - At final verdict, end the wait and remove its snapshot.
 
 An unconfigured host keeps its wait mechanism.
diff --git a/.agents/skills/bkit-debug/SKILL.md b/.agents/skills/bkit-debug/SKILL.md
index 15a29ec51..cefa92cf7 100644
--- a/.agents/skills/bkit-debug/SKILL.md
+++ b/.agents/skills/bkit-debug/SKILL.md
@@ -50,6 +50,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
diff --git a/.agents/skills/bkit-design/SKILL.md b/.agents/skills/bkit-design/SKILL.md
index 46a6391b6..f7b2e643b 100644
--- a/.agents/skills/bkit-design/SKILL.md
+++ b/.agents/skills/bkit-design/SKILL.md
@@ -49,6 +49,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.agents/skills/bkit-plan/SKILL.md b/.agents/skills/bkit-plan/SKILL.md
index acd6f3dce..c94eac606 100644
--- a/.agents/skills/bkit-plan/SKILL.md
+++ b/.agents/skills/bkit-plan/SKILL.md
@@ -49,6 +49,7 @@ description: "Plan Feature — Autonomous plan generation (Codex)"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.agents/skills/manage/SKILL.md b/.agents/skills/manage/SKILL.md
index 1f488dd4b..5a13463b0 100644
--- a/.agents/skills/manage/SKILL.md
+++ b/.agents/skills/manage/SKILL.md
@@ -587,7 +587,7 @@ Each item routes around a current engine gap:
   - Append your latest `Progress:` line verbatim to each `Build {N}:` message.
   - Run `--by=owner` only when the owner typed the answer in your chat. **If** it is refused → tell the manager, who reads your chat and records it. NEVER run an owner-only override.
   - Give each shell call one purpose, avoid stdin waits, and inspect processes by name only (`ps -o pid,comm`, never `ps aux` or `pgrep -fl`).
-  - Give background helpers a 20-minute timer and one retry. Give the workflow's own gate and `steps finish` commands no kill timer.
+  - Give background helpers a 20-minute budget (one retry): before the helper starts and at each check, run the `bkit tests progress` command in `.bkit/workflows.md` § Helper fallback accounting with `--budget-ms=1200000`. After each check, set the next one at most `remainingMs` later. Stop one only at `remainingMs` 0. Give the workflow's own gate and `steps finish` commands no kill timer.
   - Re-enter machine-lock exit 75 within 120 seconds under the same run name.
   - Start each test run once, and check on it instead of starting another.
   - **If** a gate is red only from timeouts → rerun it once before a fix round.
diff --git a/.bkit/cli.md b/.bkit/cli.md
index 8573a0b69..74da5b68a 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -423,7 +423,7 @@ Run the deepest declared local gate, or one test file to record a red and audit
 | `replay` | workflow | **`--file`** **`--workflow`** `--plan` `--packet` `--apply` `--verdict` | Replay unproven planned tests against each originating task's pre-fix commit, seal the untrusted evidence packet, or verify and commit reviewer verdicts (--apply). |
 | `changed` | by hand | `--who` `--lock-wait-s` `--base` `--fallback` | Check only the files changed since --base: run `bkit:gate:changed` with them as arguments, else the --fallback gate; exit 0 PASS or nothing changed, 1 FAIL, 4 could not run, 81 tests lock held or machine load stayed at or above its limit (read from the lock status file, never from the exit code alone). |
 | `jump` | by hand | **`--run`** `--checkout` | Move the waiting run named <run> to the front of the tests line; the holder keeps the lock. Every use needs the human's approval, so ask them to approve it; exit 0 moved, 1 no single run matched, 3 the lock script failed. |
-| `progress` | by hand | **`--who`** **`--checkout`** **`--invocation`** **`--budget-ms`** **`--snapshot`** | Observe one helper and charge its fallback budget, excluding only continuously verified tests-lock waits. |
+| `progress` | by hand | **`--who`** **`--checkout`** **`--invocation`** **`--budget-ms`** **`--snapshot`** | Observe one helper and charge its fallback budget, excluding continuously verified tests-lock waits; a changed checkout or a running test restores an unspent budget. |
 | `run` | by hand | `--who` **`--gate`** **`--log`** `--tail` `--lock-wait-s` `--artifact` `--fid` `--step` `--attempt` `--file` `--workflow` `--changed-since` `--since-pass-of` `--ci-run` `--ci-url` | Run the first declared --gate, or with --changed-since only the files changed since that commit, writing exclusive execution output before admission and with --file binding localEvidence onto the test-run row before publishing compatibility views; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held or machine load stayed at or above its limit (read from the lock status file, never from the exit code alone). |
 | `red` | workflow | **`--file`** **`--workflow`** **`--group`** **`--plan`** **`--log`** `--writer-log` | Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 2 no unconsumed build-plan-tests row for the group in an active run, 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run, 81 tests lock held or machine load stayed at or above its limit (nothing written). |
 | `green` | workflow | **`--file`** **`--workflow`** `--group` **`--plan`** **`--log`** | Audit a plan's test-first evidence (each TEST FIRST test red at its group's tests step, by the build-tests-red row, or accepted there as passing before any task code; the named test passing now); a taken-over test is listed under takenOver with its diff since the earlier task's red, never as a gap or unproven; exit 0 no gaps, 1 gaps or a plan with no task markers, 4 a script could not run, 81 tests lock held or machine load stayed at or above its limit (nothing written). |
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index f5c2a6d18..0d3b37369 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -423,7 +423,7 @@ Run the deepest declared local gate, or one test file to record a red and audit
 | `replay` | workflow | **`--file`** **`--workflow`** `--plan` `--packet` `--apply` `--verdict` | Replay unproven planned tests against each originating task's pre-fix commit, seal the untrusted evidence packet, or verify and commit reviewer verdicts (--apply). |
 | `changed` | by hand | `--who` `--lock-wait-s` `--base` `--fallback` | Check only the files changed since --base: run `bkit:gate:changed` with them as arguments, else the --fallback gate; exit 0 PASS or nothing changed, 1 FAIL, 4 could not run, 81 tests lock held or machine load stayed at or above its limit (read from the lock status file, never from the exit code alone). |
 | `jump` | by hand | **`--run`** `--checkout` | Move the waiting run named <run> to the front of the tests line; the holder keeps the lock. Every use needs the human's approval, so ask them to approve it; exit 0 moved, 1 no single run matched, 3 the lock script failed. |
-| `progress` | by hand | **`--who`** **`--checkout`** **`--invocation`** **`--budget-ms`** **`--snapshot`** | Observe one helper and charge its fallback budget, excluding only continuously verified tests-lock waits. |
+| `progress` | by hand | **`--who`** **`--checkout`** **`--invocation`** **`--budget-ms`** **`--snapshot`** | Observe one helper and charge its fallback budget, excluding continuously verified tests-lock waits; a changed checkout or a running test restores an unspent budget. |
 | `run` | by hand | `--who` **`--gate`** **`--log`** `--tail` `--lock-wait-s` `--artifact` `--fid` `--step` `--attempt` `--file` `--workflow` `--changed-since` `--since-pass-of` `--ci-run` `--ci-url` | Run the first declared --gate, or with --changed-since only the files changed since that commit, writing exclusive execution output before admission and with --file binding localEvidence onto the test-run row before publishing compatibility views; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held or machine load stayed at or above its limit (read from the lock status file, never from the exit code alone). |
 | `red` | workflow | **`--file`** **`--workflow`** **`--group`** **`--plan`** **`--log`** `--writer-log` | Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 2 no unconsumed build-plan-tests row for the group in an active run, 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run, 81 tests lock held or machine load stayed at or above its limit (nothing written). |
 | `green` | workflow | **`--file`** **`--workflow`** `--group` **`--plan`** **`--log`** | Audit a plan's test-first evidence (each TEST FIRST test red at its group's tests step, by the build-tests-red row, or accepted there as passing before any task code; the named test passing now); a taken-over test is listed under takenOver with its diff since the earlier task's red, never as a gap or unproven; exit 0 no gaps, 1 gaps or a plan with no task markers, 4 a script could not run, 81 tests lock held or machine load stayed at or above its limit (nothing written). |
diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index 487725285..c1dc8f4a5 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -151,8 +151,8 @@ The `maxTurns` tiers are S=50 / M=100 / L=200 / XL=400, assigned per agent in §
 | Tier | Cap | Typical work | Use for | Examples |
 | --- | --- | --- | --- | --- |
 | **S** | **50** | 3-10 turns | Pure synthesizers reading 1-3 run artifacts and writing one verdict; single-doc reformatters with one check command. | `bkit-build-plan-convert` |
-| **M** | **100** | 5-25 turns | Reviewers and generators reading a few docs and writing one, scope checks, single-pass utilities, install, handover writers; one task group's tests writer, executor, verifier and gap fixer (<= `bkit.workflows.plan.tasks.maxPerGroup` tasks each, default 5; the tests writer carries the group's tests, so the executor carries none). | `bkit-design-brainstorm-ideate-*`, `bkit-design-generate`, `bkit-design-review-*`, `bkit-design-organise`, `bkit-plan-review-*`, `bkit-plan-scope-check`, `bkit-build-install-skills`, `bkit-build-plan-tests`, `bkit-build-plan-tasks`, `bkit-build-plan-verify`, `bkit-build-plan-gaps-remediate`, `bkit-build-test-proof`, `bkit-debug-abort-handover`, `bkit-utility-compress-markdown` |
-| **L** | **200** | 30-60 turns | Source modifiers with test loops — iterative edit→`pnpm bkit:gate:static-unit`→edit cycles; probe-code runners; investigators sweeping a diff, its callers or the codebase; whole-doc rewriters; per-cycle doc sync. | `bkit-design-spike`, `bkit-design-update`, `bkit-plan-update`, `bkit-build-plan-current`, `bkit-build-challenge-1`, `bkit-build-challenge-2`, `bkit-debug-failure-reproduce`, `bkit-debug-failure-diagnose`, `bkit-debug-failure-remediate`, `bkit-debug-failure-soak`, `bkit-ship-conflict-resolve`, `bkit-ship-deferred-sweep`, `bkit-ship-update-docs` |
+| **M** | **100** | 5-25 turns | Reviewers and generators reading a few docs and writing one, scope checks, single-pass utilities, install, handover writers; one task group's tests writer, executor, verifier and gap fixer (<= `bkit.workflows.plan.tasks.maxPerGroup` tasks each, default 5; the tests writer carries the group's tests, so the executor carries none). | `bkit-design-brainstorm-ideate-*`, `bkit-design-generate`, `bkit-design-review-*`, `bkit-design-organise`, `bkit-plan-review-1`, `bkit-plan-scope-check`, `bkit-build-install-skills`, `bkit-build-plan-tests`, `bkit-build-plan-tasks`, `bkit-build-plan-verify`, `bkit-build-plan-gaps-remediate`, `bkit-build-test-proof`, `bkit-debug-abort-handover`, `bkit-utility-compress-markdown` |
+| **L** | **200** | 30-60 turns | Source modifiers with test loops — iterative edit→`pnpm bkit:gate:static-unit`→edit cycles; probe-code runners; investigators sweeping a diff, its callers or the codebase; whole-doc rewriters; per-cycle doc sync. | `bkit-design-spike`, `bkit-design-update`, `bkit-plan-review-2`, `bkit-plan-update`, `bkit-build-plan-current`, `bkit-build-challenge-1`, `bkit-build-challenge-2`, `bkit-debug-failure-reproduce`, `bkit-debug-failure-diagnose`, `bkit-debug-failure-remediate`, `bkit-debug-failure-soak`, `bkit-ship-conflict-resolve`, `bkit-ship-deferred-sweep`, `bkit-ship-update-docs` |
 | **XL** | **400** | 60-180 turns | Whole-surface sweeps: every probe step of one audit template against repo and live systems; every row of a jsonl ledger, the roadmap board or the doc catalog re-checked against code, docs and tracker; every citation in a plan's design, audit and issue inputs re-checked against code before the plan is written. | `bkit-plan-generate`, `bkit-audit-generate`, `bkit-utility-update-*` |
 
 **Tier assignment is canonical:** the per-agent rows are in § Models. A cap hit at any tier means the agent is stuck (retry loop, infinite re-read). The orchestrator's verdict-validation retry handles partial recovery.
@@ -204,23 +204,23 @@ Canonical per-agent metadata, and the single source of truth for each agent's mo
 | `bkit-design-organise` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-high` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `high` | 100 | decompose reviewed design into dependency-annotated workstreams grouped into plans; coverage self-verify + DAG cycle detection |
 | `bkit-plan-generate` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-high` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `high` | 400 | plan draft generator (top-of-pipeline synthesizer) |
 | `bkit-plan-review-1` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-xhigh` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `xhigh` | 100 | review slot 1 (tightness + dependency order + design-coverage; reads the plan) |
-| `bkit-plan-review-2` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-xhigh` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `xhigh` | 100 | review slot 2 (regression-risk + design-coverage; reads the code) |
+| `bkit-plan-review-2` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-xhigh` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `xhigh` | 200 | review slot 2 (regression-risk + design-coverage; reads the code) |
 | `bkit-plan-scope-check` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-medium` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | scope audit (template, criteria, verification; mechanical audit — medium effort, depth-sensitive — opus) |
 | `bkit-plan-update` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-high` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `high` | 200 | merge review + scope critiques into plan (whole-doc rewrite — needs depth) |
 | `bkit-build-plan-convert` | `claude-sonnet-5-6` | `gpt-6.2-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `high` | 50 | write an issue or a free-form plan as task blocks (single-doc writer with one check command) |
 | `bkit-build-plan-current` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-xhigh` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `xhigh` | 200 | judge plan vs changes landed since its base commit |
 | `bkit-build-install-skills` | `claude-sonnet-5-6` | `gpt-6.2-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | installs matching skills and maps SKILL.md paths per group under the registry's activation boundaries |
 | `bkit-build-plan-tests` | `claude-sonnet-5-6` | `gpt-6.2-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | reads and logs briefed skill files; writes one group's planned tests; uses the machine lock for shared services |
-| `bkit-build-plan-tasks` | `claude-sonnet-5-6` | `gpt-6.2-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | reads and logs briefed skill files; executes one task group with test loop and shared-service lock; re-runs tests-lock waits |
+| `bkit-build-plan-tasks` | `claude-sonnet-5-6` | `gpt-6.2-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | reads and logs briefed skill files; executes one task group with test loop and shared-service lock; runs its own tests, lint and types, never a gate, and logs each run |
 | `bkit-build-plan-verify` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-high` | `openai/gpt-6.2-sol` | `deepseek-v4.1-flash:1214` | `gpt-6.2-sol` | `gemini-4-argon` | `high` | 100 | verify one group, or the whole plan once, vs the plan; re-runs tests-lock waits |
-| `bkit-build-plan-gaps-remediate` | `claude-sonnet-5-6` | `gpt-6.2-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | reads and logs group or holistic skill files; fixes verification gaps with tests and shared-service lock; re-runs group-gate and changed-test lock waits |
+| `bkit-build-plan-gaps-remediate` | `claude-sonnet-5-6` | `gpt-6.2-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | reads and logs group or holistic skill files; fixes verification gaps with tests and shared-service lock; re-runs group-gate and changed-test lock waits; logs each run |
 | `bkit-build-challenge-1` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-xhigh` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `xhigh` | 200 | parallel slot 1 (bug-hunting lens) |
 | `bkit-build-challenge-2` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-xhigh` | `openai/gpt-6.2-sol` | `deepseek-v4.1-flash:1214` | `gpt-6.2-sol` | `gemini-4-argon` | `xhigh` | 200 | parallel slot 2 (security lens; depth-sensitive — both opus) |
 | `bkit-build-test-proof` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-xhigh` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `xhigh` | 100 | independent reviewer verifying pre-fix replay failures and historical test equivalence |
 | `bkit-debug-failure-reproduce` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-high` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `high` | 200 | failing tests from a bug report, no fix; opus over the sonnet test-writer tier — an off-symptom test sends the fix loop after the wrong bug |
 | `bkit-debug-failure-diagnose` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-high` | `openai/gpt-6.2-sol` | `deepseek-v4.1-flash:1214` | `gpt-6.2-sol` | `gemini-4-argon` | `high` | 200 | failure diagnosis (retry attempts especially benefit from depth before human handover) |
-| `bkit-debug-failure-remediate` | `claude-sonnet-5-6` | `gpt-6.2-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 200 | implement diagnosis fixes (source modifier with test loop); re-runs tests-lock waits |
-| `bkit-debug-failure-soak` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-xhigh` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `xhigh` | 200 | soak fix — one accumulating-context instrument-or-fix step per iteration against the live boundary (orchestrator re-runs tests + loops) |
+| `bkit-debug-failure-remediate` | `claude-sonnet-5-6` | `gpt-6.2-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 200 | implement diagnosis fixes (source modifier with test loop); re-runs tests-lock waits and logs each run |
+| `bkit-debug-failure-soak` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-xhigh` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `xhigh` | 200 | soak fix — one accumulating-context instrument-or-fix step per iteration against the live boundary (orchestrator re-runs tests + loops; logs each run) |
 | `bkit-debug-abort-handover` | `claude-sonnet-5-6` | `gpt-6.2-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | handover writer |
 | `bkit-ship-conflict-resolve` | `claude-sonnet-5-6` | `gpt-6.2-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 200 | mechanical merge-conflict resolver (source modifier with test loop) |
 | `bkit-ship-deferred-sweep` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-xhigh` | `openai/gpt-6.2-sol` | `deepseek-v4.1-flash:1214` | `gpt-6.2-sol` | `gemini-4-argon` | `xhigh` | 200 | pre-merge completeness gate — intended-vs-actual + declared-deferral resurface |
@@ -398,7 +398,7 @@ Cursor Cloud automation uses `composer-2.5` for metadata / API plumbing, and the
 | --- | --- |
 | `bkit-plan-generate` | Read design and / or audit reports + template + docs → write new plan draft. Design absent and audits present is valid. Neither present → the issue is the source: a change-shape issue's `Narrative`, `Success Criteria`, `Edge Cases`, matrix rows and tasks carry over verbatim (Contract `Acceptance Scenario` and `Scenario detail`). Audit contract: if input includes audit-scope directives, plan covers only those findings; the rest of each report is context only, not backlog. Workstream contract: if input includes `**Workstream:**` directive, plan covers only that workstream's `Scope` content unless stated otherwise; surface `**Requires:**` at top of plan. Process = one step per major template section in **dependency (authoring) order, not template document order** — derived sections (Breaking Changes, Supersession, Security, Docs, Rollback) follow Architecture rather than preceding it: Context → Acceptance Scenario → Derived Test Matrix → Open Questions → Pre-Flight → Alternatives → Data Schema → Reuse Inventory → Architecture (+ `decisions.jsonl`) → Breaking Changes → Supersession → Security → Docs → Rollback → Out of Scope → Suggested Scope Expansion → Agent Execution Runbook (groups of task blocks in build order, each group and task within the `bkit.workflows.plan.tasks` caps the workflow passes in Context; pick tests from matrix only; each row → exactly one task; every task has `DONE WHEN`; `READ` / `UPDATE` / `DELETE` only for symbols it opened; never writes its own `TEST EXCEPTION`, copies an input's word for word) → Verification. The workflow runs `bkit tests plan-check --existence=refuse` on the draft straight after; exit 1 re-invokes it once to fix only the lines the report names. Human-confirmation checkboxes stay unchecked at generate. Each section group lands in the draft before reading for the next group starts, so a turn-cap stop leaves finished groups on disk, not an all-`PENDING` stub. Every `Open Questions & Assumptions` question carries 2-3 concrete options, one lettered option per line (`A) {option} — {trade-off}`), a `Recommended` option and a `Default if unanswered`, written in plain English (design's answer carried forward where it has one); a bare question is not acceptable output. `Out of Scope` entries must be `Exempt` (genuinely-additive), else a runbook task. `Suggested Scope Expansion` holds candidates, not tasks; no tracker / ledger scan here — surface overlaps come from the orchestrator Fetch Context step via `bkit-plan-review-1`. |
 | `bkit-plan-review-1` | Read-only critique of the plan text — tightness + dependency-order lens; effort slot 1 (`xhigh`). Parallel with `-2` and `bkit-plan-scope-check`. Writes `CRITICAL` and `OPTIONAL` items in the shared list-item shape with `Confidence`, `Evidence`, optional `Location` and round-2 `Prior` (no derived status). Drift from source, design-coverage gaps and unjustified expansion → CRITICAL. Tasks declare `DEPENDS ON`, which `bkit tests plan-check` checks mechanically (a missing task, the task itself, a task in a later group); review-1 derives the graph regardless: what each task produces and consumes, read against runbook order (build order), because a declared field lists only the edges its author saw. A consumer before its producer, or a prerequisite no task produces and the repo lacks, is CRITICAL. Surfaces `Suggested Scope Expansion` candidates from the `related-*.md` context. A group that leaves a test failing which only a later group's task fixes is CRITICAL, because the build checks each group before the next. FAIL only for a task-order cycle no reorder resolves, or a plan that contradicts its source design — every other gap is CRITICAL → CONCERNS so `bkit-plan-update` repairs it. Marks each CRITICAL `(plan edit)` or `(design change)`; header `Redesign: true` when any is a design change, which sends a `FAIL` review straight to the Failure Path instead of an apply round and its one re-review. Reads the ledger search output (`related-knowledge.md`, `related-decisions.md`), never a whole ledger, and may search a ledger by key or word. |
-| `bkit-plan-review-2` | Same scope — regression-risk lens, reads the code; effort slot 2 (`xhigh`). Reads the ledger search output (`related-knowledge.md`), never a whole ledger, and may search a ledger by key or word. Writes `CRITICAL` and `OPTIONAL` items in the shared list-item shape with `Confidence`, `Evidence`, optional `Location` and round-2 `Prior` (no derived status). Traces each task's files, symbols, schemas and endpoints to their consumers. `TEST FIRST` / `DONE WHEN` check current code cannot pass, no task changing it → CRITICAL, cites the ruling `file:line`. A `TEST FIRST` test whose logic already passes on current code or an earlier task's code → CRITICAL, citing the code that satisfies it: new behaviour needs a new test, judged by reading the test, since no test runs at plan time. A planned test whose fake or fixture value differs from what the cited producing code (`file:line`) returns is CRITICAL, and so is a `TEST FIRST` test that only compares against a regenerated baseline (snapshot, coverage list, generated doc), which regenerating makes pass. FAIL only for a regression vector the source design itself requires and no plan edit mitigates — every other gap is CRITICAL → CONCERNS so `bkit-plan-update` repairs it. Marks each CRITICAL `(plan edit)` or `(design change)`; header `Redesign: true` when any is a design change, which sends a `FAIL` review straight to the Failure Path instead of an apply round and its one re-review. |
+| `bkit-plan-review-2` | Same scope — regression-risk lens, reads the code; effort slot 2 (`xhigh`). Reads the ledger search output (`related-knowledge.md`), never a whole ledger, and may search a ledger by key or word. Writes `CRITICAL` and `OPTIONAL` items in the shared list-item shape with `Confidence`, `Evidence`, optional `Location` and round-2 `Prior` (no derived status). Traces each task's files, symbols, schemas and endpoints to their consumers, and writes each finding as soon as it has it. `TEST FIRST` / `DONE WHEN` check current code cannot pass, no task changing it → CRITICAL, cites the ruling `file:line`. A `TEST FIRST` test whose logic already passes on current code or an earlier task's code → CRITICAL, citing the code that satisfies it: new behaviour needs a new test, judged by reading the test, since no test runs at plan time. A planned test whose fake or fixture value differs from what the cited producing code (`file:line`) returns is CRITICAL, and so is a `TEST FIRST` test that only compares against a regenerated baseline (snapshot, coverage list, generated doc), which regenerating makes pass. FAIL only for a regression vector the source design itself requires and no plan edit mitigates — every other gap is CRITICAL → CONCERNS so `bkit-plan-update` repairs it. Marks each CRITICAL `(plan edit)` or `(design change)`; header `Redesign: true` when any is a design change, which sends a `FAIL` review straight to the Failure Path instead of an apply round and its one re-review. |
 | `bkit-plan-scope-check` | Internal-completeness scope audit; one slot, parallel with both reviewers on the draft (`medium` effort, opus model — depth-sensitive lens). Writes `CRITICAL` and `OPTIONAL` items in the shared list-item shape with `Confidence`, `Evidence`, optional `Location` and round-2 `Prior` (no derived status). Owns the template checks: sections present; `Acceptance Scenario` / `Derived Test Matrix` missing or vague → CRITICAL; `Open Questions & Assumptions` question missing options, `Recommended` or `Default if unanswered` (one lettered option per line, `A) …`) → OPTIONAL (mirrors `bkit-design-review-2` on the design side). Open questions are written in plain English. Per-task `DONE WHEN` / `TEST FIRST`, the matrix rows' task mapping and each `DELETE`'s `Supersession Inventory` row are not this lens: `bkit tests plan-check` refuses each after every plan write. `Blocking` out-of-scope deferral → CRITICAL. Duplication guard is bidirectional: `Supersession Inventory` catches code the plan replaces but never deletes; `Reuse Inventory` catches capability the plan rebuilds instead of extending. Recorded search (exact commands, not a claim) is the evidence — empty `Search performed` = unsearched, not absence; untraced `[NEW]` → CRITICAL. FAIL only for a `Blocking` out-of-scope deferral no plan edit recovers — a broken template and every other gap is CRITICAL → CONCERNS so `bkit-plan-update` repairs it. Marks each CRITICAL `(plan edit)` or `(design change)`; header `Redesign: true` when any is a design change, which sends a `FAIL` review straight to the Failure Path instead of an apply round and its one re-review. |
 | `bkit-plan-update` | Reads `plan-review-open.md` when supplied, skips each `rejected` finding while recording its reason without expanding scope, removing intentional exclusions or triggering `Verdict: FAIL`, merges remaining review / scope critique notes into in-place plan edits + record log, and lists unsettled `CRITICAL` items under `Open Questions & Assumptions` for Gate 1. Invariant: every task's `**DONE WHEN:**` and `**TEST FIRST:**` fields survive critique-merge (may be tightened, `n/a` → named tests included; never removed / weakened). Writes review's `Suggested Scope Expansion` candidates into the plan section (advisory; never tasks). Open questions a finding adds or rewords carry options, one lettered option per line (`A) …`), `Recommended` and `Default if unanswered`, written in plain English; untouched regions stay verbatim. Human-confirmation checkboxes survive the merge as found — an unconditional invariant beside `DONE WHEN`, not a clause of the open-question rule. Adds each review's `OUT OF SCOPE` items to the plan's `Out of Scope` as `Exempt` rows. Mirrors to `docs/deferrals.jsonl` only the `Out of Scope` `Exempt` rows its update adds; `Suggested Scope Expansion` candidates are never appended — most were read from that ledger, so appending duplicates them. Writes a `docs/decisions.jsonl` row per decision its merge adds or changes, same `key` when changed, and keeps the plan's `**Ledger rows:**` line current for the `bkit tests plan-check --ledger-rows` check after each apply round. Given **Update** instead of **Create** (the re-review round, or the plan orchestrator after close), it skips the seed and edits that plan in place. An `## Owner answers` input is applied as CRITICAL items: the answered question leaves `Open Questions & Assumptions`, a settled assumption targeted by an answer is overridden, a `Decision: {key}` joins the `**Ledger rows:**` line, and overridden tasks and statements follow the answer. A `## Settled questions` input is also applied as CRITICAL items: each settled question leaves `Open Questions & Assumptions` as a plain assumption citing its `Step:`, `Evidence:` and override note. |
 
@@ -410,12 +410,12 @@ The task executor and gap remediator pass a supplied helper identity to the gene
 | Agent | Scope |
 | --- | --- |
 | `bkit-build-plan-convert` | Write the plan's `Agent Execution Runbook` as groups of task blocks when `bkit tests plan-check` finds none, from whatever input arrives in `build-input-{RUN}.md` (session prompt, issue text, plan as it arrived) and the plan file. Keeps every section outside the runbook; with no plan file it creates `Context`, `Narrative`, `Success Criteria` and `Out of Scope`, the last three copied word for word from the inputs when they carry them. Keeps every end state and test the inputs name, tightened and never weakened. Same scope: adds no work the issue or plan does not ask for, drops none. Group and task caps: the `bkit.workflows.plan.tasks` values the workflow passes in Context. The plan's `Derived Test Matrix` keeps a `Task` column beside `Test description`, `Type` and `Target file`, each cell naming the one runbook task that lands that row's test. Names only files it opened; a symbol it did not find → the file alone. A `NEW` `Reuse Inventory` row per `CREATE` file. Never writes `TEST EXCEPTION` of its own and never authors a `bkit:anchor` block; copies each `TEST EXCEPTION` an input writes word for word (a request the owner confirms at the build's Decision Pause). Where the plan and the issue disagree, the plan wins. Copies each Success Criteria line and `Decided (owner …)` line word for word, quoting one a newer comment replaced under `### Dropped`, because the supplied check refuses a plan that lost one. Runs the check command the orchestrator supplies, at most 3 times. No verdict header. |
-| `bkit-build-plan-current` | Judge whether changes landed since the plan's `bkit:anchor` `baseSha` on the `dev` the branch is based on (`CURRENT_AGAINST`, from build Step 5's `anchor-read --against-dev-base`) leave its tasks executable. Runs `bkit tasks currency --plan= --base={BASE_SHA} --against={CURRENT_AGAINST}` — the engine records each task's in-scope paths and symbols in the plan block and prints only the tasks whose path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, each with its matched paths, needles and diff hunks — and reads those hunks only, no whole-range diff, no path outside a matched set. Same output shape as `bkit-build-challenge-*`: header count + one append-only findings section. `Executable` tasks are not findings and are not logged; `Reword` / `Broken` are, and `Affected` = their count. PASS = no affected task; CONCERNS = any `Reword`; FAIL = any `Broken`. All three are advisory — build proceeds on every verdict and `@bkit-build-plan-tasks` reads the findings as its currency input. Judges the plan against the codebase — the design doc is not an input and a superseded design is not a finding. Commit distance and elapsed time never carry the verdict. Does not revise the plan: remediation is a `/bkit-plan` re-run, never `bkit-plan-update` from build. |
+| `bkit-build-plan-current` | Judge whether changes landed since the plan's `bkit:anchor` `baseSha` on the `dev` the branch is based on (`CURRENT_AGAINST`, from build Step 5's `anchor-read --against-dev-base`) leave its tasks executable. Runs `bkit tasks currency --plan= --base={BASE_SHA} --against={CURRENT_AGAINST}` — the engine records each task's in-scope paths and symbols in the plan block and prints only the tasks whose path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, each with its matched paths and needles, plus one diff per matched path under `files` — and reads those hunks only, no whole-range diff, no path outside a matched set. Same output shape as `bkit-build-challenge-*`: header count + one append-only findings section. `Executable` tasks are not findings and are not logged; `Reword` / `Broken` are, and `Affected` = their count. PASS = no affected task; CONCERNS = any `Reword`; FAIL = any `Broken`. All three are advisory — build proceeds on every verdict and `@bkit-build-plan-tasks` reads the findings as its currency input. Judges the plan against the codebase — the design doc is not an input and a superseded design is not a finding. Commit distance and elapsed time never carry the verdict. Does not revise the plan: remediation is a `/bkit-plan` re-run, never `bkit-plan-update` from build. |
 | `bkit-build-install-skills` | Identify and install relevant skills via `npx skills find`/`add`: quality-hurdle the source (official publisher, or 1000+ installs / 100+ stars), install one named skill per gap, report provenance. Maps every plan task group to the `.agents/skills/<skill>/SKILL.md` paths its tasks use (`## Skills by Group`), which the group's brief lists for the build agents to read. |
 | `bkit-build-plan-tests` | Write one task group's planned tests — every `TEST FIRST` test of the task blocks in the brief `bkit context brief --group --tests-only --file` writes, which leaves out the tests the group's red rows already proved. Each test fails on the behaviour its `fails on` text names, is lint-clean, and never names a test the task's `TEST EXCEPTION` names; no stub and no source code (`steps finish --step=build-plan-tests --plan` accepts the exact `tests/fixtures/` files an open task of the group names on a `CREATE` / `UPDATE` line and refuses a diff touching any other file, exit 15). Flat log `build-plan-tests-{GROUP}-log.md`: ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists; `bkit tests red` records the test `passed-accepted`), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tests left; the workflow re-runs the tests half once with a fresh brief. Re-invoked with a red report → rewrites only the tests it lists as `vacuous`, `missing`, `no-report` or `lint`. Never runs `bkit tests red` itself; the orchestrator runs it once per group after the step. Re-invoked with the tests verify named → restores each `test-loosened` one, and corrects each `test-wrong` one without loosening an expectation. |
-| `bkit-build-plan-tasks` | Execute one task group — the task blocks in the brief `bkit context brief --next` writes; earlier tasks in the brief are context only; the brief's `Deviations` section, when present, is the owner's run instruction, applied to the tasks it names. An existing log is kept and its `Verdict` reset to `PENDING`. Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tasks neither `DONE` nor `BLOCKED` → stop after the current task's log line; the workflow re-runs the group once with a fresh brief, not as a failed attempt. The group's `TEST FIRST` tests are already on disk, written by `bkit-build-plan-tests` and recorded red by the engine before this step: makes them pass and never edits, renames, moves or deletes a planned test or a `TEST EXCEPTION` field (`steps finish` refuses the step when a planned test case differs from its baseline, exit 11); the engine assigns a refused rewrite to a takeover task, whether its owner is done or open; a test recorded `passed-accepted` → `DONE — TASK {N}: already landed` when `DONE WHEN` already holds with no task code written; never undoes code to force a red (`.bkit/workflows.md` § Test-first). Honours the brief's `Reuse Inventory` rows and `Architecture` entries at the only point the decision can still be quietly discarded — `EXTEND` row modifies named artifact, never a parallel file; rows or entries the brief left out (8 KB work cap) → reads the plan section it names; reusable artifact found mid-build folds in, never forks; reads each task's `DONE WHEN` field as the completion criterion to satisfy; modify source; write stub artifact first then incremental `Task Log` entries — one `DONE — TASK {N}:` or `BLOCKED — TASK {N}:` line per task at line start, which the next brief reads to skip finished tasks. Reads `build-plan-current.md` when present: findings are fact, plan is intent — `Reword` tasks build at the paths the report names as current, `Broken` tasks whose work already landed log `DONE — TASK {N}: already landed`, the rest build the intent against current code. Never edits the plan file; tasks absent from the findings follow plan wording verbatim. Does not tick plan checkboxes (verify owns that). Does not write `docs/deferrals.jsonl` — a blocked task is a `BLOCKED` log line for verify to catch, not a deferral. |
+| `bkit-build-plan-tasks` | Execute one task group — the task blocks in the brief `bkit context brief --next` writes; earlier tasks in the brief are context only; the brief's `Deviations` section, when present, is the owner's run instruction, applied to the tasks it names. An existing log is kept and its `Verdict` reset to `PENDING`. Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tasks neither `DONE` nor `BLOCKED` → stop after the current task's log line; the workflow re-runs the group once with a fresh brief, not as a failed attempt. The group's `TEST FIRST` tests are already on disk, written by `bkit-build-plan-tests` and recorded red by the engine before this step: makes them pass and never edits, renames, moves or deletes a planned test or a `TEST EXCEPTION` field (`steps finish` refuses the step when a planned test case differs from its baseline, exit 11); the engine assigns a refused rewrite to a takeover task, whether its owner is done or open; a test recorded `passed-accepted` → `DONE — TASK {N}: already landed` when `DONE WHEN` already holds with no task code written; never undoes code to force a red (`.bkit/workflows.md` § Test-first). Honours the brief's `Reuse Inventory` rows and `Architecture` entries at the only point the decision can still be quietly discarded — `EXTEND` row modifies named artifact, never a parallel file; rows or entries the brief left out (8 KB work cap) → reads the plan section it names; reusable artifact found mid-build folds in, never forks; reads each task's `DONE WHEN` field as the completion criterion to satisfy; modify source; write stub artifact first then incremental `Task Log` entries — one `DONE — TASK {N}:` or `BLOCKED — TASK {N}:` line per task at line start, which the next brief reads to skip finished tasks. Reads `build-plan-current.md` when present: findings are fact, plan is intent — `Reword` tasks build at the paths the report names as current, `Broken` tasks whose work already landed log `DONE — TASK {N}: already landed`, the rest build the intent against current code. Never edits the plan file; tasks absent from the findings follow plan wording verbatim. Does not tick plan checkboxes (verify owns that). Does not write `docs/deferrals.jsonl` — a blocked task is a `BLOCKED` log line for verify to catch, not a deferral. Runs only its `TEST FIRST` files and other changed test files, lint and types, never `bkit tests changed` or a gate; logs `RUN — {command}` before each run and hands nothing back while a run is alive. |
 | `bkit-build-plan-verify` | Verify implementation vs plan; writes Plan Verification log. `Group` mode judges one group's briefs against the group diff (changes since the group's start commit); `Holistic` mode runs after the last group, and again after later groups, across every group, plus integration; it runs no tests (the workflow's holistic gate does) and logs each integration gap as an `INTEGRATION:` gap line ending `— Fixable: true`, or `— Fixable: false` only when closing it needs a choice the plan does not make. Production and first reviews stay full with unchanged model, effort and turn pins; disabled candidate observations stay observational under `## Review Coverage` (fresh checks vs retained evidence bound to its actual source report, source revision and applicability reason, plus unchanged affected contracts and docs), cannot tick tasks or complete production verification, and persist any uncertain expansion as a pending full review that resumes full within the existing attempt allowance and Decision Pause contract until a matching completed full report clears it. Ticks are the engine's: the header's `Tasks` line names the task numbers the codebase satisfies and `bkit tasks tick --green=` writes the `[x]`; the prompt edits no plan and never ticks a box. `bkit tests green` prints `verdict` and a `fixable` per gap, so the prompt holds no kind→`Fixable` table and no verdict mapping. Its reads decide only a `null` gap: `delete-still-referenced` → each hit read, a different thing with the same name → no gap, else `Fixable: true`; each `Updated tests` entry → the test's diff since its `base` read: only added expectations → no gap, a removed or loosened expectation → a `Fixable: false` gap; a `not-green` gap whose code meets the task but whose test looks in the wrong place → `test-wrong`, named on the `Loosened` line for the tests step, and `Fixable: false` when an earlier verify of the group logged it; `Unproven` tests → `Notes`, no gap, because they are answered once at the build's end. Each gap is appended as the report's `logLine` with the decided `Fixable` in place of `null`; every other gap keeps its printed `fixable`; header `Failures` = unresolved gap count and `Fixable` = `true` when any is (build → fixable-only remediate, then Decision Pause); a test a task's `TEST EXCEPTION` field names is no gap; an adversarial-only spelling that needs a deliberate guard circumvention → `Notes`, no gap, unless `DONE WHEN` or `TEST FIRST` explicitly names it (an explicitly named requirement stays a gap when unmet); `Already landed` tests → `Notes` — a `BLOCKED` log line or a deferral row never discharges a task, so unfinished work routes to `@bkit-build-plan-gaps-remediate` in-loop instead of surfacing at ship. Missing `DONE WHEN` on any task → FAIL (template structure broken; remediation cannot recover). |
-| `bkit-build-plan-gaps-remediate` | Fix specific gaps from the group's latest verify log + group gate log failures, or, with Context `Mode: Holistic`, the holistic verify report's gap lines (reading the plan task blocks they name) + holistic gate log failures (the tests of the groups so far); a Context `Group gate` or `Holistic gate` command is re-run after each fix until exit 0 — each newly exposed failure is a gap of the same round, other tests built on the same failing assumption are swept first — and logged `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0`, which `PASS` needs; reads the group's briefs for its task blocks; applies the retry rule (name why earlier attempts failed, try a different approach, log `BLOCKED —` when the plan or problem is wrong) to gaps of Context `Repeat tests` or previously attempted gaps, and targeted fixes to first-attempt gaps. Context `Scope: fixable only` → `— Fixable: false` gaps out of scope. `test-loosened` and `test-wrong` gaps are skipped, because the tests step fixes them. Header `Fixed` = `DONE — Gap` lines this attempt (0 → build Decision Pause). A supplied decision record → the owner's `Decision:` words steer the round. Never records a red by undoing or swapping out code, or rewrites a planned test case (`steps finish` exit 11 names the case); other tests in the same file are its to change; a refusal assigns the rewrite to a takeover task and its engine problem tells the agent to restore the recorded lines; never touches a `TEST EXCEPTION` field (`.bkit/workflows.md` § Test-first). |
+| `bkit-build-plan-gaps-remediate` | Fix specific gaps from the group's latest verify log + group gate log failures, or, with Context `Mode: Holistic`, the holistic verify report's gap lines (reading the plan task blocks they name) + holistic gate log failures (the tests of the groups so far); a Context `Group gate` or `Holistic gate` command is re-run after each fix until exit 0 — each newly exposed failure is a gap of the same round, other tests built on the same failing assumption are swept first — and logged `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0`, which `PASS` needs; reads the group's briefs for its task blocks; applies the retry rule (name why earlier attempts failed, try a different approach, log `BLOCKED —` when the plan or problem is wrong) to gaps of Context `Repeat tests` or previously attempted gaps, and targeted fixes to first-attempt gaps. Context `Scope: fixable only` → `— Fixable: false` gaps out of scope. `test-loosened` and `test-wrong` gaps are skipped, because the tests step fixes them. Header `Fixed` = `DONE — Gap` lines this attempt (0 → build Decision Pause). A supplied decision record → the owner's `Decision:` words steer the round. Never records a red by undoing or swapping out code, or rewrites a planned test case (`steps finish` exit 11 names the case); other tests in the same file are its to change; a refusal assigns the rewrite to a takeover task and its engine problem tells the agent to restore the recorded lines; never touches a `TEST EXCEPTION` field (`.bkit/workflows.md` § Test-first). Logs `RUN — {command}` before each generate, changed-test and gate run, and again after exit 81. |
 | `bkit-build-challenge-1` | Adversarial review of the run's diff — bug-hunting lens; effort slot 1 (`xhigh`). Parallel with `-2`. Writes each finding as one task block — `Severity`, `Class` (`mechanical\|architectural`), `Fixable`, `Location`, `Goal` (`in` or `out`, judged against the plan's `Context`, `Narrative`, `Success Criteria` and `Out of Scope`), `Confidence` (`proven\|likely\|possible`), `Evidence`, round-2 `Prior`, `DONE WHEN`, `TEST FIRST` within the per-task `bkit.workflows.plan.tasks` caps the workflow passes in Context (never a status) — that `bkit challenge merge` appends to the plan as a new last group. Reads each `TEST FIRST` test's logic against the code the diff leaves: it must fail there, or `tests red` refuses it as `passed` and the fix task blocks; a finding an existing plan task or test already covers gets no block. Never references sibling output (circular reasoning guard). |
 | `bkit-build-challenge-2` | Same as `-1` — security lens (`Goal` adds `unnamed-attacker`; `Evidence` names location only, never an exploit payload); effort slot 2 (`xhigh` on Claude / opus — depth-sensitive; Grok on Cursor — first-party depth, same native pool as `-1`). |
 | `bkit-build-test-proof` | Single-pass independent reviewer of Step 15's sealed untrusted evidence packet (`build-unproven-evidence-{RUN}.md`) for unproven planned tests. Has no `Bash` tool; judges each test's pre-fix replay failure or historical diff against the plan's `fails on` clause and emits `REPLAY_PROVEN`, `HISTORY_EQUIVALENT`, or `OWNER_REQUIRED` bound to the packet's `evidenceHash`. `bkit tests replay --apply` verifies every verdict against receipts and live hashes fail-closed. |
@@ -429,8 +429,8 @@ The task executor and gap remediator pass a supplied helper identity to the gene
 | --- | --- |
 | `bkit-debug-failure-reproduce` | Bug report, no failing test → co-located tests failing on the reported symptoms, lowest tier reaching it; no implementation changes. Max 3 rewrites / 3 paths; not reproduced → test changes removed, `Reproduced: NO`. `Mode: SOAK` → tests repeat the scenario until they fail reliably. Wired into `/bkit-debug` § Failure Reproduce on `[repro]` + first-attempt PASS; `YES` → Run Tests records the red, or passes with no fix → Summary (`CONCERNS`: `Reproduced: YES` with no remediate / soak log); `NO` → Summary. |
 | `bkit-debug-failure-diagnose` | Investigate test / CI failure → diagnosis log; no fixes. Separates first attempts from retries (`Repeat tests` or prior diagnosis logs): on retries, `Prior Attempts Reviewed` names why earlier attempts failed, avoids repeating them, and writes `BLOCKED — {reason}` in `Recommended Remediation` (`Verdict: FAIL`) when the plan or problem is wrong. Lists active `docs/knowledge.jsonl` winners via `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, matches candidate rows from `summary`, opens matching entries in full with `--key=<key>` → cites confirmed matches in `Prior Knowledge` → uses them to seed hypotheses. Also lists `docs/decisions.jsonl` matches as pointers; a departure names its evidence. Output ends with `Causes Checked`, one append-only `Cause {N}` block per cause (`Check`, `Evidence`, `Result`); refuted and inconclusive checks remain. A supplied decision record → the owner's `Decision:` words steer the diagnosis. |
-| `bkit-debug-failure-remediate` | Apply diagnosis fix; lint / typecheck / test gate; may append `failures.jsonl`/`knowledge.jsonl`/`decisions.jsonl` (decision rows carry `--step`/`--goal`). |
-| `bkit-debug-failure-soak` | One accumulating context across iterations (reads its prior `debug-failure-soak-*-log.md`); applies the single next instrument-or-fix step against the failing boundary; refuses to theorise; adds `[DEBUG-OBSERVE]` scaffolding and strips every marker before declaring a fix (no-leak). Wired into `/bkit-debug` § Failure Remediate Soak (`DEBUG_MODE` = SOAK); the orchestrator re-runs the tests and loops it within `SOAK_ATTEMPT` (`debug.soak.maxAttempts`, counted within the active run). Flat append-only `DONE`/`BLOCKED` log. |
+| `bkit-debug-failure-remediate` | Apply diagnosis fix; lint / typecheck / test gate; may append `failures.jsonl`/`knowledge.jsonl`/`decisions.jsonl` (decision rows carry `--step`/`--goal`). Logs `RUN — {command}` before each changed-test run. |
+| `bkit-debug-failure-soak` | One accumulating context across iterations (reads its prior `debug-failure-soak-*-log.md`); applies the single next instrument-or-fix step against the failing boundary; refuses to theorise; adds `[DEBUG-OBSERVE]` scaffolding and strips every marker before declaring a fix (no-leak). Wired into `/bkit-debug` § Failure Remediate Soak (`DEBUG_MODE` = SOAK); the orchestrator re-runs the tests and loops it within `SOAK_ATTEMPT` (`debug.soak.maxAttempts`, counted within the active run). Flat append-only `DONE`/`BLOCKED` log, with a `RUN — {command}` line before each changed-test run. |
 | `bkit-debug-abort-handover` | Read all prior diagnose / remediate / verify logs → handover doc + `failures.jsonl` / `deferrals.jsonl` append. Called from build / debug / ship Failure Paths and owner-Stop paths. |
 
 ## Ship Phase
diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index a03d9566f..7f1b10630 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -94,7 +94,7 @@ network.enabled = true
 | --- | --- |
 | Install layout | the whole host is a workspace plugin at `.agents/plugins/bkit/` (`plugin.json` + `skills/` + `agents/` + `hooks.json` + `hooks/`) — Antigravity's own packaging surface, activated per project. `.agents/` root stays the dedicated Codex install. Optional `"$schema"` in `plugin.json` and `"statusMessage"` on hook entries in `hooks.json` are ignored by Antigravity and kept harmlessly. |
 | Workflows = skills at `.agents/plugins/bkit/skills/bkit-<workflow>/SKILL.md` | Antigravity auto-discovers a workspace plugin's `skills/`, and each plugin skill appends `(Antigravity)` to its description. Codex's workflow skills stay at `.agents/skills/bkit-*/` with `(Codex)` descriptions and a top-of-file redirect banner pointing Antigravity sessions to `.agents/plugins/bkit/skills/`; with both hosts installed Antigravity's selector lists both sets (accepted; `antigravity-codex-skill-overlap` advisory names which to pick). `/<skill>` in an interactive CLI chat loads only the first 24,000 bytes of the skill body and ends it with `<truncated {n} bytes>`. `agy -p` and the App load no body: the agent opens the file itself, and each read returns at most 46,080 bytes and names the `ByteOffset` to continue from (CLI 1.6.4, App 2.43.1). A rendered skill over 24,000 bytes therefore opens with a **Whole prompt:** line that tells the agent to read the whole file before anything else. |
-| Prompt files + native `invoke_subagent` / `swarm` | prompts at `.agents/plugins/bkit/agents/*.md` — frontmatter `name`/`description`, model pin from § Models `Google` column (defaulting every role to `gemini-4-neon`, with `gemini-4-carbon` and `gemini-4-hydrogen` available via `google` overrides), `effort` from § Effort `Antigravity` column (clamped to each model's top rung), `tools:` respelled to Antigravity tool names. In a custom agent's frontmatter, Antigravity accepts `model:` only as `inherit\|flash_lite\|flash\|pro` or left out, and its loader skips a file with any other value, exact model IDs included (CLI 1.6.4, App 2.43.1). It defaults to read-only when `tools:` is omitted, and `Model: "pro"` resolves to `gemini-4-hydrogen-tiered-xhigh` (a downgrade from Carbon and Neon). bkit keeps the exact pins, because workflow skills read `.agents/plugins/bkit/agents/*.md` by path and take `model:` and `effort:` from them. An empty `agy agents` list and an `Invalid model tier` error from `agy plugin validate` for every bkit agent file are therefore expected. Workflow skills use one effective-pin delegation rule across fresh dispatches, retries and re-asks: resolve `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md` with any explicit dispatch pin taking precedence; spawn privately via `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`) only when the session matches both model and effort; otherwise spawn via the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`, repeating `<model>-<effort>` in the brief, then `kill` once reported), and if `swarm` is unavailable report which `<model>-<effort>` could not be started and leave the role pending instead of silently falling back. Each spawned subagent reads and follows its `.agents/plugins/bkit/agents/<name>.md` prompt file in a fresh conversation with no parent history, its own `conversationId`, and the active IDE or App 2.0 tool set plus MCP servers. An `invoke_subagent` child runs every bkit hook. A `swarm` worker runs none: on App 2.41.3 it gets no `SessionStart` advisory and no `PreToolUse` guard, so its `git push --force` and `cat .env` run, and only Antigravity's own Permission Grants (`globalPermissionGrants.ask` / `deny`) stop it; their `ask` reaches the coordinator chat. A `swarm` worker has no `invoke_subagent` either: it adds a helper for its own piece with `swarm` `action: "add"`, the helper reports back to that worker, and the worker may `kill` only helpers it added (coordinator guide bundled with CLI 1.6.3). `run_command` starts every call in a fresh shell (no persistent `cd`), so workflow skills rewrite the persistent-cwd note and instruct worktree commands to prefix `cd "{WORKTREE_PATH}" && ...`. |
+| Prompt files + native `invoke_subagent` / `swarm` | prompts at `.agents/plugins/bkit/agents/*.md` — frontmatter `name`/`description`, model pin from § Models `Google` column (defaulting every role to `gemini-4-neon`, with `gemini-4-carbon` and `gemini-4-hydrogen` available via `google` overrides), `effort` from § Effort `Antigravity` column (clamped to each model's top rung), `tools:` respelled to Antigravity tool names. In a custom agent's frontmatter, Antigravity accepts `model:` only as `inherit\|flash_lite\|flash\|pro` or left out, and its loader skips a file with any other value, exact model IDs included (CLI 1.6.4, App 2.43.1). It defaults to read-only when `tools:` is omitted, and `Model: "pro"` resolves to `gemini-4-hydrogen-tiered-xhigh` (a downgrade from Carbon and Neon). bkit keeps the exact pins, because workflow skills read `.agents/plugins/bkit/agents/*.md` by path and take `model:` and `effort:` from them. An empty `agy agents` list and an `Invalid model tier` error from `agy plugin validate` for every bkit agent file are therefore expected. Workflow skills use one effective-pin delegation rule across fresh dispatches, retries and re-asks: resolve `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md` with any explicit dispatch pin taking precedence; spawn privately via `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`) only when the session matches both model and effort; otherwise spawn via the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`, repeating `<model>-<effort>` in the brief, then `kill` once reported), and if `swarm` is unavailable report which `<model>-<effort>` could not be started and leave the role pending instead of silently falling back. Before a `swarm` start they check `swarm` `action: "models"` for `<model>-<effort>`, and start the helper when the list cannot be read. A missing `gemini-4-neon` runs on `gemini-4-carbon` at most at `high`, recorded with `bkit status row --type=model-fallback`; when Carbon is missing too, or any other model is missing, the role stays pending and the IDs are reported. A replacement for a killed helper gets a new `name`. Each spawned subagent reads and follows its `.agents/plugins/bkit/agents/<name>.md` prompt file in a fresh conversation with no parent history, its own `conversationId`, and the active IDE or App 2.0 tool set plus MCP servers. An `invoke_subagent` child runs every bkit hook. A `swarm` worker runs none: on App 2.41.3 it gets no `SessionStart` advisory and no `PreToolUse` guard, so its `git push --force` and `cat .env` run, and only Antigravity's own Permission Grants (`globalPermissionGrants.ask` / `deny`) stop it; their `ask` reaches the coordinator chat. A `swarm` worker has no `invoke_subagent` either: it adds a helper for its own piece with `swarm` `action: "add"`, the helper reports back to that worker, and the worker may `kill` only helpers it added (coordinator guide bundled with CLI 1.6.3). `run_command` starts every call in a fresh shell (no persistent `cd`), so workflow skills rewrite the persistent-cwd note and instruct worktree commands to prefix `cd "{WORKTREE_PATH}" && ...`. |
 | Session + context telemetry | Antigravity 2.0 exports `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` (fallback `~/.gemini/antigravity`) to `run_command` subprocesses. `bkit workflows start` records the conversation's `antigravity` `session` fingerprint in `status.jsonl`, and `bkit workflows close` reads `PLANNER_RESPONSE` entries (`input_tokens + cache_read_tokens`, `created_at` in the run window) from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` (plus any Antigravity conversation named in the run's `session` rows) into `outcome.context` (`host: "antigravity"`, `byAgent.orchestrator`). Subagent conversations linked to a chat by its spawner field in the `.db` roll up under that chat and are recorded per agent type in `byAgent`; a conversation known only by its transcript has no spawner link, stays its own entry and is not rolled up. |
 
 > **Antigravity tool names differ from Claude's (and across IDE/CLI vs App 2.0).** Prompt frontmatter (`applyAntigravityPrompt` / `antigravityToolsBlock` in `.bkit/core/engine/render/hosts.ts`) maps `Read`→`view_file`, `Write`→`write_to_file`, `Edit`→`replace_file_content`, `Bash`→`run_command`, `Grep`→`grep_search`, `Glob`→`list_dir`, `WebSearch`→`search_web`, `WebFetch`→`read_url`, and keeps `mcp__<server>__<tool>` unchanged. Antigravity App 2.0 names file tools `read_file` (`Path`, `StartLine`, `EndLine`, `ByteOffset`), `write_file` (`Path`) and `edit_file` (`Path`), while Antigravity IDE/CLI uses `view_file` (`AbsolutePath`), `write_to_file` (`TargetFile`), `replace_file_content` (`TargetFile`) and `multi_replace_file_content` (`TargetFile`); both use `run_command` (`CommandLine`).
diff --git a/.bkit/core/.bkit/templates.md b/.bkit/core/.bkit/templates.md
index a5e019297..0b99d1b13 100644
--- a/.bkit/core/.bkit/templates.md
+++ b/.bkit/core/.bkit/templates.md
@@ -209,7 +209,7 @@ pnpm add -D prettier@^3.5.3 slop-scan@^0.3.0 lint-staged@^17.0.0 husky@^9.1.7
 - `bkit:lint:file` lints one test file with the static gate's rules, and exits 0 when clean. bkit appends the path. `bkit tests red` runs it on each planned test file before running the file, and records a `lint` gap for the file's tests while it fails. It is not seeded, and `lint-file-script-missing` fires once `bkit:test:file` is declared without it.
   - ESLint: `"bkit:lint:file": "eslint --max-warnings=0"`.
   - Ruff: `"bkit:lint:file": "ruff check"`.
-- `bkit:gate:changed` checks only the files an agent step changed: the tests that import them, the tests that name their paths, and static checks on them; exit 0 when clean. `bkit tests changed` appends the repo-relative paths and never calls it with none. It is not seeded, and `gate-changed-script-missing` fires until it is declared; undeclared, agents run the whole `bkit:gate:static` / `bkit:gate:static-unit` instead.
+- `bkit:gate:changed` checks only the files an agent step changed: the tests that import them, the tests that name their paths, and static checks on them; exit 0 when clean. `bkit tests changed` appends the repo-relative paths and never calls it with none. It is not seeded, and `gate-changed-script-missing` fires until it is declared; undeclared, the fixing helpers run the whole `bkit:gate:static-unit` instead, and no helper runs `bkit:gate:static`.
   - Copy `.bkit/templates/scripts/ci/bkit-gate-changed.mjs` as a starting point. Its comments document five patterns for monorepos and multi-runner stacks: select by usage rather than whole packages (widen on `package.json` / `tsconfig*.json` or runner `setupFiles` / `globalTeardown` changes), classify non-package paths explicitly instead of falling back to every test, batch by runner and package with `--maxWorkers="$BKIT_TEST_WORKERS"` (sharing one runner-command builder with `bkit:test:file` and writing JUnit XML into `$BKIT_TEST_REPORT_DIR`), run every stage before failing, and scope integration / database tests to selected files.
 - `bkit:test:rules` runs the quick tests that check the repo's own rules, such as a ban on a hard-coded test time limit. Chained last in `bkit:gate:static`, it fails a push in seconds instead of after the unit tier. It is optional and not seeded.
   - Add it when the unit tier takes minutes and holds such tests.
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index c1b7775c4..f7ac5d70d 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -44,7 +44,13 @@ Design, plan, build, debug and ship route on `canSwitch` from `worktrees serena-
 
 ## Helper fallback accounting
 
-A host with a helper fallback budget initializes `tests progress` before dispatch and consumes its `remainingMs` while waiting. The dispatch, local check and supplied group or holistic remediation gate share one unique name through `--who`. Only continuous verified waiting for that invocation's tests lock excludes time. A final report ends the helper. Hosts without a configured fallback keep their own wait mechanism. A red build gate also gets one optional failed-file diagnostic through `tests base --diagnose`, which requires one unambiguous failed local `test-run` candidate in the active workflow boundary for the normalized `--log`, verifies its bound `localEvidence` capture and unchanged source (exempting proven command-owned formal outputs and unchanged prior diagnostic `--out` receipts), runs each safe failed file once and matches original occurrences one-to-one without changing the formal red verdict, count or routing; competing candidates, missing or changed captures, or changed source return `unknown` without running a file.
+A host with a helper fallback budget initializes `tests progress` before dispatch and consumes its `remainingMs` while waiting:
+
+```bash
+bkit tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
+```
+
+The dispatch, local check and supplied group or holistic remediation gate share one unique name through `--who`. Continuous verified waiting for that invocation's tests lock excludes time. A changed checkout (new log lines included) or a running test restores the whole budget, and a budget at 0 stays at 0. Before a restart, confirm that the old helper has ended and that no command it started still runs, and stop one only by its process ID. A final report ends the helper. Hosts without a configured fallback keep their own wait mechanism. A red build gate also gets one optional failed-file diagnostic through `tests base --diagnose`, which requires one unambiguous failed local `test-run` candidate in the active workflow boundary for the normalized `--log`, verifies its bound `localEvidence` capture and unchanged source (exempting proven command-owned formal outputs and unchanged prior diagnostic `--out` receipts), runs each safe failed file once and matches original occurrences one-to-one without changing the formal red verdict, count or routing; competing candidates, missing or changed captures, or changed source return `unknown` without running a file.
 
 ## Tracker reporting
 
@@ -253,6 +259,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 | **Commands** | Protocol | all 6 | Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info` (before it, the lookup expression); stdout is `key: value` text (see `.bkit/cli.md`); exit non-zero with no `Route:` → **Failure Path**; exit 80 → mapped MCP tool (auto: **Failure Path**); a flag still holding a literal `{PLACEHOLDER}` exits 2. |
 | **CI wait turn-loop** | Protocol | build, debug | CI-wait block exits 81 (or 80) → resolve the poll in the agent turn loop, then re-run the block with the result. |
 | **Friction** | Contract | all 6 | Manual installs, rework, repeated tool failures, destructive backouts → append `.bkit/friction.jsonl` rows → continue or escalate; never replaces **Failure Path**. An owner pause is not friction: only its `owner-pause` status row records it. |
+| **Provider stop** | Contract | design, plan, build, debug | A helper the model provider stops is started once more, fresh, after the old one and its commands have ended. A second stop takes **Failure Path** with the provider's message. |
 | **Finish** | Contract | design, plan, build, debug, ship | `bkit steps finish` pairs each `--agent` with its `--artifact`, derives the attempt, validates, records, commits and prints `comment`. It folds the worst verdict, summed `Failures`, any true boolean and the first supplied other field. Exit 5 or 6 → repair `reask.agent`'s report and retry once; success continues, failure takes **Failure Path**. **Interrupted review** overrides review fan-in repair. Exit 8 changes nothing: fix the hook and retry the unchanged attempt. Exit 82 retains the row after a commit failure → **Failure Path**. |
 | **Interrupted review** | Contract | design, plan, build | Share one continuation per reviewer across turn-limit interruption and report repair. Require successful current-dispatch host completion before finishing, preserving reports, findings, completed siblings and round. A different `reask.agent` gets its own allowance; further recovery for a reviewer after its continuation takes **Failure Path** before invocation. Retry finish; success continues. |
 | **Resume** | Contract | design, plan, build, debug, ship | After Step 2, `bkit status resume` folds status.jsonl and names the step after the last `DONE` step of the active `IN_PROGRESS` run; for build, `workflows start` also prints the run's `OPEN` decision, or a `DECIDED` / `ASSUMED` one no `build-decision` row names, as `openDecision`; for debug, `status resume` also prints Step 3's test round (`testVerdict`, `testSource`, `normalAttempt`). |
@@ -1825,12 +1832,12 @@ Each gate is the previous gate plus its own tier, so the name and the value desc
 | --- | --- | --- |
 | `bkit:gate:format` | `pnpm lint-staged` | `.husky/pre-commit` |
 | `bkit:gate:min` | `pnpm format:check && pnpm bkit:lint:prose && pnpm bkit:slop:delta` | `.husky/pre-push` on a min push; bookkeeping landings through `pushToDev` |
-| `bkit:gate:static` | `pnpm typecheck && pnpm lint && pnpm format:check && pnpm bkit:lint:prose && pnpm bkit:slop:delta` | `@bkit-build-plan-tasks` (through `bkit tests changed`, when `bkit:gate:changed` is undeclared), `.husky/pre-push` revert path |
+| `bkit:gate:static` | `pnpm typecheck && pnpm lint && pnpm format:check && pnpm bkit:lint:prose && pnpm bkit:slop:delta` | `.husky/pre-push` revert path |
 | `bkit:gate:static-unit` | `pnpm bkit:gate:static && pnpm test` | build Step 12 and `.husky/pre-push` (no integration gate declared); `@bkit-build-plan-gaps-remediate` and `@bkit-debug-failure-remediate` (through `bkit tests changed`, when `bkit:gate:changed` is undeclared) |
 | `bkit:gate:static-unit-integration` | not seeded — `pnpm bkit:gate:static-unit && pnpm test:integration` | build Step 12, debug Step 3, `.husky/pre-push` |
 | `bkit:gate:static-unit-integration-e2e` | not seeded — the gate above plus E2E; runs every tier after a red one (Tier order, below) | debug Step 3 |
 | `bkit:gate:static-unit-integration-e2e-live` | not seeded — chains the gate above | debug Step 3 |
-| `bkit:gate:changed` | not seeded — the stack's checks on the files passed as arguments | `bkit tests changed`, run by `@bkit-build-plan-tasks`, `@bkit-build-plan-gaps-remediate` and `@bkit-debug-failure-remediate` |
+| `bkit:gate:changed` | not seeded — the stack's checks on the files passed as arguments | `bkit tests changed`, run by `@bkit-build-plan-gaps-remediate` and `@bkit-debug-failure-remediate` |
 | `bkit:gate:install-static-unit-build` | `pnpm install --frozen-lockfile && pnpm bkit:gate:static-unit && pnpm build` | `@bkit-ship-conflict-resolve` |
 
 Gate contents: every gate but `bkit:gate:static-unit-integration-e2e` and `bkit:gate:static-unit-integration-e2e-live` runs on a push or inside `/bkit-build`, so it must not run tests that need a deployed boundary or remote service; local services (a database in Docker) are fine. Those tests go in the two deep gates, which only debug Step 3 runs. bkit cannot check this, because it never reads what a gate runs beyond its seeded default. That is why every gate advisory at install, upgrade and `bkit check` restates it.
@@ -1858,7 +1865,7 @@ Not seeded, because which files a stack generates is the stack's business. A reg
 - **Changed:** every uncommitted file (staged, unstaged, untracked and not ignored), plus every file a commit after `--base` touched. `--base` defaults to `HEAD`, which is the step's start commit because agent steps never commit. A deleted file is left out.
 - **Contract:** run the tests that import the files, the tests that name their paths, and static checks (lint, format, typecheck) on the files; exit 0 when clean.
 - **No files changed:** nothing runs, exit 0.
-- **Undeclared:** the `--fallback` gate runs whole, with no arguments: `bkit:gate:static` for `@bkit-build-plan-tasks`, `bkit:gate:static-unit` for the others.
+- **Undeclared:** the `--fallback` gate runs whole, with no arguments: `bkit:gate:static-unit`.
 
 Not seeded, because finding the tests a file affects is the stack's job; the `gate-changed-script-missing` advisory (install, `bkit check`, `bkit upgrade`) hands over the line until it is declared or named in `bkit.advisories.ignore`. The orchestrator's full-suite gates (build Step 12, debug Step 3, `.husky/pre-push`, CI) still run whole gates. `tests run --changed-since={sha}` runs `bkit:gate:changed` on the files changed since that commit (build Step 8 group gate, holistic checks) and passes them as arguments, plus the files that mention a deleted file; its vitest stages inherit `$BKIT_TEST_REPORT_DIR`, so a failure count survives.
 
diff --git a/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts b/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts
index 4ba03a4ef..3527971d3 100644
--- a/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts
+++ b/.bkit/core/engine/audits/workflows/local-gate-audit.test.ts
@@ -274,7 +274,6 @@ const GATE_CALLERS: ReadonlyArray<readonly [string, string]> = [
   [".bkit/templates/.husky/pre-push", "bkit ci push-gate --gate=bkit:gate:min"],
   // Agent steps check their own change through `bkit tests changed`, which runs
   // `bkit:gate:changed` when declared and the named fallback gate otherwise.
-  [".bkit/core/prompts/bkit-build-plan-tasks.md", "--fallback=bkit:gate:static`"],
   [".bkit/core/prompts/bkit-build-plan-gaps-remediate.md", "--fallback=bkit:gate:static-unit`"],
   [".bkit/core/prompts/bkit-debug-failure-remediate.md", "--fallback=bkit:gate:static-unit`"],
   [".bkit/core/prompts/bkit-debug-failure-soak.md", "--fallback=bkit:gate:static-unit`"],
@@ -305,7 +304,8 @@ const validTimer = (text: string) => {
 
 const ordered = (body: string) => {
   const process = body.slice(body.indexOf("**Process:**"));
-  const checks = process.indexOf("tests changed");
+  // The gap fixer runs `bkit tests changed`; the code helper runs its own checks.
+  const checks = process.search(/Run `bkit tests changed |Run your tasks' `TEST FIRST` files/);
   const final = [...process.matchAll(/set `Verdict`/gi)].at(-1)?.index ?? -1;
   const stop = process.lastIndexOf("STOP");
   return (
@@ -343,12 +343,14 @@ describe("bkit-local-gate-audit (#437)", () => {
       expect(dispatch).toMatch(/(?:Helper|helper)[^\n]*(?:identity|who|name)/);
       expect(dispatch).toContain(observedName);
     }
+    const gaps = fs.readFileSync(
+      path.join(PROMPTS_DIR, "bkit-build-plan-gaps-remediate.md"),
+      "utf8",
+    );
+    expect(gaps).toMatch(/tests changed[^\n]*--who=/);
+    expect(gaps.match(/tests changed[^\n]*--who="?(\{[A-Z_]+\})/)?.[1]).toBe(observedName);
     for (const prompt of ["bkit-build-plan-tasks.md", "bkit-build-plan-gaps-remediate.md"]) {
       const source = fs.readFileSync(path.join(PROMPTS_DIR, prompt), "utf8");
-      expect(source, prompt).toMatch(/tests changed[^\n]*--who=/);
-      expect(source.match(/tests changed[^\n]*--who="?(\{[A-Z_]+\})/)?.[1], prompt).toBe(
-        observedName,
-      );
       const generator = source.match(/LOCAL_STACK_LOCK_WHO="(\{[A-Z_]+\})" pnpm bkit:generate/);
       expect(generator?.[1], prompt).toBe(observedName);
       expect(source, prompt).toMatch(/(?:supplied|Context)[^\n]*(?:identity|who|name)/);
@@ -442,7 +444,7 @@ describe("bkit-local-gate-audit (#437)", () => {
 
   it("every prompt that runs bkit tests changed routes exit 81 to a re-run of the command", () => {
     const callers = GATE_CALLERS.filter(([, call]) => call.startsWith("--fallback=bkit:gate:"));
-    expect(callers).toHaveLength(4);
+    expect(callers).toHaveLength(3);
     for (const [rel, call] of callers) {
       const body = fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");
       const steps = body.split(/\n(?=\d+\. )/);
@@ -454,6 +456,55 @@ describe("bkit-local-gate-audit (#437)", () => {
     }
   });
 
+  it("the code helper checks its own files and starts no gate", () => {
+    const name = "bkit-build-plan-tasks";
+    for (const rel of [
+      `.bkit/core/prompts/${name}.md`,
+      `.claude/agents/${name}.md`,
+      `.cursor/agents/${name}.md`,
+      `.opencode/agents/${name}.md`,
+      `.codex/agents/${name}.toml`,
+      `.agents/plugins/bkit/agents/${name}.md`,
+    ]) {
+      const body = fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");
+      expect(body, rel).not.toContain("bkit:gate:static");
+      const steps = body.slice(body.indexOf("**Process:**"));
+      // `bkit tests changed` may be named only to forbid it.
+      for (const line of steps.split("\n").filter((l) => l.includes("tests changed")))
+        expect(line, rel).toMatch(/NEVER/);
+      expect(steps, rel).toMatch(/`TEST FIRST` (?:test )?files/);
+      expect(steps, rel).toContain("bkit:lint:file");
+      expect(steps, rel).toMatch(/type[ -]?check/i);
+      expect(steps, rel).toContain("RUN — {command}");
+      expect(steps, rel).toMatch(/NEVER hand back[^\n]*(?:alive|running|runs)/i);
+      for (const verdict of ["PASS", "FAIL"]) {
+        const line = steps.split("\n").find((l) => l.trim().startsWith(`- \`${verdict}\` =`));
+        expect(line, `${rel}: no ${verdict} line`).toBeDefined();
+        expect(line, `${rel}: ${verdict}`).toMatch(/\btests?\b/i);
+      }
+    }
+  });
+
+  it("every fixing helper logs each run before it starts", () => {
+    const runLines = (name: string) => {
+      const body = fs.readFileSync(path.join(PROMPTS_DIR, `${name}.md`), "utf-8");
+      const [steps, output] = body.slice(body.indexOf("**Process:**")).split("**Output format:**");
+      const lines = steps!.split("\n").filter((line) => line.includes("RUN — {command}"));
+      expect(lines.length, `${name}: no RUN log line`).toBeGreaterThan(0);
+      const text = lines.join("\n");
+      expect(text, name).toMatch(/before each run/i);
+      expect(text, name).toMatch(/again after exit `?81/i);
+      expect(output, `${name}: the log format names no RUN entry`).toContain("RUN — {command}");
+      return text;
+    };
+    runLines("bkit-debug-failure-remediate");
+    runLines("bkit-debug-failure-soak");
+    const fixer = runLines("bkit-build-plan-gaps-remediate");
+    expect(fixer).toContain("bkit:generate");
+    expect(fixer).toMatch(/group[^\n]*gate/i);
+    expect(fixer).toMatch(/holistic gate/i);
+  });
+
   describe("no toolchain command is inlined at a call site", () => {
     for (const { pattern, why } of BANNED) {
       it(`\`${pattern}\` appears nowhere unexempted — ${why}`, () => {
diff --git a/.bkit/core/engine/audits/workflows/models-table-parity.test.ts b/.bkit/core/engine/audits/workflows/models-table-parity.test.ts
index 81b693244..d066f0356 100644
--- a/.bkit/core/engine/audits/workflows/models-table-parity.test.ts
+++ b/.bkit/core/engine/audits/workflows/models-table-parity.test.ts
@@ -106,6 +106,16 @@ describe("§ Models table parity with prompt frontmatter", () => {
     expect(rows).toEqual(files);
   });
 
+  it("registers bkit-plan-review-2 in § Models with 200 maxTurns", () => {
+    expect(frontmatterField("maxTurns").get("bkit-plan-review-2")).toBe("200");
+    expect(parseModelLookupForColumn(PROMPTS_MD, "Max Turns").get("bkit-plan-review-2")).toBe(
+      "200",
+    );
+    expect(fs.readFileSync(path.join(PROMPTS_DIR, "bkit-plan-review-2.md"), "utf-8")).toContain(
+      "Write each finding to the report as soon as you have it.",
+    );
+  });
+
   it("registers bkit-build-test-proof in § Models with xhigh effort and 100 maxTurns", () => {
     const promptPath = path.join(PROMPTS_DIR, "bkit-build-test-proof.md");
     expect(fs.existsSync(promptPath)).toBe(true);
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 0ee52baf2..3c5aad38c 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -484,6 +484,78 @@ describe("interrupted reviewers", () => {
   });
 });
 
+it("every workflow routes a helper the provider stopped", () => {
+  const routes = ["build", "debug", "design", "plan"].map((phase) => {
+    const source = workflow(phase);
+    const route = bulletBlock(source, "Provider stop");
+    const at = source.indexOf("\n- **Provider stop:**");
+    expect(at, phase).toBeGreaterThan(source.indexOf("\n- **Friction:**"));
+    expect(at, phase).toBeLessThan(source.indexOf("\n- **Finish:**"));
+    return route;
+  });
+  expect(new Set(routes).size).toBe(1);
+
+  const route = routes[0]!.replace(/[*`]/g, "");
+  expect(route).toMatch(/provider stops a helper/i);
+  expect(route).toMatch(/once more[^.]*fresh|fresh[^.]*once more/i);
+  // Nothing of the stopped helper may still run when the next one starts.
+  expect(route).toMatch(
+    /before the restart[^.]*old helper has ended[^.]*no command it started still runs/i,
+  );
+  expect(route).toMatch(/process ID/);
+  expect(route).toMatch(/stopped again[^.]*Failure Path[^.]*provider's message/i);
+});
+
+it("every manage prompt takes the helper budget from tests progress", () => {
+  for (const rel of [
+    ".claude/commands/manage.md",
+    ".cursor/commands/manage.md",
+    ".opencode/commands/manage.md",
+    ".agents/plugins/bkit/skills/manage/SKILL.md",
+    ".agents/skills/manage/SKILL.md",
+  ]) {
+    const text = fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");
+    expect(text, rel).not.toContain("20-minute timer");
+    const budget = text.split("\n").find((line) => line.includes("20-minute budget"));
+    expect(budget, `${rel}: missing the helper budget`).toBeDefined();
+    expect(budget, rel).toContain("bkit tests progress");
+    expect(budget, rel).toContain("--budget-ms=1200000");
+    expect(budget, rel).toMatch(/at most `remainingMs` later/);
+    expect(budget, rel).toMatch(/`\.bkit\/workflows\.md` § Helper fallback accounting/);
+  }
+
+  const catalog = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/.bkit/workflows.md"), "utf-8");
+  const section = catalog.split("\n## Helper fallback accounting\n")[1]!.split("\n## ")[0]!;
+  for (const flag of ["--who", "--checkout", "--invocation", "--budget-ms", "--snapshot"])
+    expect(section, flag).toContain(flag);
+  expect(section).toMatch(/before (?:the|a) restart/i);
+  expect(section).toMatch(/no command it started still runs/i);
+});
+
+it("the plan-currency prompt reads each diff from files by path", () => {
+  const name = "bkit-build-plan-current";
+  for (const rel of [
+    `.bkit/core/prompts/${name}.md`,
+    `.claude/agents/${name}.md`,
+    `.cursor/agents/${name}.md`,
+    `.opencode/agents/${name}.md`,
+    `.codex/agents/${name}.toml`,
+    `.agents/plugins/bkit/agents/${name}.md`,
+  ]) {
+    const text = fs.readFileSync(path.join(REPO_ROOT, rel), "utf-8");
+    const steps = text.split(/\n(?=\d+\. )/);
+    const run = steps.find((step) => step.includes("bkit tasks currency --plan="));
+    expect(run, `${rel}: no currency step`).toBeDefined();
+    expect(run, rel).toContain("`files`");
+    const read = steps.find((step) => /^\d+\. For each matched task, read /.test(step));
+    expect(read, `${rel}: no step reading the diffs`).toBeDefined();
+    expect(read, rel).toContain("`files`");
+    expect(read, rel).toMatch(/\bpaths?\b/);
+    // No diff is looked for under a task.
+    expect(text, rel).not.toMatch(/task's matched paths, needles and diff hunks/);
+  }
+});
+
 describe("finish repair", () => {
   it("continues after a successful finish repair in every phase", () => {
     const failedRetry =
diff --git a/.bkit/core/engine/commands/lib.ts b/.bkit/core/engine/commands/lib.ts
index 8601cad57..b948ebdc3 100644
--- a/.bkit/core/engine/commands/lib.ts
+++ b/.bkit/core/engine/commands/lib.ts
@@ -573,11 +573,19 @@ function subdirs(dir: string): string[] {
     .map((e) => e.name);
 }
 
+/** `fs.lstatSync`, or undefined when nothing is at `file`; a path through a file counts as missing. */
+export function lstatIfThere(file: string): fs.Stats | undefined {
+  try {
+    return fs.lstatSync(file, { throwIfNoEntry: false });
+  } catch (err) {
+    if (err instanceof Error && "code" in err && err.code === "ENOTDIR") return undefined;
+    throw err;
+  }
+}
+
 /** `inProgressWorkflow` of a run in a real folder; undefined when the folder is a symbolic link. */
 const unlinkedWorkflow = (file: string): string | undefined =>
-  fs.lstatSync(path.dirname(file), { throwIfNoEntry: false })?.isSymbolicLink()
-    ? undefined
-    : inProgressWorkflow(file);
+  lstatIfThere(path.dirname(file))?.isSymbolicLink() ? undefined : inProgressWorkflow(file);
 
 /** The IN_PROGRESS runs among `files`, each a `status.jsonl` under the checkout `top`. */
 function inProgressRuns(top: string, files: Iterable<string>): ActiveRun[] {
diff --git a/.bkit/core/engine/commands/workflow/junit.test.ts b/.bkit/core/engine/commands/workflow/junit.test.ts
index 7acb5fba8..1ef245b32 100644
--- a/.bkit/core/engine/commands/workflow/junit.test.ts
+++ b/.bkit/core/engine/commands/workflow/junit.test.ts
@@ -6,6 +6,7 @@ import { pathToFileURL } from "node:url";
 
 import { afterEach, describe, expect, it } from "vitest";
 
+import { localLimit } from "../../../../../vitest.timeout-budget";
 import { LOCK_STATUS_FILE_ENV } from "../lib";
 import {
   appendTestSpan,
@@ -1081,7 +1082,8 @@ describe("runTestFile", () => {
       runner,
       [
         "#!/bin/sh",
-        `node -e 'setTimeout(() => {}, 3000)' &`,
+        // Far longer than the limit below, so only the group stop can end it in time.
+        `node -e 'setTimeout(() => {}, 60000)' &`,
         `echo $! > "${childPidFile}"`,
         "wait",
       ].join("\n"),
@@ -1103,7 +1105,8 @@ describe("runTestFile", () => {
     const timed = runTestFile(dir, "tests/slow.test.ts", log, {
       base,
       budgetS: 0,
-      timeoutMs: 300,
+      // Always spent in full: long enough for a busy machine to start the script and write the pid.
+      timeoutMs: localLimit(1_500),
     });
     expect(timed.timedOut).toBe(true);
     expect(timed.exitCode).toBe(124);
diff --git a/.bkit/core/engine/commands/workflow/tasks.test.ts b/.bkit/core/engine/commands/workflow/tasks.test.ts
index 69c7b1383..d4de33e72 100644
--- a/.bkit/core/engine/commands/workflow/tasks.test.ts
+++ b/.bkit/core/engine/commands/workflow/tasks.test.ts
@@ -923,7 +923,7 @@ describe("bkit tasks currency", () => {
     expect(r.json.tasks.map((t: { task: number }) => t.task)).toEqual([4]);
     expect(r.json.tasks[0].paths).toEqual(["src/money.ts"]);
     expect(r.json.tasks[0].needles).toEqual(["total"]);
-    expect(r.json.tasks[0].hunks.join("\n")).toContain("total");
+    expect((r.json.files as FileDiff[]).flatMap((f) => f.hunks).join("\n")).toContain("total");
   });
 
   it("currency leaves run logs out: a symbol named only in another plan's log matches no task", async () => {
@@ -952,7 +952,7 @@ describe("bkit tasks currency", () => {
     const plan = write("currency-hunks.md", refPlan("`alpha` in `src/matched.ts`: value changed"));
     const r = await run(["currency", `--plan=${plan}`, `--base=${base}`, "--against=HEAD"]);
     expect(r.code).toBe(0);
-    const hunks = r.json.tasks[0].hunks.join("\n");
+    const hunks = (r.json.files as FileDiff[]).flatMap((f) => f.hunks).join("\n");
     expect(hunks).toContain("src/matched.ts");
     expect(hunks).not.toContain("src/other.ts");
   });
@@ -977,6 +977,7 @@ describe("bkit tasks currency", () => {
     const r = await run(["currency", `--plan=${plan}`, `--base=${base}`, "--against=HEAD"]);
     expect(r.code).toBe(0);
     expect(r.json.tasks).toEqual([]);
+    expect(r.json.files).toEqual([]);
   });
 
   it("currency judges base...against (origin/dev), not base...HEAD", async () => {
@@ -1002,7 +1003,78 @@ describe("bkit tasks currency", () => {
     const r = await run(["currency", `--plan=${plan}`, `--base=${base}`, "--against=dev"]);
     expect(r.code).toBe(0);
     expect(r.json.tasks[0].paths).toEqual(["src/dev-moved.ts"]);
-    expect(r.json.tasks[0].hunks.join("\n")).not.toContain("branch-moved");
+    expect((r.json.files as FileDiff[]).flatMap((f) => f.hunks).join("\n")).not.toContain(
+      "branch-moved",
+    );
+  });
+
+  /** One `files` entry of the `currency` output. */
+  type FileDiff = { path: string; hunks: string[] };
+
+  it("currency prints a shared file's diff once", async () => {
+    cwd = repo({ "src/shared.ts": "export const alpha = 1;\n" });
+    const base = git(cwd, "rev-parse", "HEAD");
+    writeIn(cwd, "src/shared.ts", "export const alpha = 2;\n");
+    commit(cwd, "shared changes");
+    const sharedTask = (n: number) => [
+      `<!-- bkit:task ${n} start -->`,
+      `- [ ] **TASK ${n}:** Currency task.`,
+      "  - **UPDATE:** `alpha` in `src/shared.ts`: value changed",
+      "  - **DONE WHEN:** done",
+      "  - **TEST FIRST:** n/a — docs only",
+      `<!-- bkit:task ${n} end -->`,
+    ];
+    const plan = write(
+      "currency-shared.md",
+      planText(group(1, sharedTask(4), sharedTask(5), sharedTask(6))),
+    );
+    const r = await run(["currency", `--plan=${plan}`, `--base=${base}`, "--against=HEAD"]);
+    expect(r.code).toBe(0);
+    expect(r.json.tasks.map((t: { task: number }) => t.task)).toEqual([4, 5, 6]);
+    expect(JSON.stringify(r.json).split("+export const alpha = 2;")).toHaveLength(2);
+  });
+
+  it("currency lists the diff of a matched task under its file", async () => {
+    cwd = repo({
+      "src/one.ts": "export const alpha = 1;\n",
+      "src/two.ts": "export const beta = 1;\n",
+    });
+    const base = git(cwd, "rev-parse", "HEAD");
+    writeIn(cwd, "src/one.ts", "export const alpha = 2;\n");
+    writeIn(cwd, "src/two.ts", "export const beta = 2;\n");
+    commit(cwd, "both change");
+    const plan = write(
+      "currency-files.md",
+      refPlan("`alpha` in `src/one.ts`: value changed", "`beta` in `src/two.ts`: value changed"),
+    );
+    const r = await run(["currency", `--plan=${plan}`, `--base=${base}`, "--against=HEAD"]);
+    expect(r.code).toBe(0);
+    expect(r.json.tasks[0].paths).toEqual(["src/one.ts", "src/two.ts"]);
+    expect(r.json.tasks[0]).not.toHaveProperty("hunks");
+    const diffs = new Map(
+      (r.json.files as FileDiff[]).map((f) => [f.path, f.hunks.join("\n")] as const),
+    );
+    expect(diffs.get("src/one.ts")).toContain("+export const alpha = 2;");
+    expect(diffs.get("src/one.ts")).not.toContain("src/two.ts");
+    expect(diffs.get("src/two.ts")).toContain("+export const beta = 2;");
+    expect(diffs.get("src/two.ts")).not.toContain("src/one.ts");
+  });
+
+  it("currency lists no file outside the matched set", async () => {
+    cwd = repo({
+      "src/matched.ts": "export const alpha = 1;\n",
+      "src/other.ts": "export const beta = 1;\n",
+    });
+    const base = git(cwd, "rev-parse", "HEAD");
+    writeIn(cwd, "src/matched.ts", "export const alpha = 2;\n");
+    writeIn(cwd, "src/other.ts", "export const beta = 2;\n");
+    commit(cwd, "both change");
+    const plan = write("currency-set.md", refPlan("`alpha` in `src/matched.ts`: value changed"));
+    const r = await run(["currency", `--plan=${plan}`, `--base=${base}`, "--against=HEAD"]);
+    expect(r.code).toBe(0);
+    expect((r.json.files as FileDiff[] | undefined)?.map((f) => f.path)).toEqual([
+      "src/matched.ts",
+    ]);
   });
 });
 
diff --git a/.bkit/core/engine/commands/workflow/tasks.ts b/.bkit/core/engine/commands/workflow/tasks.ts
index 12316d89c..c75a3131d 100644
--- a/.bkit/core/engine/commands/workflow/tasks.ts
+++ b/.bkit/core/engine/commands/workflow/tasks.ts
@@ -928,7 +928,9 @@ export const tasksCommand: CommandSpec = {
         base: "the commit the plan was written against",
         against: "the commit landed changes were judged on",
         tasks:
-          "each matched task ({task, group, paths, needles, hunks}): the changed paths and the needles that moved, and the diff over those paths only",
+          "each matched task ({task, group, paths, needles}): the changed paths and the needles that moved",
+        files:
+          "each matched path ({path, hunks}) once: its diff, which every task naming it shares",
       },
       exitCodes: {
         [EXIT_DIFF_FAILED]: "--base or --against does not resolve, or git diff failed",
@@ -985,7 +987,6 @@ export const tasksCommand: CommandSpec = {
           group: number;
           paths: string[];
           needles: string[];
-          hunks: string[];
         }> = [];
         for (const task of plan.tasks) {
           const refs = taskRefs(task);
@@ -1005,19 +1006,16 @@ export const tasksCommand: CommandSpec = {
               ? paths
               : [...new Set(needles.flatMap((needle) => needleMoves(needle)))].sort();
           if (matched.length === 0) continue;
-          const diff = runGit(top, ["diff", "--no-renames", range, "--", ...matched]);
+          tasks.push({ task: task.task, group: task.group, paths: matched, needles });
+        }
+        const files = [...new Set(tasks.flatMap((t) => t.paths))].sort().map((file) => {
+          const diff = runGit(top, ["diff", "--no-renames", range, "--", file]);
           if (!diff.ok)
             throw new CommandError(EXIT_DIFF_FAILED, `git diff ${range} failed: ${diff.stderr}`);
-          tasks.push({
-            task: task.task,
-            group: task.group,
-            paths: matched,
-            needles,
-            hunks: diff.stdout === "" ? [] : diff.stdout.split("\n"),
-          });
-        }
+          return { path: file, hunks: diff.stdout === "" ? [] : diff.stdout.split("\n") };
+        });
         for (const t of tasks) ctx.log(`TASK ${t.task}: ${t.paths.join(", ")}`);
-        ctx.emit({ plan: planArg, base, against, tasks });
+        ctx.emit({ plan: planArg, base, against, tasks, files });
         return EXIT.OK;
       },
     },
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index 60091597a..2818ef5d2 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -461,13 +461,18 @@ describe("helper fallback accounting", () => {
     const stillWaiting = await account(initial, 1600, waiting);
     expect(stillWaiting).toMatchObject({ creditedWaitMs: 600, chargedMs: 0, remainingMs: 1200 });
     const running = await account(stillWaiting, 1800, { state: "running" });
-    expect(running).toMatchObject({ creditedWaitMs: 600, chargedMs: 200, remainingMs: 1000 });
+    expect(running).toMatchObject({
+      creditedWaitMs: 600,
+      chargedMs: 0,
+      remainingMs: 1200,
+      extendedMs: 200,
+    });
     const finished = await account(running, 2100, { state: "unknown" });
-    expect(finished).toMatchObject({ creditedWaitMs: 600, chargedMs: 500, remainingMs: 700 });
+    expect(finished).toMatchObject({ creditedWaitMs: 600, chargedMs: 300, remainingMs: 900 });
   });
 
-  it("helper budget charges held places running work and unknown observations", async () => {
-    for (const state of ["held", "running", "unknown", "ambiguous"]) {
+  it("helper budget charges held places and unknown observations", async () => {
+    for (const state of ["held", "unknown", "ambiguous"]) {
       const initial = await account(null, 1000, { state });
       const elapsed = await account(initial, 1700, { state });
       expect(elapsed, state).toMatchObject({ creditedWaitMs: 0, chargedMs: 700, remainingMs: 500 });
@@ -537,6 +542,168 @@ describe("helper fallback accounting", () => {
   });
 });
 
+describe("helper timer follows activity", () => {
+  const who = "activity helper";
+  const restores: Array<() => void> = [];
+  afterEach(() => {
+    for (const restore of restores.splice(0)) restore();
+  });
+
+  function git(repo: string, ...args: string[]) {
+    const result = spawnSync(
+      "git",
+      ["-c", "user.name=test", "-c", "user.email=test@example.invalid", ...args],
+      { cwd: repo, encoding: "utf8" },
+    );
+    expect(result.status, result.stderr).toBe(0);
+  }
+
+  function put(root: string, rel: string, text: string) {
+    const file = path.join(root, rel);
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    fs.appendFileSync(file, text);
+  }
+
+  function gitCheckout(files: Record<string, string>) {
+    const checkout = tmp("bkit-activity-");
+    git(checkout, "init", "-q");
+    for (const [rel, text] of Object.entries(files)) put(checkout, rel, text);
+    git(checkout, "add", "-A");
+    git(checkout, "commit", "-qm", "base");
+    return checkout;
+  }
+
+  /** `tests progress` on `checkout`, with a controlled clock and tests queue. */
+  function helper(checkout: string, budgetMs = 1000, startIn = checkout) {
+    let nowMs = 0;
+    let running = false;
+    const clock = vi
+      .spyOn(process.hrtime, "bigint")
+      .mockImplementation(() => BigInt(nowMs) * BigInt(1_000_000));
+    const queue = vi.spyOn(testsJump, "lockScript").mockImplementation(() => ({
+      status: 0,
+      stdout: JSON.stringify({
+        entries: [],
+        holders: running ? [{ who, checkout, state: "running", identity: null }] : [],
+      }),
+      stderr: "",
+    }));
+    restores.push(() => {
+      clock.mockRestore();
+      queue.mockRestore();
+    });
+    const snapshot = path.join(tmp("bkit-activity-snapshot-"), "progress.json");
+    const progress = async (at: number) => {
+      nowMs = at;
+      const result = await run(
+        [
+          `--who=${who}`,
+          `--checkout=${checkout}`,
+          "--invocation=activity-invocation",
+          `--budget-ms=${budgetMs}`,
+          `--snapshot=${snapshot}`,
+        ],
+        startIn,
+        "progress",
+      );
+      expect(result.code, result.err).toBe(0);
+      return result.json;
+    };
+    return {
+      progress,
+      snapshot,
+      running: () => {
+        running = true;
+      },
+    };
+  }
+
+  it("progress extends the timer while the helper is active", async () => {
+    const checkout = gitCheckout({ "src/a.ts": "one\n" });
+    const { progress } = helper(checkout);
+    expect(await progress(1000)).toMatchObject({ remainingMs: 1000 });
+    put(checkout, "src/a.ts", "two\n");
+    expect(await progress(1600)).toMatchObject({ remainingMs: 1000, extendedMs: 600 });
+    put(checkout, "src/new.ts", "three\n");
+    expect(await progress(2200)).toMatchObject({ remainingMs: 1000, extendedMs: 1200 });
+    // A commit leaves no changed file behind, and is progress too.
+    git(checkout, "add", "-A");
+    git(checkout, "commit", "-qm", "work");
+    expect(await progress(2900)).toMatchObject({ remainingMs: 1000, extendedMs: 1900 });
+    // Idle: the same files as the check before.
+    expect(await progress(3400)).toMatchObject({ chargedMs: 500, remainingMs: 500 });
+    expect(await progress(4000)).toMatchObject({ remainingMs: 0 });
+    // An expired budget stays expired.
+    put(checkout, "src/a.ts", "late\n");
+    expect(await progress(4500)).toMatchObject({ remainingMs: 0, extendedMs: 1900 });
+  });
+
+  it("progress counts new report lines but not the run journal", async () => {
+    const logs = "docs/plans/202612/logs/1-x";
+    const checkout = gitCheckout({
+      [`${logs}/status.jsonl`]: "{}\n",
+      ".bkit/friction.jsonl": "{}\n",
+    });
+    // The helper's report is still untracked while it works.
+    put(checkout, `${logs}/report.md`, "Verdict: PENDING\n");
+    const { progress } = helper(checkout);
+    expect(await progress(1000)).toMatchObject({ remainingMs: 1000 });
+    put(checkout, `${logs}/status.jsonl`, "{}\n");
+    put(checkout, ".bkit/friction.jsonl", "{}\n");
+    put(checkout, `${logs}/.lock`, "lock\n");
+    expect(await progress(1400)).toMatchObject({
+      chargedMs: 400,
+      remainingMs: 600,
+      extendedMs: 0,
+    });
+    put(checkout, `${logs}/report.md`, "RUN — pnpm test\n");
+    expect(await progress(1800)).toMatchObject({
+      chargedMs: 0,
+      remainingMs: 1000,
+      extendedMs: 800,
+    });
+
+    const plain = tmp("bkit-activity-plain-");
+    // Only the observed folder lacks Git: the command keeps its writer lock in a Git folder.
+    const outside = helper(plain, 1000, checkout);
+    expect(await outside.progress(1000)).toMatchObject({ remainingMs: 1000 });
+    put(plain, "report.md", "RUN — pnpm test\n");
+    expect(await outside.progress(1400)).toMatchObject({
+      chargedMs: 400,
+      remainingMs: 600,
+      extendedMs: 0,
+    });
+  });
+
+  it("a running test restores the helper budget", async () => {
+    const checkout = gitCheckout({ "src/a.ts": "one\n" });
+    const h = helper(checkout);
+    await h.progress(1000);
+    expect(await h.progress(1700)).toMatchObject({ chargedMs: 700, remainingMs: 300 });
+    h.running();
+    expect(await h.progress(1900)).toMatchObject({
+      state: "running",
+      chargedMs: 0,
+      remainingMs: 1000,
+      extendedMs: 900,
+    });
+    // Longer than the whole budget, and no file changes.
+    expect(await h.progress(5000)).toMatchObject({ chargedMs: 0, remainingMs: 1000 });
+  });
+
+  it("a helper snapshot of schema 1 expires", async () => {
+    const checkout = gitCheckout({ "src/a.ts": "one\n" });
+    const h = helper(checkout);
+    await h.progress(1000);
+    const old = JSON.parse(fs.readFileSync(h.snapshot, "utf8"));
+    delete old.activity;
+    delete old.extendedMs;
+    fs.writeFileSync(h.snapshot, JSON.stringify({ ...old, schema: 1 }));
+    expect(await h.progress(1400)).toMatchObject({ state: "unknown", remainingMs: 0 });
+    expect(JSON.parse(fs.readFileSync(h.snapshot, "utf8"))).toMatchObject({ schema: 2 });
+  });
+});
+
 it("helper progress charges an unknown holder matching its verified waiter", async () => {
   const who = "mixed-version helper";
   const waiting = {
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index bd9b2c821..e66ac73f8 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -2534,10 +2534,13 @@ interface HelperProgressInput {
   nowMs: number;
   observation: unknown;
   previous: unknown;
+  /** Fingerprint of the helper's checkout; null or absent when none could be read. */
+  activity?: string | null;
 }
 
 interface HelperProgressSnapshot extends HelperObservation {
-  schema: 1;
+  schema: 2;
+  activity: string | null;
   who: string;
   checkout: string;
   invocation: string;
@@ -2548,6 +2551,8 @@ interface HelperProgressSnapshot extends HelperObservation {
   nowMs: number;
   creditedWaitMs: number;
   chargedMs: number;
+  /** Charged time given back because the helper showed progress. */
+  extendedMs: number;
   remainingMs: number;
 }
 
@@ -2577,7 +2582,9 @@ function helperObservation(value: unknown): HelperObservation {
 }
 
 function progressSnapshot(value: unknown): value is HelperProgressSnapshot {
-  if (!progressRecord(value) || value.schema !== 1) return false;
+  if (!progressRecord(value) || value.schema !== 2) return false;
+  if (value.activity !== null && (typeof value.activity !== "string" || !value.activity))
+    return false;
   for (const key of ["who", "checkout", "invocation", "host", "clock"]) {
     if (typeof value[key] !== "string" || value[key].length === 0) return false;
   }
@@ -2587,44 +2594,52 @@ function progressSnapshot(value: unknown): value is HelperProgressSnapshot {
     "nowMs",
     "creditedWaitMs",
     "chargedMs",
+    "extendedMs",
     "remainingMs",
   ]) {
     if (typeof value[key] !== "number" || !Number.isFinite(value[key]) || value[key] < 0)
       return false;
   }
-  const { budgetMs, startedMs, nowMs, creditedWaitMs, chargedMs, remainingMs } = value;
+  const { budgetMs, startedMs, nowMs, creditedWaitMs, chargedMs, extendedMs, remainingMs } = value;
   if (
     typeof budgetMs !== "number" ||
     typeof startedMs !== "number" ||
     typeof nowMs !== "number" ||
     typeof creditedWaitMs !== "number" ||
     typeof chargedMs !== "number" ||
+    typeof extendedMs !== "number" ||
     typeof remainingMs !== "number"
   )
     return false;
   return (
     budgetMs > 0 &&
     nowMs >= startedMs &&
-    Math.abs(nowMs - startedMs - creditedWaitMs - chargedMs) < 0.01 &&
+    Math.abs(nowMs - startedMs - creditedWaitMs - chargedMs - extendedMs) < 0.01 &&
     remainingMs === Math.max(0, budgetMs - chargedMs) &&
     helperObservation(value).state === value.state &&
     (value.state !== "waiting" || waitIdentity(value.identity))
   );
 }
 
-/** Charge every interval except two observations of the same verified waiting instance. */
+/**
+ * Charge every interval except two observations of the same verified waiting instance.
+ * A changed fingerprint or a running test gives all charged time back, unless the budget
+ * had already run out.
+ */
 export function helperProgressBudget(input: HelperProgressInput): HelperProgressSnapshot {
-  const { previous, observation, nowMs, ...scope } = input;
+  const { previous, observation, nowMs, activity = null, ...scope } = input;
   const current = helperObservation(observation);
   const validClock = Number.isFinite(nowMs) && nowMs >= 0 && scope.clock.length > 0;
   const base: HelperProgressSnapshot = {
-    schema: 1,
+    schema: 2,
+    activity,
     ...scope,
     ...current,
     startedMs: validClock ? nowMs : 0,
     nowMs: validClock ? nowMs : 0,
     creditedWaitMs: 0,
     chargedMs: 0,
+    extendedMs: 0,
     remainingMs: scope.budgetMs,
   };
   if (validClock && previous === null) return base;
@@ -2658,12 +2673,17 @@ export function helperProgressBudget(input: HelperProgressInput): HelperProgress
     current.identity.ticket === previous.identity.ticket;
   const interval = nowMs - previous.nowMs;
   const creditedWaitMs = previous.creditedWaitMs + (continuous ? interval : 0);
-  const chargedMs = previous.chargedMs + (continuous ? 0 : interval);
+  const charged = previous.chargedMs + (continuous ? 0 : interval);
+  const changed = activity !== null && previous.activity !== null && activity !== previous.activity;
+  const restored = previous.remainingMs > 0 && (changed || current.state === "running");
+  const chargedMs = restored ? 0 : charged;
   return {
     ...base,
+    activity: activity ?? previous.activity,
     startedMs: previous.startedMs,
     creditedWaitMs,
     chargedMs,
+    extendedMs: previous.extendedMs + (restored ? charged : 0),
     remainingMs: Math.max(0, scope.budgetMs - chargedMs),
   };
 }
@@ -2701,6 +2721,39 @@ function observeHelper(
   return helperObservation(matches[0]);
 }
 
+/** Records the engine writes on its own, which show no progress of a helper. */
+const ENGINE_RECORDS = [
+  /^docs\/plans\/(?:.*\/)?(?:status\.jsonl|\.lock)$/,
+  /^\.bkit\/[^/]+\.jsonl$/,
+];
+
+/**
+ * `HEAD` plus the path, size and modification time of every changed or untracked file
+ * that git does not ignore in `checkout`, hashed; null when git cannot read them.
+ */
+function helperActivity(
+  checkout: string,
+  snapshot: string,
+  log: (message: string) => void,
+): string | null {
+  const top = git(checkout, ["rev-parse", "--show-toplevel"]);
+  const head = top && git(top, ["rev-parse", "-q", "--verify", "HEAD"]);
+  const edited = top && git(top, ["diff", "--name-only", "--no-renames", "-z", "HEAD"]);
+  const untracked = top && git(top, ["ls-files", "--others", "--exclude-standard", "-z"]);
+  if (!top || head === null || edited === null || untracked === null) {
+    log(`no helper activity readable: git cannot read ${checkout}`);
+    return null;
+  }
+  const own = path.relative(top, snapshot);
+  const hash = createHash("sha256").update(head);
+  for (const file of [...new Set(`${edited}\0${untracked}`.split("\0"))].sort()) {
+    if (!file || file === own || ENGINE_RECORDS.some((record) => record.test(file))) continue;
+    const stat = fs.lstatSync(path.join(top, file), { throwIfNoEntry: false });
+    hash.update(`\0${file}\0${stat ? `${stat.size} ${stat.mtimeMs}` : "gone"}`);
+  }
+  return hash.digest("hex");
+}
+
 function helperClock(log: (message: string) => void): string {
   try {
     if (process.platform === "linux")
@@ -2770,7 +2823,7 @@ export const testsCommand: CommandSpec = {
     jump: testsJumpVerb,
     progress: {
       summary:
-        "Observe one helper and charge its fallback budget, excluding only continuously verified tests-lock waits.",
+        "Observe one helper and charge its fallback budget, excluding continuously verified tests-lock waits; a changed checkout or a running test restores an unspent budget.",
       use: "by-hand",
       flags: [
         { name: "who", type: "string", required: true, help: "exact gate run name" },
@@ -2800,6 +2853,7 @@ export const testsCommand: CommandSpec = {
         creditedWaitMs:
           "continuously verified waiting milliseconds excluded from the fallback budget",
         chargedMs: "elapsed milliseconds charged to the fallback budget",
+        extendedMs: "charged milliseconds given back for changed files or a running test",
         remainingMs: "remaining charged fallback budget in milliseconds",
       },
       run: async (ctx) => {
@@ -2847,6 +2901,7 @@ export const testsCommand: CommandSpec = {
             invocation,
             budgetMs,
             observation,
+            activity: helperActivity(checkout, file, ctx.log),
             host: os.hostname(),
             clock: helperClock(ctx.log),
             nowMs: Number(process.hrtime.bigint()) / 1e6,
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 6d219705b..8629c9871 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -6092,6 +6092,16 @@ describe("bkit workflows input", () => {
     expect((await inputOf(older, "build")).text).toBe(PROMPT);
   });
 
+  it("a moved handover path through a file counts as missing", async () => {
+    const cwd = withIssue();
+    write(cwd, STATUS, jsonl([started("build", 2), failed("build", 4), recorded("build", 4)]));
+    write(cwd, `${REL}/build-run-1`, "a file\n");
+    expect((await inputOf(cwd, "debug")).text).toBe(PROMPT);
+    // The handover beside the log is the one left.
+    writtenAt(cwd, "build", 3);
+    expect((await inputOf(cwd, "debug")).text).toBe(`${PROMPT}\n${section("build", 4)}`);
+  });
+
   it("the next input keeps the failed run's handover after a later stop that wrote none", async () => {
     // A build started again stops without a handover: the failed run's text was moved aside.
     const again = withIssue();
@@ -6947,6 +6957,51 @@ describe("bkit workflows input", () => {
       }
     });
 
+    it.each(["design", "audit"])("a --%s path through a file does not exist", async (flag) => {
+      const cwd = withIssue();
+      write(cwd, "docs/note.md", "a file\n");
+      const r = await run(cwd, input("plan", `--${flag}=docs/note.md/x.md`));
+      expect(r.code, r.err).toBe(13);
+      expect(r.err).toContain(`--${flag} docs/note.md/x.md does not exist`);
+      expect(there(inputFile(cwd, "plan"))).toBe(false);
+    });
+
+    it("a --plan path through a file is left out", async () => {
+      const cwd = withIssue();
+      write(cwd, "docs/note.md", "a file\n");
+      const r = await run(cwd, input("build", "--plan=docs/note.md/x.md"));
+      expect(r.code, r.err).toBe(0);
+      expect(fs.readFileSync(inputFile(cwd, "build"), "utf-8")).toBe(PROMPT);
+    });
+
+    it("an earlier run's input path through a file counts as missing", async () => {
+      const { cwd, build } = await rebuiltAfterConvert(
+        "# Plan\n\n- Kept line.\n",
+        "2026-10-03T00:00:00Z",
+      );
+      fs.rmSync(inputFile(cwd, "build"));
+      write(cwd, `${REL}/build-run-1`, "a file\n");
+      const r = await run(cwd, build);
+      expect(r.code, r.err).toBe(0);
+      expect(fs.readFileSync(inputFile(cwd, "build"), "utf-8")).toContain(
+        "TASK GROUP 1: converted",
+      );
+    });
+
+    it.each([
+      ["the run folder", REL],
+      ["the logs folder", path.dirname(REL)],
+      ["the docs folder", "docs"],
+    ])("refuses a log folder path through a file: %s", async (_which, at) => {
+      for (const extra of [[], [`--file=${REL}/status.jsonl`]]) {
+        const cwd = withIssue();
+        fs.rmSync(path.join(cwd, at), { recursive: true });
+        write(cwd, at, "a file\n");
+        refused(await run(cwd, input("debug", ...extra)), `${REL}/debug-input-2.md`);
+        expect(fs.readFileSync(path.join(cwd, at), "utf-8")).toBe("a file\n");
+      }
+    });
+
     it("keeps Windows line ends as they are", async () => {
       const cwd = withIssue();
       write(cwd, PLAN, "# Plan\r\n\r\n- One.\r\n");
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index b9853363f..407cce962 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -82,6 +82,7 @@ import {
   git,
   isManagedRun,
   isSharedBranch,
+  lstatIfThere,
   managedRunFor,
   parseJson,
   repoRoot,
@@ -3807,7 +3808,7 @@ const notCheckoutFile = (name: string) =>
  * the file's folder are resolved first, so a checkout below a linked path matches itself.
  */
 function checkoutText(tops: string[], abs: string, name: string): string | undefined {
-  if (!fs.lstatSync(abs, { throwIfNoEntry: false })) return undefined;
+  if (!lstatIfThere(abs)) return undefined;
   const real = path.join(fs.realpathSync.native(path.dirname(abs)), path.basename(abs));
   for (const top of tops) {
     const text = inRepoFile(top, real);
@@ -3821,11 +3822,16 @@ function checkoutText(tops: string[], abs: string, name: string): string | undef
  * is, or can be created, inside the checkout `top` (a real path).
  */
 function checkInputTarget(top: string | undefined, abs: string, name: string): void {
-  const existing = fs.lstatSync(abs, { throwIfNoEntry: false });
+  const existing = lstatIfThere(abs);
   let dir = path.dirname(abs);
-  while (!fs.lstatSync(dir, { throwIfNoEntry: false })) dir = path.dirname(dir);
-  // A link to a missing folder leads nowhere the checkout holds.
-  if (top === undefined || !fs.existsSync(dir) || existing?.isFile() === false)
+  while (!lstatIfThere(dir)) dir = path.dirname(dir);
+  // A link to a missing folder leads nowhere the checkout holds, and a file holds no folder.
+  if (
+    top === undefined ||
+    !fs.existsSync(dir) ||
+    !fs.statSync(dir).isDirectory() ||
+    existing?.isFile() === false
+  )
     throw notCheckoutFile(name);
   const within = path.relative(top, fs.realpathSync.native(dir));
   if (within.split(path.sep)[0] === ".." || path.isAbsolute(within)) throw notCheckoutFile(name);
@@ -4011,9 +4017,9 @@ function failedRunHandovers(ctx: RunContext, status: string): Array<[string, str
           (r) => r.type === "workflow-started" && r.workflow === workflow && time(r) <= time(row),
         ).length;
         const moved = `build-run-${run}/${name}`;
-        if (fs.lstatSync(path.join(dir, moved), { throwIfNoEntry: false })) name = moved;
+        if (lstatIfThere(path.join(dir, moved))) name = moved;
       }
-      if (!fs.lstatSync(path.join(dir, name), { throwIfNoEntry: false })) return null;
+      if (!lstatIfThere(path.join(dir, name))) return null;
       const read = inRepoFile(top, `${prefix}${name}`);
       if (read === null)
         ctx.log(`${prefix}${name} is not a regular file inside the checkout — left out`);
diff --git a/.bkit/core/engine/install/modules/core.ts b/.bkit/core/engine/install/modules/core.ts
index c5923cd0c..a7bddb32c 100644
--- a/.bkit/core/engine/install/modules/core.ts
+++ b/.bkit/core/engine/install/modules/core.ts
@@ -2118,7 +2118,7 @@ export function detectGateAdvisories(cwd: string): PreflightFinding[] {
     findings.push({
       id: changedId,
       severity: "advisory",
-      detect: `package.json does not declare \`${BKIT_GATE_CHANGED_SCRIPT}\`, so \`/bkit-build\` and \`/bkit-debug\` agents run a whole gate (\`bkit:gate:static\` or \`bkit:gate:static-unit\`) after every change instead of checking only what changed.`,
+      detect: `package.json does not declare \`${BKIT_GATE_CHANGED_SCRIPT}\`, so the fixing helpers of \`/bkit-build\` and \`/bkit-debug\` run the whole \`bkit:gate:static-unit\` after every change instead of checking only what changed.`,
       action: `Add \`${BKIT_GATE_CHANGED_SCRIPT}\` to package.json. \`bkit tests changed\` calls it with the changed files as its arguments (repo-relative paths: uncommitted, untracked and committed since the step began; deleted files left out) and never with none. It runs the tests that import those files, the tests that name their paths, and the static checks (lint, format, typecheck) on those files, exiting 0 when clean. Vitest + ESLint example, with \`scripts/gate-changed.sh\` holding \`vitest related --run "$@" && eslint --max-warnings=0 --no-error-on-unmatched-pattern "$@" && prettier --check --ignore-unknown "$@"\`:\n\n    "${BKIT_GATE_CHANGED_SCRIPT}": "sh scripts/gate-changed.sh"\n\n\`vitest related\` finds only importers; also run the tests that read a changed file by its path (a text search of the test files for each path). For a copy-and-own reference with commented monorepo, multi-runner batching, runner-config widening and scoped integration examples, see \`.bkit/templates/scripts/ci/bkit-gate-changed.mjs\`. The orchestrator's group gate, pre-push and CI still run the whole gates. To keep the whole gate on every change, add \`${changedId}\` to \`bkit.advisories.ignore\` in package.json.\n\n${GATE_CONTENTS_NOTE}`,
     });
   }
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 5c9346335..dea34f752 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -45,6 +45,7 @@ description: "Build Feature — Autonomous implementation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
@@ -112,7 +113,7 @@ For a routed loop pause, before numbering pause questions, hold the routing outp
   ```bash
   "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
   ```
-  Expire at `remainingMs` zero, retaining retries. Unknown, held, running and ambiguous intervals consume budget.
+  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs. Stop one only by its process ID.
 - At final verdict, end the wait and remove its snapshot.
 
 An unconfigured host keeps its wait mechanism.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
index 7fd856340..1d0ab5bf7 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
@@ -45,6 +45,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
index 181eaa80e..2aa663389 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
@@ -44,6 +44,7 @@ description: "Design Feature — Autonomous design phase"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
index 8a67b8b20..ba826a866 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
@@ -44,6 +44,7 @@ description: "Plan Feature — Autonomous plan generation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.bkit/core/engine/render/hosts.test.ts b/.bkit/core/engine/render/hosts.test.ts
index 97b572fdd..4a0cc7a4f 100644
--- a/.bkit/core/engine/render/hosts.test.ts
+++ b/.bkit/core/engine/render/hosts.test.ts
@@ -1340,6 +1340,57 @@ describe("applyAntigravityToolRewrites", () => {
     expect(applyAntigravityToolRewrites(out)).toBe(out);
   });
 
+  /** The sentences of the rendered Antigravity **Subagent spawns** bullet. */
+  const antigravitySpawnSentences = () =>
+    applyAntigravityToolRewrites(
+      "- **No improv:** Skip no step.\n- **Narrate:** Emit lines.\n\n1. **Subagent:** Invoke `@bkit-build-plan-tasks` using `Agent` tool:\n",
+    )
+      .split("\n")
+      .filter((line) => line.startsWith("- **Subagent spawns:**"))
+      .join("\n")
+      .split(/(?<=\.)\s+(?=[A-Z])/);
+
+  it("the Antigravity instructions check the model list first", () => {
+    const sentences = antigravitySpawnSentences();
+    const check = sentences.find((s) => /action\b[^.]{0,10}\bmodels\b/.test(s));
+    expect(check, "no check of the model list").toBeDefined();
+    expect(check).toContain("`swarm`");
+    expect(check).toMatch(/\bbefore\b/i);
+    expect(check).toContain("<model>-<effort>");
+    // A killed worker's name cannot be used again.
+    expect(sentences.join(" ")).toMatch(/give a replacement a new `name`/i);
+  });
+
+  it("an Antigravity model that is not offered follows the recorded route", () => {
+    const sentences = antigravitySpawnSentences();
+    const text = sentences.join(" ");
+    const route = sentences.findIndex((s) => s.includes("is not on the model list"));
+    expect(route, "no route for a model that is not offered").toBeGreaterThanOrEqual(0);
+    const following = sentences.slice(route).join(" ");
+    expect(following).toContain("gemini-4-neon");
+    expect(following).toContain("gemini-4-carbon");
+    expect(following).toContain("bkit status row --type=model-fallback");
+    expect(following).toMatch(/at most `?high\b/i);
+    const both = sentences
+      .filter((s) => /\b(?:too|either|also)\b/i.test(s))
+      .filter((s) => /\bboth\b/i.test(s));
+    expect(both.join(" "), "no stop naming both models when the fallback is missing too").toMatch(
+      /pending|stop/i,
+    );
+    const other = sentences.filter((s) => /\b(?:any )?other model\b/i.test(s));
+    expect(other.join(" "), "no stop for a missing model other than Neon").toMatch(/pending|stop/i);
+    expect(text).toContain("never silently fall back");
+  });
+
+  it("an unreadable Antigravity model list starts the helper as today", () => {
+    const unread = antigravitySpawnSentences().find((s) =>
+      /the model list cannot be read/i.test(s),
+    );
+    expect(unread, "no sentence for a model list that cannot be read").toBeDefined();
+    expect(unread).toMatch(/\bstart\b[^.]*\bhelper\b|\bhelper\b[^.]*\bstarts?\b/i);
+    expect(unread).not.toMatch(/pending|\bstop\b/i);
+  });
+
   it("rewrites subagent worktree cd, standalone ship cd, retry @bkit-* refs, and bkit-auto in-session execution", () => {
     const workflowsDir = path.join(REPO_ROOT, ".bkit/core/workflows");
     const files = fs
diff --git a/.bkit/core/engine/render/hosts.ts b/.bkit/core/engine/render/hosts.ts
index b27afbe5b..630059193 100644
--- a/.bkit/core/engine/render/hosts.ts
+++ b/.bkit/core/engine/render/hosts.ts
@@ -652,7 +652,7 @@ export const ANTIGRAVITY_AGENTS_DIR = ".agents/plugins/bkit/agents";
  * `run_command` runs every command in a fresh shell with no persistent `cd`.
  */
 const ANTIGRAVITY_SUBAGENT_PROTOCOL =
-  '- **Subagent spawns:** Spawn every subagent (including fresh dispatches, retries, and re-asks) in a fresh context, never by reading its prompt into your own context. Resolve one effective `<model>` and `<effort>` first: read the role default `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md`, and let any explicit dispatch pin override that default. Compare both model and effort with your current session: only when the session matches both model and effort, spawn privately with `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`). Whenever the effective model or effort differs from the session, this skill explicitly instructs you to call the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`) with a `<= 24`-character lowercase worker `name` (drop the `bkit-<phase>-` prefix, since bkit prompt names can exceed 24 characters) and repeat that exact `<model>-<effort>` ID in the `brief`, then end your turn or call `swarm_wait` until the worker posts its board reply before calling `swarm` (`action: "kill"`). When the effective model or effort differs and the exact `swarm` route is unavailable, report which `<model>-<effort>` could not be started and leave the role pending; never silently fall back to `invoke_subagent` or an inherited model or effort. NEVER pass `Model: "pro"` to `invoke_subagent` (`"pro"` resolves to Hydrogen, downgrading Carbon and Neon). Tell the subagent in `Prompt` / `brief` to read and follow `.agents/plugins/bkit/agents/<name>.md`, pass the step\'s `Context` / `Read` / `Update` / `Create` paths, and note that `run_command` does not persist `cd` across calls. Use `send_message` with the returned `conversationId` (or `@name` on the swarm board) to continue or re-ask an already-spawned subagent; any fresh retry or re-ask follows this same rule.\n' +
+  '- **Subagent spawns:** Spawn every subagent (including fresh dispatches, retries, and re-asks) in a fresh context, never by reading its prompt into your own context. Resolve one effective `<model>` and `<effort>` first: read the role default `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md`, and let any explicit dispatch pin override that default. Compare both model and effort with your current session: only when the session matches both model and effort, spawn privately with `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`). Whenever the effective model or effort differs from the session, this skill explicitly instructs you to call the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`) with a `<= 24`-character lowercase worker `name` (drop the `bkit-<phase>-` prefix, since bkit prompt names can exceed 24 characters) and repeat that exact `<model>-<effort>` ID in the `brief`, then end your turn or call `swarm_wait` until the worker posts its board reply before calling `swarm` (`action: "kill"`). Before a `swarm` start, call `swarm` with `action: "models"` and check that the list holds `<model>-<effort>`. If the model list cannot be read, start the helper without this check. When `<model>-<effort>` is not on the model list, `gemini-4-carbon` replaces only a missing `gemini-4-neon`: use its ID at the same effort but at most `high` in the call and the `brief`, and record both IDs with `bkit status row --type=model-fallback` (the run\'s `--file` and `--workflow`, and `--field=from=<missing ID> --field=to=<fallback ID>`). When that fallback ID is missing from the list too, report both IDs and leave the role pending. For any other model that is not on the list, report its ID and leave the role pending. When the effective model or effort differs and the exact `swarm` route is unavailable, report which `<model>-<effort>` could not be started and leave the role pending; never silently fall back to `invoke_subagent` or an inherited model or effort. NEVER pass `Model: "pro"` to `invoke_subagent` (`"pro"` resolves to Hydrogen, downgrading Carbon and Neon). Tell the subagent in `Prompt` / `brief` to read and follow `.agents/plugins/bkit/agents/<name>.md`, pass the step\'s `Context` / `Read` / `Update` / `Create` paths, and note that `run_command` does not persist `cd` across calls. Use `send_message` with the returned `conversationId` (or `@name` on the swarm board) to continue or re-ask an already-spawned subagent; any fresh retry or re-ask follows this same rule; give a replacement a new `name`.\n' +
   '- **Shell cwd:** `run_command` runs each command in a fresh shell (no persistent `cd`). Prefix worktree commands with `cd "{WORKTREE_PATH}" && ...` and do not treat a fresh shell starting in the repository root as a **Failure Path**.\n';
 
 /**
diff --git a/.bkit/core/prompts/bkit-build-plan-current.md b/.bkit/core/prompts/bkit-build-plan-current.md
index 4cc9deed0..4a02ddcda 100644
--- a/.bkit/core/prompts/bkit-build-plan-current.md
+++ b/.bkit/core/prompts/bkit-build-plan-current.md
@@ -54,10 +54,10 @@ maxTurns: 200
    - **If** the entry spans several lines → append it with a heredoc instead.
    - **If** any task `Broken` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. For each task block in the plan, record the paths, symbols and commands that its `CREATE`, `READ`, `UPDATE`, `DELETE` and `DONE WHEN` fields depend on. Together they are the task's in-scope set.
-6. Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against={CURRENT_AGAINST}`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, with that task's matched paths, needles and diff hunks.
+6. Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against={CURRENT_AGAINST}`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, with that task's matched paths and needles, and under `files` the diff hunks of each matched path.
    - **If** no task is printed → no task is affected, which ends in `Verdict` = `PASS`. Read no diff.
    - **Else** → continue with the printed tasks only.
-7. For each matched task, read the diff hunks that `currency` printed. Read no path outside that task's matched set.
+7. For each matched task, read the diff of each of its paths under `files`. Read no path outside that task's matched set.
 8. Classify each matched task against the diff:
    - `Executable` = the landed changes leave the task's approach intact. An `Executable` task is not a finding, and is not logged.
    - `Reword` = the task's approach holds, but paths, symbols or commands that the task names have moved, so its wording no longer matches.
diff --git a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
index 47c9a6d20..776a486c7 100644
--- a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
+++ b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
@@ -96,6 +96,7 @@ maxTurns: 100
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
+   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
      - Identify why each earlier attempt failed and try a different approach.
@@ -144,7 +145,7 @@ Fixed: <integer >= 0>
 
 ## Remediation Log
 
-[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. A run's entry is `RUN — {command}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 
 SKILL — read: `{path}`
 ```
diff --git a/.bkit/core/prompts/bkit-build-plan-tasks.md b/.bkit/core/prompts/bkit-build-plan-tasks.md
index 72fa1564c..7a338df37 100644
--- a/.bkit/core/prompts/bkit-build-plan-tasks.md
+++ b/.bkit/core/prompts/bkit-build-plan-tasks.md
@@ -126,15 +126,16 @@ maxTurns: 100
      - **If** you find a reusable artifact mid-build → fold it in and log it, and never fork it.
 9. **If** `package.json` declares `bkit:generate` → run `pnpm bkit:generate` once after your last code edit. With a supplied helper identity, use `LOCAL_STACK_LOCK_WHO="{HELPER_WHO}" pnpm bkit:generate`. The caller commits the outputs.
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
-10. Run `bkit tests changed --fallback=bkit:gate:static`. Every local lint and typecheck must pass.
-    - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static --who="{HELPER_WHO}"` instead.
-    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
+10. Run your tasks' `TEST FIRST` files and every other test file you changed, by name, then lint the files you changed and run the repo's typecheck. All must pass.
+    - Use `bkit:test:file` and `bkit:lint:file` when `package.json` declares them, else the repo's own tools with the file paths. NEVER run `bkit tests changed` or a `bkit:gate:*` script: the workflow runs the gate.
+    - Before each run, append `RUN — {command}` to the log with Bash `echo >>`. The helper timer counts a new log line as progress.
+    - Before you set `Verdict`, wait for every run you started to end, or stop it by its process ID. NEVER hand back while one is alive.
 11. **If** the tasks are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 12. Set `Verdict` in **Create** with `Edit`:
     - Write no attempt number, timestamp, invocation id or model name into the log or the header. The workflow records them.
-    - `PASS` = every pending task has a `DONE` log entry, and local lint and typecheck pass.
+    - `PASS` = every pending task has a `DONE` log entry, and your own test files, lint and typecheck pass.
     - `HANDOVER` = at least one pending task has neither a `DONE` nor a `BLOCKED` log entry, whether or not another task ended `BLOCKED`. When the turn cap is near, stop after the current task's log line and set this verdict. The caller re-runs with a fresh brief.
-    - `FAIL` = every pending task has a `DONE` or `BLOCKED` log entry, and at least one of these holds: a task ends `BLOCKED` with no later `DONE`, **or** the log holds a `BLOCKED — bkit:generate` line, **or** local lint or typecheck fails.
+    - `FAIL` = every pending task has a `DONE` or `BLOCKED` log entry, and at least one of these holds: a task ends `BLOCKED` with no later `DONE`, **or** the log holds a `BLOCKED — bkit:generate` line, **or** one of your own test files, lint or typecheck fails.
 
 **Output format:**
 
@@ -153,6 +154,7 @@ DONE — TASK {N}: {title} — {outcome} ({path or commit ref})
 BLOCKED — TASK {N}: {title} — {reason}
 BLOCKED — TASK {N}: test `{file}` `{name}` — {why}
 BLOCKED — bkit:generate: {first error line}
+RUN — {command}
 SKILL — read: `{path}`
 ```
 
diff --git a/.bkit/core/prompts/bkit-debug-failure-remediate.md b/.bkit/core/prompts/bkit-debug-failure-remediate.md
index 6b549e37b..6ddce6941 100644
--- a/.bkit/core/prompts/bkit-debug-failure-remediate.md
+++ b/.bkit/core/prompts/bkit-debug-failure-remediate.md
@@ -91,6 +91,7 @@ maxTurns: 200
    - Task-runner / build config → merge both sides' task definitions.
    - Ordered database migrations → resequence each new file to sort after every migration applied upstream.
 7. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
+   - Before each run, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
 8. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
@@ -113,7 +114,7 @@ Verdict: PASS | CONCERNS | FAIL [Initially set to PENDING.]
 
 ## Remediation Log
 
-[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. An entry is `DONE — Step {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Step {N}: {name / description} — {reason}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. An entry is `DONE — Step {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Step {N}: {name / description} — {reason}`. A run's entry is `RUN — {command}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 ```
 
 > ⛔ **STOP** once the diagnosis fixes are applied and `Verdict` is set. Do not re-diagnose the failure.
diff --git a/.bkit/core/prompts/bkit-debug-failure-soak.md b/.bkit/core/prompts/bkit-debug-failure-soak.md
index c0457d034..195ca7f88 100644
--- a/.bkit/core/prompts/bkit-debug-failure-soak.md
+++ b/.bkit/core/prompts/bkit-debug-failure-soak.md
@@ -101,6 +101,7 @@ maxTurns: 200
    - Run web searches only after an instrument-and-observe pass, never before.
 6. **If** this iteration applied a fix:
    - Verify that `git grep --untracked -F '[DEBUG-OBSERVE]'` over the source returns nothing.
+   - Before each run, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
    - Run `bkit tests changed --fallback=bkit:gate:static-unit`, and record pass or fail in the log entry.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
 7. Log the step: append the entry at EOF with Bash `echo {log entry} >> {output}`.
@@ -125,7 +126,7 @@ Verdict: PASS | CONCERNS | FAIL [Initially set to PENDING.]
 
 ## Soak Log
 
-[An append-only flat log with one line per entry, in the order the events happened. An entry is `DONE — {instrument|fix}: {what} — {evidence / expected effect}` or `BLOCKED — {what} — {reason}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened. An entry is `DONE — {instrument|fix}: {what} — {evidence / expected effect}` or `BLOCKED — {what} — {reason}`. A run's entry is `RUN — {command}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 ```
 
 > ⛔ **STOP** once this iteration's single step is applied and `Verdict` is set. Do not commit, push, open PRs or loop.
diff --git a/.bkit/core/prompts/bkit-plan-review-2.md b/.bkit/core/prompts/bkit-plan-review-2.md
index fe0b1c91c..a170a3dbc 100644
--- a/.bkit/core/prompts/bkit-plan-review-2.md
+++ b/.bkit/core/prompts/bkit-plan-review-2.md
@@ -11,7 +11,7 @@ tools:
   - Write
   - Edit
 permissionMode: acceptEdits
-maxTurns: 100
+maxTurns: 200
 ---
 
 **Role:** Senior reviewer surfacing regression risk and design-coverage for plan task surfaces.
@@ -61,6 +61,7 @@ maxTurns: 100
    - The schemas and tables it touches, and their downstream readers (access policies such as RLS, indexes, foreign keys).
    - The public endpoints, event names and queue topics it modifies, and their producers and consumers.
 6. Classify the risk of each surface:
+   - Write each finding to the report as soon as you have it.
    - High-risk surfaces: base classes, shared utilities, schema migrations, auth middleware, billing logic, data-access policies (e.g. RLS), multi-subscriber event payloads and public type exports. Flag each one. A flagged surface that no rule below makes `CRITICAL` is `OPTIONAL`.
    - Backwards-compat boundary: a change to a public signature, schema column or event shape. A missing migration, shim or dual-write → `CRITICAL`.
    - Migration ordering: every intermediate state of a multi-step migration must work. A missing intermediate-state guard → `CRITICAL`.
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index bfd0eaef7..beef2a589 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -45,6 +45,7 @@ description: "Build Feature — Autonomous implementation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
@@ -138,7 +139,7 @@ For a routed loop pause, before numbering pause questions, hold the routing outp
   ```bash
   "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
   ```
-  Expire at `remainingMs` zero, retaining retries. Unknown, held, running and ambiguous intervals consume budget.
+  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs. Stop one only by its process ID.
 - At final verdict, end the wait and remove its snapshot.
 
 An unconfigured host keeps its wait mechanism.
diff --git a/.bkit/core/workflows/bkit-debug.md b/.bkit/core/workflows/bkit-debug.md
index 90574039b..2570163b7 100644
--- a/.bkit/core/workflows/bkit-debug.md
+++ b/.bkit/core/workflows/bkit-debug.md
@@ -45,6 +45,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
diff --git a/.bkit/core/workflows/bkit-design.md b/.bkit/core/workflows/bkit-design.md
index f3fef088a..d519dcdd6 100644
--- a/.bkit/core/workflows/bkit-design.md
+++ b/.bkit/core/workflows/bkit-design.md
@@ -44,6 +44,7 @@ description: "Design Feature — Autonomous design phase"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.bkit/core/workflows/bkit-plan.md b/.bkit/core/workflows/bkit-plan.md
index ea168a2cc..920619412 100644
--- a/.bkit/core/workflows/bkit-plan.md
+++ b/.bkit/core/workflows/bkit-plan.md
@@ -44,6 +44,7 @@ description: "Plan Feature — Autonomous plan generation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index f939bbf31..257268615 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -377,3 +377,5 @@
 {"schema":3,"ts":1798597970373,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":7,"lastConfirmed":1798597970373}
 {"schema":3,"ts":1798598359241,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":8,"lastConfirmed":1798598359241}
 {"schema":3,"ts":1798598371664,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":9,"lastConfirmed":1798598371664}
+{"schema":3,"ts":1798786184303,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; finish refused the step and committed nothing.","source":"orchestrator","status":"OPEN","run":{"parentSha":"e6261353f21850ef5a200368e0f14ff036732c89"},"recurrenceCount":6,"lastConfirmed":1798786184303}
+{"schema":3,"ts":1798786987636,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/commands/workflow/summary.test.ts` \"workflows summary keeps the guard FAIL after the build is started again\", `.bkit/core/engine/commands/workflow/summary.test.ts` \"an earlier manager answer whose reason alone names a guard file does not fail the next summary\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"a1f46ce64406ad9c1bcfcf958e21efd1f721dac5"},"recurrenceCount":4,"lastConfirmed":1798786987636}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 279371cdd..8806b8b59 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1279,11 +1279,11 @@ Clause section lines:
 
 - rule: Universal Rules › Git, CI & Merges
 - drift:
-  - `bkit-build:546`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
+  - `bkit-build:547`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
-  - `bkit-design:229`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
+  - `bkit-design:230`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
-  - `bkit-plan:243`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
+  - `bkit-plan:244`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
 
 ```text
@@ -1753,7 +1753,7 @@ Clause section lines:
 - prompt:
   - verbatim: `bkit-build-plan-tasks`, `bkit-build-plan-tests`, `bkit-build-plan-gaps-remediate`, `bkit-build-plan-verify`, `bkit-debug-failure-remediate`, `bkit-debug-failure-reproduce`, `bkit-debug-failure-soak`
 - drift:
-  - `bkit-build-plan-gaps-remediate:117`: "Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass." Runs only `pnpm bkit:gate:changed` on the changed files, or `pnpm bkit:gate:static-unit` when that is undeclared, not the integration tier the pre-push hook adds when `bkit:gate:static-unit-integration` is declared
+  - `bkit-build-plan-gaps-remediate:118`: "Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass." Runs only `pnpm bkit:gate:changed` on the changed files, or `pnpm bkit:gate:static-unit` when that is undeclared, not the integration tier the pre-push hook adds when `bkit:gate:static-unit-integration` is declared
     - kept: subagents never push; they run their own lighter gate (`local-tests`: a `/bkit-*` step's named command is the only wider run) and the pre-push hook runs the push gate
 
 ```text
@@ -2950,6 +2950,16 @@ Continue from the interrupted sub-step only after the retry is verified.
 **Friction:** Watch own context and subagent returns for human confirm prompts, manual installs, agent rework, repeated tool failures, destructive backouts → APPEND rows to `.bkit/friction.jsonl` in `.bkit/jsonl.md` format → continue or escalate; logging does NOT replace **Failure Path**.
 ```
 
+### workflow-provider-stop
+
+- workflow: where-used
+- block: contract
+- carriers: workflow all except `bkit-auto`, `bkit-ship`
+
+```text
+**Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
+```
+
 ### workflow-finish
 
 - workflow: where-used
@@ -4626,20 +4636,20 @@ Run `pnpm bkit:gate:static-unit` — all local tests MUST pass.
 Run `pnpm bkit:gate:static-unit`. Every local test must pass.
 ```
 
-### helper-check-identity
+### helper-run-log-line
 
 - prompt: where-used
-- carriers: prompt `bkit-build-plan-gaps-remediate`, `bkit-build-plan-tasks`
+- carriers: prompt `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-remediate`, `bkit-debug-failure-soak`
 
 ```text
-**If** Context supplies helper identity → select `bkit tests changed --fallback={{gate}} --who="{HELPER_WHO}"` instead.
+Before each run{{runs?}}, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
 ```
 
 ### tests-changed-lock-wait
 
 - prompt: where-used
 - tags: local-tests
-- carriers: prompt `bkit-build-plan-gaps-remediate`, `bkit-build-plan-tasks`, `bkit-debug-failure-remediate`, `bkit-debug-failure-soak`
+- carriers: prompt `bkit-build-plan-gaps-remediate`, `bkit-debug-failure-remediate`, `bkit-debug-failure-soak`
 
 ```text
 **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
@@ -10985,6 +10995,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 | **Commands** | Protocol | all 6 | Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info` (before it, the lookup expression); stdout is `key: value` text (see `.bkit/cli.md`); exit non-zero with no `Route:` → **Failure Path**; exit 80 → mapped MCP tool (auto: **Failure Path**); a flag still holding a literal `{PLACEHOLDER}` exits 2. |
 | **CI wait turn-loop** | Protocol | build, debug | CI-wait block exits 81 (or 80) → resolve the poll in the agent turn loop, then re-run the block with the result. |
 | **Friction** | Contract | all 6 | Manual installs, rework, repeated tool failures, destructive backouts → append `.bkit/friction.jsonl` rows → continue or escalate; never replaces **Failure Path**. An owner pause is not friction: only its `owner-pause` status row records it. |
+| **Provider stop** | Contract | design, plan, build, debug | A helper the model provider stops is started once more, fresh, after the old one and its commands have ended. A second stop takes **Failure Path** with the provider's message. |
 | **Finish** | Contract | design, plan, build, debug, ship | `bkit steps finish` pairs each `--agent` with its `--artifact`, derives the attempt, validates, records, commits and prints `comment`. It folds the worst verdict, summed `Failures`, any true boolean and the first supplied other field. Exit 5 or 6 → repair `reask.agent`'s report and retry once; success continues, failure takes **Failure Path**. **Interrupted review** overrides review fan-in repair. Exit 8 changes nothing: fix the hook and retry the unchanged attempt. Exit 82 retains the row after a commit failure → **Failure Path**. |
 | **Interrupted review** | Contract | design, plan, build | Share one continuation per reviewer across turn-limit interruption and report repair. Require successful current-dispatch host completion before finishing, preserving reports, findings, completed siblings and round. A different `reask.agent` gets its own allowance; further recovery for a reviewer after its continuation takes **Failure Path** before invocation. Retry finish; success continues. |
 | **Resume** | Contract | design, plan, build, debug, ship | After Step 2, `bkit status resume` folds status.jsonl and names the step after the last `DONE` step of the active `IN_PROGRESS` run; for build, `workflows start` also prints the run's `OPEN` decision, or a `DECIDED` / `ASSUMED` one no `build-decision` row names, as `openDecision`; for debug, `status resume` also prints Step 3's test round (`testVerdict`, `testSource`, `normalAttempt`). |
@@ -12354,10 +12365,10 @@ Mark up to two risky assumptions, names or revision `Dropped` items inline with
 **Role:** Senior reviewer judging whether changes landed since the plan was written leave it executable.
 **Evidence not distance:** A task is affected only where a path, symbol, signature or contract it depends on has moved. Commit count and elapsed time never decide the verdict.
 For each task block in the plan, record the paths, symbols and commands that its `CREATE`, `READ`, `UPDATE`, `DELETE` and `DONE WHEN` fields depend on. Together they are the task's in-scope set.
-[narrow-text-search-first] Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against={CURRENT_AGAINST}`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, with that task's matched paths, needles and diff hunks.
+[narrow-text-search-first] Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against={CURRENT_AGAINST}`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, with that task's matched paths and needles, and under `files` the diff hunks of each matched path.
 **If** no task is printed → no task is affected, which ends in `Verdict` = `PASS`. Read no diff.
 **Else** → continue with the printed tasks only.
-[command-output] For each matched task, read the diff hunks that `currency` printed. Read no path outside that task's matched set.
+[command-output] For each matched task, read the diff of each of its paths under `files`. Read no path outside that task's matched set.
 Classify each matched task against the diff:
 `Executable` = the landed changes leave the task's approach intact. An `Executable` task is not a finding, and is not logged.
 `Reword` = the task's approach holds, but paths, symbols or commands that the task names have moved, so its wording no longer matches.
@@ -12402,10 +12413,13 @@ Honour the brief's `Reuse Inventory rows` and `Architecture entries`:
 [improve-over-duplicate] For an `EXTEND` row, modify the named artifact, and never add a parallel file.
 **If** the brief says rows or entries were left out → read the plan section it names.
 [improve-over-duplicate] **If** you find a reusable artifact mid-build → fold it in and log it, and never fork it.
-[local-tests] Run `bkit tests changed --fallback=bkit:gate:static`. Every local lint and typecheck must pass.
-`PASS` = every pending task has a `DONE` log entry, and local lint and typecheck pass.
+[local-tests] Run your tasks' `TEST FIRST` files and every other test file you changed, by name, then lint the files you changed and run the repo's typecheck. All must pass.
+[local-tests] Use `bkit:test:file` and `bkit:lint:file` when `package.json` declares them, else the repo's own tools with the file paths. NEVER run `bkit tests changed` or a `bkit:gate:*` script: the workflow runs the gate.
+Before each run, append `RUN — {command}` to the log with Bash `echo >>`. The helper timer counts a new log line as progress.
+Before you set `Verdict`, wait for every run you started to end, or stop it by its process ID. NEVER hand back while one is alive.
+`PASS` = every pending task has a `DONE` log entry, and your own test files, lint and typecheck pass.
 `HANDOVER` = at least one pending task has neither a `DONE` nor a `BLOCKED` log entry, whether or not another task ended `BLOCKED`. When the turn cap is near, stop after the current task's log line and set this verdict. The caller re-runs with a fresh brief.
-`FAIL` = every pending task has a `DONE` or `BLOCKED` log entry, and at least one of these holds: a task ends `BLOCKED` with no later `DONE`, **or** the log holds a `BLOCKED — bkit:generate` line, **or** local lint or typecheck fails.
+`FAIL` = every pending task has a `DONE` or `BLOCKED` log entry, and at least one of these holds: a task ends `BLOCKED` with no later `DONE`, **or** the log holds a `BLOCKED — bkit:generate` line, **or** one of your own test files, lint or typecheck fails.
 ```
 
 #### bkit-build-plan-gaps-remediate
@@ -12414,6 +12428,7 @@ Honour the brief's `Reuse Inventory rows` and `Architecture entries`:
 
 ```text
 With no source change, return to the workflow for repeat gates.
+**If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static-unit --who="{HELPER_WHO}"` instead.
 **Role:** Senior engineer closing specific verification gaps with surgical, scope-disciplined fixes.
 Read the inputs, and find where to resume:
 In `Holistic` mode, read the `Skills to read` paths of the gap's group brief (`build-brief-{group}-{n}.md`), when present, and read those paths even when earlier remediation rounds logged them; never read a skill path from a raw skills mapping.
@@ -13034,6 +13049,7 @@ The files and modules it edits directly.
 The schemas and tables it touches, and their downstream readers (access policies such as RLS, indexes, foreign keys).
 The public endpoints, event names and queue topics it modifies, and their producers and consumers.
 Classify the risk of each surface:
+Write each finding to the report as soon as you have it.
 High-risk surfaces: base classes, shared utilities, schema migrations, auth middleware, billing logic, data-access policies (e.g. RLS), multi-subscriber event payloads and public type exports. Flag each one. A flagged surface that no rule below makes `CRITICAL` is `OPTIONAL`.
 [verify-changes-first] Backwards-compat boundary: a change to a public signature, schema column or event shape. A missing migration, shim or dual-write → `CRITICAL`.
 Migration ordering: every intermediate state of a multi-step migration must work. A missing intermediate-state guard → `CRITICAL`.
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index 453188b64..60e8bd9fd 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -151,8 +151,8 @@ The `maxTurns` tiers are S=50 / M=100 / L=200 / XL=400, assigned per agent in §

<!-- prettier-ignore -->
 | Tier | Cap | Typical work | Use for | Examples |
 | --- | --- | --- | --- | --- |
 | **S** | **50** | 3-10 turns | Pure synthesizers reading 1-3 run artifacts and writing one verdict; single-doc reformatters with one check command. | `bkit-build-plan-convert` |
-| **M** | **100** | 5-25 turns | Reviewers and generators reading a few docs and writing one, scope checks, single-pass utilities, install, handover writers; one task group's tests writer, executor, verifier and gap fixer (<= `bkit.workflows.plan.tasks.maxPerGroup` tasks each, default 5; the tests writer carries the group's tests, so the executor carries none). | `bkit-design-brainstorm-ideate-*`, `bkit-design-generate`, `bkit-design-review-*`, `bkit-design-organise`, `bkit-plan-review-*`, `bkit-plan-scope-check`, `bkit-build-install-skills`, `bkit-build-plan-tests`, `bkit-build-plan-tasks`, `bkit-build-plan-verify`, `bkit-build-plan-gaps-remediate`, `bkit-build-test-proof`, `bkit-debug-abort-handover`, `bkit-utility-compress-markdown` |
-| **L** | **200** | 30-60 turns | Source modifiers with test loops — iterative edit→`pnpm bkit:gate:static-unit`→edit cycles; probe-code runners; investigators sweeping a diff, its callers or the codebase; whole-doc rewriters; per-cycle doc sync. | `bkit-design-spike`, `bkit-design-update`, `bkit-plan-update`, `bkit-build-plan-current`, `bkit-build-challenge-1`, `bkit-build-challenge-2`, `bkit-debug-failure-reproduce`, `bkit-debug-failure-diagnose`, `bkit-debug-failure-remediate`, `bkit-debug-failure-soak`, `bkit-ship-conflict-resolve`, `bkit-ship-deferred-sweep`, `bkit-ship-update-docs` |
+| **M** | **100** | 5-25 turns | Reviewers and generators reading a few docs and writing one, scope checks, single-pass utilities, install, handover writers; one task group's tests writer, executor, verifier and gap fixer (<= `bkit.workflows.plan.tasks.maxPerGroup` tasks each, default 5; the tests writer carries the group's tests, so the executor carries none). | `bkit-design-brainstorm-ideate-*`, `bkit-design-generate`, `bkit-design-review-*`, `bkit-design-organise`, `bkit-plan-review-1`, `bkit-plan-scope-check`, `bkit-build-install-skills`, `bkit-build-plan-tests`, `bkit-build-plan-tasks`, `bkit-build-plan-verify`, `bkit-build-plan-gaps-remediate`, `bkit-build-test-proof`, `bkit-debug-abort-handover`, `bkit-utility-compress-markdown` |
+| **L** | **200** | 30-60 turns | Source modifiers with test loops — iterative edit→`pnpm bkit:gate:static-unit`→edit cycles; probe-code runners; investigators sweeping a diff, its callers or the codebase; whole-doc rewriters; per-cycle doc sync. | `bkit-design-spike`, `bkit-design-update`, `bkit-plan-review-2`, `bkit-plan-update`, `bkit-build-plan-current`, `bkit-build-challenge-1`, `bkit-build-challenge-2`, `bkit-debug-failure-reproduce`, `bkit-debug-failure-diagnose`, `bkit-debug-failure-remediate`, `bkit-debug-failure-soak`, `bkit-ship-conflict-resolve`, `bkit-ship-deferred-sweep`, `bkit-ship-update-docs` |
 | **XL** | **400** | 60-180 turns | Whole-surface sweeps: every probe step of one audit template against repo and live systems; every row of a jsonl ledger, the roadmap board or the doc catalog re-checked against code, docs and tracker; every citation in a plan's design, audit and issue inputs re-checked against code before the plan is written. | `bkit-plan-generate`, `bkit-audit-generate`, `bkit-utility-update-*` |
 
 **Tier assignment is canonical:** the per-agent rows are in § Models. A cap hit at any tier means the agent is stuck (retry loop, infinite re-read). The orchestrator's verdict-validation retry handles partial recovery.
@@ -204,23 +204,23 @@ Canonical per-agent metadata, and the single source of truth for each agent's mo
 | `bkit-design-organise` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-high` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `high` | 100 | decompose reviewed design into dependency-annotated workstreams grouped into plans; coverage self-verify + DAG cycle detection |
 | `bkit-plan-generate` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-high` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `high` | 400 | plan draft generator (top-of-pipeline synthesizer) |
 | `bkit-plan-review-1` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-xhigh` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `xhigh` | 100 | review slot 1 (tightness + dependency order + design-coverage; reads the plan) |
-| `bkit-plan-review-2` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-xhigh` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `xhigh` | 100 | review slot 2 (regression-risk + design-coverage; reads the code) |
+| `bkit-plan-review-2` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-xhigh` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `xhigh` | 200 | review slot 2 (regression-risk + design-coverage; reads the code) |
 | `bkit-plan-scope-check` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-medium` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | scope audit (template, criteria, verification; mechanical audit — medium effort, depth-sensitive — opus) |
 | `bkit-plan-update` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-high` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `high` | 200 | merge review + scope critiques into plan (whole-doc rewrite — needs depth) |
 | `bkit-build-plan-convert` | `claude-sonnet-5-6` | `gpt-6.2-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `high` | 50 | write an issue or a free-form plan as task blocks (single-doc writer with one check command) |
 | `bkit-build-plan-current` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-xhigh` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `xhigh` | 200 | judge plan vs changes landed since its base commit |
 | `bkit-build-install-skills` | `claude-sonnet-5-6` | `gpt-6.2-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | installs matching skills and maps SKILL.md paths per group under the registry's activation boundaries |
 | `bkit-build-plan-tests` | `claude-sonnet-5-6` | `gpt-6.2-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | reads and logs briefed skill files; writes one group's planned tests; uses the machine lock for shared services |
-| `bkit-build-plan-tasks` | `claude-sonnet-5-6` | `gpt-6.2-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | reads and logs briefed skill files; executes one task group with test loop and shared-service lock; re-runs tests-lock waits |
+| `bkit-build-plan-tasks` | `claude-sonnet-5-6` | `gpt-6.2-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | reads and logs briefed skill files; executes one task group with test loop and shared-service lock; runs its own tests, lint and types, never a gate, and logs each run |
 | `bkit-build-plan-verify` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-high` | `openai/gpt-6.2-sol` | `deepseek-v4.1-flash:1214` | `gpt-6.2-sol` | `gemini-4-argon` | `high` | 100 | verify one group, or the whole plan once, vs the plan; re-runs tests-lock waits |
-| `bkit-build-plan-gaps-remediate` | `claude-sonnet-5-6` | `gpt-6.2-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | reads and logs group or holistic skill files; fixes verification gaps with tests and shared-service lock; re-runs group-gate and changed-test lock waits |
+| `bkit-build-plan-gaps-remediate` | `claude-sonnet-5-6` | `gpt-6.2-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | reads and logs group or holistic skill files; fixes verification gaps with tests and shared-service lock; re-runs group-gate and changed-test lock waits; logs each run |
 | `bkit-build-challenge-1` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-xhigh` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `xhigh` | 200 | parallel slot 1 (bug-hunting lens) |
 | `bkit-build-challenge-2` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-xhigh` | `openai/gpt-6.2-sol` | `deepseek-v4.1-flash:1214` | `gpt-6.2-sol` | `gemini-4-argon` | `xhigh` | 200 | parallel slot 2 (security lens; depth-sensitive — both opus) |
 | `bkit-build-test-proof` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-xhigh` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `xhigh` | 100 | independent reviewer verifying pre-fix replay failures and historical test equivalence |
 | `bkit-debug-failure-reproduce` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-high` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `high` | 200 | failing tests from a bug report, no fix; opus over the sonnet test-writer tier — an off-symptom test sends the fix loop after the wrong bug |
 | `bkit-debug-failure-diagnose` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-high` | `openai/gpt-6.2-sol` | `deepseek-v4.1-flash:1214` | `gpt-6.2-sol` | `gemini-4-argon` | `high` | 200 | failure diagnosis (retry attempts especially benefit from depth before human handover) |
-| `bkit-debug-failure-remediate` | `claude-sonnet-5-6` | `gpt-6.2-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 200 | implement diagnosis fixes (source modifier with test loop); re-runs tests-lock waits |
-| `bkit-debug-failure-soak` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-xhigh` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `xhigh` | 200 | soak fix — one accumulating-context instrument-or-fix step per iteration against the live boundary (orchestrator re-runs tests + loops) |
+| `bkit-debug-failure-remediate` | `claude-sonnet-5-6` | `gpt-6.2-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 200 | implement diagnosis fixes (source modifier with test loop); re-runs tests-lock waits and logs each run |
+| `bkit-debug-failure-soak` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-xhigh` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `xhigh` | 200 | soak fix — one accumulating-context instrument-or-fix step per iteration against the live boundary (orchestrator re-runs tests + loops; logs each run) |
 | `bkit-debug-abort-handover` | `claude-sonnet-5-6` | `gpt-6.2-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | handover writer |
 | `bkit-ship-conflict-resolve` | `claude-sonnet-5-6` | `gpt-6.2-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 200 | mechanical merge-conflict resolver (source modifier with test loop) |
 | `bkit-ship-deferred-sweep` | `claude-opus-5-6` | `gpt-6.3-astra` | `gemini-4-neon` | `grok-4.7-xhigh` | `openai/gpt-6.2-sol` | `deepseek-v4.1-flash:1214` | `gpt-6.2-sol` | `gemini-4-argon` | `xhigh` | 200 | pre-merge completeness gate — intended-vs-actual + declared-deferral resurface |
@@ -398,7 +398,7 @@ Cursor Cloud automation uses `composer-2.5` for metadata / API plumbing, and the
 | --- | --- |
 | `bkit-plan-generate` | Read design and / or audit reports + template + docs → write new plan draft. Design absent and audits present is valid. Neither present → the issue is the source: a change-shape issue's `Narrative`, `Success Criteria`, `Edge Cases`, matrix rows and tasks carry over verbatim (Contract `Acceptance Scenario` and `Scenario detail`). Audit contract: if input includes audit-scope directives, plan covers only those findings; the rest of each report is context only, not backlog. Workstream contract: if input includes `**Workstream:**` directive, plan covers only that workstream's `Scope` content unless stated otherwise; surface `**Requires:**` at top of plan. Process = one step per major template section in **dependency (authoring) order, not template document order** — derived sections (Breaking Changes, Supersession, Security, Docs, Rollback) follow Architecture rather than preceding it: Context → Acceptance Scenario → Derived Test Matrix → Open Questions → Pre-Flight → Alternatives → Data Schema → Reuse Inventory → Architecture (+ `decisions.jsonl`) → Breaking Changes → Supersession → Security → Docs → Rollback → Out of Scope → Suggested Scope Expansion → Agent Execution Runbook (groups of task blocks in build order, each group and task within the `bkit.workflows.plan.tasks` caps the workflow passes in Context; pick tests from matrix only; each row → exactly one task; every task has `DONE WHEN`; `READ` / `UPDATE` / `DELETE` only for symbols it opened; never writes its own `TEST EXCEPTION`, copies an input's word for word) → Verification. The workflow runs `bkit tests plan-check --existence=refuse` on the draft straight after; exit 1 re-invokes it once to fix only the lines the report names. Human-confirmation checkboxes stay unchecked at generate. Each section group lands in the draft before reading for the next group starts, so a turn-cap stop leaves finished groups on disk, not an all-`PENDING` stub. Every `Open Questions & Assumptions` question carries 2-3 concrete options, one lettered option per line (`A) {option} — {trade-off}`), a `Recommended` option and a `Default if unanswered`, written in plain English (design's answer carried forward where it has one); a bare question is not acceptable output. `Out of Scope` entries must be `Exempt` (genuinely-additive), else a runbook task. `Suggested Scope Expansion` holds candidates, not tasks; no tracker / ledger scan here — surface overlaps come from the orchestrator Fetch Context step via `bkit-plan-review-1`. |
 | `bkit-plan-review-1` | Read-only critique of the plan text — tightness + dependency-order lens; effort slot 1 (`xhigh`). Parallel with `-2` and `bkit-plan-scope-check`. Writes `CRITICAL` and `OPTIONAL` items in the shared list-item shape with `Confidence`, `Evidence`, optional `Location` and round-2 `Prior` (no derived status). Drift from source, design-coverage gaps and unjustified expansion → CRITICAL. Tasks declare `DEPENDS ON`, which `bkit tests plan-check` checks mechanically (a missing task, the task itself, a task in a later group); review-1 derives the graph regardless: what each task produces and consumes, read against runbook order (build order), because a declared field lists only the edges its author saw. A consumer before its producer, or a prerequisite no task produces and the repo lacks, is CRITICAL. Surfaces `Suggested Scope Expansion` candidates from the `related-*.md` context. A group that leaves a test failing which only a later group's task fixes is CRITICAL, because the build checks each group before the next. FAIL only for a task-order cycle no reorder resolves, or a plan that contradicts its source design — every other gap is CRITICAL → CONCERNS so `bkit-plan-update` repairs it. Marks each CRITICAL `(plan edit)` or `(design change)`; header `Redesign: true` when any is a design change, which sends a `FAIL` review straight to the Failure Path instead of an apply round and its one re-review. Reads the ledger search output (`related-knowledge.md`, `related-decisions.md`), never a whole ledger, and may search a ledger by key or word. |
-| `bkit-plan-review-2` | Same scope — regression-risk lens, reads the code; effort slot 2 (`xhigh`). Reads the ledger search output (`related-knowledge.md`), never a whole ledger, and may search a ledger by key or word. Writes `CRITICAL` and `OPTIONAL` items in the shared list-item shape with `Confidence`, `Evidence`, optional `Location` and round-2 `Prior` (no derived status). Traces each task's files, symbols, schemas and endpoints to their consumers. `TEST FIRST` / `DONE WHEN` check current code cannot pass, no task changing it → CRITICAL, cites the ruling `file:line`. A `TEST FIRST` test whose logic already passes on current code or an earlier task's code → CRITICAL, citing the code that satisfies it: new behaviour needs a new test, judged by reading the test, since no test runs at plan time. A planned test whose fake or fixture value differs from what the cited producing code (`file:line`) returns is CRITICAL, and so is a `TEST FIRST` test that only compares against a regenerated baseline (snapshot, coverage list, generated doc), which regenerating makes pass. FAIL only for a regression vector the source design itself requires and no plan edit mitigates — every other gap is CRITICAL → CONCERNS so `bkit-plan-update` repairs it. Marks each CRITICAL `(plan edit)` or `(design change)`; header `Redesign: true` when any is a design change, which sends a `FAIL` review straight to the Failure Path instead of an apply round and its one re-review. |
+| `bkit-plan-review-2` | Same scope — regression-risk lens, reads the code; effort slot 2 (`xhigh`). Reads the ledger search output (`related-knowledge.md`), never a whole ledger, and may search a ledger by key or word. Writes `CRITICAL` and `OPTIONAL` items in the shared list-item shape with `Confidence`, `Evidence`, optional `Location` and round-2 `Prior` (no derived status). Traces each task's files, symbols, schemas and endpoints to their consumers, and writes each finding as soon as it has it. `TEST FIRST` / `DONE WHEN` check current code cannot pass, no task changing it → CRITICAL, cites the ruling `file:line`. A `TEST FIRST` test whose logic already passes on current code or an earlier task's code → CRITICAL, citing the code that satisfies it: new behaviour needs a new test, judged by reading the test, since no test runs at plan time. A planned test whose fake or fixture value differs from what the cited producing code (`file:line`) returns is CRITICAL, and so is a `TEST FIRST` test that only compares against a regenerated baseline (snapshot, coverage list, generated doc), which regenerating makes pass. FAIL only for a regression vector the source design itself requires and no plan edit mitigates — every other gap is CRITICAL → CONCERNS so `bkit-plan-update` repairs it. Marks each CRITICAL `(plan edit)` or `(design change)`; header `Redesign: true` when any is a design change, which sends a `FAIL` review straight to the Failure Path instead of an apply round and its one re-review. |
 | `bkit-plan-scope-check` | Internal-completeness scope audit; one slot, parallel with both reviewers on the draft (`medium` effort, opus model — depth-sensitive lens). Writes `CRITICAL` and `OPTIONAL` items in the shared list-item shape with `Confidence`, `Evidence`, optional `Location` and round-2 `Prior` (no derived status). Owns the template checks: sections present; `Acceptance Scenario` / `Derived Test Matrix` missing or vague → CRITICAL; `Open Questions & Assumptions` question missing options, `Recommended` or `Default if unanswered` (one lettered option per line, `A) …`) → OPTIONAL (mirrors `bkit-design-review-2` on the design side). Open questions are written in plain English. Per-task `DONE WHEN` / `TEST FIRST`, the matrix rows' task mapping and each `DELETE`'s `Supersession Inventory` row are not this lens: `bkit tests plan-check` refuses each after every plan write. `Blocking` out-of-scope deferral → CRITICAL. Duplication guard is bidirectional: `Supersession Inventory` catches code the plan replaces but never deletes; `Reuse Inventory` catches capability the plan rebuilds instead of extending. Recorded search (exact commands, not a claim) is the evidence — empty `Search performed` = unsearched, not absence; untraced `[NEW]` → CRITICAL. FAIL only for a `Blocking` out-of-scope deferral no plan edit recovers — a broken template and every other gap is CRITICAL → CONCERNS so `bkit-plan-update` repairs it. Marks each CRITICAL `(plan edit)` or `(design change)`; header `Redesign: true` when any is a design change, which sends a `FAIL` review straight to the Failure Path instead of an apply round and its one re-review. |
 | `bkit-plan-update` | Reads `plan-review-open.md` when supplied, skips each `rejected` finding while recording its reason without expanding scope, removing intentional exclusions or triggering `Verdict: FAIL`, merges remaining review / scope critique notes into in-place plan edits + record log, and lists unsettled `CRITICAL` items under `Open Questions & Assumptions` for Gate 1. Invariant: every task's `**DONE WHEN:**` and `**TEST FIRST:**` fields survive critique-merge (may be tightened, `n/a` → named tests included; never removed / weakened). Writes review's `Suggested Scope Expansion` candidates into the plan section (advisory; never tasks). Open questions a finding adds or rewords carry options, one lettered option per line (`A) …`), `Recommended` and `Default if unanswered`, written in plain English; untouched regions stay verbatim. Human-confirmation checkboxes survive the merge as found — an unconditional invariant beside `DONE WHEN`, not a clause of the open-question rule. Adds each review's `OUT OF SCOPE` items to the plan's `Out of Scope` as `Exempt` rows. Mirrors to `docs/deferrals.jsonl` only the `Out of Scope` `Exempt` rows its update adds; `Suggested Scope Expansion` candidates are never appended — most were read from that ledger, so appending duplicates them. Writes a `docs/decisions.jsonl` row per decision its merge adds or changes, same `key` when changed, and keeps the plan's `**Ledger rows:**` line current for the `bkit tests plan-check --ledger-rows` check after each apply round. Given **Update** instead of **Create** (the re-review round, or the plan orchestrator after close), it skips the seed and edits that plan in place. An `## Owner answers` input is applied as CRITICAL items: the answered question leaves `Open Questions & Assumptions`, a settled assumption targeted by an answer is overridden, a `Decision: {key}` joins the `**Ledger rows:**` line, and overridden tasks and statements follow the answer. A `## Settled questions` input is also applied as CRITICAL items: each settled question leaves `Open Questions & Assumptions` as a plain assumption citing its `Step:`, `Evidence:` and override note. |
 
@@ -410,12 +410,12 @@ The task executor and gap remediator pass a supplied helper identity to the gene

<!-- prettier-ignore -->
 | Agent | Scope |
 | --- | --- |
 | `bkit-build-plan-convert` | Write the plan's `Agent Execution Runbook` as groups of task blocks when `bkit tests plan-check` finds none, from whatever input arrives in `build-input-{RUN}.md` (session prompt, issue text, plan as it arrived) and the plan file. Keeps every section outside the runbook; with no plan file it creates `Context`, `Narrative`, `Success Criteria` and `Out of Scope`, the last three copied word for word from the inputs when they carry them. Keeps every end state and test the inputs name, tightened and never weakened. Same scope: adds no work the issue or plan does not ask for, drops none. Group and task caps: the `bkit.workflows.plan.tasks` values the workflow passes in Context. The plan's `Derived Test Matrix` keeps a `Task` column beside `Test description`, `Type` and `Target file`, each cell naming the one runbook task that lands that row's test. Names only files it opened; a symbol it did not find → the file alone. A `NEW` `Reuse Inventory` row per `CREATE` file. Never writes `TEST EXCEPTION` of its own and never authors a `bkit:anchor` block; copies each `TEST EXCEPTION` an input writes word for word (a request the owner confirms at the build's Decision Pause). Where the plan and the issue disagree, the plan wins. Copies each Success Criteria line and `Decided (owner …)` line word for word, quoting one a newer comment replaced under `### Dropped`, because the supplied check refuses a plan that lost one. Runs the check command the orchestrator supplies, at most 3 times. No verdict header. |
-| `bkit-build-plan-current` | Judge whether changes landed since the plan's `bkit:anchor` `baseSha` on the `dev` the branch is based on (`CURRENT_AGAINST`, from build Step 5's `anchor-read --against-dev-base`) leave its tasks executable. Runs `bkit tasks currency --plan= --base={BASE_SHA} --against={CURRENT_AGAINST}` — the engine records each task's in-scope paths and symbols in the plan block and prints only the tasks whose path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, each with its matched paths, needles and diff hunks — and reads those hunks only, no whole-range diff, no path outside a matched set. Same output shape as `bkit-build-challenge-*`: header count + one append-only findings section. `Executable` tasks are not findings and are not logged; `Reword` / `Broken` are, and `Affected` = their count. PASS = no affected task; CONCERNS = any `Reword`; FAIL = any `Broken`. All three are advisory — build proceeds on every verdict and `@bkit-build-plan-tasks` reads the findings as its currency input. Judges the plan against the codebase — the design doc is not an input and a superseded design is not a finding. Commit distance and elapsed time never carry the verdict. Does not revise the plan: remediation is a `/bkit-plan` re-run, never `bkit-plan-update` from build. |
+| `bkit-build-plan-current` | Judge whether changes landed since the plan's `bkit:anchor` `baseSha` on the `dev` the branch is based on (`CURRENT_AGAINST`, from build Step 5's `anchor-read --against-dev-base`) leave its tasks executable. Runs `bkit tasks currency --plan= --base={BASE_SHA} --against={CURRENT_AGAINST}` — the engine records each task's in-scope paths and symbols in the plan block and prints only the tasks whose path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, each with its matched paths and needles, plus one diff per matched path under `files` — and reads those hunks only, no whole-range diff, no path outside a matched set. Same output shape as `bkit-build-challenge-*`: header count + one append-only findings section. `Executable` tasks are not findings and are not logged; `Reword` / `Broken` are, and `Affected` = their count. PASS = no affected task; CONCERNS = any `Reword`; FAIL = any `Broken`. All three are advisory — build proceeds on every verdict and `@bkit-build-plan-tasks` reads the findings as its currency input. Judges the plan against the codebase — the design doc is not an input and a superseded design is not a finding. Commit distance and elapsed time never carry the verdict. Does not revise the plan: remediation is a `/bkit-plan` re-run, never `bkit-plan-update` from build. |
 | `bkit-build-install-skills` | Identify and install relevant skills via `npx skills find`/`add`: quality-hurdle the source (official publisher, or 1000+ installs / 100+ stars), install one named skill per gap, report provenance. Maps every plan task group to the `.agents/skills/<skill>/SKILL.md` paths its tasks use (`## Skills by Group`), which the group's brief lists for the build agents to read. |
 | `bkit-build-plan-tests` | Write one task group's planned tests — every `TEST FIRST` test of the task blocks in the brief `bkit context brief --group --tests-only --file` writes, which leaves out the tests the group's red rows already proved. Each test fails on the behaviour its `fails on` text names, is lint-clean, and never names a test the task's `TEST EXCEPTION` names; no stub and no source code (`steps finish --step=build-plan-tests --plan` accepts the exact `tests/fixtures/` files an open task of the group names on a `CREATE` / `UPDATE` line and refuses a diff touching any other file, exit 15). Flat log `build-plan-tests-{GROUP}-log.md`: ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists; `bkit tests red` records the test `passed-accepted`), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tests left; the workflow re-runs the tests half once with a fresh brief. Re-invoked with a red report → rewrites only the tests it lists as `vacuous`, `missing`, `no-report` or `lint`. Never runs `bkit tests red` itself; the orchestrator runs it once per group after the step. Re-invoked with the tests verify named → restores each `test-loosened` one, and corrects each `test-wrong` one without loosening an expectation. |
-| `bkit-build-plan-tasks` | Execute one task group — the task blocks in the brief `bkit context brief --next` writes; earlier tasks in the brief are context only; the brief's `Deviations` section, when present, is the owner's run instruction, applied to the tasks it names. An existing log is kept and its `Verdict` reset to `PENDING`. Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tasks neither `DONE` nor `BLOCKED` → stop after the current task's log line; the workflow re-runs the group once with a fresh brief, not as a failed attempt. The group's `TEST FIRST` tests are already on disk, written by `bkit-build-plan-tests` and recorded red by the engine before this step: makes them pass and never edits, renames, moves or deletes a planned test or a `TEST EXCEPTION` field (`steps finish` refuses the step when a planned test case differs from its baseline, exit 11); the engine assigns a refused rewrite to a takeover task, whether its owner is done or open; a test recorded `passed-accepted` → `DONE — TASK {N}: already landed` when `DONE WHEN` already holds with no task code written; never undoes code to force a red (`.bkit/workflows.md` § Test-first). Honours the brief's `Reuse Inventory` rows and `Architecture` entries at the only point the decision can still be quietly discarded — `EXTEND` row modifies named artifact, never a parallel file; rows or entries the brief left out (8 KB work cap) → reads the plan section it names; reusable artifact found mid-build folds in, never forks; reads each task's `DONE WHEN` field as the completion criterion to satisfy; modify source; write stub artifact first then incremental `Task Log` entries — one `DONE — TASK {N}:` or `BLOCKED — TASK {N}:` line per task at line start, which the next brief reads to skip finished tasks. Reads `build-plan-current.md` when present: findings are fact, plan is intent — `Reword` tasks build at the paths the report names as current, `Broken` tasks whose work already landed log `DONE — TASK {N}: already landed`, the rest build the intent against current code. Never edits the plan file; tasks absent from the findings follow plan wording verbatim. Does not tick plan checkboxes (verify owns that). Does not write `docs/deferrals.jsonl` — a blocked task is a `BLOCKED` log line for verify to catch, not a deferral. |
+| `bkit-build-plan-tasks` | Execute one task group — the task blocks in the brief `bkit context brief --next` writes; earlier tasks in the brief are context only; the brief's `Deviations` section, when present, is the owner's run instruction, applied to the tasks it names. An existing log is kept and its `Verdict` reset to `PENDING`. Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tasks neither `DONE` nor `BLOCKED` → stop after the current task's log line; the workflow re-runs the group once with a fresh brief, not as a failed attempt. The group's `TEST FIRST` tests are already on disk, written by `bkit-build-plan-tests` and recorded red by the engine before this step: makes them pass and never edits, renames, moves or deletes a planned test or a `TEST EXCEPTION` field (`steps finish` refuses the step when a planned test case differs from its baseline, exit 11); the engine assigns a refused rewrite to a takeover task, whether its owner is done or open; a test recorded `passed-accepted` → `DONE — TASK {N}: already landed` when `DONE WHEN` already holds with no task code written; never undoes code to force a red (`.bkit/workflows.md` § Test-first). Honours the brief's `Reuse Inventory` rows and `Architecture` entries at the only point the decision can still be quietly discarded — `EXTEND` row modifies named artifact, never a parallel file; rows or entries the brief left out (8 KB work cap) → reads the plan section it names; reusable artifact found mid-build folds in, never forks; reads each task's `DONE WHEN` field as the completion criterion to satisfy; modify source; write stub artifact first then incremental `Task Log` entries — one `DONE — TASK {N}:` or `BLOCKED — TASK {N}:` line per task at line start, which the next brief reads to skip finished tasks. Reads `build-plan-current.md` when present: findings are fact, plan is intent — `Reword` tasks build at the paths the report names as current, `Broken` tasks whose work already landed log `DONE — TASK {N}: already landed`, the rest build the intent against current code. Never edits the plan file; tasks absent from the findings follow plan wording verbatim. Does not tick plan checkboxes (verify owns that). Does not write `docs/deferrals.jsonl` — a blocked task is a `BLOCKED` log line for verify to catch, not a deferral. Runs only its `TEST FIRST` files and other changed test files, lint and types, never `bkit tests changed` or a gate; logs `RUN — {command}` before each run and hands nothing back while a run is alive. |
 | `bkit-build-plan-verify` | Verify implementation vs plan; writes Plan Verification log. `Group` mode judges one group's briefs against the group diff (changes since the group's start commit); `Holistic` mode runs after the last group, and again after later groups, across every group, plus integration; it runs no tests (the workflow's holistic gate does) and logs each integration gap as an `INTEGRATION:` gap line ending `— Fixable: true`, or `— Fixable: false` only when closing it needs a choice the plan does not make. Production and first reviews stay full with unchanged model, effort and turn pins; disabled candidate observations stay observational under `## Review Coverage` (fresh checks vs retained evidence bound to its actual source report, source revision and applicability reason, plus unchanged affected contracts and docs), cannot tick tasks or complete production verification, and persist any uncertain expansion as a pending full review that resumes full within the existing attempt allowance and Decision Pause contract until a matching completed full report clears it. Ticks are the engine's: the header's `Tasks` line names the task numbers the codebase satisfies and `bkit tasks tick --green=` writes the `[x]`; the prompt edits no plan and never ticks a box. `bkit tests green` prints `verdict` and a `fixable` per gap, so the prompt holds no kind→`Fixable` table and no verdict mapping. Its reads decide only a `null` gap: `delete-still-referenced` → each hit read, a different thing with the same name → no gap, else `Fixable: true`; each `Updated tests` entry → the test's diff since its `base` read: only added expectations → no gap, a removed or loosened expectation → a `Fixable: false` gap; a `not-green` gap whose code meets the task but whose test looks in the wrong place → `test-wrong`, named on the `Loosened` line for the tests step, and `Fixable: false` when an earlier verify of the group logged it; `Unproven` tests → `Notes`, no gap, because they are answered once at the build's end. Each gap is appended as the report's `logLine` with the decided `Fixable` in place of `null`; every other gap keeps its printed `fixable`; header `Failures` = unresolved gap count and `Fixable` = `true` when any is (build → fixable-only remediate, then Decision Pause); a test a task's `TEST EXCEPTION` field names is no gap; an adversarial-only spelling that needs a deliberate guard circumvention → `Notes`, no gap, unless `DONE WHEN` or `TEST FIRST` explicitly names it (an explicitly named requirement stays a gap when unmet); `Already landed` tests → `Notes` — a `BLOCKED` log line or a deferral row never discharges a task, so unfinished work routes to `@bkit-build-plan-gaps-remediate` in-loop instead of surfacing at ship. Missing `DONE WHEN` on any task → FAIL (template structure broken; remediation cannot recover). |
-| `bkit-build-plan-gaps-remediate` | Fix specific gaps from the group's latest verify log + group gate log failures, or, with Context `Mode: Holistic`, the holistic verify report's gap lines (reading the plan task blocks they name) + holistic gate log failures (the tests of the groups so far); a Context `Group gate` or `Holistic gate` command is re-run after each fix until exit 0 — each newly exposed failure is a gap of the same round, other tests built on the same failing assumption are swept first — and logged `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0`, which `PASS` needs; reads the group's briefs for its task blocks; applies the retry rule (name why earlier attempts failed, try a different approach, log `BLOCKED —` when the plan or problem is wrong) to gaps of Context `Repeat tests` or previously attempted gaps, and targeted fixes to first-attempt gaps. Context `Scope: fixable only` → `— Fixable: false` gaps out of scope. `test-loosened` and `test-wrong` gaps are skipped, because the tests step fixes them. Header `Fixed` = `DONE — Gap` lines this attempt (0 → build Decision Pause). A supplied decision record → the owner's `Decision:` words steer the round. Never records a red by undoing or swapping out code, or rewrites a planned test case (`steps finish` exit 11 names the case); other tests in the same file are its to change; a refusal assigns the rewrite to a takeover task and its engine problem tells the agent to restore the recorded lines; never touches a `TEST EXCEPTION` field (`.bkit/workflows.md` § Test-first). |
+| `bkit-build-plan-gaps-remediate` | Fix specific gaps from the group's latest verify log + group gate log failures, or, with Context `Mode: Holistic`, the holistic verify report's gap lines (reading the plan task blocks they name) + holistic gate log failures (the tests of the groups so far); a Context `Group gate` or `Holistic gate` command is re-run after each fix until exit 0 — each newly exposed failure is a gap of the same round, other tests built on the same failing assumption are swept first — and logged `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0`, which `PASS` needs; reads the group's briefs for its task blocks; applies the retry rule (name why earlier attempts failed, try a different approach, log `BLOCKED —` when the plan or problem is wrong) to gaps of Context `Repeat tests` or previously attempted gaps, and targeted fixes to first-attempt gaps. Context `Scope: fixable only` → `— Fixable: false` gaps out of scope. `test-loosened` and `test-wrong` gaps are skipped, because the tests step fixes them. Header `Fixed` = `DONE — Gap` lines this attempt (0 → build Decision Pause). A supplied decision record → the owner's `Decision:` words steer the round. Never records a red by undoing or swapping out code, or rewrites a planned test case (`steps finish` exit 11 names the case); other tests in the same file are its to change; a refusal assigns the rewrite to a takeover task and its engine problem tells the agent to restore the recorded lines; never touches a `TEST EXCEPTION` field (`.bkit/workflows.md` § Test-first). Logs `RUN — {command}` before each generate, changed-test and gate run, and again after exit 81. |
 | `bkit-build-challenge-1` | Adversarial review of the run's diff — bug-hunting lens; effort slot 1 (`xhigh`). Parallel with `-2`. Writes each finding as one task block — `Severity`, `Class` (`mechanical\|architectural`), `Fixable`, `Location`, `Goal` (`in` or `out`, judged against the plan's `Context`, `Narrative`, `Success Criteria` and `Out of Scope`), `Confidence` (`proven\|likely\|possible`), `Evidence`, round-2 `Prior`, `DONE WHEN`, `TEST FIRST` within the per-task `bkit.workflows.plan.tasks` caps the workflow passes in Context (never a status) — that `bkit challenge merge` appends to the plan as a new last group. Reads each `TEST FIRST` test's logic against the code the diff leaves: it must fail there, or `tests red` refuses it as `passed` and the fix task blocks; a finding an existing plan task or test already covers gets no block. Never references sibling output (circular reasoning guard). |
 | `bkit-build-challenge-2` | Same as `-1` — security lens (`Goal` adds `unnamed-attacker`; `Evidence` names location only, never an exploit payload); effort slot 2 (`xhigh` on Claude / opus — depth-sensitive; Grok on Cursor — first-party depth, same native pool as `-1`). |
 | `bkit-build-test-proof` | Single-pass independent reviewer of Step 15's sealed untrusted evidence packet (`build-unproven-evidence-{RUN}.md`) for unproven planned tests. Has no `Bash` tool; judges each test's pre-fix replay failure or historical diff against the plan's `fails on` clause and emits `REPLAY_PROVEN`, `HISTORY_EQUIVALENT`, or `OWNER_REQUIRED` bound to the packet's `evidenceHash`. `bkit tests replay --apply` verifies every verdict against receipts and live hashes fail-closed. |
@@ -429,8 +429,8 @@ The task executor and gap remediator pass a supplied helper identity to the gene
 | --- | --- |
 | `bkit-debug-failure-reproduce` | Bug report, no failing test → co-located tests failing on the reported symptoms, lowest tier reaching it; no implementation changes. Max 3 rewrites / 3 paths; not reproduced → test changes removed, `Reproduced: NO`. `Mode: SOAK` → tests repeat the scenario until they fail reliably. Wired into `/bkit-debug` § Failure Reproduce on `[repro]` + first-attempt PASS; `YES` → Run Tests records the red, or passes with no fix → Summary (`CONCERNS`: `Reproduced: YES` with no remediate / soak log); `NO` → Summary. |
 | `bkit-debug-failure-diagnose` | Investigate test / CI failure → diagnosis log; no fixes. Separates first attempts from retries (`Repeat tests` or prior diagnosis logs): on retries, `Prior Attempts Reviewed` names why earlier attempts failed, avoids repeating them, and writes `BLOCKED — {reason}` in `Recommended Remediation` (`Verdict: FAIL`) when the plan or problem is wrong. Lists active `docs/knowledge.jsonl` winners via `bkit ledgers query --ledger=knowledge --status=ACTIVE --brief`, matches candidate rows from `summary`, opens matching entries in full with `--key=<key>` → cites confirmed matches in `Prior Knowledge` → uses them to seed hypotheses. Also lists `docs/decisions.jsonl` matches as pointers; a departure names its evidence. Output ends with `Causes Checked`, one append-only `Cause {N}` block per cause (`Check`, `Evidence`, `Result`); refuted and inconclusive checks remain. A supplied decision record → the owner's `Decision:` words steer the diagnosis. |
-| `bkit-debug-failure-remediate` | Apply diagnosis fix; lint / typecheck / test gate; may append `failures.jsonl`/`knowledge.jsonl`/`decisions.jsonl` (decision rows carry `--step`/`--goal`). |
-| `bkit-debug-failure-soak` | One accumulating context across iterations (reads its prior `debug-failure-soak-*-log.md`); applies the single next instrument-or-fix step against the failing boundary; refuses to theorise; adds `[DEBUG-OBSERVE]` scaffolding and strips every marker before declaring a fix (no-leak). Wired into `/bkit-debug` § Failure Remediate Soak (`DEBUG_MODE` = SOAK); the orchestrator re-runs the tests and loops it within `SOAK_ATTEMPT` (`debug.soak.maxAttempts`, counted within the active run). Flat append-only `DONE`/`BLOCKED` log. |
+| `bkit-debug-failure-remediate` | Apply diagnosis fix; lint / typecheck / test gate; may append `failures.jsonl`/`knowledge.jsonl`/`decisions.jsonl` (decision rows carry `--step`/`--goal`). Logs `RUN — {command}` before each changed-test run. |
+| `bkit-debug-failure-soak` | One accumulating context across iterations (reads its prior `debug-failure-soak-*-log.md`); applies the single next instrument-or-fix step against the failing boundary; refuses to theorise; adds `[DEBUG-OBSERVE]` scaffolding and strips every marker before declaring a fix (no-leak). Wired into `/bkit-debug` § Failure Remediate Soak (`DEBUG_MODE` = SOAK); the orchestrator re-runs the tests and loops it within `SOAK_ATTEMPT` (`debug.soak.maxAttempts`, counted within the active run). Flat append-only `DONE`/`BLOCKED` log, with a `RUN — {command}` line before each changed-test run. |
 | `bkit-debug-abort-handover` | Read all prior diagnose / remediate / verify logs → handover doc + `failures.jsonl` / `deferrals.jsonl` append. Called from build / debug / ship Failure Paths and owner-Stop paths. |
 
 ## Ship Phase
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 94ce2d633..a4c3a5852 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -94,7 +94,7 @@ network.enabled = true
 | --- | --- |
 | Install layout | the whole host is a workspace plugin at `.agents/plugins/bkit/` (`plugin.json` + `skills/` + `agents/` + `hooks.json` + `hooks/`) — Antigravity's own packaging surface, activated per project. `.agents/` root stays the dedicated Codex install. Optional `"$schema"` in `plugin.json` and `"statusMessage"` on hook entries in `hooks.json` are ignored by Antigravity and kept harmlessly. |
 | Workflows = skills at `.agents/plugins/bkit/skills/bkit-<workflow>/SKILL.md` | Antigravity auto-discovers a workspace plugin's `skills/`, and each plugin skill appends `(Antigravity)` to its description. Codex's workflow skills stay at `.agents/skills/bkit-*/` with `(Codex)` descriptions and a top-of-file redirect banner pointing Antigravity sessions to `.agents/plugins/bkit/skills/`; with both hosts installed Antigravity's selector lists both sets (accepted; `antigravity-codex-skill-overlap` advisory names which to pick). `/<skill>` in an interactive CLI chat loads only the first 24,000 bytes of the skill body and ends it with `<truncated {n} bytes>`. `agy -p` and the App load no body: the agent opens the file itself, and each read returns at most 46,080 bytes and names the `ByteOffset` to continue from (CLI 1.6.4, App 2.43.1). A rendered skill over 24,000 bytes therefore opens with a **Whole prompt:** line that tells the agent to read the whole file before anything else. |
-| Prompt files + native `invoke_subagent` / `swarm` | prompts at `.agents/plugins/bkit/agents/*.md` — frontmatter `name`/`description`, model pin from § Models `Google` column (defaulting every role to `gemini-4-neon`, with `gemini-4-carbon` and `gemini-4-hydrogen` available via `google` overrides), `effort` from § Effort `Antigravity` column (clamped to each model's top rung), `tools:` respelled to Antigravity tool names. In a custom agent's frontmatter, Antigravity accepts `model:` only as `inherit\|flash_lite\|flash\|pro` or left out, and its loader skips a file with any other value, exact model IDs included (CLI 1.6.4, App 2.43.1). It defaults to read-only when `tools:` is omitted, and `Model: "pro"` resolves to `gemini-4-hydrogen-tiered-xhigh` (a downgrade from Carbon and Neon). bkit keeps the exact pins, because workflow skills read `.agents/plugins/bkit/agents/*.md` by path and take `model:` and `effort:` from them. An empty `agy agents` list and an `Invalid model tier` error from `agy plugin validate` for every bkit agent file are therefore expected. Workflow skills use one effective-pin delegation rule across fresh dispatches, retries and re-asks: resolve `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md` with any explicit dispatch pin taking precedence; spawn privately via `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`) only when the session matches both model and effort; otherwise spawn via the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`, repeating `<model>-<effort>` in the brief, then `kill` once reported), and if `swarm` is unavailable report which `<model>-<effort>` could not be started and leave the role pending instead of silently falling back. Each spawned subagent reads and follows its `.agents/plugins/bkit/agents/<name>.md` prompt file in a fresh conversation with no parent history, its own `conversationId`, and the active IDE or App 2.0 tool set plus MCP servers. An `invoke_subagent` child runs every bkit hook. A `swarm` worker runs none: on App 2.41.3 it gets no `SessionStart` advisory and no `PreToolUse` guard, so its `git push --force` and `cat .env` run, and only Antigravity's own Permission Grants (`globalPermissionGrants.ask` / `deny`) stop it; their `ask` reaches the coordinator chat. A `swarm` worker has no `invoke_subagent` either: it adds a helper for its own piece with `swarm` `action: "add"`, the helper reports back to that worker, and the worker may `kill` only helpers it added (coordinator guide bundled with CLI 1.6.3). `run_command` starts every call in a fresh shell (no persistent `cd`), so workflow skills rewrite the persistent-cwd note and instruct worktree commands to prefix `cd "{WORKTREE_PATH}" && ...`. |
+| Prompt files + native `invoke_subagent` / `swarm` | prompts at `.agents/plugins/bkit/agents/*.md` — frontmatter `name`/`description`, model pin from § Models `Google` column (defaulting every role to `gemini-4-neon`, with `gemini-4-carbon` and `gemini-4-hydrogen` available via `google` overrides), `effort` from § Effort `Antigravity` column (clamped to each model's top rung), `tools:` respelled to Antigravity tool names. In a custom agent's frontmatter, Antigravity accepts `model:` only as `inherit\|flash_lite\|flash\|pro` or left out, and its loader skips a file with any other value, exact model IDs included (CLI 1.6.4, App 2.43.1). It defaults to read-only when `tools:` is omitted, and `Model: "pro"` resolves to `gemini-4-hydrogen-tiered-xhigh` (a downgrade from Carbon and Neon). bkit keeps the exact pins, because workflow skills read `.agents/plugins/bkit/agents/*.md` by path and take `model:` and `effort:` from them. An empty `agy agents` list and an `Invalid model tier` error from `agy plugin validate` for every bkit agent file are therefore expected. Workflow skills use one effective-pin delegation rule across fresh dispatches, retries and re-asks: resolve `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md` with any explicit dispatch pin taking precedence; spawn privately via `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`) only when the session matches both model and effort; otherwise spawn via the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`, repeating `<model>-<effort>` in the brief, then `kill` once reported), and if `swarm` is unavailable report which `<model>-<effort>` could not be started and leave the role pending instead of silently falling back. Before a `swarm` start they check `swarm` `action: "models"` for `<model>-<effort>`, and start the helper when the list cannot be read. A missing `gemini-4-neon` runs on `gemini-4-carbon` at most at `high`, recorded with `bkit status row --type=model-fallback`; when Carbon is missing too, or any other model is missing, the role stays pending and the IDs are reported. A replacement for a killed helper gets a new `name`. Each spawned subagent reads and follows its `.agents/plugins/bkit/agents/<name>.md` prompt file in a fresh conversation with no parent history, its own `conversationId`, and the active IDE or App 2.0 tool set plus MCP servers. An `invoke_subagent` child runs every bkit hook. A `swarm` worker runs none: on App 2.41.3 it gets no `SessionStart` advisory and no `PreToolUse` guard, so its `git push --force` and `cat .env` run, and only Antigravity's own Permission Grants (`globalPermissionGrants.ask` / `deny`) stop it; their `ask` reaches the coordinator chat. A `swarm` worker has no `invoke_subagent` either: it adds a helper for its own piece with `swarm` `action: "add"`, the helper reports back to that worker, and the worker may `kill` only helpers it added (coordinator guide bundled with CLI 1.6.3). `run_command` starts every call in a fresh shell (no persistent `cd`), so workflow skills rewrite the persistent-cwd note and instruct worktree commands to prefix `cd "{WORKTREE_PATH}" && ...`. |
 | Session + context telemetry | Antigravity 2.0 exports `ANTIGRAVITY_CONVERSATION_ID` and `ANTIGRAVITY_APP_DATA_DIR` (fallback `~/.gemini/antigravity`) to `run_command` subprocesses. `bkit workflows start` records the conversation's `antigravity` `session` fingerprint in `status.jsonl`, and `bkit workflows close` reads `PLANNER_RESPONSE` entries (`input_tokens + cache_read_tokens`, `created_at` in the run window) from `<appDataDir>/brain/<conversationId>/.system_generated/logs/transcript.jsonl` (plus any Antigravity conversation named in the run's `session` rows) into `outcome.context` (`host: "antigravity"`, `byAgent.orchestrator`). Subagent conversations linked to a chat by its spawner field in the `.db` roll up under that chat and are recorded per agent type in `byAgent`; a conversation known only by its transcript has no spawner link, stays its own entry and is not rolled up. |
 
 > **Antigravity tool names differ from Claude's (and across IDE/CLI vs App 2.0).** Prompt frontmatter (`applyAntigravityPrompt` / `antigravityToolsBlock` in `.bkit/core/engine/render/hosts.ts`) maps `Read`→`view_file`, `Write`→`write_to_file`, `Edit`→`replace_file_content`, `Bash`→`run_command`, `Grep`→`grep_search`, `Glob`→`list_dir`, `WebSearch`→`search_web`, `WebFetch`→`read_url`, and keeps `mcp__<server>__<tool>` unchanged. Antigravity App 2.0 names file tools `read_file` (`Path`, `StartLine`, `EndLine`, `ByteOffset`), `write_file` (`Path`) and `edit_file` (`Path`), while Antigravity IDE/CLI uses `view_file` (`AbsolutePath`), `write_to_file` (`TargetFile`), `replace_file_content` (`TargetFile`) and `multi_replace_file_content` (`TargetFile`); both use `run_command` (`CommandLine`).
diff --git a/.bkit/templates.md b/.bkit/templates.md
index 1e23dbd4e..a7342f016 100644
--- a/.bkit/templates.md
+++ b/.bkit/templates.md
@@ -209,7 +209,7 @@ pnpm add -D prettier@^3.5.3 slop-scan@^0.3.0 lint-staged@^17.0.0 husky@^9.1.7
 - `bkit:lint:file` lints one test file with the static gate's rules, and exits 0 when clean. bkit appends the path. `bkit tests red` runs it on each planned test file before running the file, and records a `lint` gap for the file's tests while it fails. It is not seeded, and `lint-file-script-missing` fires once `bkit:test:file` is declared without it.
   - ESLint: `"bkit:lint:file": "eslint --max-warnings=0"`.
   - Ruff: `"bkit:lint:file": "ruff check"`.
-- `bkit:gate:changed` checks only the files an agent step changed: the tests that import them, the tests that name their paths, and static checks on them; exit 0 when clean. `bkit tests changed` appends the repo-relative paths and never calls it with none. It is not seeded, and `gate-changed-script-missing` fires until it is declared; undeclared, agents run the whole `bkit:gate:static` / `bkit:gate:static-unit` instead.
+- `bkit:gate:changed` checks only the files an agent step changed: the tests that import them, the tests that name their paths, and static checks on them; exit 0 when clean. `bkit tests changed` appends the repo-relative paths and never calls it with none. It is not seeded, and `gate-changed-script-missing` fires until it is declared; undeclared, the fixing helpers run the whole `bkit:gate:static-unit` instead, and no helper runs `bkit:gate:static`.
   - Copy `.bkit/templates/scripts/ci/bkit-gate-changed.mjs` as a starting point. Its comments document five patterns for monorepos and multi-runner stacks: select by usage rather than whole packages (widen on `package.json` / `tsconfig*.json` or runner `setupFiles` / `globalTeardown` changes), classify non-package paths explicitly instead of falling back to every test, batch by runner and package with `--maxWorkers="$BKIT_TEST_WORKERS"` (sharing one runner-command builder with `bkit:test:file` and writing JUnit XML into `$BKIT_TEST_REPORT_DIR`), run every stage before failing, and scope integration / database tests to selected files.
 - `bkit:test:rules` runs the quick tests that check the repo's own rules, such as a ban on a hard-coded test time limit. Chained last in `bkit:gate:static`, it fails a push in seconds instead of after the unit tier. It is optional and not seeded.
   - Add it when the unit tier takes minutes and holds such tests.
diff --git a/.bkit/version b/.bkit/version
index 5c30930d2..591dd1d8b 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,20 +12,20 @@
     ".bkit/.env.example": "c6a902cd11499b0ddf1120d8e7763889dda91a29836b59616ad4fa6e0cf09e38",
     ".opencode/opencode.json": "2410e8470f7ee77be151c4b7c38394363a0f18abbf892b6abe8a7adb9bb34458",
     ".claude/commands/bkit-auto.md": "ccce70c076a053a391f0ca897e1e8f525cbbbed8f16eb66afec331e40fc367e3",
-    ".claude/commands/bkit-build.md": "2c0c2f87d98149c6b1c536ddf7296cafd7002ec161281debfb7569d4741f16c2",
-    ".claude/commands/bkit-debug.md": "5ab4d3c96353af908be8ba412222a7c3e0066d53a091ac347673f06b6860c5d5",
-    ".claude/commands/bkit-design.md": "cf5826c9cac7572ce169d1914858aafd29346c98476bc774ee1890c3bd312bc1",
-    ".claude/commands/bkit-plan.md": "557bcee04383f5f7b8c48b7a19fcd691c3fbb5a4910a47a42f862e2133a83b4f",
+    ".claude/commands/bkit-build.md": "137acd8f2c71cbd207aeed0d606024eb01ad9b202a6caf15963734f3ebd7067f",
+    ".claude/commands/bkit-debug.md": "76966f4d73f2d884af80d9c20b1a5d0e7519006eec5bc09eb15537cc6aa03963",
+    ".claude/commands/bkit-design.md": "e119a7145cc43c9e679bc5f576c41ca79af66baf551658a7fc7804df30be90cf",
+    ".claude/commands/bkit-plan.md": "6542d6ddef22ae669626e3c7acc2a86d05653dbbe6ecf57637f386ee5c4496b4",
     ".claude/commands/bkit-ship.md": "99a27170c785fa794274f62b60e249cd6dc5df89a42eb481f0d9e8584a756973",
     ".claude/agents/bkit-build-challenge-1.md": "5b7aa8148cf730c258bfd964aa6490a287999f7c4a567c60fdbfd745fffc8efe",
     ".claude/agents/bkit-build-challenge-2.md": "3e536c3ccd239d6a7b445eb222f863a6c341240001c9f9532e43d5f066d15bef",
     ".claude/agents/bkit-build-install-skills.md": "c1b42440efb961be87b118c4ecc8a15e86140bac52e343bd3cbdc49d2c32ef74",
-    ".claude/agents/bkit-build-plan-gaps-remediate.md": "df2c5cda2c789465a882b386fd112b95cd03b7eb9f872cb9898dde1da5451a4f",
+    ".claude/agents/bkit-build-plan-gaps-remediate.md": "75323898ac14cad85881d51def75f4c2b0ff92011242ea84db10825b1db5db40",
     ".claude/agents/bkit-build-plan-verify.md": "d297dceae633be28ca9dd74e4964e084ff0d62a1d5ea7b12c886c810af97181d",
     ".claude/agents/bkit-debug-abort-handover.md": "7bc7f9554dae466f961633ae9e76d7e5269eb35b026f9e3e921b63ff2c437bce",
     ".claude/agents/bkit-debug-failure-diagnose.md": "ff05b6037416f78d913741bad4627d4c68a6d350ab5cd517433ae95b96aced4e",
-    ".claude/agents/bkit-debug-failure-remediate.md": "f62c0720ebd9abdba73d4630f1b47be70c7636c8acf11fa97d35693ed8e648d0",
-    ".claude/agents/bkit-debug-failure-soak.md": "18f3e549bf43b2ac22edd818cf1763cfc94997fd2f85dcafca45331d34cf51c8",
+    ".claude/agents/bkit-debug-failure-remediate.md": "460edd5e17fde0cf811fc7ee8510dd19e4101a94c9fd714699f6341eb5edfe3a",
+    ".claude/agents/bkit-debug-failure-soak.md": "bdd5ab6ecb88ede4e81515711186a1261b02efafd866191a5aa6defae470a9e0",
     ".claude/agents/bkit-design-brainstorm-ideate-1.md": "2fbfa458b334932ba2254e32b2fb35565af87eedc9be0738349f6381cae72460",
     ".claude/agents/bkit-design-brainstorm-ideate-2.md": "de2239c3304e266baa2f53f102052b94230a79acf9c93dc73b9302f3f98f4861",
     ".claude/agents/bkit-design-brainstorm-ideate-3.md": "68d5c3a3e3cbe3fbda8889631bf2dc1b41cd42a0128f1f741af6cc7726be551c",
@@ -36,7 +36,7 @@
     ".claude/agents/bkit-design-update.md": "dee53364e76d94ef80a78a118bb4422d0440a6fda4aa4e8545b9870f78348fa0",
     ".claude/agents/bkit-plan-generate.md": "0682be9ccc4befae9050553a5895e4f7eae6a694ebd6ef9f8c001f2681f892d9",
     ".claude/agents/bkit-plan-review-1.md": "3447a1f417625cc12955ecd23cc3556c81d152a3256699e6132ca221f4fc0f94",
-    ".claude/agents/bkit-plan-review-2.md": "06988c00d74000a1bb207cdd34485b0fac72b9f0664d4fa310ecb674132a8257",
+    ".claude/agents/bkit-plan-review-2.md": "4c83d2a1725554c02a90d1665828a8eb70b491b985d773a616f9578d9ab9925f",
     ".claude/agents/bkit-plan-update.md": "e13d6fadda71bb307a86bb26f850cb21104050258b19ae38386c2e58a78c3d71",
     ".claude/agents/bkit-ship-conflict-resolve.md": "82f6f4fd9425ba791267562c2f9ee55d5e2da7bdd49e457943250d64075a373d",
     ".claude/agents/bkit-ship-deferred-sweep.md": "f536597e6748cdcf311132fbf9d1a5f58547540547155b9f2aa4d1902bb2d18b",
@@ -44,20 +44,20 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "fe03b235b10f00509e019ef48f9d1fdf16c6d330e3f68266e20ac6caafa8b92d",
     ".claude/agents/bkit-utility-update-documentation.md": "504d4981a2aa36e2da5028045cf67cd33ca12c06a7209cdfea1ae408fa25c24e",
     ".cursor/commands/bkit-auto.md": "bf86464aa4587805083ea9f25dca44baef129330e3047ee82b247f527668c6a4",
-    ".cursor/commands/bkit-build.md": "48184d64a0a156d6ef31256d93d83b2dec7e31348127858867ca60e9a2da4d73",
-    ".cursor/commands/bkit-debug.md": "2b5dfcc32b49b7308a28943dd2f4099ea5d657ae0b4f574f9ee1f6946c0a2ea2",
-    ".cursor/commands/bkit-design.md": "d0031d571917f77cd0b697b99afa8f586d3a1ac4bebd61936f8f2ae607832ff0",
-    ".cursor/commands/bkit-plan.md": "668c9b229f986865bdd12bf0dc80349763737c2d14dd538d16643ff5bef9fdf3",
+    ".cursor/commands/bkit-build.md": "ca14e01b8c30f1540f416798aa54c7859e71475c3eeb60e3ead7acba09a20e67",
+    ".cursor/commands/bkit-debug.md": "431ee975119aaab262f4677cd66fbe26ea05ef38e345eb94b76997cde425614d",
+    ".cursor/commands/bkit-design.md": "3498c4c7be695cb55401a8fd1f487c1782d00759f256302e25d31d068d7c1a3d",
+    ".cursor/commands/bkit-plan.md": "b9075431bb1e0577b822bc0723a535f3df6277e18c83928fd53fc5812026f170",
     ".cursor/commands/bkit-ship.md": "0b5576c461708767de28e60eeb05ff2a3c1fbf44cec1e2cd95b3efcd930bb46a",
     ".cursor/agents/bkit-build-challenge-1.md": "00717b14771683ab32d44cbba11772d78fcbd5ca3a3d916be97a9c4686339fa5",
     ".cursor/agents/bkit-build-challenge-2.md": "af16d94a7c04396b73513affb7942234b68b578c9a67d68083ad6078fc7f04e3",
     ".cursor/agents/bkit-build-install-skills.md": "593b29a9b385763ccc35869ae75b881777455218bd131e74009d6a87649b6c00",
-    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "b08722eafa3a7c622fc2f2178a0d6508c168acc06fa840e0266743b6556e379d",
+    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "69b13a43bb784ad689ec93eb8417b5fe120c7254f996658555c0cd5a3c3d8591",
     ".cursor/agents/bkit-build-plan-verify.md": "9507a3c7aa28b0a97daec14d3d135da2fd542e169bc4f79a92e6e8b28bc72239",
     ".cursor/agents/bkit-debug-abort-handover.md": "a3298314f956a405743b4eee6f79865be654d37097df942ff681ced8feb9120e",
     ".cursor/agents/bkit-debug-failure-diagnose.md": "f9e0044747878013ff08e385febbbce4b121c02f1064bb4a0786811e5ce4bd54",
-    ".cursor/agents/bkit-debug-failure-remediate.md": "c0ab480329adb3555b9e2981a1256ee2c8e91135714af0d2eea1550c9dae86f4",
-    ".cursor/agents/bkit-debug-failure-soak.md": "5e7bf88bc8a7217ff0b2a06e1e46b33a8ecc488f67ce02657cc4abba378266d8",
+    ".cursor/agents/bkit-debug-failure-remediate.md": "19c1f3b201fde469e88fee84d034eeacb8b2197b417f83cd4bff3e4c510ab2b3",
+    ".cursor/agents/bkit-debug-failure-soak.md": "6e759e51d61002d99e9192ccd5a2a6402407bcc3915275f59995f3d8a1dbcdfd",
     ".cursor/agents/bkit-design-brainstorm-ideate-1.md": "3c385e260f9f9f794d07615c07f2eae5a5c444e4330845bcaea6a29806e0555a",
     ".cursor/agents/bkit-design-brainstorm-ideate-2.md": "6cd57e2e6b2db473adfd98973965bbf8e2f1554e1b17820fb617a762feec0a7d",
     ".cursor/agents/bkit-design-brainstorm-ideate-3.md": "3f4170ae7f6201e04c1ad6ad2cc237df7d426ed61dc4b442fa7270a2a1ccee4e",
@@ -68,7 +68,7 @@
     ".cursor/agents/bkit-design-update.md": "a35b6c05cf9538a663c4ab86b4066e7b733a93e3d89fc578a787eadabfcb0ba2",
     ".cursor/agents/bkit-plan-generate.md": "eca240f7a8baffd38103e26cbf37a6e449160a788012a53c55a257a8da3a536a",
     ".cursor/agents/bkit-plan-review-1.md": "6b58f96ec6811ee2abdf547f20ef2cda57f5d0b5f610224ffc931118578b1801",
-    ".cursor/agents/bkit-plan-review-2.md": "62bcfc5d5912f178ef720b220dccf68fee9b47773d2234a6abd4920e38be05ed",
+    ".cursor/agents/bkit-plan-review-2.md": "ada3614e817ffb25610a93816b8630ed06a9696b2217d974213c4f2a7e66dae9",
     ".cursor/agents/bkit-plan-update.md": "bb1ec893b3307054f649e48fe3f4a56e69e9d222adcff02bdda1565f51fcd42f",
     ".cursor/agents/bkit-ship-conflict-resolve.md": "83a938ebded72bfc7afd8442ee3c11651da56c4925277e7c7245ab0e979b9115",
     ".cursor/agents/bkit-ship-deferred-sweep.md": "f17d24d1d3fccdc735f50fb115639828fe30e4f028eb13977725b15197b04662",
@@ -78,12 +78,12 @@
     ".opencode/agents/bkit-build-challenge-1.md": "8ffc78d6709e4d0a8eead3fb5042e81009cd9c074596caf8addb4a270f8d26e7",
     ".opencode/agents/bkit-build-challenge-2.md": "56b43d891258af8970f2445c1758c15807c2cdf672ebfed5576b0fa43ab19bff",
     ".opencode/agents/bkit-build-install-skills.md": "a15e5643de6145a329917045fdfdc631a6ff77bcede1cc65ae0b647e771f6ec0",
-    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "19d7dd02ed753c8a87cd5e7d37cf997263fb70020338b2144d6c376cf8ddba6f",
+    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "8aff0445e1802504e8ff83b8aa37a0816ac44b7663e2a9087430e1c82f8dcf78",
     ".opencode/agents/bkit-build-plan-verify.md": "71529fbb2c20831689d656326e5185e28517a0c3af929fefe7ce368520ac794d",
     ".opencode/agents/bkit-debug-abort-handover.md": "fbcd3ab94a83e4da1bb5904a6725d4067eca7b9cf47573c4a4f9a7286f03e878",
     ".opencode/agents/bkit-debug-failure-diagnose.md": "f31acaea0afeee96450b3c110c3a504db2d6a5b68000192d6ff4c244b9c59840",
-    ".opencode/agents/bkit-debug-failure-remediate.md": "a816d67ac27152ebbe7ad473740e27651d9c5e2b60cfbdb285e8cd4da80e0902",
-    ".opencode/agents/bkit-debug-failure-soak.md": "9fb8ba4ad6525497d685795bee251a67faa7a86a849b7c530938ccc846485425",
+    ".opencode/agents/bkit-debug-failure-remediate.md": "4920bcca02c338df6bc27595710d2d32706e4f7e44b55e3b9fe5047387ce5c3a",
+    ".opencode/agents/bkit-debug-failure-soak.md": "db95e97d918218c1e2c42f3e65abfb6b31bca30cf39d9b51b952e062be26d664",
     ".opencode/agents/bkit-design-brainstorm-ideate-1.md": "73268925a85c586b0420beb260a44903d9aa890f355271af4d4d03158710f0e9",
     ".opencode/agents/bkit-design-brainstorm-ideate-2.md": "38d2f44707fb6f27ef4145d3f56212cb84ffdd82898aabd2771f8b51c96ce16f",
     ".opencode/agents/bkit-design-brainstorm-ideate-3.md": "3956deb4d8df1f9845532d8e27d13494056d657179b7d109e20a4b949973ed70",
@@ -94,7 +94,7 @@
     ".opencode/agents/bkit-design-update.md": "05d15761565d6b54ec9ac01db67041a7236834be5f94f47c3fdc5505dfa049e9",
     ".opencode/agents/bkit-plan-generate.md": "554c8c91d5e549946a7c3f0f10dea2e5c816b9471245b0e25a4e61d2ebc48e38",
     ".opencode/agents/bkit-plan-review-1.md": "08c7c4f471d6e8ba3b4911c5482eac93688b5924e480af0a7cae24a04bce1f9e",
-    ".opencode/agents/bkit-plan-review-2.md": "4fb1cc25246d0438086388e2fbf9950f9154fa57f4672a35cb1ada9304a8689b",
+    ".opencode/agents/bkit-plan-review-2.md": "dd41cca759494950ccd3dcaf4e41a7032b314e5fc92f550f0e50ca8211f78d08",
     ".opencode/agents/bkit-plan-update.md": "65233f6603a32528b2fcc8f20540410c1055ed6ab70b13215e857d400a120be8",
     ".opencode/agents/bkit-ship-conflict-resolve.md": "69a37f889f36e411aacaaf110c73a4f1de954c71483111f09233752902f6cb9d",
     ".opencode/agents/bkit-ship-deferred-sweep.md": "b4a81a6b37d11e317c03a714196746cdf9e844636f2e9c21b3711743028e2cd4",
@@ -102,28 +102,28 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "62dd5522ccee70a6a5c84079c17e3a8334e78498170c0de653661f3f6ef87781",
     ".opencode/agents/bkit-utility-update-documentation.md": "520ab12eedf596babac1aa71f3d00332f3e74ffa0e0b6f34ebf1a19c53acfad0",
     ".opencode/commands/bkit-auto.md": "63ece1a8156d4e21e08b7e286241b9c44b2f390edf9f8c2f67c4e0b9aa5de8f8",
-    ".opencode/commands/bkit-build.md": "0bc743986552e5316f408aac196c493faae8db93d719b5d49bec70d06adbe087",
-    ".opencode/commands/bkit-debug.md": "25ac62d35d19d096af9cdddf113886f33e64003fc0fe7bd625748fe92f0d0567",
-    ".opencode/commands/bkit-design.md": "d1606475cb51917b5b3b0b834c48cbf3891018d1268e44a6bd515d5c142e1acd",
-    ".opencode/commands/bkit-plan.md": "34d71f10c9f4e65e61ee53c344fe6ebcedf87eaba9db7cfa1af823a49c6d176c",
+    ".opencode/commands/bkit-build.md": "085c7390ad7a2a66774ef0808006f61845a3ddd1ad48beded86760bf5539e32f",
+    ".opencode/commands/bkit-debug.md": "30a07c1652f0cf04252a7cbcb24fa4b13324d4676baac52f69873b312bd17ca0",
+    ".opencode/commands/bkit-design.md": "9701304158f4d8427250d7a8c12a5fb5154d6b09949a89988b764659de315b0d",
+    ".opencode/commands/bkit-plan.md": "033006a903c57ba1120384b7f70e85b716b68a75deb650413957b57007e94f6f",
     ".opencode/commands/bkit-ship.md": "fee37f06a8cde05cdf68b3a2cb15320ae09ce320b93ea429e6a840fdaa314296",
     ".claude/agents/bkit-design-spike.md": "3eaf7eafc2c8637f957ef55a9a796606c24c730358a2a1c25a46cbb223f064e7",
     ".cursor/agents/bkit-design-spike.md": "a7375f1f687c593f5f2777ebaddadfb8e6e8ef9682751895e2130bb0c506e556",
     ".opencode/agents/bkit-design-spike.md": "3512f25c2b75d904e3eb9ea7ec12862ad9e85f2d2ee1d5bd10572b152408cbf6",
-    ".claude/agents/bkit-build-plan-current.md": "cb784a43792c483810e005fe577bf471e7de0591f955d1a95973f59e33c2a77c",
-    ".cursor/agents/bkit-build-plan-current.md": "be34830dca3724303ef95f33e1b885e50ead56f06164b0972652a11edde530c8",
-    ".opencode/agents/bkit-build-plan-current.md": "3428ba368b159648b567f96e5f4ab39f4239ecb8060f61a9705a933c6b503748",
+    ".claude/agents/bkit-build-plan-current.md": "e1828f8ab0b2633511aa4c33ad464a37b8833abd0a58baca3d02cdd7281031f5",
+    ".cursor/agents/bkit-build-plan-current.md": "6efc200220fe0a1da6c6363edf31f1d9dca8d3f06fbd4e2f4dc3aa8ef51f1725",
+    ".opencode/agents/bkit-build-plan-current.md": "e54d9886238473d3644454371e8af933629820455bc3a9d858cab10ddd245694",
     "package.json": "bbdccdd25ea7baa189ae5c8480ff0dfedb8c28d6c3085c7652ff467e7377dae2",
     ".codex/agents/bkit-build-challenge-1.toml": "6915fdec53bb5b307b3c99978211d15cf30707c8a5be00de2e5b6d3f3c62795a",
     ".codex/agents/bkit-build-challenge-2.toml": "f6b00b23b338025f6ed4e0e3547d5d889eb13cc30ff1f69c427679b233a34e34",
     ".codex/agents/bkit-build-install-skills.toml": "86541655fa96dd120b1bd36b9ad56d73026ef4bdd12f66d852cb0b0922977095",
-    ".codex/agents/bkit-build-plan-current.toml": "ce83f2853bdd28aa84b3755f70ea05333de070b7fa4c4361fb20d99b5bc17b99",
-    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "fe7bc9fd13c8adf61030f987b8254ea1b982588e294c90f014c4f7c1d579a6a1",
+    ".codex/agents/bkit-build-plan-current.toml": "fa7064452469d42b0fd14bcf34b59a31b44457f7ed23a62a6fa8f024b7b71564",
+    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "682306c22edfb0529952d047eb084053aad549fe829b58c5dee3dc5017a11f44",
     ".codex/agents/bkit-build-plan-verify.toml": "245c9f277097ed004a0a170941c15971f1ce5770c1dc7c8869bdc0b135f81507",
     ".codex/agents/bkit-debug-abort-handover.toml": "ab0a8447f9ab5c2e86c2a7f7869bccbd0156a1851096fc7657bb7beeafb4fb1a",
     ".codex/agents/bkit-debug-failure-diagnose.toml": "5539515595f4b5711fb55b2c17263a9439eccfc31584e50247d958f41aa02667",
-    ".codex/agents/bkit-debug-failure-remediate.toml": "69e08ed75182d8003b5c1e3ec40f59b239d4e5ae44d96decb65e64ede0f1b087",
-    ".codex/agents/bkit-debug-failure-soak.toml": "39622d615cf6ef7044550d2fbaaf81a3f57764415ff7236bf06fbe8c044e788b",
+    ".codex/agents/bkit-debug-failure-remediate.toml": "433966539108fec86a83dc623afdb298f17e14607fbab17fe04d8ae5032955f3",
+    ".codex/agents/bkit-debug-failure-soak.toml": "1e5eee20b485536b579e96201ef271198abf5cba2eda5a02ce9230a0bf936f03",
     ".codex/agents/bkit-design-brainstorm-ideate-1.toml": "24106e5c8e6ef961d5bc611677d48fed56c10e6321b77903843e05222b2a25e6",
     ".codex/agents/bkit-design-brainstorm-ideate-2.toml": "48ecbc8d9166d8e260323507ba92f3237c806ac19bbe95a1c975e51d57862b1e",
     ".codex/agents/bkit-design-brainstorm-ideate-3.toml": "bf96281346f14be9575abe63f5e8c73f3bc3783088e4d066927cc32d8dd9454c",
@@ -135,7 +135,7 @@
     ".codex/agents/bkit-design-update.toml": "ea97ed1221978e8328e84f211563b24d658cc4f447dc9e4ede60dd956cea0186",
     ".codex/agents/bkit-plan-generate.toml": "21569b3b5f10a6b9b81b708c1d4f252a818e808df7a61b1c00c6aa30c3478b70",
     ".codex/agents/bkit-plan-review-1.toml": "49ede04e1a25409ae5e7a11e274015370521d3be8e25ceea3e4692d6d1958e7a",
-    ".codex/agents/bkit-plan-review-2.toml": "ae11e8d2687c7c9c0219d62632fcb535e4617d5bb5f89bb9d670136184a878a2",
+    ".codex/agents/bkit-plan-review-2.toml": "a70c49c9fe2b860e0e04eedd7eb6bd69cc94db3699a3517d25266cd15be7740e",
     ".codex/agents/bkit-plan-update.toml": "3a5ecfe0ec68c27820cb918fe471abfeff7f2aeb28f0f8f89ed0e5f0b69f2222",
     ".codex/agents/bkit-ship-conflict-resolve.toml": "71da3f6bad7dd0c77a19980f22544b7b9fb161c2dc4c73587e918d805ed9476a",
     ".codex/agents/bkit-ship-deferred-sweep.toml": "11561f1d7b919171adc2cb6d746999c50fb118406fb5df6d92d1abb71b8d246b",
@@ -202,16 +202,16 @@
     ".cursor/agents/bkit-utility-update-roadmap.md": "154717bb29bc95849cafc00af1feeedc2a55c976c9b0a90f8f696fe0f8d7dff8",
     "docs/templates/bkit-audit-agents.md": "63f5fcb5d97cc0dac3d100c19a71f8bb36f18831066496c93b00fbe4bc1ec1f2",
     "docs/templates/bkit-audit-prompts.md": "2f316714845436e66f539071eeee011eafbb0869039371a5f7821cd5a8a25d40",
-    ".bkit/templates.md": "ed9f2e68d2f7704d5718d2d17f57400cb35194c1361588ea4b60f7f61f51d7df",
+    ".bkit/templates.md": "7f3576e7969c61070c7ed4e23dd42687cd74fbcdd53e7712c92c888693dcf349",
     "docs/templates/bkit-audit-adoption.md": "3f734d5ce5d7d763b59c0647bcb4d4c9153f9dc607b4983249b59a26311c448c",
     ".bkit/cloud.md": "32a7a94613eeb15c09d4f71e00aa20c52837b23dfc57a04fea0536760377ff97",
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
     ".bkit/install.md": "4bd4bdbc9b99a18903e41cb77ba82af693983029c9ed9251a0b840db74b54ce4",
     ".bkit/jsonl.md": "67ef003e8a3e525b3a4183c2f2e0bc8484c3bbdf2e1310dba2e4bdda2b7206fd",
-    ".bkit/providers.md": "228c9fb8c1232edd33b2cbb8d3106a84e9fc6743daca2cd2e03ed113ee972a99",
-    ".bkit/prompts.md": "89aac58ab10524df8b557b4c9692106b9fac8ef24b51ade6a33ed5bf9d8849be",
+    ".bkit/providers.md": "59e434aae9a916701328c0b73cdde52d952510cbb45fd63ff8989c219495a8a6",
+    ".bkit/prompts.md": "9d864e2b17e57a01094525d489fca79b882501e99c8c50ca6f4fb813492bb177",
     ".bkit/trackers.md": "f501a3a345e46aeefda36b5938843d2ac1bb765cb8f1ded3c77e30ae964f5d4d",
-    ".bkit/workflows.md": "1358902a80f4292fae7006ad6e1e93d0bac78bba0a640b73ebbc17403a9bcd66",
+    ".bkit/workflows.md": "c0ccc3ddf6d8251eaf0966351bd698abade6de6ecbe972f9d3c42354c94250b8",
     ".bkit/README.md": "dd9ae748c358bb9385196cbae48f4d50c4d51db6906a6a655085510246dea167",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
@@ -251,28 +251,28 @@
     ".codex/hooks/bkit-rules.cjs": "05c354e48ff5ff2f5fcfe0cce48dc83ea7ebf91d84b1b8b6a07be643c1a22fc5",
     ".opencode/plugin/bkit-rules.js": "de3eb7ec8e19995411330a920131bd40c8649c5e923785b3f31cb47acd41c408",
     ".bkit/router.md": "5bc7f3886768c8708a3f531f145232d647130dbf64a9952978b9d4da65c4e2e3",
-    ".bkit/cli.md": "76a634bc92f4f2370df8b0ddbc08d39c2fbc5b41450c306e5b0428023aa47c9a",
+    ".bkit/cli.md": "77736af2043994a6a2cff83d8c072f554c27beb41c9e5818299bfef654017351",
     ".claude/agents/bkit-build-plan-tests.md": "86a909cf3f26cd8284fb8b66ea43f4321dbba31bcea387ec5ede007abec335c0",
     ".cursor/agents/bkit-build-plan-tests.md": "2a4fe0424acd0532e4162d2ec5be96d598ed0f88b5772c7f65c250be37ad0d08",
     ".opencode/agents/bkit-build-plan-tests.md": "23f35bf12b346df47eb91627a329f31c47b067f8553d608d6adf0cb5a640e50c",
     ".codex/agents/bkit-build-plan-tests.toml": "b3a9b641ca107762772061738f885f19dec82597b02ee6ac6afb718bc4d25f3d",
-    ".claude/agents/bkit-build-plan-tasks.md": "86d456cd5ff4dab6ec99d13d9179ca61b19e182e88880f3d3a3f42f26315032f",
-    ".cursor/agents/bkit-build-plan-tasks.md": "5c0dbd5ffc2e1e0fdccf840419c051d5ffc83972486306ec0399db321364c5fe",
-    ".opencode/agents/bkit-build-plan-tasks.md": "c605f0b6cff51ca26c549986b5aede4fdaad959ed4b78c1eced1be839755609b",
-    ".codex/agents/bkit-build-plan-tasks.toml": "d101d3e3906c3c3fa98c0fa49151ea5ea8c48b751f026ba59719b7db72551a9a",
+    ".claude/agents/bkit-build-plan-tasks.md": "460522a19b278377221a39f02268e28e005061a8c24b262651f2887a5d6ea62f",
+    ".cursor/agents/bkit-build-plan-tasks.md": "107df0fad88ce966b979d8ccff24a54624035e18dbb10e4a2730f879eb47791b",
+    ".opencode/agents/bkit-build-plan-tasks.md": "c78410493bbb5f8c3502ab5c8d31ef50ee041b32a451984b5984a57ca60d7129",
+    ".codex/agents/bkit-build-plan-tasks.toml": "179f02f3aeb343c9606037babc0ea18ec7140d5bcd7e68e9c7817b552536cb2c",
     ".opencode/plugin/bkit-guardrails.js": "20f93c9ba5e4dd0c36085812d36af54b62d7d082609f1565fa6db0a04a222b75",
     ".codex/rules/bkit.rules": "ac1aff75f99d7bc37b5f55362937a8d97f9e87b02fa1f3302983aa842ea69c53",
     ".claude/agents/bkit-build-test-proof.md": "0f6a1e5d84998b8e7cea3be00d020a8075c4cf1a2b48c52f2a4927cb7967c764",
     ".cursor/agents/bkit-build-test-proof.md": "803503429d42479c03619cb0fe1b0d0fc4299dfc090dad0c1d8e7fbd5eb85601",
     ".opencode/agents/bkit-build-test-proof.md": "a49321b3b93a5d7b265aea5799e6e34a4fa6ab295a031bf720d769422edab65d",
     ".codex/agents/bkit-build-test-proof.toml": "abe718d46fddb48da5b7d7b40a43a2cd48e1e52f04fbd95fedaac32be24ae4da",
-    ".claude/agents/bkit-build-plan-gaps-remediate-raised.md": "e19b6e1ff9dd85d721416138f901a098e52f9b853863d6a854119d9ac8cd08dd",
+    ".claude/agents/bkit-build-plan-gaps-remediate-raised.md": "f4130e3ba6311f3675f78323472aa0a7734fa2c8ae41e556d9f6709b6a821b3f",
     ".claude/agents/bkit-debug-failure-diagnose-raised.md": "a4da3192696e94fc787aa039ba3d48ec9062da53c59e6950ac2a48dc6080f3d7",
-    ".cursor/agents/bkit-build-plan-gaps-remediate-raised.md": "7bf43327c6d3df2d65112f5110bc9322dc30bc07e0fd10e77093c7f6d1705eff",
+    ".cursor/agents/bkit-build-plan-gaps-remediate-raised.md": "8ef09b1a5fb5fe996d9ae8cec10e11c7b3d9cd4324d5198f66a27c0368d7087c",
     ".cursor/agents/bkit-debug-failure-diagnose-raised.md": "aa9116d9a80357b7ee77be43fa4932f5cf693f53e7b9bcb7159a3fdf37c0adc1",
-    ".opencode/agents/bkit-build-plan-gaps-remediate-raised.md": "9bb561cd70a930825b0b14ab160d1b2f77b7ba05fb6dae90ffa9e24d30dcb85a",
+    ".opencode/agents/bkit-build-plan-gaps-remediate-raised.md": "083e04f8b35a6f6647b811faaa0119d0df992a8c3cfba001a2e6100c33a7d724",
     ".opencode/agents/bkit-debug-failure-diagnose-raised.md": "606edb1b447217f0345e87097da3b7c1f9ad410229793002085fade1cb266b7f",
-    ".codex/agents/bkit-build-plan-gaps-remediate-raised.toml": "5da74aed21b4811e42b582eecec048649d672d0d2dc9168a3e1537c519253f81",
+    ".codex/agents/bkit-build-plan-gaps-remediate-raised.toml": "4910e1a23fd9c12a8612278d4881c943fe769fa89fa5a8e638c84c5f4533c6db",
     ".codex/agents/bkit-debug-failure-diagnose-raised.toml": "a8e8a97f4f41c610136a0ca512514c9cc0f45125a0052542f3a7e7e1221791d6"
   },
   "claudeAllowDerived": [
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 68b7fbbae..5ded6e816 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -44,7 +44,13 @@ Design, plan, build, debug and ship route on `canSwitch` from `worktrees serena-
 
 ## Helper fallback accounting
 
-A host with a helper fallback budget initializes `tests progress` before dispatch and consumes its `remainingMs` while waiting. The dispatch, local check and supplied group or holistic remediation gate share one unique name through `--who`. Only continuous verified waiting for that invocation's tests lock excludes time. A final report ends the helper. Hosts without a configured fallback keep their own wait mechanism. A red build gate also gets one optional failed-file diagnostic through `tests base --diagnose`, which requires one unambiguous failed local `test-run` candidate in the active workflow boundary for the normalized `--log`, verifies its bound `localEvidence` capture and unchanged source (exempting proven command-owned formal outputs and unchanged prior diagnostic `--out` receipts), runs each safe failed file once and matches original occurrences one-to-one without changing the formal red verdict, count or routing; competing candidates, missing or changed captures, or changed source return `unknown` without running a file.
+A host with a helper fallback budget initializes `tests progress` before dispatch and consumes its `remainingMs` while waiting:
+
+```bash
+bkit tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
+```
+
+The dispatch, local check and supplied group or holistic remediation gate share one unique name through `--who`. Continuous verified waiting for that invocation's tests lock excludes time. A changed checkout (new log lines included) or a running test restores the whole budget, and a budget at 0 stays at 0. Before a restart, confirm that the old helper has ended and that no command it started still runs, and stop one only by its process ID. A final report ends the helper. Hosts without a configured fallback keep their own wait mechanism. A red build gate also gets one optional failed-file diagnostic through `tests base --diagnose`, which requires one unambiguous failed local `test-run` candidate in the active workflow boundary for the normalized `--log`, verifies its bound `localEvidence` capture and unchanged source (exempting proven command-owned formal outputs and unchanged prior diagnostic `--out` receipts), runs each safe failed file once and matches original occurrences one-to-one without changing the formal red verdict, count or routing; competing candidates, missing or changed captures, or changed source return `unknown` without running a file.
 
 ## Tracker reporting
 
@@ -253,6 +259,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 | **Commands** | Protocol | all 6 | Blocks run `"{BKIT}" <noun> <verb> --flag=value`; `{BKIT}` = `bkit` printed by Step 1 `repo info` (before it, the lookup expression); stdout is `key: value` text (see `.bkit/cli.md`); exit non-zero with no `Route:` → **Failure Path**; exit 80 → mapped MCP tool (auto: **Failure Path**); a flag still holding a literal `{PLACEHOLDER}` exits 2. |
 | **CI wait turn-loop** | Protocol | build, debug | CI-wait block exits 81 (or 80) → resolve the poll in the agent turn loop, then re-run the block with the result. |
 | **Friction** | Contract | all 6 | Manual installs, rework, repeated tool failures, destructive backouts → append `.bkit/friction.jsonl` rows → continue or escalate; never replaces **Failure Path**. An owner pause is not friction: only its `owner-pause` status row records it. |
+| **Provider stop** | Contract | design, plan, build, debug | A helper the model provider stops is started once more, fresh, after the old one and its commands have ended. A second stop takes **Failure Path** with the provider's message. |
 | **Finish** | Contract | design, plan, build, debug, ship | `bkit steps finish` pairs each `--agent` with its `--artifact`, derives the attempt, validates, records, commits and prints `comment`. It folds the worst verdict, summed `Failures`, any true boolean and the first supplied other field. Exit 5 or 6 → repair `reask.agent`'s report and retry once; success continues, failure takes **Failure Path**. **Interrupted review** overrides review fan-in repair. Exit 8 changes nothing: fix the hook and retry the unchanged attempt. Exit 82 retains the row after a commit failure → **Failure Path**. |
 | **Interrupted review** | Contract | design, plan, build | Share one continuation per reviewer across turn-limit interruption and report repair. Require successful current-dispatch host completion before finishing, preserving reports, findings, completed siblings and round. A different `reask.agent` gets its own allowance; further recovery for a reviewer after its continuation takes **Failure Path** before invocation. Retry finish; success continues. |
 | **Resume** | Contract | design, plan, build, debug, ship | After Step 2, `bkit status resume` folds status.jsonl and names the step after the last `DONE` step of the active `IN_PROGRESS` run; for build, `workflows start` also prints the run's `OPEN` decision, or a `DECIDED` / `ASSUMED` one no `build-decision` row names, as `openDecision`; for debug, `status resume` also prints Step 3's test round (`testVerdict`, `testSource`, `normalAttempt`). |
@@ -1825,12 +1832,12 @@ Each gate is the previous gate plus its own tier, so the name and the value desc
 | --- | --- | --- |
 | `bkit:gate:format` | `pnpm lint-staged` | `.husky/pre-commit` |
 | `bkit:gate:min` | `pnpm format:check && pnpm bkit:lint:prose && pnpm bkit:slop:delta` | `.husky/pre-push` on a min push; bookkeeping landings through `pushToDev` |
-| `bkit:gate:static` | `pnpm typecheck && pnpm lint && pnpm format:check && pnpm bkit:lint:prose && pnpm bkit:slop:delta` | `@bkit-build-plan-tasks` (through `bkit tests changed`, when `bkit:gate:changed` is undeclared), `.husky/pre-push` revert path |
+| `bkit:gate:static` | `pnpm typecheck && pnpm lint && pnpm format:check && pnpm bkit:lint:prose && pnpm bkit:slop:delta` | `.husky/pre-push` revert path |
 | `bkit:gate:static-unit` | `pnpm bkit:gate:static && pnpm test` | build Step 12 and `.husky/pre-push` (no integration gate declared); `@bkit-build-plan-gaps-remediate` and `@bkit-debug-failure-remediate` (through `bkit tests changed`, when `bkit:gate:changed` is undeclared) |
 | `bkit:gate:static-unit-integration` | not seeded — `pnpm bkit:gate:static-unit && pnpm test:integration` | build Step 12, debug Step 3, `.husky/pre-push` |
 | `bkit:gate:static-unit-integration-e2e` | not seeded — the gate above plus E2E; runs every tier after a red one (Tier order, below) | debug Step 3 |
 | `bkit:gate:static-unit-integration-e2e-live` | not seeded — chains the gate above | debug Step 3 |
-| `bkit:gate:changed` | not seeded — the stack's checks on the files passed as arguments | `bkit tests changed`, run by `@bkit-build-plan-tasks`, `@bkit-build-plan-gaps-remediate` and `@bkit-debug-failure-remediate` |
+| `bkit:gate:changed` | not seeded — the stack's checks on the files passed as arguments | `bkit tests changed`, run by `@bkit-build-plan-gaps-remediate` and `@bkit-debug-failure-remediate` |
 | `bkit:gate:install-static-unit-build` | `pnpm install --frozen-lockfile && pnpm bkit:gate:static-unit && pnpm build` | `@bkit-ship-conflict-resolve` |
 
 Gate contents: every gate but `bkit:gate:static-unit-integration-e2e` and `bkit:gate:static-unit-integration-e2e-live` runs on a push or inside `/bkit-build`, so it must not run tests that need a deployed boundary or remote service; local services (a database in Docker) are fine. Those tests go in the two deep gates, which only debug Step 3 runs. bkit cannot check this, because it never reads what a gate runs beyond its seeded default. That is why every gate advisory at install, upgrade and `bkit check` restates it.
@@ -1858,7 +1865,7 @@ Not seeded, because which files a stack generates is the stack's business. A reg
 - **Changed:** every uncommitted file (staged, unstaged, untracked and not ignored), plus every file a commit after `--base` touched. `--base` defaults to `HEAD`, which is the step's start commit because agent steps never commit. A deleted file is left out.
 - **Contract:** run the tests that import the files, the tests that name their paths, and static checks (lint, format, typecheck) on the files; exit 0 when clean.
 - **No files changed:** nothing runs, exit 0.
-- **Undeclared:** the `--fallback` gate runs whole, with no arguments: `bkit:gate:static` for `@bkit-build-plan-tasks`, `bkit:gate:static-unit` for the others.
+- **Undeclared:** the `--fallback` gate runs whole, with no arguments: `bkit:gate:static-unit`.
 
 Not seeded, because finding the tests a file affects is the stack's job; the `gate-changed-script-missing` advisory (install, `bkit check`, `bkit upgrade`) hands over the line until it is declared or named in `bkit.advisories.ignore`. The orchestrator's full-suite gates (build Step 12, debug Step 3, `.husky/pre-push`, CI) still run whole gates. `tests run --changed-since={sha}` runs `bkit:gate:changed` on the files changed since that commit (build Step 8 group gate, holistic checks) and passes them as arguments, plus the files that mention a deleted file; its vitest stages inherit `$BKIT_TEST_REPORT_DIR`, so a failure count survives.
 
diff --git a/.claude/agents/bkit-build-plan-current.md b/.claude/agents/bkit-build-plan-current.md
index f1ef52c3e..c47929a94 100644
--- a/.claude/agents/bkit-build-plan-current.md
+++ b/.claude/agents/bkit-build-plan-current.md
@@ -56,10 +56,10 @@ autoCompactWindow: 400000
    - **If** the entry spans several lines → append it with a heredoc instead.
    - **If** any task `Broken` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. For each task block in the plan, record the paths, symbols and commands that its `CREATE`, `READ`, `UPDATE`, `DELETE` and `DONE WHEN` fields depend on. Together they are the task's in-scope set.
-6. Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against={CURRENT_AGAINST}`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, with that task's matched paths, needles and diff hunks.
+6. Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against={CURRENT_AGAINST}`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, with that task's matched paths and needles, and under `files` the diff hunks of each matched path.
    - **If** no task is printed → no task is affected, which ends in `Verdict` = `PASS`. Read no diff.
    - **Else** → continue with the printed tasks only.
-7. For each matched task, read the diff hunks that `currency` printed. Read no path outside that task's matched set.
+7. For each matched task, read the diff of each of its paths under `files`. Read no path outside that task's matched set.
 8. Classify each matched task against the diff:
    - `Executable` = the landed changes leave the task's approach intact. An `Executable` task is not a finding, and is not logged.
    - `Reword` = the task's approach holds, but paths, symbols or commands that the task names have moved, so its wording no longer matches.
diff --git a/.claude/agents/bkit-build-plan-gaps-remediate-raised.md b/.claude/agents/bkit-build-plan-gaps-remediate-raised.md
index 20074cdaa..19fa7e3ee 100644
--- a/.claude/agents/bkit-build-plan-gaps-remediate-raised.md
+++ b/.claude/agents/bkit-build-plan-gaps-remediate-raised.md
@@ -98,6 +98,7 @@ autoCompactWindow: 400000
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
+   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
      - Identify why each earlier attempt failed and try a different approach.
@@ -146,7 +147,7 @@ Fixed: <integer >= 0>
 
 ## Remediation Log
 
-[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. A run's entry is `RUN — {command}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 
 SKILL — read: `{path}`
 ```
diff --git a/.claude/agents/bkit-build-plan-gaps-remediate.md b/.claude/agents/bkit-build-plan-gaps-remediate.md
index 04cb2f991..1ff8fcc28 100644
--- a/.claude/agents/bkit-build-plan-gaps-remediate.md
+++ b/.claude/agents/bkit-build-plan-gaps-remediate.md
@@ -98,6 +98,7 @@ autoCompactWindow: 400000
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
+   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
      - Identify why each earlier attempt failed and try a different approach.
@@ -146,7 +147,7 @@ Fixed: <integer >= 0>
 
 ## Remediation Log
 
-[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. A run's entry is `RUN — {command}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 
 SKILL — read: `{path}`
 ```
diff --git a/.claude/agents/bkit-build-plan-tasks.md b/.claude/agents/bkit-build-plan-tasks.md
index 865fde82c..fe9dc9af5 100644
--- a/.claude/agents/bkit-build-plan-tasks.md
+++ b/.claude/agents/bkit-build-plan-tasks.md
@@ -128,15 +128,16 @@ autoCompactWindow: 400000
      - **If** you find a reusable artifact mid-build → fold it in and log it, and never fork it.
 9. **If** `package.json` declares `bkit:generate` → run `pnpm bkit:generate` once after your last code edit. With a supplied helper identity, use `LOCAL_STACK_LOCK_WHO="{HELPER_WHO}" pnpm bkit:generate`. The caller commits the outputs.
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
-10. Run `bkit tests changed --fallback=bkit:gate:static`. Every local lint and typecheck must pass.
-    - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static --who="{HELPER_WHO}"` instead.
-    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
+10. Run your tasks' `TEST FIRST` files and every other test file you changed, by name, then lint the files you changed and run the repo's typecheck. All must pass.
+    - Use `bkit:test:file` and `bkit:lint:file` when `package.json` declares them, else the repo's own tools with the file paths. NEVER run `bkit tests changed` or a `bkit:gate:*` script: the workflow runs the gate.
+    - Before each run, append `RUN — {command}` to the log with Bash `echo >>`. The helper timer counts a new log line as progress.
+    - Before you set `Verdict`, wait for every run you started to end, or stop it by its process ID. NEVER hand back while one is alive.
 11. **If** the tasks are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 12. Set `Verdict` in **Create** with `Edit`:
     - Write no attempt number, timestamp, invocation id or model name into the log or the header. The workflow records them.
-    - `PASS` = every pending task has a `DONE` log entry, and local lint and typecheck pass.
+    - `PASS` = every pending task has a `DONE` log entry, and your own test files, lint and typecheck pass.
     - `HANDOVER` = at least one pending task has neither a `DONE` nor a `BLOCKED` log entry, whether or not another task ended `BLOCKED`. When the turn cap is near, stop after the current task's log line and set this verdict. The caller re-runs with a fresh brief.
-    - `FAIL` = every pending task has a `DONE` or `BLOCKED` log entry, and at least one of these holds: a task ends `BLOCKED` with no later `DONE`, **or** the log holds a `BLOCKED — bkit:generate` line, **or** local lint or typecheck fails.
+    - `FAIL` = every pending task has a `DONE` or `BLOCKED` log entry, and at least one of these holds: a task ends `BLOCKED` with no later `DONE`, **or** the log holds a `BLOCKED — bkit:generate` line, **or** one of your own test files, lint or typecheck fails.
 
 **Output format:**
 
@@ -155,6 +156,7 @@ DONE — TASK {N}: {title} — {outcome} ({path or commit ref})
 BLOCKED — TASK {N}: {title} — {reason}
 BLOCKED — TASK {N}: test `{file}` `{name}` — {why}
 BLOCKED — bkit:generate: {first error line}
+RUN — {command}
 SKILL — read: `{path}`
 ```
 
diff --git a/.claude/agents/bkit-debug-failure-remediate.md b/.claude/agents/bkit-debug-failure-remediate.md
index ee06a897f..cf268596b 100644
--- a/.claude/agents/bkit-debug-failure-remediate.md
+++ b/.claude/agents/bkit-debug-failure-remediate.md
@@ -93,6 +93,7 @@ autoCompactWindow: 400000
    - Task-runner / build config → merge both sides' task definitions.
    - Ordered database migrations → resequence each new file to sort after every migration applied upstream.
 7. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
+   - Before each run, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
 8. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
@@ -115,7 +116,7 @@ Verdict: PASS | CONCERNS | FAIL [Initially set to PENDING.]
 
 ## Remediation Log
 
-[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. An entry is `DONE — Step {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Step {N}: {name / description} — {reason}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. An entry is `DONE — Step {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Step {N}: {name / description} — {reason}`. A run's entry is `RUN — {command}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 ```
 
 > ⛔ **STOP** once the diagnosis fixes are applied and `Verdict` is set. Do not re-diagnose the failure.
diff --git a/.claude/agents/bkit-debug-failure-soak.md b/.claude/agents/bkit-debug-failure-soak.md
index 812dbd32e..339ce6561 100644
--- a/.claude/agents/bkit-debug-failure-soak.md
+++ b/.claude/agents/bkit-debug-failure-soak.md
@@ -103,6 +103,7 @@ autoCompactWindow: 400000
    - Run web searches only after an instrument-and-observe pass, never before.
 6. **If** this iteration applied a fix:
    - Verify that `git grep --untracked -F '[DEBUG-OBSERVE]'` over the source returns nothing.
+   - Before each run, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
    - Run `bkit tests changed --fallback=bkit:gate:static-unit`, and record pass or fail in the log entry.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
 7. Log the step: append the entry at EOF with Bash `echo {log entry} >> {output}`.
@@ -127,7 +128,7 @@ Verdict: PASS | CONCERNS | FAIL [Initially set to PENDING.]
 
 ## Soak Log
 
-[An append-only flat log with one line per entry, in the order the events happened. An entry is `DONE — {instrument|fix}: {what} — {evidence / expected effect}` or `BLOCKED — {what} — {reason}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened. An entry is `DONE — {instrument|fix}: {what} — {evidence / expected effect}` or `BLOCKED — {what} — {reason}`. A run's entry is `RUN — {command}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 ```
 
 > ⛔ **STOP** once this iteration's single step is applied and `Verdict` is set. Do not commit, push, open PRs or loop.
diff --git a/.claude/agents/bkit-plan-review-2.md b/.claude/agents/bkit-plan-review-2.md
index bbbd1cb5f..cceab639a 100644
--- a/.claude/agents/bkit-plan-review-2.md
+++ b/.claude/agents/bkit-plan-review-2.md
@@ -11,7 +11,7 @@ tools:
   - Write
   - Edit
 permissionMode: acceptEdits
-maxTurns: 100
+maxTurns: 200
 autoCompactWindow: 400000
 ---
 <!-- bkit:managed v6.4.0 — do not edit; run `bkit upgrade` to refresh -->
@@ -63,6 +63,7 @@ autoCompactWindow: 400000
    - The schemas and tables it touches, and their downstream readers (access policies such as RLS, indexes, foreign keys).
    - The public endpoints, event names and queue topics it modifies, and their producers and consumers.
 6. Classify the risk of each surface:
+   - Write each finding to the report as soon as you have it.
    - High-risk surfaces: base classes, shared utilities, schema migrations, auth middleware, billing logic, data-access policies (e.g. RLS), multi-subscriber event payloads and public type exports. Flag each one. A flagged surface that no rule below makes `CRITICAL` is `OPTIONAL`.
    - Backwards-compat boundary: a change to a public signature, schema column or event shape. A missing migration, shim or dual-write → `CRITICAL`.
    - Migration ordering: every intermediate state of a multi-step migration must work. A missing intermediate-state guard → `CRITICAL`.
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 8a961d996..738f4e838 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -46,6 +46,7 @@ description: "Build Feature — Autonomous implementation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
@@ -121,7 +122,7 @@ For a routed loop pause, before numbering pause questions, hold the routing outp
   ```bash
   "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
   ```
-  Expire at `remainingMs` zero, retaining retries. Unknown, held, running and ambiguous intervals consume budget.
+  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs. Stop one only by its process ID.
 - At final verdict, end the wait and remove its snapshot.
 
 An unconfigured host keeps its wait mechanism.
diff --git a/.claude/commands/bkit-debug.md b/.claude/commands/bkit-debug.md
index 922d03c46..debfc09aa 100644
--- a/.claude/commands/bkit-debug.md
+++ b/.claude/commands/bkit-debug.md
@@ -46,6 +46,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
diff --git a/.claude/commands/bkit-design.md b/.claude/commands/bkit-design.md
index 429d8cae0..98e356af8 100644
--- a/.claude/commands/bkit-design.md
+++ b/.claude/commands/bkit-design.md
@@ -45,6 +45,7 @@ description: "Design Feature — Autonomous design phase"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.claude/commands/bkit-plan.md b/.claude/commands/bkit-plan.md
index 79f4e88eb..8bfc148d7 100644
--- a/.claude/commands/bkit-plan.md
+++ b/.claude/commands/bkit-plan.md
@@ -45,6 +45,7 @@ description: "Plan Feature — Autonomous plan generation"
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.claude/commands/manage.md b/.claude/commands/manage.md
index af352570d..c05ffdb5f 100644
--- a/.claude/commands/manage.md
+++ b/.claude/commands/manage.md
@@ -597,7 +597,7 @@ Each item routes around a current engine gap:
   - Append your latest `Progress:` line verbatim to each `Build {N}:` message.
   - Run `--by=owner` only when the owner typed the answer in your chat. **If** it is refused → tell the manager, who reads your chat and records it. NEVER run an owner-only override.
   - Give each shell call one purpose, avoid stdin waits, and inspect processes by name only (`ps -o pid,comm`, never `ps aux` or `pgrep -fl`).
-  - Give background helpers a 20-minute timer and one retry. Give the workflow's own gate and `steps finish` commands no kill timer.
+  - Give background helpers a 20-minute budget (one retry): before the helper starts and at each check, run the `bkit tests progress` command in `.bkit/workflows.md` § Helper fallback accounting with `--budget-ms=1200000`. After each check, set the next one at most `remainingMs` later. Stop one only at `remainingMs` 0. Give the workflow's own gate and `steps finish` commands no kill timer.
   - Re-enter machine-lock exit 75 within 120 seconds under the same run name.
   - Start each test run once, and check on it instead of starting another.
   - **If** a gate is red only from timeouts → rerun it once before a fix round.
diff --git a/.codex/agents/bkit-build-plan-current.toml b/.codex/agents/bkit-build-plan-current.toml
index 20707da53..c09ab24d1 100644
--- a/.codex/agents/bkit-build-plan-current.toml
+++ b/.codex/agents/bkit-build-plan-current.toml
@@ -43,10 +43,10 @@ developer_instructions = """
    - **If** the entry spans several lines → append it with a heredoc instead.
    - **If** any task `Broken` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. For each task block in the plan, record the paths, symbols and commands that its `CREATE`, `READ`, `UPDATE`, `DELETE` and `DONE WHEN` fields depend on. Together they are the task's in-scope set.
-6. Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against={CURRENT_AGAINST}`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, with that task's matched paths, needles and diff hunks.
+6. Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against={CURRENT_AGAINST}`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, with that task's matched paths and needles, and under `files` the diff hunks of each matched path.
    - **If** no task is printed → no task is affected, which ends in `Verdict` = `PASS`. Read no diff.
    - **Else** → continue with the printed tasks only.
-7. For each matched task, read the diff hunks that `currency` printed. Read no path outside that task's matched set.
+7. For each matched task, read the diff of each of its paths under `files`. Read no path outside that task's matched set.
 8. Classify each matched task against the diff:
    - `Executable` = the landed changes leave the task's approach intact. An `Executable` task is not a finding, and is not logged.
    - `Reword` = the task's approach holds, but paths, symbols or commands that the task names have moved, so its wording no longer matches.
diff --git a/.codex/agents/bkit-build-plan-gaps-remediate-raised.toml b/.codex/agents/bkit-build-plan-gaps-remediate-raised.toml
index a14263b88..3db810341 100644
--- a/.codex/agents/bkit-build-plan-gaps-remediate-raised.toml
+++ b/.codex/agents/bkit-build-plan-gaps-remediate-raised.toml
@@ -85,6 +85,7 @@ developer_instructions = """
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
+   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
      - Identify why each earlier attempt failed and try a different approach.
@@ -133,7 +134,7 @@ Fixed: <integer >= 0>
 
 ## Remediation Log
 
-[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. A run's entry is `RUN — {command}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 
 SKILL — read: `{path}`
 ```
diff --git a/.codex/agents/bkit-build-plan-gaps-remediate.toml b/.codex/agents/bkit-build-plan-gaps-remediate.toml
index e0287dbfc..257762593 100644
--- a/.codex/agents/bkit-build-plan-gaps-remediate.toml
+++ b/.codex/agents/bkit-build-plan-gaps-remediate.toml
@@ -85,6 +85,7 @@ developer_instructions = """
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
+   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
      - Identify why each earlier attempt failed and try a different approach.
@@ -133,7 +134,7 @@ Fixed: <integer >= 0>
 
 ## Remediation Log
 
-[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. A run's entry is `RUN — {command}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 
 SKILL — read: `{path}`
 ```
diff --git a/.codex/agents/bkit-build-plan-tasks.toml b/.codex/agents/bkit-build-plan-tasks.toml
index a1f8080ec..79ed6f9b0 100644
--- a/.codex/agents/bkit-build-plan-tasks.toml
+++ b/.codex/agents/bkit-build-plan-tasks.toml
@@ -115,15 +115,16 @@ developer_instructions = """
      - **If** you find a reusable artifact mid-build → fold it in and log it, and never fork it.
 9. **If** `package.json` declares `bkit:generate` → run `pnpm bkit:generate` once after your last code edit. With a supplied helper identity, use `LOCAL_STACK_LOCK_WHO="{HELPER_WHO}" pnpm bkit:generate`. The caller commits the outputs.
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
-10. Run `bkit tests changed --fallback=bkit:gate:static`. Every local lint and typecheck must pass.
-    - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static --who="{HELPER_WHO}"` instead.
-    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
+10. Run your tasks' `TEST FIRST` files and every other test file you changed, by name, then lint the files you changed and run the repo's typecheck. All must pass.
+    - Use `bkit:test:file` and `bkit:lint:file` when `package.json` declares them, else the repo's own tools with the file paths. NEVER run `bkit tests changed` or a `bkit:gate:*` script: the workflow runs the gate.
+    - Before each run, append `RUN — {command}` to the log with Bash `echo >>`. The helper timer counts a new log line as progress.
+    - Before you set `Verdict`, wait for every run you started to end, or stop it by its process ID. NEVER hand back while one is alive.
 11. **If** the tasks are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 12. Set `Verdict` in **Create** with `Edit`:
     - Write no attempt number, timestamp, invocation id or model name into the log or the header. The workflow records them.
-    - `PASS` = every pending task has a `DONE` log entry, and local lint and typecheck pass.
+    - `PASS` = every pending task has a `DONE` log entry, and your own test files, lint and typecheck pass.
     - `HANDOVER` = at least one pending task has neither a `DONE` nor a `BLOCKED` log entry, whether or not another task ended `BLOCKED`. When the turn cap is near, stop after the current task's log line and set this verdict. The caller re-runs with a fresh brief.
-    - `FAIL` = every pending task has a `DONE` or `BLOCKED` log entry, and at least one of these holds: a task ends `BLOCKED` with no later `DONE`, **or** the log holds a `BLOCKED — bkit:generate` line, **or** local lint or typecheck fails.
+    - `FAIL` = every pending task has a `DONE` or `BLOCKED` log entry, and at least one of these holds: a task ends `BLOCKED` with no later `DONE`, **or** the log holds a `BLOCKED — bkit:generate` line, **or** one of your own test files, lint or typecheck fails.
 
 **Output format:**
 
@@ -142,6 +143,7 @@ DONE — TASK {N}: {title} — {outcome} ({path or commit ref})
 BLOCKED — TASK {N}: {title} — {reason}
 BLOCKED — TASK {N}: test `{file}` `{name}` — {why}
 BLOCKED — bkit:generate: {first error line}
+RUN — {command}
 SKILL — read: `{path}`
 ```
 
diff --git a/.codex/agents/bkit-debug-failure-remediate.toml b/.codex/agents/bkit-debug-failure-remediate.toml
index cfb417cbf..2d2b1a515 100644
--- a/.codex/agents/bkit-debug-failure-remediate.toml
+++ b/.codex/agents/bkit-debug-failure-remediate.toml
@@ -80,6 +80,7 @@ developer_instructions = """
    - Task-runner / build config → merge both sides' task definitions.
    - Ordered database migrations → resequence each new file to sort after every migration applied upstream.
 7. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
+   - Before each run, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
 8. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
@@ -102,7 +103,7 @@ Verdict: PASS | CONCERNS | FAIL [Initially set to PENDING.]
 
 ## Remediation Log
 
-[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. An entry is `DONE — Step {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Step {N}: {name / description} — {reason}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. An entry is `DONE — Step {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Step {N}: {name / description} — {reason}`. A run's entry is `RUN — {command}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 ```
 
 > ⛔ **STOP** once the diagnosis fixes are applied and `Verdict` is set. Do not re-diagnose the failure.
diff --git a/.codex/agents/bkit-debug-failure-soak.toml b/.codex/agents/bkit-debug-failure-soak.toml
index 29ec729fd..20206160e 100644
--- a/.codex/agents/bkit-debug-failure-soak.toml
+++ b/.codex/agents/bkit-debug-failure-soak.toml
@@ -88,6 +88,7 @@ developer_instructions = """
    - Run web searches only after an instrument-and-observe pass, never before.
 6. **If** this iteration applied a fix:
    - Verify that `git grep --untracked -F '[DEBUG-OBSERVE]'` over the source returns nothing.
+   - Before each run, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
    - Run `bkit tests changed --fallback=bkit:gate:static-unit`, and record pass or fail in the log entry.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
 7. Log the step: append the entry at EOF with Bash `echo {log entry} >> {output}`.
@@ -112,7 +113,7 @@ Verdict: PASS | CONCERNS | FAIL [Initially set to PENDING.]
 
 ## Soak Log
 
-[An append-only flat log with one line per entry, in the order the events happened. An entry is `DONE — {instrument|fix}: {what} — {evidence / expected effect}` or `BLOCKED — {what} — {reason}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened. An entry is `DONE — {instrument|fix}: {what} — {evidence / expected effect}` or `BLOCKED — {what} — {reason}`. A run's entry is `RUN — {command}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 ```
 
 > ⛔ **STOP** once this iteration's single step is applied and `Verdict` is set. Do not commit, push, open PRs or loop.
diff --git a/.codex/agents/bkit-plan-review-2.toml b/.codex/agents/bkit-plan-review-2.toml
index 6f5f33fa7..975e9cda8 100644
--- a/.codex/agents/bkit-plan-review-2.toml
+++ b/.codex/agents/bkit-plan-review-2.toml
@@ -51,6 +51,7 @@ developer_instructions = """
    - The schemas and tables it touches, and their downstream readers (access policies such as RLS, indexes, foreign keys).
    - The public endpoints, event names and queue topics it modifies, and their producers and consumers.
 6. Classify the risk of each surface:
+   - Write each finding to the report as soon as you have it.
    - High-risk surfaces: base classes, shared utilities, schema migrations, auth middleware, billing logic, data-access policies (e.g. RLS), multi-subscriber event payloads and public type exports. Flag each one. A flagged surface that no rule below makes `CRITICAL` is `OPTIONAL`.
    - Backwards-compat boundary: a change to a public signature, schema column or event shape. A missing migration, shim or dual-write → `CRITICAL`.
    - Migration ordering: every intermediate state of a multi-step migration must work. A missing intermediate-state guard → `CRITICAL`.
diff --git a/.cursor/agents/bkit-build-plan-current.md b/.cursor/agents/bkit-build-plan-current.md
index 8c9b800d2..9595f5a1a 100644
--- a/.cursor/agents/bkit-build-plan-current.md
+++ b/.cursor/agents/bkit-build-plan-current.md
@@ -53,10 +53,10 @@ tools:
    - **If** the entry spans several lines → append it with a heredoc instead.
    - **If** any task `Broken` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. For each task block in the plan, record the paths, symbols and commands that its `CREATE`, `READ`, `UPDATE`, `DELETE` and `DONE WHEN` fields depend on. Together they are the task's in-scope set.
-6. Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against={CURRENT_AGAINST}`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, with that task's matched paths, needles and diff hunks.
+6. Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against={CURRENT_AGAINST}`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, with that task's matched paths and needles, and under `files` the diff hunks of each matched path.
    - **If** no task is printed → no task is affected, which ends in `Verdict` = `PASS`. Read no diff.
    - **Else** → continue with the printed tasks only.
-7. For each matched task, read the diff hunks that `currency` printed. Read no path outside that task's matched set.
+7. For each matched task, read the diff of each of its paths under `files`. Read no path outside that task's matched set.
 8. Classify each matched task against the diff:
    - `Executable` = the landed changes leave the task's approach intact. An `Executable` task is not a finding, and is not logged.
    - `Reword` = the task's approach holds, but paths, symbols or commands that the task names have moved, so its wording no longer matches.
diff --git a/.cursor/agents/bkit-build-plan-gaps-remediate-raised.md b/.cursor/agents/bkit-build-plan-gaps-remediate-raised.md
index 8fd2a2f07..9f210fd9e 100644
--- a/.cursor/agents/bkit-build-plan-gaps-remediate-raised.md
+++ b/.cursor/agents/bkit-build-plan-gaps-remediate-raised.md
@@ -95,6 +95,7 @@ tools:
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
+   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
      - Identify why each earlier attempt failed and try a different approach.
@@ -143,7 +144,7 @@ Fixed: <integer >= 0>
 
 ## Remediation Log
 
-[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. A run's entry is `RUN — {command}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 
 SKILL — read: `{path}`
 ```
diff --git a/.cursor/agents/bkit-build-plan-gaps-remediate.md b/.cursor/agents/bkit-build-plan-gaps-remediate.md
index ad889986d..01338bd10 100644
--- a/.cursor/agents/bkit-build-plan-gaps-remediate.md
+++ b/.cursor/agents/bkit-build-plan-gaps-remediate.md
@@ -95,6 +95,7 @@ tools:
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
+   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
      - Identify why each earlier attempt failed and try a different approach.
@@ -143,7 +144,7 @@ Fixed: <integer >= 0>
 
 ## Remediation Log
 
-[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. A run's entry is `RUN — {command}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 
 SKILL — read: `{path}`
 ```
diff --git a/.cursor/agents/bkit-build-plan-tasks.md b/.cursor/agents/bkit-build-plan-tasks.md
index c7b7326a5..fb67d5cbe 100644
--- a/.cursor/agents/bkit-build-plan-tasks.md
+++ b/.cursor/agents/bkit-build-plan-tasks.md
@@ -125,15 +125,16 @@ tools:
      - **If** you find a reusable artifact mid-build → fold it in and log it, and never fork it.
 9. **If** `package.json` declares `bkit:generate` → run `pnpm bkit:generate` once after your last code edit. With a supplied helper identity, use `LOCAL_STACK_LOCK_WHO="{HELPER_WHO}" pnpm bkit:generate`. The caller commits the outputs.
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
-10. Run `bkit tests changed --fallback=bkit:gate:static`. Every local lint and typecheck must pass.
-    - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static --who="{HELPER_WHO}"` instead.
-    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
+10. Run your tasks' `TEST FIRST` files and every other test file you changed, by name, then lint the files you changed and run the repo's typecheck. All must pass.
+    - Use `bkit:test:file` and `bkit:lint:file` when `package.json` declares them, else the repo's own tools with the file paths. NEVER run `bkit tests changed` or a `bkit:gate:*` script: the workflow runs the gate.
+    - Before each run, append `RUN — {command}` to the log with Bash `echo >>`. The helper timer counts a new log line as progress.
+    - Before you set `Verdict`, wait for every run you started to end, or stop it by its process ID. NEVER hand back while one is alive.
 11. **If** the tasks are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 12. Set `Verdict` in **Create** with `Edit`:
     - Write no attempt number, timestamp, invocation id or model name into the log or the header. The workflow records them.
-    - `PASS` = every pending task has a `DONE` log entry, and local lint and typecheck pass.
+    - `PASS` = every pending task has a `DONE` log entry, and your own test files, lint and typecheck pass.
     - `HANDOVER` = at least one pending task has neither a `DONE` nor a `BLOCKED` log entry, whether or not another task ended `BLOCKED`. When the turn cap is near, stop after the current task's log line and set this verdict. The caller re-runs with a fresh brief.
-    - `FAIL` = every pending task has a `DONE` or `BLOCKED` log entry, and at least one of these holds: a task ends `BLOCKED` with no later `DONE`, **or** the log holds a `BLOCKED — bkit:generate` line, **or** local lint or typecheck fails.
+    - `FAIL` = every pending task has a `DONE` or `BLOCKED` log entry, and at least one of these holds: a task ends `BLOCKED` with no later `DONE`, **or** the log holds a `BLOCKED — bkit:generate` line, **or** one of your own test files, lint or typecheck fails.
 
 **Output format:**
 
@@ -152,6 +153,7 @@ DONE — TASK {N}: {title} — {outcome} ({path or commit ref})
 BLOCKED — TASK {N}: {title} — {reason}
 BLOCKED — TASK {N}: test `{file}` `{name}` — {why}
 BLOCKED — bkit:generate: {first error line}
+RUN — {command}
 SKILL — read: `{path}`
 ```
 
diff --git a/.cursor/agents/bkit-debug-failure-remediate.md b/.cursor/agents/bkit-debug-failure-remediate.md
index d5f35f36b..13f530dbf 100644
--- a/.cursor/agents/bkit-debug-failure-remediate.md
+++ b/.cursor/agents/bkit-debug-failure-remediate.md
@@ -90,6 +90,7 @@ tools:
    - Task-runner / build config → merge both sides' task definitions.
    - Ordered database migrations → resequence each new file to sort after every migration applied upstream.
 7. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
+   - Before each run, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
 8. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
@@ -112,7 +113,7 @@ Verdict: PASS | CONCERNS | FAIL [Initially set to PENDING.]
 
 ## Remediation Log
 
-[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. An entry is `DONE — Step {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Step {N}: {name / description} — {reason}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. An entry is `DONE — Step {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Step {N}: {name / description} — {reason}`. A run's entry is `RUN — {command}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 ```
 
 > ⛔ **STOP** once the diagnosis fixes are applied and `Verdict` is set. Do not re-diagnose the failure.
diff --git a/.cursor/agents/bkit-debug-failure-soak.md b/.cursor/agents/bkit-debug-failure-soak.md
index 2b3a9b443..5734bcb95 100644
--- a/.cursor/agents/bkit-debug-failure-soak.md
+++ b/.cursor/agents/bkit-debug-failure-soak.md
@@ -100,6 +100,7 @@ tools:
    - Run web searches only after an instrument-and-observe pass, never before.
 6. **If** this iteration applied a fix:
    - Verify that `git grep --untracked -F '[DEBUG-OBSERVE]'` over the source returns nothing.
+   - Before each run, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
    - Run `bkit tests changed --fallback=bkit:gate:static-unit`, and record pass or fail in the log entry.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
 7. Log the step: append the entry at EOF with Bash `echo {log entry} >> {output}`.
@@ -124,7 +125,7 @@ Verdict: PASS | CONCERNS | FAIL [Initially set to PENDING.]
 
 ## Soak Log
 
-[An append-only flat log with one line per entry, in the order the events happened. An entry is `DONE — {instrument|fix}: {what} — {evidence / expected effect}` or `BLOCKED — {what} — {reason}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened. An entry is `DONE — {instrument|fix}: {what} — {evidence / expected effect}` or `BLOCKED — {what} — {reason}`. A run's entry is `RUN — {command}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 ```
 
 > ⛔ **STOP** once this iteration's single step is applied and `Verdict` is set. Do not commit, push, open PRs or loop.
diff --git a/.cursor/agents/bkit-plan-review-2.md b/.cursor/agents/bkit-plan-review-2.md
index cf7596110..8b95170ca 100644
--- a/.cursor/agents/bkit-plan-review-2.md
+++ b/.cursor/agents/bkit-plan-review-2.md
@@ -60,6 +60,7 @@ tools:
    - The schemas and tables it touches, and their downstream readers (access policies such as RLS, indexes, foreign keys).
    - The public endpoints, event names and queue topics it modifies, and their producers and consumers.
 6. Classify the risk of each surface:
+   - Write each finding to the report as soon as you have it.
    - High-risk surfaces: base classes, shared utilities, schema migrations, auth middleware, billing logic, data-access policies (e.g. RLS), multi-subscriber event payloads and public type exports. Flag each one. A flagged surface that no rule below makes `CRITICAL` is `OPTIONAL`.
    - Backwards-compat boundary: a change to a public signature, schema column or event shape. A missing migration, shim or dual-write → `CRITICAL`.
    - Migration ordering: every intermediate state of a multi-step migration must work. A missing intermediate-state guard → `CRITICAL`.
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 2679f9672..5273959d8 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -45,6 +45,7 @@ Build Feature — Autonomous implementation
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
@@ -120,7 +121,7 @@ For a routed loop pause, before numbering pause questions, hold the routing outp
   ```bash
   "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
   ```
-  Expire at `remainingMs` zero, retaining retries. Unknown, held, running and ambiguous intervals consume budget.
+  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs. Stop one only by its process ID.
 - At final verdict, end the wait and remove its snapshot.
 
 An unconfigured host keeps its wait mechanism.
diff --git a/.cursor/commands/bkit-debug.md b/.cursor/commands/bkit-debug.md
index 92a850393..1e2d6838d 100644
--- a/.cursor/commands/bkit-debug.md
+++ b/.cursor/commands/bkit-debug.md
@@ -45,6 +45,7 @@ Debug Feature — Autonomous diagnosis and remediation
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
diff --git a/.cursor/commands/bkit-design.md b/.cursor/commands/bkit-design.md
index 49f3ba441..e01984d9f 100644
--- a/.cursor/commands/bkit-design.md
+++ b/.cursor/commands/bkit-design.md
@@ -44,6 +44,7 @@ Design Feature — Autonomous design phase
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.cursor/commands/bkit-plan.md b/.cursor/commands/bkit-plan.md
index 3a2a2fb5d..76b79470a 100644
--- a/.cursor/commands/bkit-plan.md
+++ b/.cursor/commands/bkit-plan.md
@@ -44,6 +44,7 @@ Plan Feature — Autonomous plan generation
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.cursor/commands/manage.md b/.cursor/commands/manage.md
index 34e07b970..db0f11795 100644
--- a/.cursor/commands/manage.md
+++ b/.cursor/commands/manage.md
@@ -575,7 +575,7 @@ Each item routes around a current engine gap:
   - Append your latest `Progress:` line verbatim to each `Build {N}:` message.
   - Run `--by=owner` only when the owner typed the answer in your chat. **If** it is refused → tell the manager, who reads your chat and records it. NEVER run an owner-only override.
   - Give each shell call one purpose, avoid stdin waits, and inspect processes by name only (`ps -o pid,comm`, never `ps aux` or `pgrep -fl`).
-  - Give background helpers a 20-minute timer and one retry. Give the workflow's own gate and `steps finish` commands no kill timer.
+  - Give background helpers a 20-minute budget (one retry): before the helper starts and at each check, run the `bkit tests progress` command in `.bkit/workflows.md` § Helper fallback accounting with `--budget-ms=1200000`. After each check, set the next one at most `remainingMs` later. Stop one only at `remainingMs` 0. Give the workflow's own gate and `steps finish` commands no kill timer.
   - Re-enter machine-lock exit 75 within 120 seconds under the same run name.
   - Start each test run once, and check on it instead of starting another.
   - **If** a gate is red only from timeouts → rerun it once before a fix round.
diff --git a/.opencode/agents/bkit-build-plan-current.md b/.opencode/agents/bkit-build-plan-current.md
index 717b27fb7..78dbe54cc 100644
--- a/.opencode/agents/bkit-build-plan-current.md
+++ b/.opencode/agents/bkit-build-plan-current.md
@@ -54,10 +54,10 @@ tools:
    - **If** the entry spans several lines → append it with a heredoc instead.
    - **If** any task `Broken` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. For each task block in the plan, record the paths, symbols and commands that its `CREATE`, `READ`, `UPDATE`, `DELETE` and `DONE WHEN` fields depend on. Together they are the task's in-scope set.
-6. Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against={CURRENT_AGAINST}`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, with that task's matched paths, needles and diff hunks.
+6. Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against={CURRENT_AGAINST}`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, with that task's matched paths and needles, and under `files` the diff hunks of each matched path.
    - **If** no task is printed → no task is affected, which ends in `Verdict` = `PASS`. Read no diff.
    - **Else** → continue with the printed tasks only.
-7. For each matched task, read the diff hunks that `currency` printed. Read no path outside that task's matched set.
+7. For each matched task, read the diff of each of its paths under `files`. Read no path outside that task's matched set.
 8. Classify each matched task against the diff:
    - `Executable` = the landed changes leave the task's approach intact. An `Executable` task is not a finding, and is not logged.
    - `Reword` = the task's approach holds, but paths, symbols or commands that the task names have moved, so its wording no longer matches.
diff --git a/.opencode/agents/bkit-build-plan-gaps-remediate-raised.md b/.opencode/agents/bkit-build-plan-gaps-remediate-raised.md
index e71b23dea..a4a32ee29 100644
--- a/.opencode/agents/bkit-build-plan-gaps-remediate-raised.md
+++ b/.opencode/agents/bkit-build-plan-gaps-remediate-raised.md
@@ -96,6 +96,7 @@ tools:
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
+   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
      - Identify why each earlier attempt failed and try a different approach.
@@ -144,7 +145,7 @@ Fixed: <integer >= 0>
 
 ## Remediation Log
 
-[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. A run's entry is `RUN — {command}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 
 SKILL — read: `{path}`
 ```
diff --git a/.opencode/agents/bkit-build-plan-gaps-remediate.md b/.opencode/agents/bkit-build-plan-gaps-remediate.md
index 5c8a507c1..49bbdb48a 100644
--- a/.opencode/agents/bkit-build-plan-gaps-remediate.md
+++ b/.opencode/agents/bkit-build-plan-gaps-remediate.md
@@ -96,6 +96,7 @@ tools:
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened` or `test-wrong`, without a log line: the tests step fixes that test, as code steps never edit planned tests.
 5. Update **Create** after each gap: append `DONE|BLOCKED` at EOF with Bash `echo {log entry} >> {output}`.
+   - Before each run of `pnpm bkit:generate`, `bkit tests changed`, the group gate and the holistic gate, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
 6. Separate first attempts from retries:
    - For each gap in `Repeat tests` or attempted in an earlier remediation log:
      - Identify why each earlier attempt failed and try a different approach.
@@ -144,7 +145,7 @@ Fixed: <integer >= 0>
 
 ## Remediation Log
 
-[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. A gap's entry is `DONE — Gap {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Gap {N}: {name / description} — {reason}`. The group gate's entry is `DONE — Group gate: exit 0 ({log path})` or `BLOCKED — Group gate: {reason}`, and the holistic gate's is `DONE — Holistic gate: exit 0 ({log path})` or `BLOCKED — Holistic gate: {reason}`. A failed generate run is `BLOCKED — bkit:generate: {first error line}`. A run's entry is `RUN — {command}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 
 SKILL — read: `{path}`
 ```
diff --git a/.opencode/agents/bkit-build-plan-tasks.md b/.opencode/agents/bkit-build-plan-tasks.md
index 75eb49ad8..008725579 100644
--- a/.opencode/agents/bkit-build-plan-tasks.md
+++ b/.opencode/agents/bkit-build-plan-tasks.md
@@ -126,15 +126,16 @@ tools:
      - **If** you find a reusable artifact mid-build → fold it in and log it, and never fork it.
 9. **If** `package.json` declares `bkit:generate` → run `pnpm bkit:generate` once after your last code edit. With a supplied helper identity, use `LOCAL_STACK_LOCK_WHO="{HELPER_WHO}" pnpm bkit:generate`. The caller commits the outputs.
    - **If** it exits non-zero → append `BLOCKED — bkit:generate: {first error line}` with Bash `echo >>`. The verdict is then `FAIL`, whatever the tasks and tests show.
-10. Run `bkit tests changed --fallback=bkit:gate:static`. Every local lint and typecheck must pass.
-    - **If** Context supplies helper identity → select `bkit tests changed --fallback=bkit:gate:static --who="{HELPER_WHO}"` instead.
-    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
+10. Run your tasks' `TEST FIRST` files and every other test file you changed, by name, then lint the files you changed and run the repo's typecheck. All must pass.
+    - Use `bkit:test:file` and `bkit:lint:file` when `package.json` declares them, else the repo's own tools with the file paths. NEVER run `bkit tests changed` or a `bkit:gate:*` script: the workflow runs the gate.
+    - Before each run, append `RUN — {command}` to the log with Bash `echo >>`. The helper timer counts a new log line as progress.
+    - Before you set `Verdict`, wait for every run you started to end, or stop it by its process ID. NEVER hand back while one is alive.
 11. **If** the tasks are verified (their tests pass) **and** the work found gotchas → append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 12. Set `Verdict` in **Create** with `Edit`:
     - Write no attempt number, timestamp, invocation id or model name into the log or the header. The workflow records them.
-    - `PASS` = every pending task has a `DONE` log entry, and local lint and typecheck pass.
+    - `PASS` = every pending task has a `DONE` log entry, and your own test files, lint and typecheck pass.
     - `HANDOVER` = at least one pending task has neither a `DONE` nor a `BLOCKED` log entry, whether or not another task ended `BLOCKED`. When the turn cap is near, stop after the current task's log line and set this verdict. The caller re-runs with a fresh brief.
-    - `FAIL` = every pending task has a `DONE` or `BLOCKED` log entry, and at least one of these holds: a task ends `BLOCKED` with no later `DONE`, **or** the log holds a `BLOCKED — bkit:generate` line, **or** local lint or typecheck fails.
+    - `FAIL` = every pending task has a `DONE` or `BLOCKED` log entry, and at least one of these holds: a task ends `BLOCKED` with no later `DONE`, **or** the log holds a `BLOCKED — bkit:generate` line, **or** one of your own test files, lint or typecheck fails.
 
 **Output format:**
 
@@ -153,6 +154,7 @@ DONE — TASK {N}: {title} — {outcome} ({path or commit ref})
 BLOCKED — TASK {N}: {title} — {reason}
 BLOCKED — TASK {N}: test `{file}` `{name}` — {why}
 BLOCKED — bkit:generate: {first error line}
+RUN — {command}
 SKILL — read: `{path}`
 ```
 
diff --git a/.opencode/agents/bkit-debug-failure-remediate.md b/.opencode/agents/bkit-debug-failure-remediate.md
index 3f6b176b6..b263b34eb 100644
--- a/.opencode/agents/bkit-debug-failure-remediate.md
+++ b/.opencode/agents/bkit-debug-failure-remediate.md
@@ -91,6 +91,7 @@ tools:
    - Task-runner / build config → merge both sides' task definitions.
    - Ordered database migrations → resequence each new file to sort after every migration applied upstream.
 7. Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass.
+   - Before each run, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
    - **If** any declared live tests were failing → the remediation is done only when those same live tests pass.
 8. **If** the last local test run has failures → document the errors in the output, and set `Verdict` = `FAIL`.
@@ -113,7 +114,7 @@ Verdict: PASS | CONCERNS | FAIL [Initially set to PENDING.]
 
 ## Remediation Log
 
-[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. An entry is `DONE — Step {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Step {N}: {name / description} — {reason}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened, so `DONE` and `BLOCKED` lines mix. An entry is `DONE — Step {N}: {name / description} — {outcome} ({path or commit ref})` or `BLOCKED — Step {N}: {name / description} — {reason}`. A run's entry is `RUN — {command}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 ```
 
 > ⛔ **STOP** once the diagnosis fixes are applied and `Verdict` is set. Do not re-diagnose the failure.
diff --git a/.opencode/agents/bkit-debug-failure-soak.md b/.opencode/agents/bkit-debug-failure-soak.md
index 294452bef..1f48530c2 100644
--- a/.opencode/agents/bkit-debug-failure-soak.md
+++ b/.opencode/agents/bkit-debug-failure-soak.md
@@ -101,6 +101,7 @@ tools:
    - Run web searches only after an instrument-and-observe pass, never before.
 6. **If** this iteration applied a fix:
    - Verify that `git grep --untracked -F '[DEBUG-OBSERVE]'` over the source returns nothing.
+   - Before each run, and before each run again after exit 81, append `RUN — {command}` to the log with Bash `echo >>`.
    - Run `bkit tests changed --fallback=bkit:gate:static-unit`, and record pass or fail in the log entry.
    - **If** `bkit tests changed` exits 81 → another run holds the machine-wide tests lock, or the machine's load stays at or above its limit: run the command again. A wait is not a failure or a reason to edit code.
 7. Log the step: append the entry at EOF with Bash `echo {log entry} >> {output}`.
@@ -125,7 +126,7 @@ Verdict: PASS | CONCERNS | FAIL [Initially set to PENDING.]
 
 ## Soak Log
 
-[An append-only flat log with one line per entry, in the order the events happened. An entry is `DONE — {instrument|fix}: {what} — {evidence / expected effect}` or `BLOCKED — {what} — {reason}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
+[An append-only flat log with one line per entry, in the order the events happened. An entry is `DONE — {instrument|fix}: {what} — {evidence / expected effect}` or `BLOCKED — {what} — {reason}`. A run's entry is `RUN — {command}`. Empty in the stub, and filled by appending with Bash `echo >>` as the work goes.]
 ```
 
 > ⛔ **STOP** once this iteration's single step is applied and `Verdict` is set. Do not commit, push, open PRs or loop.
diff --git a/.opencode/agents/bkit-plan-review-2.md b/.opencode/agents/bkit-plan-review-2.md
index e6199c876..ddf7fbbe5 100644
--- a/.opencode/agents/bkit-plan-review-2.md
+++ b/.opencode/agents/bkit-plan-review-2.md
@@ -61,6 +61,7 @@ tools:
    - The schemas and tables it touches, and their downstream readers (access policies such as RLS, indexes, foreign keys).
    - The public endpoints, event names and queue topics it modifies, and their producers and consumers.
 6. Classify the risk of each surface:
+   - Write each finding to the report as soon as you have it.
    - High-risk surfaces: base classes, shared utilities, schema migrations, auth middleware, billing logic, data-access policies (e.g. RLS), multi-subscriber event payloads and public type exports. Flag each one. A flagged surface that no rule below makes `CRITICAL` is `OPTIONAL`.
    - Backwards-compat boundary: a change to a public signature, schema column or event shape. A missing migration, shim or dual-write → `CRITICAL`.
    - Migration ordering: every intermediate state of a multi-step migration must work. A missing intermediate-state guard → `CRITICAL`.
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index be79600f9..8857a7862 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -49,6 +49,7 @@ $ARGUMENTS
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=build --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
@@ -124,7 +125,7 @@ For a routed loop pause, before numbering pause questions, hold the routing outp
   ```bash
   "{BKIT}" tests progress --who="{HELPER_WHO}" --checkout="{WORKTREE_PATH}" --invocation="{HELPER_INVOCATION}" --budget-ms="{HELPER_BUDGET_MS}" --snapshot="{HELPER_SNAPSHOT}"
   ```
-  Expire at `remainingMs` zero, retaining retries. Unknown, held, running and ambiguous intervals consume budget.
+  Expire at `remainingMs` zero, retaining retries. Until then, changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it. Before the restart, confirm that the old helper has ended and that no command it started still runs. Stop one only by its process ID.
 - At final verdict, end the wait and remove its snapshot.
 
 An unconfigured host keeps its wait mechanism.
diff --git a/.opencode/commands/bkit-debug.md b/.opencode/commands/bkit-debug.md
index be0f9f617..36562bdab 100644
--- a/.opencode/commands/bkit-debug.md
+++ b/.opencode/commands/bkit-debug.md
@@ -49,6 +49,7 @@ $ARGUMENTS
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path or message becomes it), checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=debug --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
   - Steps 1-2 resolve and persist the evidence selection before the run resumes.
diff --git a/.opencode/commands/bkit-design.md b/.opencode/commands/bkit-design.md
index 36449c075..bc4fcd73c 100644
--- a/.opencode/commands/bkit-design.md
+++ b/.opencode/commands/bkit-design.md
@@ -48,6 +48,7 @@ $ARGUMENTS
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.opencode/commands/bkit-plan.md b/.opencode/commands/bkit-plan.md
index 1cc968286..0501fd155 100644
--- a/.opencode/commands/bkit-plan.md
+++ b/.opencode/commands/bkit-plan.md
@@ -48,6 +48,7 @@ $ARGUMENTS
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Friction:** Watch own context and subagent returns for manual installs, agent rework, repeated tool failures, destructive backouts → append rows to `.bkit/friction.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom) → continue or escalate; an owner pause is not friction, so do not log one; logging does not replace **Failure Path**.
+- **Provider stop:** **If** the model provider stops a helper (a refusal, not a turn limit) → before the restart, confirm the old helper has ended and no command it started still runs; stop one only by process ID. Start it once more in a fresh context. **If** stopped again → **Failure Path**, provider's message verbatim.
 - **Finish:** `bkit steps finish` checks artifacts and row, writes the row, commits, prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`.
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
diff --git a/.opencode/commands/manage.md b/.opencode/commands/manage.md
index a04135005..b08e66b1f 100644
--- a/.opencode/commands/manage.md
+++ b/.opencode/commands/manage.md
@@ -571,7 +571,7 @@ Each item routes around a current engine gap:
   - Append your latest `Progress:` line verbatim to each `Build {N}:` message.
   - Run `--by=owner` only when the owner typed the answer in your chat. **If** it is refused → tell the manager, who reads your chat and records it. NEVER run an owner-only override.
   - Give each shell call one purpose, avoid stdin waits, and inspect processes by name only (`ps -o pid,comm`, never `ps aux` or `pgrep -fl`).
-  - Give background helpers a 20-minute timer and one retry. Give the workflow's own gate and `steps finish` commands no kill timer.
+  - Give background helpers a 20-minute budget (one retry): before the helper starts and at each check, run the `bkit tests progress` command in `.bkit/workflows.md` § Helper fallback accounting with `--budget-ms=1200000`. After each check, set the next one at most `remainingMs` later. Stop one only at `remainingMs` 0. Give the workflow's own gate and `steps finish` commands no kill timer.
   - Re-enter machine-lock exit 75 within 120 seconds under the same run name.
   - Start each test run once, and check on it instead of starting another.
   - **If** a gate is red only from timeouts → rerun it once before a fix round.
diff --git a/DETAILS.md b/DETAILS.md
index b5e1405cc..67479dbe7 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>384 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3187 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3190 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/dist/commands/lib.js b/dist/commands/lib.js
index 774043563..d4bcbfea2 100644
--- a/dist/commands/lib.js
+++ b/dist/commands/lib.js
@@ -404,10 +404,19 @@ function subdirs(dir) {
         .filter((e) => e.isDirectory())
         .map((e) => e.name);
 }
+/** `fs.lstatSync`, or undefined when nothing is at `file`; a path through a file counts as missing. */
+export function lstatIfThere(file) {
+    try {
+        return fs.lstatSync(file, { throwIfNoEntry: false });
+    }
+    catch (err) {
+        if (err instanceof Error && "code" in err && err.code === "ENOTDIR")
+            return undefined;
+        throw err;
+    }
+}
 /** `inProgressWorkflow` of a run in a real folder; undefined when the folder is a symbolic link. */
-const unlinkedWorkflow = (file) => fs.lstatSync(path.dirname(file), { throwIfNoEntry: false })?.isSymbolicLink()
-    ? undefined
-    : inProgressWorkflow(file);
+const unlinkedWorkflow = (file) => lstatIfThere(path.dirname(file))?.isSymbolicLink() ? undefined : inProgressWorkflow(file);
 /** The IN_PROGRESS runs among `files`, each a `status.jsonl` under the checkout `top`. */
 function inProgressRuns(top, files) {
     const found = [];
diff --git a/dist/commands/workflow/tasks.js b/dist/commands/workflow/tasks.js
index 8d3c995c6..5061874d9 100644
--- a/dist/commands/workflow/tasks.js
+++ b/dist/commands/workflow/tasks.js
@@ -772,7 +772,8 @@ export const tasksCommand = {
                 plan: "the plan file read, as given",
                 base: "the commit the plan was written against",
                 against: "the commit landed changes were judged on",
-                tasks: "each matched task ({task, group, paths, needles, hunks}): the changed paths and the needles that moved, and the diff over those paths only",
+                tasks: "each matched task ({task, group, paths, needles}): the changed paths and the needles that moved",
+                files: "each matched path ({path, hunks}) once: its diff, which every task naming it shares",
             },
             exitCodes: {
                 [EXIT_DIFF_FAILED]: "--base or --against does not resolve, or git diff failed",
@@ -842,20 +843,17 @@ export const tasksCommand = {
                         : [...new Set(needles.flatMap((needle) => needleMoves(needle)))].sort();
                     if (matched.length === 0)
                         continue;
-                    const diff = runGit(top, ["diff", "--no-renames", range, "--", ...matched]);
+                    tasks.push({ task: task.task, group: task.group, paths: matched, needles });
+                }
+                const files = [...new Set(tasks.flatMap((t) => t.paths))].sort().map((file) => {
+                    const diff = runGit(top, ["diff", "--no-renames", range, "--", file]);
                     if (!diff.ok)
                         throw new CommandError(EXIT_DIFF_FAILED, `git diff ${range} failed: ${diff.stderr}`);
-                    tasks.push({
-                        task: task.task,
-                        group: task.group,
-                        paths: matched,
-                        needles,
-                        hunks: diff.stdout === "" ? [] : diff.stdout.split("\n"),
-                    });
-                }
+                    return { path: file, hunks: diff.stdout === "" ? [] : diff.stdout.split("\n") };
+                });
                 for (const t of tasks)
                     ctx.log(`TASK ${t.task}: ${t.paths.join(", ")}`);
-                ctx.emit({ plan: planArg, base, against, tasks });
+                ctx.emit({ plan: planArg, base, against, tasks, files });
                 return EXIT.OK;
             },
         },
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index 457e0d5dc..efa8a1526 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -1935,7 +1935,9 @@ function helperObservation(value) {
     return { state: "unknown", identity: null };
 }
 function progressSnapshot(value) {
-    if (!progressRecord(value) || value.schema !== 1)
+    if (!progressRecord(value) || value.schema !== 2)
+        return false;
+    if (value.activity !== null && (typeof value.activity !== "string" || !value.activity))
         return false;
     for (const key of ["who", "checkout", "invocation", "host", "clock"]) {
         if (typeof value[key] !== "string" || value[key].length === 0)
@@ -1947,39 +1949,47 @@ function progressSnapshot(value) {
         "nowMs",
         "creditedWaitMs",
         "chargedMs",
+        "extendedMs",
         "remainingMs",
     ]) {
         if (typeof value[key] !== "number" || !Number.isFinite(value[key]) || value[key] < 0)
             return false;
     }
-    const { budgetMs, startedMs, nowMs, creditedWaitMs, chargedMs, remainingMs } = value;
+    const { budgetMs, startedMs, nowMs, creditedWaitMs, chargedMs, extendedMs, remainingMs } = value;
     if (typeof budgetMs !== "number" ||
         typeof startedMs !== "number" ||
         typeof nowMs !== "number" ||
         typeof creditedWaitMs !== "number" ||
         typeof chargedMs !== "number" ||
+        typeof extendedMs !== "number" ||
         typeof remainingMs !== "number")
         return false;
     return (budgetMs > 0 &&
         nowMs >= startedMs &&
-        Math.abs(nowMs - startedMs - creditedWaitMs - chargedMs) < 0.01 &&
+        Math.abs(nowMs - startedMs - creditedWaitMs - chargedMs - extendedMs) < 0.01 &&
         remainingMs === Math.max(0, budgetMs - chargedMs) &&
         helperObservation(value).state === value.state &&
         (value.state !== "waiting" || waitIdentity(value.identity)));
 }
-/** Charge every interval except two observations of the same verified waiting instance. */
+/**
+ * Charge every interval except two observations of the same verified waiting instance.
+ * A changed fingerprint or a running test gives all charged time back, unless the budget
+ * had already run out.
+ */
 export function helperProgressBudget(input) {
-    const { previous, observation, nowMs, ...scope } = input;
+    const { previous, observation, nowMs, activity = null, ...scope } = input;
     const current = helperObservation(observation);
     const validClock = Number.isFinite(nowMs) && nowMs >= 0 && scope.clock.length > 0;
     const base = {
-        schema: 1,
+        schema: 2,
+        activity,
         ...scope,
         ...current,
         startedMs: validClock ? nowMs : 0,
         nowMs: validClock ? nowMs : 0,
         creditedWaitMs: 0,
         chargedMs: 0,
+        extendedMs: 0,
         remainingMs: scope.budgetMs,
     };
     if (validClock && previous === null)
@@ -2011,12 +2021,17 @@ export function helperProgressBudget(input) {
         current.identity.ticket === previous.identity.ticket;
     const interval = nowMs - previous.nowMs;
     const creditedWaitMs = previous.creditedWaitMs + (continuous ? interval : 0);
-    const chargedMs = previous.chargedMs + (continuous ? 0 : interval);
+    const charged = previous.chargedMs + (continuous ? 0 : interval);
+    const changed = activity !== null && previous.activity !== null && activity !== previous.activity;
+    const restored = previous.remainingMs > 0 && (changed || current.state === "running");
+    const chargedMs = restored ? 0 : charged;
     return {
         ...base,
+        activity: activity ?? previous.activity,
         startedMs: previous.startedMs,
         creditedWaitMs,
         chargedMs,
+        extendedMs: previous.extendedMs + (restored ? charged : 0),
         remainingMs: Math.max(0, scope.budgetMs - chargedMs),
     };
 }
@@ -2046,6 +2061,34 @@ function observeHelper(who, checkout, log) {
         return { state: "ambiguous", identity: null };
     return helperObservation(matches[0]);
 }
+/** Records the engine writes on its own, which show no progress of a helper. */
+const ENGINE_RECORDS = [
+    /^docs\/plans\/(?:.*\/)?(?:status\.jsonl|\.lock)$/,
+    /^\.bkit\/[^/]+\.jsonl$/,
+];
+/**
+ * `HEAD` plus the path, size and modification time of every changed or untracked file
+ * that git does not ignore in `checkout`, hashed; null when git cannot read them.
+ */
+function helperActivity(checkout, snapshot, log) {
+    const top = git(checkout, ["rev-parse", "--show-toplevel"]);
+    const head = top && git(top, ["rev-parse", "-q", "--verify", "HEAD"]);
+    const edited = top && git(top, ["diff", "--name-only", "--no-renames", "-z", "HEAD"]);
+    const untracked = top && git(top, ["ls-files", "--others", "--exclude-standard", "-z"]);
+    if (!top || head === null || edited === null || untracked === null) {
+        log(`no helper activity readable: git cannot read ${checkout}`);
+        return null;
+    }
+    const own = path.relative(top, snapshot);
+    const hash = createHash("sha256").update(head);
+    for (const file of [...new Set(`${edited}\0${untracked}`.split("\0"))].sort()) {
+        if (!file || file === own || ENGINE_RECORDS.some((record) => record.test(file)))
+            continue;
+        const stat = fs.lstatSync(path.join(top, file), { throwIfNoEntry: false });
+        hash.update(`\0${file}\0${stat ? `${stat.size} ${stat.mtimeMs}` : "gone"}`);
+    }
+    return hash.digest("hex");
+}
 function helperClock(log) {
     try {
         if (process.platform === "linux")
@@ -2105,7 +2148,7 @@ export const testsCommand = {
         changed: testsChangedVerb,
         jump: testsJumpVerb,
         progress: {
-            summary: "Observe one helper and charge its fallback budget, excluding only continuously verified tests-lock waits.",
+            summary: "Observe one helper and charge its fallback budget, excluding continuously verified tests-lock waits; a changed checkout or a running test restores an unspent budget.",
             use: "by-hand",
             flags: [
                 { name: "who", type: "string", required: true, help: "exact gate run name" },
@@ -2134,6 +2177,7 @@ export const testsCommand = {
                 state: "waiting, held, running, ambiguous or unknown for this helper",
                 creditedWaitMs: "continuously verified waiting milliseconds excluded from the fallback budget",
                 chargedMs: "elapsed milliseconds charged to the fallback budget",
+                extendedMs: "charged milliseconds given back for changed files or a running test",
                 remainingMs: "remaining charged fallback budget in milliseconds",
             },
             run: async (ctx) => {
@@ -2169,6 +2213,7 @@ export const testsCommand = {
                         invocation,
                         budgetMs,
                         observation,
+                        activity: helperActivity(checkout, file, ctx.log),
                         host: os.hostname(),
                         clock: helperClock(ctx.log),
                         nowMs: Number(process.hrtime.bigint()) / 1e6,
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 917519f51..e035f5941 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -35,7 +35,7 @@ import { minPushOutside, minPushPathspecs } from "../ci/ci.js";
 import { requiredPushGate, runPushGate } from "../ci/push-gate.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { fetchDev, landDir, pushToDev, sleep } from "../land.js";
-import { CommandError, DEV, EXIT, git, isManagedRun, isSharedBranch, managedRunFor, parseJson, repoRoot, runGh, runGit, statusLocation, statusRelPath, } from "../lib.js";
+import { CommandError, DEV, EXIT, git, isManagedRun, isSharedBranch, lstatIfThere, managedRunFor, parseJson, repoRoot, runGh, runGit, statusLocation, statusRelPath, } from "../lib.js";
 import { syncLocalDev } from "./local-dev.js";
 import { classifyAt } from "./runtime.js";
 import { anchorBkitStatus, inRepoFile, maybePruneDisk, pushBranch, readAnchor, restoreBranchRows, stampAnchor, } from "./branches.js";
@@ -3115,7 +3115,7 @@ const notCheckoutFile = (name) => new CommandError(EXIT_NO_INPUT, `${name} is no
  * the file's folder are resolved first, so a checkout below a linked path matches itself.
  */
 function checkoutText(tops, abs, name) {
-    if (!fs.lstatSync(abs, { throwIfNoEntry: false }))
+    if (!lstatIfThere(abs))
         return undefined;
     const real = path.join(fs.realpathSync.native(path.dirname(abs)), path.basename(abs));
     for (const top of tops) {
@@ -3130,12 +3130,15 @@ function checkoutText(tops, abs, name) {
  * is, or can be created, inside the checkout `top` (a real path).
  */
 function checkInputTarget(top, abs, name) {
-    const existing = fs.lstatSync(abs, { throwIfNoEntry: false });
+    const existing = lstatIfThere(abs);
     let dir = path.dirname(abs);
-    while (!fs.lstatSync(dir, { throwIfNoEntry: false }))
+    while (!lstatIfThere(dir))
         dir = path.dirname(dir);
-    // A link to a missing folder leads nowhere the checkout holds.
-    if (top === undefined || !fs.existsSync(dir) || existing?.isFile() === false)
+    // A link to a missing folder leads nowhere the checkout holds, and a file holds no folder.
+    if (top === undefined ||
+        !fs.existsSync(dir) ||
+        !fs.statSync(dir).isDirectory() ||
+        existing?.isFile() === false)
         throw notCheckoutFile(name);
     const within = path.relative(top, fs.realpathSync.native(dir));
     if (within.split(path.sep)[0] === ".." || path.isAbsolute(within))
@@ -3299,10 +3302,10 @@ function failedRunHandovers(ctx, status) {
             if (workflow === "build") {
                 const run = local.filter((r) => r.type === "workflow-started" && r.workflow === workflow && time(r) <= time(row)).length;
                 const moved = `build-run-${run}/${name}`;
-                if (fs.lstatSync(path.join(dir, moved), { throwIfNoEntry: false }))
+                if (lstatIfThere(path.join(dir, moved)))
                     name = moved;
             }
-            if (!fs.lstatSync(path.join(dir, name), { throwIfNoEntry: false }))
+            if (!lstatIfThere(path.join(dir, name)))
                 return null;
             const read = inRepoFile(top, `${prefix}${name}`);
             if (read === null)
diff --git a/dist/install/modules/core.js b/dist/install/modules/core.js
index 036c40501..3516f5526 100644
--- a/dist/install/modules/core.js
+++ b/dist/install/modules/core.js
@@ -1876,7 +1876,7 @@ export function detectGateAdvisories(cwd) {
         findings.push({
             id: changedId,
             severity: "advisory",
-            detect: `package.json does not declare \`${BKIT_GATE_CHANGED_SCRIPT}\`, so \`/bkit-build\` and \`/bkit-debug\` agents run a whole gate (\`bkit:gate:static\` or \`bkit:gate:static-unit\`) after every change instead of checking only what changed.`,
+            detect: `package.json does not declare \`${BKIT_GATE_CHANGED_SCRIPT}\`, so the fixing helpers of \`/bkit-build\` and \`/bkit-debug\` run the whole \`bkit:gate:static-unit\` after every change instead of checking only what changed.`,
             action: `Add \`${BKIT_GATE_CHANGED_SCRIPT}\` to package.json. \`bkit tests changed\` calls it with the changed files as its arguments (repo-relative paths: uncommitted, untracked and committed since the step began; deleted files left out) and never with none. It runs the tests that import those files, the tests that name their paths, and the static checks (lint, format, typecheck) on those files, exiting 0 when clean. Vitest + ESLint example, with \`scripts/gate-changed.sh\` holding \`vitest related --run "$@" && eslint --max-warnings=0 --no-error-on-unmatched-pattern "$@" && prettier --check --ignore-unknown "$@"\`:\n\n    "${BKIT_GATE_CHANGED_SCRIPT}": "sh scripts/gate-changed.sh"\n\n\`vitest related\` finds only importers; also run the tests that read a changed file by its path (a text search of the test files for each path). For a copy-and-own reference with commented monorepo, multi-runner batching, runner-config widening and scoped integration examples, see \`.bkit/templates/scripts/ci/bkit-gate-changed.mjs\`. The orchestrator's group gate, pre-push and CI still run the whole gates. To keep the whole gate on every change, add \`${changedId}\` to \`bkit.advisories.ignore\` in package.json.\n\n${GATE_CONTENTS_NOTE}`,
         });
     }
diff --git a/dist/render/hosts.js b/dist/render/hosts.js
index 744706d34..3b6ae32b8 100644
--- a/dist/render/hosts.js
+++ b/dist/render/hosts.js
@@ -580,7 +580,7 @@ export const ANTIGRAVITY_AGENTS_DIR = ".agents/plugins/bkit/agents";
  * Antigravity's native `invoke_subagent` always starts fresh (no parent history) and
  * `run_command` runs every command in a fresh shell with no persistent `cd`.
  */
-const ANTIGRAVITY_SUBAGENT_PROTOCOL = '- **Subagent spawns:** Spawn every subagent (including fresh dispatches, retries, and re-asks) in a fresh context, never by reading its prompt into your own context. Resolve one effective `<model>` and `<effort>` first: read the role default `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md`, and let any explicit dispatch pin override that default. Compare both model and effort with your current session: only when the session matches both model and effort, spawn privately with `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`). Whenever the effective model or effort differs from the session, this skill explicitly instructs you to call the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`) with a `<= 24`-character lowercase worker `name` (drop the `bkit-<phase>-` prefix, since bkit prompt names can exceed 24 characters) and repeat that exact `<model>-<effort>` ID in the `brief`, then end your turn or call `swarm_wait` until the worker posts its board reply before calling `swarm` (`action: "kill"`). When the effective model or effort differs and the exact `swarm` route is unavailable, report which `<model>-<effort>` could not be started and leave the role pending; never silently fall back to `invoke_subagent` or an inherited model or effort. NEVER pass `Model: "pro"` to `invoke_subagent` (`"pro"` resolves to Hydrogen, downgrading Carbon and Neon). Tell the subagent in `Prompt` / `brief` to read and follow `.agents/plugins/bkit/agents/<name>.md`, pass the step\'s `Context` / `Read` / `Update` / `Create` paths, and note that `run_command` does not persist `cd` across calls. Use `send_message` with the returned `conversationId` (or `@name` on the swarm board) to continue or re-ask an already-spawned subagent; any fresh retry or re-ask follows this same rule.\n' +
+const ANTIGRAVITY_SUBAGENT_PROTOCOL = '- **Subagent spawns:** Spawn every subagent (including fresh dispatches, retries, and re-asks) in a fresh context, never by reading its prompt into your own context. Resolve one effective `<model>` and `<effort>` first: read the role default `model:` and `effort:` from `.agents/plugins/bkit/agents/<name>.md`, and let any explicit dispatch pin override that default. Compare both model and effort with your current session: only when the session matches both model and effort, spawn privately with `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`). Whenever the effective model or effort differs from the session, this skill explicitly instructs you to call the `swarm` tool (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`) with a `<= 24`-character lowercase worker `name` (drop the `bkit-<phase>-` prefix, since bkit prompt names can exceed 24 characters) and repeat that exact `<model>-<effort>` ID in the `brief`, then end your turn or call `swarm_wait` until the worker posts its board reply before calling `swarm` (`action: "kill"`). Before a `swarm` start, call `swarm` with `action: "models"` and check that the list holds `<model>-<effort>`. If the model list cannot be read, start the helper without this check. When `<model>-<effort>` is not on the model list, `gemini-4-carbon` replaces only a missing `gemini-4-neon`: use its ID at the same effort but at most `high` in the call and the `brief`, and record both IDs with `bkit status row --type=model-fallback` (the run\'s `--file` and `--workflow`, and `--field=from=<missing ID> --field=to=<fallback ID>`). When that fallback ID is missing from the list too, report both IDs and leave the role pending. For any other model that is not on the list, report its ID and leave the role pending. When the effective model or effort differs and the exact `swarm` route is unavailable, report which `<model>-<effort>` could not be started and leave the role pending; never silently fall back to `invoke_subagent` or an inherited model or effort. NEVER pass `Model: "pro"` to `invoke_subagent` (`"pro"` resolves to Hydrogen, downgrading Carbon and Neon). Tell the subagent in `Prompt` / `brief` to read and follow `.agents/plugins/bkit/agents/<name>.md`, pass the step\'s `Context` / `Read` / `Update` / `Create` paths, and note that `run_command` does not persist `cd` across calls. Use `send_message` with the returned `conversationId` (or `@name` on the swarm board) to continue or re-ask an already-spawned subagent; any fresh retry or re-ask follows this same rule; give a replacement a new `name`.\n' +
     '- **Shell cwd:** `run_command` runs each command in a fresh shell (no persistent `cd`). Prefix worktree commands with `cd "{WORKTREE_PATH}" && ...` and do not treat a fresh shell starting in the repository root as a **Failure Path**.\n';
 /**
  * Antigravity command/skill invocation rewrite.
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 8a382b987..df1e721c2 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -128,7 +128,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>384 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3187 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3190 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -285,7 +285,7 @@ flowchart LR
       end
       n_bkit_core_engine_commands_install_doctor[".bkit/core/engine/commands/install/doctor<br/>12 symbols · 1 files"]
       n_bkit_core_engine_commands_land["land<br/>17 symbols · 1 files"]
-      n_bkit_core_engine_commands_lib["lib<br/>120 symbols · 1 files"]
+      n_bkit_core_engine_commands_lib["lib<br/>121 symbols · 1 files"]
       n_bkit_core_engine_commands_setup_setup[".bkit/core/engine/commands/setup/setup<br/>11 symbols · 1 files"]
       n_bkit_core_engine_commands_tips["tips<br/>4 symbols · 1 files"]
       subgraph gn_bkit_core_engine_commands_workflow[".bkit/core/engine/commands/workflow"]
@@ -328,7 +328,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>39 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_test_identity["test-identity<br/>34 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_test_proof["test-proof<br/>42 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_tests["tests<br/>144 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_tests["tests<br/>146 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>49 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>22 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
@@ -378,7 +378,7 @@ flowchart LR
   nscripts_gate["scripts/gate<br/>100 symbols · 4 files"]
   nscripts_harvest["scripts/harvest<br/>177 symbols · 3 files"]
   n_bkit_core_engine_commands_workflow_branches -->|133| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_workflows -->|120| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_workflows -->|124| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|84| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_decisions -->|75| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_worktrees -->|62| n_bkit_core_engine_commands_lib
@@ -418,9 +418,9 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_counters -->|25| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_status -->|25| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_test_proof -->|25| n_bkit_core_engine_commands_workflow_test_identity
+  n_bkit_core_engine_commands_workflow_tests -->|25| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_checks_before_repo -->|24| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_run_facts -->|24| n_bkit_core_engine_shared_chats
-  n_bkit_core_engine_commands_workflow_tests -->|24| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests -->|24| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_worktrees -->|24| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_checks_after_tools -->|23| n_bkit_core_engine_install_project_docs
diff --git a/docs/data-schema.md b/docs/data-schema.md
index a521dfa44..0ff5a0769 100644
--- a/docs/data-schema.md
+++ b/docs/data-schema.md
@@ -74,7 +74,7 @@ flowchart LR
 
 ## Private outbox records
 
-Helper progress snapshots are private per-dispatch files marked `kind: bkit-helper-progress`. Schema 1 binds `who`, `checkout`, `invocation`, `budgetMs`, host and monotonic clock domain to the latest state and process identity. It stores `startedMs`, `nowMs`, `creditedWaitMs`, `chargedMs` and `remainingMs`. Initialize before dispatch, poll during host waits and remove after the helper ends. A fresh invocation starts fresh accounting. Unknown or ambiguous identity cannot earn waiting credit.
+Helper progress snapshots are private per-dispatch files marked `kind: bkit-helper-progress`. Schema 2 binds `who`, `checkout`, `invocation`, `budgetMs`, host and monotonic clock domain to the latest state and process identity. It stores `startedMs`, `nowMs`, `creditedWaitMs`, `chargedMs`, `extendedMs` (charged time given back for progress), `remainingMs` and `activity`, a hash of `HEAD` and the changed and untracked files that Git does not ignore, without the engine's own records (null when Git cannot read the checkout). Initialize before dispatch, poll during host waits and remove after the helper ends. A fresh invocation starts fresh accounting. Unknown or ambiguous identity cannot earn waiting credit.
 
 Each local `bkit tests run` allocates invocation-private execution log and report paths before waiting on the tests lock or running the gate. On completion, `--file` seals the raw log and every JUnit report into `bkit-outbox/gate-evidence/{id}/` with `manifest.json` before appending the formal `test-run` row and publishing the requested `--log`, `{log}.reports/` and `--artifact` compatibility views; a raw-75 queue-only contender writes neither a capture nor compatibility views. Optional failed-file diagnosis (`bkit tests base --diagnose`) adds `diagnostic` to the base-check output while leaving top-level plain-base counts on `{log}.reports/`. When the journal, workflow, active-run boundary and normalized `--log` match multiple formal candidates, `diagnostic` returns `verdict: "unknown"`, `sourceStatus: "unverified"`, `evidenceStatus: "unverified"`, `formalFailures: null`, `originalCases: []` and `files: []`, preserving every candidate row and capture. For a single selected candidate, `sourceCommit` names its `tested` snapshot, `sourceStatus` is `verified`, `changed` or `unverified` (exempting proven command-owned formal outputs and unchanged recorded `--out` receipts), `evidenceStatus` is `complete` when the bound capture verifies and accounts for `formalFailures`, `originalCases` preserves captured JUnit failure occurrences in inventory order, and `bkit-outbox/gate-diagnostics/{id}/` stores `runs/diag-*/` per-file logs and `result.json` plus timestamp-sequence-random `receipts/*.json` provenance. Its cause remains `unknown`.
 
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 8d672923c..8d018b339 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -670,3 +670,8 @@
 {"schema":3,"ts":1798762402510,"firstTs":1798762402510,"updates":1,"kind":"failure","key":"launcher-stops-with-eacces-on-an-unreadable-bkit-env","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":[".bkit/core/engine/commands/launch.ts"],"status":"OPEN","type":"issue","category":"observability","severity":"LOW","summary":"The launchers stop with EACCES when `.bkit/.env` cannot be read","description":"With file mode 000 on `.bkit/.env`, `bkit cursor`, `bkit opencode` and `bkit antigravity` stop with the raw EACCES error instead of printing a `[bkit]` warning that says what to do."}
 {"schema":3,"ts":1798773533271,"firstTs":1798773533271,"updates":1,"kind":"failure","key":"ship-step-2-gate-refuses-copied-pending-line","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["1374-put-failed-run","#1374","#1004 — Workflows: one start command for Step 1 of every workflow","https://github.com/cbartens/bkit/issues/1004",".bkit/core/workflows/bkit-ship.md",".bkit/core/engine/commands/workflow/steps.ts"],"category":"correctness","severity":"LOW","status":"OPEN","summary":"The Step 2 gate of /bkit-ship refuses its own input file when text copied into that file holds a leftover `PENDING` line","description":"The input file holds copied text, such as the issue, its comments and a failed run's handover. A copied line such as `Verdict: PENDING` makes `steps gate` report a leftover placeholder, so the run stops although the input file is complete. Read from the code, not seen in a run: none of the 28 handovers on `dev` holds such a line.","rootCause":"/bkit-ship Step 2 passes `ship-input-{RUN}.md` to `steps gate` with `--artifact`, which scans the file for leftover `PENDING` lines. /bkit-design, /bkit-plan, /bkit-build and /bkit-debug pass their input file with `--required-derived-artifact`, which skips that scan.","remediation":"Let /bkit-ship Step 2 pass its input file with `--required-derived-artifact`, as the other four workflows do. The plan of #1004 rewrites that step."}
 {"schema":3,"ts":1798766814499,"firstTs":1798766814499,"updates":1,"kind":"failure","key":"fids-parse-calls-a-build-prompt-ambiguous-when-it-links-a-second-issue","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1293",".bkit/core/engine/commands/workflow/fids.ts"],"status":"OPEN","type":"issue","category":"correctness","severity":"LOW","summary":"`bkit fids parse` stops with exit 8 when a prompt that starts with `/bkit-build #N` also links another issue","description":"Both cloud builds of managed run #1147 on 2027-01-01 hit it: the prompt began with the command and its issue, and a quoted decision linked a second issue. The command listed both issues as ambiguous, and the worker had to settle it from the text. The issue given as the command's own argument should win."}
+{"schema":3,"ts":1798778095197,"firstTs":1798778095197,"updates":1,"kind":"failure","key":"unlinked-workflow-lstat-enotdir-beats-artifact-exit-5","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tests","subagent":"bkit-build-plan-tests","model":"claude-sonnet-5-6"},"references":["1401","665b5bda6",".bkit/core/engine/commands/lib.ts"],"category":"correctness","severity":"MEDIUM","summary":"`bkit tests run --artifact` throws ENOTDIR instead of exiting 5 when a folder of the artifact path is a file, because `unlinkedWorkflow` calls `lstatSync` on it.","description":"`.bkit/core/engine/commands/lib.ts` `unlinkedWorkflow` uses `lstatSync(path.dirname(file), { throwIfNoEntry: false })`, which still throws ENOTDIR. The test `exit 5 when the artifact cannot be written; the verdict is still printed` in `.bkit/core/engine/commands/workflow/tests.test.ts` fails when run alone on unchanged source. Commit 665b5bda6 added the function.","status":"OPEN"}
+{"schema":3,"ts":1798780194071,"firstTs":1798644580210,"updates":2,"kind":"failure","key":"junit-timeout-test-kills-child-before-it-writes-its-pid-file","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["1321","https://github.com/cbartens/bkit/issues/1321",".bkit/core/engine/commands/workflow/junit.test.ts"],"category":"testing","severity":"LOW","status":"CLOSED","summary":"The junit.test.ts test for a timed-out runTestFile fails on a busy machine, because the 300 ms limit can end the helper before it writes child.pid","description":"'terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly' failed once in the Step 12 run of #1321 with ENOENT on child.pid, after 387 ms. Reproduced in a scratch copy whose helper script sleeps 1 s before it starts: the same ENOENT on every run of the old test.","rootCause":"The fake pnpm script starts node and then writes child.pid. The test gave it a fixed limit of 300 ms, so a slow start let the limit stop the process group before the script reached that line.","remediation":"The limit is now localLimit(1_500): 9 s off CI and 1.5 s under CI. The child sleeps 60 s, longer than the limit, so only the group stop can end it. All assertions are kept. With the 1 s slow start the new test passes, and it fails against an engine copy that stops only the script and not its group."}
+{"schema":3,"ts":1798786207604,"firstTs":1798786207604,"updates":1,"kind":"failure","key":"guardrails-parity-tests-write-into-the-real-guard-log-and-manager-inboxes","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":[".bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts",".bkit/core/hooks/guardrails-retry.js"],"category":"testing","severity":"MEDIUM","status":"OPEN","summary":"The guardrails parity tests append their test refusals to the checkout's real guard log and to every active manager inbox","description":"Counted on 2027-01-01: 5,042 of 5,946 rows in .git/bkit-outbox/guard/retries.jsonl carry test session or test folder names, and so do 466 of 718 lines in the inbox of managed run 1147. Counts of guard retries are wrong by that much, and a reader that wakes on a new inbox line would wake on every test run.","rootCause":"The OpenCode cases call the plugin inside the test process (lines 1595 and 2400), whose working folder is the real checkout, so logRetry finds the real Git folder.","remediation":"Run those cases with a temporary repository as the working folder, as the file's runOutside helper does."}
+{"schema":3,"ts":1798786207610,"firstTs":1798786207610,"updates":1,"kind":"failure","key":"runtime-classify-reads-codex-and-antigravity-cloud-as-local","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1416","https://github.com/cbartens/bkit/issues/936",".bkit/core/engine/commands/workflow/runtime.ts"],"category":"correctness","severity":"MEDIUM","status":"OPEN","summary":"bkit treats a Codex or Antigravity cloud session as the owner's own computer","description":"Read in the code on 2027-01-01, not reproduced. classify() knows the Cursor marker file, CLAUDE_CODE_REMOTE, GITHUB_ACTIONS and CI, and returns LOCAL for everything else. Once landing on local dev exists (#936), such a session could land on the dev of its throwaway clone and push nothing, so the work would be lost. Whether Codex Cloud sets CI was not checked.","rootCause":"classify() has no marker for Codex or Antigravity cloud sessions.","remediation":"Read CODEX_ENVIRONMENT_ID for Codex and a marker for Antigravity, with or before #936. BKIT_RUNTIME works as a stopgap."}
+{"schema":3,"ts":1798787682351,"firstTs":1798778095197,"updates":2,"kind":"failure","key":"unlinked-workflow-lstat-enotdir-beats-artifact-exit-5","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tests"},"references":["1401","665b5bda6","b817c2791",".bkit/core/engine/commands/lib.ts"],"category":"correctness","severity":"MEDIUM","status":"CLOSED","summary":"`bkit tests run --artifact` throws ENOTDIR instead of exiting 5 when a folder of the artifact path is a file, because `unlinkedWorkflow` calls `lstatSync` on it.","description":"`.bkit/core/engine/commands/lib.ts` `unlinkedWorkflow` used `lstatSync(path.dirname(file), { throwIfNoEntry: false })`, which still throws ENOTDIR. Commit 665b5bda6 added the function.","resolution":"Fixed on dev by b817c2791, which counts a path through a file as missing. The test `exit 5 when the artifact cannot be written; the verdict is still printed` passes on the #1401 branch after the merge."}
diff --git a/docs/testing.md b/docs/testing.md
index 124132ba0..1ebf372f0 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -65,7 +65,7 @@
 
 Workflow progress regressions use real temporary Git histories to distinguish substantive changes to the current plan from checkbox ticks, other plans and source changes. Task and verification input regressions use real files and symbolic links, observing outside reads and preserving plan bytes, generation markers, index, status and HEAD on refusal.
 
-Helper fallback tests use a controlled monotonic clock and isolated benign lock contention. Verified consecutive observations of the same waiting process and ticket exclude time. Running, held, ambiguous, missing or incomplete identities consume the budget. Existing deadline assertions retain their configured values.
+Helper fallback tests use a controlled monotonic clock and isolated benign lock contention. Verified consecutive observations of the same waiting process and ticket exclude time. Held, ambiguous, missing or incomplete identities consume the budget. A running test and a changed file, log lines included, restore the whole budget, and a budget at 0 stays at 0. Existing deadline assertions retain their configured values.
 
 `bkit tests base --diagnose` selects one unambiguous failed local `test-run` candidate within the active workflow boundary for the normalized `--log`, verifies its bound `localEvidence` capture and checks the checkout against its `tested` snapshot before and after running each safe failed file once. Competing same-journal same-path candidates return `verdict: "unknown"` with `formalFailures: null` and no file run, including across resume and reused-log retries, while preserving every formal row and capture. Missing, incomplete or legacy evidence keeps the selected `formalFailures` denominator and reports `evidenceStatus: "unverified"` without runner entry. Each original failure occurrence matches a distinct passing rerun case one-to-one by resolved `file`, `classname` and `name`, so two classes sharing a file and display name rerun once and receive independent proven outcomes while duplicate indistinguishable identities or missing fields stay `unknown`. Source provenance exempts newly created regular command outputs (`--log` of any suffix, all inventoried XML reports including passing-only files, `--artifact` including paths under `docs/plans/`, clamp logs) and unchanged prior diagnostic `--out` receipts while rejecting pre-existing source collisions, tracked edits and mid-run mutations. Producer-backed lock-wait and refusal fixtures verify runner entry via an external marker and preserve null file verdicts, lock classification and the absence of a formal passing row. Passing in isolation leaves `cause` `unknown`, and assertion text alone establishes neither a subprocess timeout nor machine load.
 
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 22f7a9244..4b825cc45 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -4,12 +4,12 @@
     "reason": "Q42 A: #1376 lets the manager decide what passes the three-part test (owner, 30 December 2026)"
   },
   "prompts": {
-    "ceiling": 89840,
-    "reason": "manager-approves-edits-carrying-out-owner-decision (by owner, https://github.com/cbartens/bkit/issues/1360#issuecomment-8106575762): the tests and verify prompts accept the same approvals as the other build prompts; Q37 A: 109 more words for #1316 (owner, 30 December 2026)"
+    "ceiling": 90024,
+    "reason": "Q45 A: #1401 adds the Provider stop route, the helper budget rule and the run log lines, within the 400 words for workflows and 200 for prompts that the owner approved (owner, 30 December 2026, https://github.com/cbartens/bkit/issues/1401#issuecomment-8208369064)"
   },
   "workflows": {
-    "ceiling": 58879,
-    "reason": "1192: merge dev + raised fix-loop tier wording (Q224 A, Q229 A, Q232 A); #1316, 8 words approved by the manager: Plan Convert keeps comparing a converted plan after a restart, because Step 2 holds CONVERTED from workflows input; #1374, 20 words: the five workflow input sentences name the failed run's handover (owner decision of 28 December 2026 and Q6 A of 29 December 2026, https://github.com/cbartens/bkit/issues/1147#issuecomment-8186127472)"
+    "ceiling": 59139,
+    "reason": "Q45 A: #1401 adds the Provider stop route, the helper budget rule and the run log lines, within the 400 words for workflows and 200 for prompts that the owner approved (owner, 30 December 2026, https://github.com/cbartens/bkit/issues/1401#issuecomment-8208369064)"
   },
   "managerRaises": {
     "1316": 8
