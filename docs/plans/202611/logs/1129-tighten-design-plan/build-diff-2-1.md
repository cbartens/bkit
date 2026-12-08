diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 2f7f0e427..d5b1a2a0a 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -273,9 +273,9 @@ description: "Build Feature — Autonomous implementation (Antigravity)"
          - **If** `From: verify` **and** it would take group `{GROUP}` over either cap → put it in a new group right after `{GROUP}`. Add 1 to every later group's number, in its markers and its `### TASK GROUP` heading.
          - **If** `From: holistic`, `From: tests` **or** `From: challenge` → put it in a new last group, keeping each new group within the caps.
      - A fix that changes what an earlier task's planned test asserts names that test (same file, same name) on the rewritten or new task's `**TEST FIRST:**` too: the build takes it over and records it failing again, and `tests plan-check` lists it under `takeovers`.
-     - Then check the plan:
+     - Check the plan:
        ```bash
-       "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"
+       "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --no-packing --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"
        ```
        **If** exit non-zero → **Failure Path** naming each problem in the report.
 6. Write the decisions through the engine. **If** an owner answer is left that step 5 did not record → one call naming each such question (`Q1` = the loop question on a loop pause, answered `Try again`, `Decide` or `Stop`; else the first item). **Else** → skip the call:
@@ -786,10 +786,10 @@ Run § Pending takeovers first.
 7. Route:
    - **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
      ```bash
-     "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="{OUTBOX}/build-plan-check-{GROUP}.md"
+     "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --no-packing --log="{OUTBOX}/build-plan-check-{GROUP}.md"
      ```
      Route — first match wins:
-     - **If** `CONVERT_RETRY` is not held **and** exit 1 with a `matrix` or `supersession` problem → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
+     - **If** `CONVERT_RETRY` is not held **and** exit 1 with `matrix` or `supersession` problems → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
      - **If** exit non-zero → **Failure Path**.
      - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 8.
      - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 97a21eb57..6407af8de 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -274,9 +274,9 @@ description: "Build Feature — Autonomous implementation (Codex)"
          - **If** `From: verify` **and** it would take group `{GROUP}` over either cap → put it in a new group right after `{GROUP}`. Add 1 to every later group's number, in its markers and its `### TASK GROUP` heading.
          - **If** `From: holistic`, `From: tests` **or** `From: challenge` → put it in a new last group, keeping each new group within the caps.
      - A fix that changes what an earlier task's planned test asserts names that test (same file, same name) on the rewritten or new task's `**TEST FIRST:**` too: the build takes it over and records it failing again, and `tests plan-check` lists it under `takeovers`.
-     - Then check the plan:
+     - Check the plan:
        ```bash
-       "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"
+       "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --no-packing --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"
        ```
        **If** exit non-zero → **Failure Path** naming each problem in the report.
 6. Write the decisions through the engine. **If** an owner answer is left that step 5 did not record → one call naming each such question (`Q1` = the loop question on a loop pause, answered `Try again`, `Decide` or `Stop`; else the first item). **Else** → skip the call:
@@ -787,10 +787,10 @@ Run § Pending takeovers first.
 7. Route:
    - **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
      ```bash
-     "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="{OUTBOX}/build-plan-check-{GROUP}.md"
+     "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --no-packing --log="{OUTBOX}/build-plan-check-{GROUP}.md"
      ```
      Route — first match wins:
-     - **If** `CONVERT_RETRY` is not held **and** exit 1 with a `matrix` or `supersession` problem → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
+     - **If** `CONVERT_RETRY` is not held **and** exit 1 with `matrix` or `supersession` problems → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
      - **If** exit non-zero → **Failure Path**.
      - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 8.
      - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
diff --git a/.bkit/cli.md b/.bkit/cli.md
index c94ce2d96..dc649a7e5 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -390,7 +390,7 @@ Run the deepest declared local gate, or one test file to record a red and audit
 | `run` | by hand | **`--gate`** **`--log`** `--tail` `--lock-wait-s` `--artifact` `--fid` `--step` `--attempt` `--file` `--workflow` `--changed-since` `--since-pass-of` `--ci-run` `--ci-url` | Run the first declared --gate, or with --changed-since only the files changed since that commit, and with --file append a test-run status row for the run; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone). |
 | `red` | workflow | **`--file`** **`--workflow`** **`--group`** **`--plan`** **`--log`** `--writer-log` | Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run. |
 | `green` | workflow | **`--file`** **`--workflow`** `--group` **`--plan`** **`--log`** | Audit a plan's test-first evidence (each TEST FIRST test red at its group's tests step, by the build-tests-red row, or accepted there as passing before any task code; the named test passing now); a taken-over test is listed under takenOver with its diff since the earlier task's red, never as a gap or unproven; exit 0 no gaps, 1 gaps or a plan with no task markers. |
-| `plan-check` | by hand | **`--plan`** `--existence` **`--log`** `--ledger-rows` | Check a plan's group and task blocks: the block format, DONE WHEN and TEST FIRST on every task, DEPENDS ON order, the caps from package.json `bkit.workflows.tasks` (defaults: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task), a Reuse Inventory NEW row per CREATE file, a Supersession Inventory row per DELETE, a `Task` on every Derived Test Matrix row and a row per test-bearing task, and that each READ / UPDATE / DELETE file and symbol exists; lists each later task's TEST FIRST test an earlier task also names under takeovers, reported only; exit 0 no problems, 1 refused. |
+| `plan-check` | by hand | **`--plan`** `--existence` **`--log`** `--ledger-rows` `--no-packing` | Check a plan's group and task blocks: the block format, DONE WHEN and TEST FIRST on every task, DEPENDS ON order, the caps from package.json `bkit.workflows.tasks` (defaults: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task), a Reuse Inventory NEW row per CREATE file, a Supersession Inventory row per DELETE, a `Task` on every Derived Test Matrix row and a row per test-bearing task, and that each READ / UPDATE / DELETE file and symbol exists; lists each later task's TEST FIRST test an earlier task also names under takeovers, reported only; exit 0 no problems, 1 refused. |
 
 ### `workflows`
 
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 713aae955..803c47a78 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -390,7 +390,7 @@ Run the deepest declared local gate, or one test file to record a red and audit
 | `run` | by hand | **`--gate`** **`--log`** `--tail` `--lock-wait-s` `--artifact` `--fid` `--step` `--attempt` `--file` `--workflow` `--changed-since` `--since-pass-of` `--ci-run` `--ci-url` | Run the first declared --gate, or with --changed-since only the files changed since that commit, and with --file append a test-run status row for the run; exit 0 PASS (also when nothing changed), 1 FAIL, 4 could not run, 81 tests lock held (read from the lock status file, never from the exit code alone). |
 | `red` | workflow | **`--file`** **`--workflow`** **`--group`** **`--plan`** **`--log`** `--writer-log` | Run every TEST FIRST test of one group's open tasks before any task code exists, and write one build-tests-red row holding a state and blob per planned test; a test an earlier row of the group proved red, its file unchanged since, is not run again. A test a later task takes over from an earlier one (same file and name) carries `from`, and one that passes after the rewrite is recorded taken-over. Exit 0 every test red, 1 a gap (a test passing, absent from its report, failing lint, or its file missing), 3 bkit:test:file undeclared (blobs recorded, nothing ran), 4 a script could not run. |
 | `green` | workflow | **`--file`** **`--workflow`** `--group` **`--plan`** **`--log`** | Audit a plan's test-first evidence (each TEST FIRST test red at its group's tests step, by the build-tests-red row, or accepted there as passing before any task code; the named test passing now); a taken-over test is listed under takenOver with its diff since the earlier task's red, never as a gap or unproven; exit 0 no gaps, 1 gaps or a plan with no task markers. |
-| `plan-check` | by hand | **`--plan`** `--existence` **`--log`** `--ledger-rows` | Check a plan's group and task blocks: the block format, DONE WHEN and TEST FIRST on every task, DEPENDS ON order, the caps from package.json `bkit.workflows.tasks` (defaults: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task), a Reuse Inventory NEW row per CREATE file, a Supersession Inventory row per DELETE, a `Task` on every Derived Test Matrix row and a row per test-bearing task, and that each READ / UPDATE / DELETE file and symbol exists; lists each later task's TEST FIRST test an earlier task also names under takeovers, reported only; exit 0 no problems, 1 refused. |
+| `plan-check` | by hand | **`--plan`** `--existence` **`--log`** `--ledger-rows` `--no-packing` | Check a plan's group and task blocks: the block format, DONE WHEN and TEST FIRST on every task, DEPENDS ON order, the caps from package.json `bkit.workflows.tasks` (defaults: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task), a Reuse Inventory NEW row per CREATE file, a Supersession Inventory row per DELETE, a `Task` on every Derived Test Matrix row and a row per test-bearing task, and that each READ / UPDATE / DELETE file and symbol exists; lists each later task's TEST FIRST test an earlier task also names under takeovers, reported only; exit 0 no problems, 1 refused. |
 
 ### `workflows`
 
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index f45c2fd55..4fe5effc0 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -986,7 +986,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 5 — Plan Current | `@bkit-build-plan-current` (skipped when the mechanical trigger clears) | Orchestrator trigger `bkit branches anchor-read --field=baseSha --against=origin/dev` reads the plan's `bkit:anchor` (§ Anchor Block) and exits 12 — skipping the judgement, no agent, no artifact, its own comment naming the skip — on any of: no plan, no anchor, `baseSha` unreachable in this clone, nothing landed on `origin/dev` since it. Else it prints `value` (= `BASE_SHA`) and the agent derives its own changed-path list from it, intersects that against the paths the plan's tasks depend on, and reads per-path diffs for the intersection only. `Executable` tasks are not findings; `Reword` / `Broken` are. Judges the plan against the codebase — the design doc is not an input, and `designPath` / `designBaseSha` have no consumer here. The step's `verdict` is advisory on every value — PASS / CONCERNS / FAIL all → Step 6; CONCERNS / FAIL are recorded, comment-posted with `Affected`, and echoed as a console advisory, never blocking. Findings carry into Step 7 as a Read for `@bkit-build-plan-tasks`; build never revises the plan, a re-run of `/bkit-plan` does. |
 | 6 — Install Skills | `@bkit-build-install-skills` (skip if input contains `[skills=false]`) | If new skills installed → commit `chore({FID}): install-skills`. |
 | 7 — Plan Execute | `@bkit-build-plan-tests`, then `@bkit-build-plan-tasks` | `bkit context brief --next` writes `build-brief-{GROUP}-{n}.md` — the group's open task blocks, the earlier tasks they depend on as context, and the plan's `Reuse Inventory` rows and `Architecture & Component Changes` entries naming the open tasks' `CREATE` / `UPDATE` / `DELETE` files (rows and entries past the 8 KB work cap are left out and counted; execute then reads the plan section) — and prints `group` (null → Step 10), `workBytes` and `workCap`. When the session prompt carries run instructions beyond naming the issue, the orchestrator writes them once to `{SESSION_DIR}/brief-note.md` and passes `--note-file`, so each brief ends with a `Deviations` section the agents apply to the tasks it names. A `build-group-start` row records the commit the group starts from, once per group. The orchestrator passes paths only; each agent reads its brief, not the plan and not `build-input-{RUN}.md`. Tests half (§ Test-first): `bkit context brief --group --tests-only --file` writes `build-brief-tests-{GROUP}-{n}.md`, the open task blocks with a planned test left, the `Derived Test Matrix` rows naming their test files, no `Reuse Inventory` or `Architecture` entries; `tests` = 0 → nothing written, the tests half is skipped. `@bkit-build-plan-tests` writes the group's planned tests and nothing else (`steps finish --step=build-plan-tests --plan` refuses a diff touching a file no `TEST FIRST` line of the group names: exit 15, `source`, one re-ask), log `build-plan-tests-{GROUP}-log.md` (`WROTE` / `PASSES` / `BLOCKED` / `SOURCE` lines). Then the orchestrator runs `bkit tests red --group` once for the group: exit 0 or 3 → code half; exit 1 → the tests agent is re-invoked once with the red report, the second red's gaps stand and reach `tests green` as `unproven`, answered once at Step 15. Code half: `@bkit-build-plan-tasks`, per group `build-plan-tasks-{GROUP}-log.md`, attempt-numbered rows (`--attempt-of=build-plan-tasks:next`), one log appended across attempts. Writes stub-first then incremental `DONE — TASK {N}` / `BLOCKED — TASK {N}` log entries via `Bash echo >>`; writes source and never a planned test case (`steps finish` exit 11, `tests` naming each planned test whose own lines changed since its baseline and that no `BLOCKED — TASK {N}: test` line names, one re-ask; other tests in the same file are free). Does not modify the plan — ticking is verify's job (per-task `Edit`-tick phase after impl is done is a known timeout vector; verify absorbs recovery). `bkit tasks open --plan= --group= --log=` names each task with an unticked box and neither a `DONE` nor a `BLOCKED` line (a ticked task counts as done) and prints `handover`; verdict `HANDOVER` (turn cap near) or `handover` = true (such a task is left — the agent hit its turn cap) → Step 7 re-runs once for that group as a handover, not a failed attempt, its briefs leaving out the `DONE` tasks and the tests already proved red; the tracker comment shows `HANDOVER`; after that the verify→remediate loop (Step 8 → Step 9, bounded by `build.verify.maxAttempts`) absorbs the recovery. Else → Step 8. |
-| 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `bkit tasks tick --plan= --group= --tasks="<numbers>" --green=<tests-green artifact>` writes the `[x]` — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question when `ask` is true in a session, else Failure Path). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause when `ask` is true in a session, else Failure Path. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
+| 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `bkit tasks tick --plan= --group= --tasks="<numbers>" --green=<tests-green artifact>` writes the `[x]` — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report --no-packing` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question when `ask` is true in a session, else Failure Path). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause when `ask` is true in a session, else Failure Path. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
 | 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` (only if Step 8 CONCERNS, group gate FAIL, or the fixable-only attempt) | The verify header's `Loosened` line (`VERIFY_LOOSENED`) not `none` → no fixer this round: `@bkit-build-plan-tests` restores each named test (removed or loosened expectations back as at `base`, additions kept, a `WROTE` log line), `steps finish --step=build-plan-tests` commits it, `tests red --group` records it again, Step 8 re-runs. Else attempt-numbered: `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; reads the group's briefs for its task blocks. Group gate FAIL → Context hands the agent the group gate command (`tests run`, log `{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log`): it re-runs it after each fix until exit 0, treats each newly exposed failure as a gap of the same round, sweeps for other tests built on the same failing assumption, and logs `DONE — Group gate: exit 0` (or `BLOCKED — Group gate`); `PASS` needs that line. Prompt-enforced only: Step 8's re-run is the check. Stub-first artifact + flat append-only log (`DONE —` per gap fixed; `BLOCKED —` per blocked gap, appended via `Bash echo >>`); reads glob of own prior attempts to skip already-fixed gaps. Header `Fixed` = gaps with `DONE` this attempt. Resumed into this step (a `retry` decision) → the group's last verify round is read back first: `VERIFY_ATTEMPT` (`counters derive --position=current`), `VERIFY_VERDICT` and the group gate's verdict (`status route`), the gate counted SKIPPED when that round wrote no gate log. No progress — `bkit branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code` exit 1 (nothing changed outside `docs/plans`, `docs/*.jsonl`, `.bkit/*.jsonl`: only logs and ledgers), or `Fixed` = 0 → § Decision Pause; verify never re-runs on unchanged code. Else re-run Step 8 (its next row is the next `VERIFY_ATTEMPT`). No progress after a red gate → the loop question with the base-check verdict, not a bare stop. Over `build.verify.maxAttempts` → Failure Path. |
 | 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers per group on the header's `Tasks` line and the workflow ticks them — one `bkit tasks tick --plan= --group= --tasks="<numbers>"` call per task group; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`) when `ask` is true in a session, else Failure Path; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, strategy from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). |
 | 11 — Build Challenge | `@bkit-build-challenge-2`, plus `@bkit-build-challenge-1` on a large change (parallel) | At most `build.challenge.maxAttempts` rounds (`CHALLENGE_MAX`, `counters max --point=build.challenge`; `challenge merge --round` refuses a round over it, exit 2 → Failure Path): `CHALLENGE_DONE` (`bkit status resume` `challengeDone`, the last round already merged) → Step 12 without reviewing again. `bkit challenge gate` fetches `origin dev` (offline → the last fetch, logged), then sizes the diff from the feature's start commit, on every pass (`docs/plans/**` excluded): under 300 lines and 10 files is small → the security reviewer (`-2`) runs alone and the finish and merge drop challenge-1's artifact and report; else both run. Each reviewer reads the same `tmp/bkit-diff-{FID}.md`, written just before (§ Diff per reader); on `partial diff coverage` challenge-2 runs a targeted `git diff` on each omitted file touching a security-relevant path. Reviewers read the plan and the diff only. Each writes every finding as one task block under `Findings Log` (`build-challenge-1.md`, `build-challenge-2.md`): severity, class, `Fixable`, `Location`, `DONE WHEN`, and a `TEST FIRST` for every finding. `bkit challenge merge --plan={FID}-plan.md` then appends the `CRITICAL\|HIGH\|MEDIUM` findings to the plan as task blocks stamped `**Round:** N`, in new last groups of <= `bkit.workflows.tasks.maxPerGroup` tasks, plus one `Derived Test Matrix` row per appended task's test when the plan carries the table; a finding at the `Location` and severity of an earlier challenge task that is still open reopens that task instead (its `**Round:**` line gains the round, e.g. `1, 2`; listed in `reopened` and `fixTasks`), one already done in an earlier round gets a new task; writes each `LOW` one as a `docs/deferrals.jsonl` row (`reason` `low-severity`), drops findings a `build-decision-*.md` item accepted, and prints the route: `none` → Step 12; `fix` (every task fixable, in any round) → Step 7, whose brief takes the first new group, `CHALLENGE_ROUND` + 1 before the last round, `CHALLENGE_DONE` = true in it; `pause` (a `**Fixable:** false` task, or more findings than one merge takes, which writes nothing) → § Decision Pause. A re-run on the same reports appends nothing. Exit 22 (a report not in task-block form) or exit 23 (the findings fail `plan-check`: a missing `TEST FIRST`, a test cap passed; `problems` printed) → reviewers re-run once with the reason in their Context, then Failure Path. Resumed into an open challenge Decision Pause → the limit read (`CHALLENGE_MAX`) and sub-steps 2 and 5 run again (the merge finds its tasks in the plan, writes nothing and prints the round's open tasks as `fixTasks`) → back to the pause's question. The challenge row carries the `round` it ran as (`--field=round=`); `bkit status resume` reads it back as `challengeRound` — one more once a challenge's merge wrote tasks (its next row is `build-plan-tasks` or `build-decision`, not `build-run-tests`), at most `CHALLENGE_MAX`; `challengeDone` = true once a last-round challenge row has a route row after it. |
@@ -1014,7 +1014,7 @@ One mechanism for every build question: verify gaps logged `Fixable: false`, a n
 - **Hard blockers:** the unfixable gaps (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, and holistic gaps logged `Fixable: false`) and `**Fixable:** false` challenge findings. `Recommended: none — {why}`; "yes" never answers one. `Fix now` on one needs the owner's direction: with none, the pause asks what the fix should do and builds no task.
 - **Accept** by the owner: written ONLY after explicit human approval of that item. Agents NEVER write one on their own judgement. An `exception-refused` gap or an `UNPROVEN` item → a `**TEST EXCEPTION:**` field in the task's block, committed alone (`git commit -- {plan}`) so `tests green` honours them; each entry ends `— {reason} (owner, {YYYY-MM-DD})`, and the field replaces the task's existing one, never a second, so the plan-alone commit always changes its lines and blame points at it; other → `docs/decisions.jsonl` row (`by.step` `build-decision`, `rationale` `accepted by owner: …`). Verify and `bkit challenge merge` read the decision files' answers and drop accepted items. An accepted challenge task is also ticked `[x]` and its title ends ` — accepted by owner`, so the summary does not count it as unfinished. Group-gate failures are never items.
 - **Accept (assumed):** taken without the owner — a `decision-answer` row with `assumed: true` (`by` `headless`, with the runtime and reason). Settled for this build (verify, `acceptedLocations()`, gaps-remediate treat it as accepted), but it is not an acceptance: no `docs/decisions.jsonl` row, no `TEST EXCEPTION`. The build summary lists each one and keeps the verdict at CONCERNS; `/bkit-ship` asks the owner to confirm it (§ `/bkit-ship`, Confirm Assumed Items).
-- **Fix now:** a new task block with `DONE WHEN` + `TEST FIRST` and one `Derived Test Matrix` row per test in it, numbered above the plan's highest task. From verify: inside the paused group when it stays within `bkit.workflows.tasks.maxPerGroup` tasks and `bkit.workflows.tasks.maxTestsPerGroup` tests, else a new group straight after it, every later group renumbered. From holistic, tests or challenge: a new last group. The pause writes no test or fix code: Step 7 writes each test with `@bkit-build-plan-tests`, records its red with `tests red`, and only then writes the fix with `@bkit-build-plan-tasks`. Then `tests plan-check` (non-zero → Failure Path) → Step 7, whose brief picks the group holding the open task → Step 8 → onward. Fix now on a challenge task rewrites that task in place to the owner's direction (its `DONE WHEN`, `TEST FIRST` and `Derived Test Matrix` rows, keeping its number, title, group and meta line), and a challenge-originated fix reaches the challenge reviewers again through Steps 10-11. Each `Fix now` item then gets its task recorded with `decisions apply --fix-task`, passed alone when the answer is already recorded, so the row keeps who answered; an item whose row already has a `fixTask` reuses that task. Step 5 records it right after the task block, before `tests plan-check`, so a run stopped between the two finds it on resume. Taken without asking → a `Fix now` row with `by` `headless`.
+- **Fix now:** a new task block with `DONE WHEN` + `TEST FIRST` and one `Derived Test Matrix` row per test in it, numbered above the plan's highest task. From verify: inside the paused group when it stays within `bkit.workflows.tasks.maxPerGroup` tasks and `bkit.workflows.tasks.maxTestsPerGroup` tests, else a new group straight after it, every later group renumbered. From holistic, tests or challenge: a new last group. The pause writes no test or fix code: Step 7 writes each test with `@bkit-build-plan-tests`, records its red with `tests red`, and only then writes the fix with `@bkit-build-plan-tasks`. Then `tests plan-check --no-packing` (non-zero → Failure Path) → Step 7, whose brief picks the group holding the open task → Step 8 → onward. Fix now on a challenge task rewrites that task in place to the owner's direction (its `DONE WHEN`, `TEST FIRST` and `Derived Test Matrix` rows, keeping its number, title, group and meta line), and a challenge-originated fix reaches the challenge reviewers again through Steps 10-11. Each `Fix now` item then gets its task recorded with `decisions apply --fix-task`, passed alone when the answer is already recorded, so the row keeps who answered; an item whose row already has a `fixTask` reuses that task. Step 5 records it right after the task block, before `tests plan-check`, so a run stopped between the two finds it on resume. Taken without asking → a `Fix now` row with `by` `headless`.
 - **Try again** (loop questions only): when `decisions counts` prints `gateRerun` = true for a verify or holistic pause, re-run that gate first through **Gate rerun** step 5. Session and resume retries keep `--since-pass-of` and the base fallback. A nonempty selection runs the gate and refreshes its evidence. A zero-file selection records PASS with `0 changed files` in the scope and attaches no artifact or clamp record to the step. A gate that remains red takes the fix round. Otherwise, run one more fix round on the same problems, leaving the items undecided. `From: verify` → Step 9, `From: holistic` → Step 10's fix round, `From: tests` → Step 13. The round counts against the same limit. A verify or holistic pause at its used-up limit asks the loop question too (`--loop=verify`, `--loop=holistic`), in a session only.
 - **Allowance:** every route but Stop from a verify, holistic or tests pause runs `counters grant` for that loop (holistic counts the run's fix rounds against `build.holistic`); it writes a row only when the limit is used up and `ask` is true.
 - **Then:** `steps finish --step=build-decision --field=route={fix|retry|verify|holistic|tests|summary|continue} --comment-body` (decision posted to the tracker) → Step 7 (`fix`), the `tasks tick --decision` tick of the accepted gaps' tasks, made before the decision is recorded, then Step 11 (`continue` from a holistic pause, each task ticked in its own group) or Step 7 (`continue` from a verify pause), only when `bkit decisions skip` exits 0 on the decision file. A `retry` with `rerunFrom` = `verify` or `holistic` runs Pending takeovers and follows **Gate rerun** step 5 first; a gate that remains red enters its fix round. Other retries take Step 9 (verify or group-gate loop), Step 10's fix round (holistic loop) or Step 13 (tests loop). Other routes re-run Step 8 (`verify`), re-run Step 10 (`holistic`), take Step 12 (`tests`) or Step 15 (`summary`). The row's `route` is what `bkit status resume` reads to resume after a decision: `retry` resumes at Step 9 (`build-plan-gaps-remediate`) when the paused step was `build-plan-verify` or `build-group-gate`, at Step 10's fix round (`build-plan-gaps-remediate-holistic`) when it was `build-plan-verify-holistic` or `build-plan-gaps-remediate-holistic`, at Step 13 (`build-failure-diagnose`) when it was `build-run-tests`. A challenge decision with a fix to run → `fix`; one already in the last round also sets `CHALLENGE_DONE`, so Step 11 goes on to Step 12.
@@ -1841,7 +1841,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
 - **A takeover added mid-build:** a code step whose `BLOCKED` line names a test a ticked (`[x]`) task owns, with a change that removes or rewrites its lines, is contradicted. `steps finish` itself adds one takeover task per test (its `TEST FIRST` that test, `DEPENDS ON` the contradicting task when a `TASK N` line names one) in a new last group `Planned tests the build took over`, or in that group while its tests are unrecorded, plus a `Derived Test Matrix` row with the tier the file's name gives and a `build-takeover` status row. A chain of takeovers gives one entry, from the latest owner. The write is safe to repeat: an open takeover task naming the same file and name is reused while its test has no red record, and only a missing row is written. The finish still exits 11, lists the test in `tests` and in `contradicts` (`{test, name, from, task, takeover}`), and its `problem` tells the agent to put the test back, since a BLOCKED line does not keep it; the workflow's plain exit-11 re-ask carries that `problem`. Step 8 and a resumed gate re-run run § Pending takeovers (`tasks takeover --pending`, which runs Step 7 sub-steps 3-6 for the group) first. A holistic fix round goes back through Step 7, which runs a takeover group it added (its code step, verify and tick) and goes straight to Step 10 when no group is open. No owner pause: the summary lists each test that changed hands under `## Tests that changed hands`, saying whether its red proved it failing (`red`), changed hands without a failing run (`taken-over`), updated a passing existing test (`updated`), or was not recorded red.
 - **Resume-safe:** neither step ticks tasks. A resumed or handed-over group re-runs Step 7: the tests brief leaves out every test the group's red rows already proved and names no task with none left, the red skips those tests, the code brief leaves out the `DONE` tasks. A `passed-accepted` test is already landed: `DONE WHEN` already holds with no task code written → execute logs `DONE — TASK N: already landed`; never code undone to force a red.
 - **Plan caps, `package.json` `bkit.workflows.tasks`:** up to `bkit.workflows.tasks.maxPerGroup` tasks (default 5) and `bkit.workflows.tasks.maxTestsPerGroup` `TEST FIRST` tests (default 25) per group; per task `bkit.workflows.tasks.maxTestsPerTask` tests (default 10) across `bkit.workflows.tasks.maxTestFilesPerTask` test files (default 3). A group is one tests agent's work and then one code agent's work, so the code agent spends no turns on tests and a group carries more tasks than one agent writing both could; a bigger group still overflows a context. A key that is not a whole number >= 1 takes its default, and `bkit check` reports advisory `bkit-tasks-invalid`. `.github/ISSUE_TEMPLATE/bkit-change.yml` showing a key as `(default N)` with N other than the value `readBkitConfig` gives → advisory `bkit-tasks-form-stale`, naming the number to change in the form. Install and upgrade write the defaults when `tasks` or a key in it is missing; a value already set is never touched. `readBkitConfig` reads them (`CONFIG_DEFAULTS.tasks` in `settings.ts`); `tests plan-check` and `challenge merge` read the checkout's caps and refuse a plan over any cap, naming the task or group, its count and the cap; `repo info` prints them as `tasks`, which `/bkit-plan` and `/bkit-build` Step 1 hold as `{MAX_TASKS_PER_GROUP}`, `{MAX_TESTS_PER_GROUP}`, `{MAX_TESTS_PER_TASK}`, `{MAX_TEST_FILES_PER_TASK}` and pass in Context to every agent that writes, reviews, executes or verifies the plan: plan-generate, plan-review-1, plan-review-2, plan-scope-check, plan-update, convert, plan-tests, plan-execute, plan-verify and the challenge reviewers. Prompts name no cap value of their own; each uses the caps its Context names.
-- **One block reader:** `tests green`, `tests plan-check`, `challenge merge` and the run facts read a plan with `parsePlanBlocks` (`plan-blocks.ts`). A task group is `<!-- bkit:group N start -->`, `### TASK GROUP N: {title}` (`### GROUP N: {title}` is read too) … `<!-- bkit:group N end -->`; a task is `<!-- bkit:task N start -->`, `- [ ] **TASK N:** {title}` … `<!-- bkit:task N end -->` inside a group, its number unique across the plan, its fields uppercase `**LABEL:**` lines. Group numbers start at 1 and ascend through the file (the build runs groups in file order); task numbers start at 1 and ascend within a group, so a Decision Pause task numbered above the plan's highest can join its paused group. `DEPENDS ON`, `DONE WHEN`, `TEST FIRST` and `TEST EXCEPTION` are written once per task; a second one, or a bold `**TASK N:**` line inside another task's block, is refused. `DEPENDS ON: none (...)` names no task; `tests plan-check` refuses a task depending on itself, on a missing task or on a task in a later group, and flags adjacent non-empty unticked groups whose combined tasks and `TEST FIRST` tests fit within the group caps (`packing`). The readers beside it — `reuseInventory`, `derivedTestMatrix` (its `Task` column) and `supersessionInventory` — read the plan's `Reuse Inventory`, `Derived Test Matrix` and `Supersession Inventory` tables; a `CREATE` with no new row, a matrix row naming no task / an undefined task / two tasks or a test-bearing task no row names, and a `DELETE` with no `Supersession Inventory` row are each plan-check problems. CRLF reads like LF. A code fence never closed → `the code fence at line N is never closed; nothing after it is read`. Task-like text outside every block (a bold `task N` in any letter case, a bold field label; inline code and fenced blocks are prose) is a plan-level problem: `tests plan-check` refuses it, and `tests green` reports it as a `test-first-unread` gap (`task` null, `Fixable: false`) while auditing every task it could read.
+- **One block reader:** `tests green`, `tests plan-check`, `challenge merge` and the run facts read a plan with `parsePlanBlocks` (`plan-blocks.ts`). A task group is `<!-- bkit:group N start -->`, `### TASK GROUP N: {title}` (`### GROUP N: {title}` is read too) … `<!-- bkit:group N end -->`; a task is `<!-- bkit:task N start -->`, `- [ ] **TASK N:** {title}` … `<!-- bkit:task N end -->` inside a group, its number unique across the plan, its fields uppercase `**LABEL:**` lines. Group numbers start at 1 and ascend through the file (the build runs groups in file order); task numbers start at 1 and ascend within a group, so a Decision Pause task numbered above the plan's highest can join its paused group. `DEPENDS ON`, `DONE WHEN`, `TEST FIRST` and `TEST EXCEPTION` are written once per task; a second one, or a bold `**TASK N:**` line inside another task's block, is refused. `DEPENDS ON: none (...)` names no task; `tests plan-check` refuses a task depending on itself, on a missing task or on a task in a later group, and flags adjacent non-empty unticked authored groups whose combined tasks and `TEST FIRST` tests fit within the group caps (`packing`), unless `--no-packing` is passed or either group is an engine-appended takeover or challenge group. The readers beside it — `reuseInventory`, `derivedTestMatrix` (its `Task` column) and `supersessionInventory` — read the plan's `Reuse Inventory`, `Derived Test Matrix` and `Supersession Inventory` tables; a `CREATE` with no new row, a matrix row naming no task / an undefined task / two tasks or a test-bearing task no row names, and a `DELETE` with no `Supersession Inventory` row are each plan-check problems. CRLF reads like LF. A code fence never closed → `the code fence at line N is never closed; nothing after it is read`. Task-like text outside every block (a bold `task N` in any letter case, a bold field label; inline code and fenced blocks are prose) is a plan-level problem: `tests plan-check` refuses it, and `tests green` reports it as a `test-first-unread` gap (`task` null, `Fixable: false`) while auditing every task it could read.
 - **`fails on {what goes wrong}`, not an assertion:** a literal assertion can be one current code never passes (a value the path always prints) → the tests step writes a test no code could satisfy. A described failure leaves the tests step free to write a passable check; plan review-2 flags checks current code rules out.
 - **Unproven tests are asked once, at the end:** a planned test with no proven red (the tests step left it `vacuous`, `missing`, `no-report` or `lint`, or no red row names it) is no gap and stops nothing mid-run: `tests green` lists it as `unproven`, and Step 15 asks the owner once about all of them (§ Decision Pause, `UNPROVEN`). Ship asks again for any accepted headless. An `Accept` writes a `TEST EXCEPTION`, committed on the branch the build runs on — `feat/{FID}` in mint mode, never a separate `dev` commit.
 - **TEST EXCEPTION:** the only way out. A `**TEST EXCEPTION:**` field inside the task's block in the plan the build reads, tests named as in `TEST FIRST`, committed alone — by the human, or by the build orchestrator ONLY after explicit human approval in a Decision Pause. `tests green` blames the field's lines: honoured only when all are committed and their last commit does not touch the run's `status.jsonl`. Every workflow step commit writes it, so a line riding a step commit is refused. Subagents never commit; one breaking that rule with a commit of the plan alone would pass this check. The tests step writes no test the field names and the red skips them, so a re-run reaches the audit. Honoured → the named tests leave the `unproven` list for the report's cleared list; `not-green` never clears. Refused → report says why; the tests stay `unproven`. A task whose only test field is a `TEST EXCEPTION` (no `TEST FIRST`) gets the same blame check: honoured → its test-first check clears; refused → one `exception-refused` gap, `Fixable: false`, so verify fails and the build reaches the Decision Pause. A plain `TEST FIRST: n/a — {reason}` is not blamed. An issue's `TEST EXCEPTION` = a request: the repo can be public, so an issue author is not necessarily the owner; convert and plan-generate copy it word for word and never write their own, the copy rides their step commit and is refused, and the owner's Decision Pause Accept rewrites it with the owner's reason and date in a plan-alone commit.
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index a7a8f2eef..d3e71aa3b 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -1420,6 +1420,31 @@ describe("build", () => {
     expect(step5.indexOf("--fix-task")).toBeLessThan(step5.lastIndexOf("tests plan-check"));
   });
 
+  it("mid-build plan-check calls in Decision Pause Fix now and Step 8 pass --no-packing", () => {
+    const pause = section(build, /Decision Pause/);
+    const step5 = pause.slice(
+      pause.indexOf("5. Apply each decision"),
+      pause.indexOf("6. Write the decisions"),
+    );
+    const fixChecks = commandLines(step5, "tests plan-check");
+    expect(fixChecks).toHaveLength(1);
+    expect(fixChecks[0]).toContain("--no-packing");
+
+    const step8 = stepBody(build, /Step 8 — Plan Verify/);
+    const sub7 = step8.slice(step8.indexOf("7. Route:"), step8.indexOf("8. Test group files"));
+    const step8Checks = commandLines(sub7, "tests plan-check");
+    expect(step8Checks).toHaveLength(1);
+    expect(step8Checks[0]).toContain("--no-packing");
+
+    const step4Checks = commandLines(section(build, /Step 4 — Plan Convert/), "tests plan-check");
+    expect(step4Checks.length).toBeGreaterThanOrEqual(2);
+    for (const line of step4Checks) expect(line).not.toContain("--no-packing");
+
+    const planChecks = commandLines(workflow("plan"), "tests plan-check");
+    expect(planChecks.length).toBeGreaterThanOrEqual(3);
+    for (const line of planChecks) expect(line).not.toContain("--no-packing");
+  });
+
   it("the owner decisions contract names the task block as the Fix now carrier", () => {
     const bullet = build.split("\n").find((l) => l.startsWith("- **Owner decisions:**"));
     expect(bullet).toBeDefined();
diff --git a/.bkit/core/engine/commands/workflow/challenge.test.ts b/.bkit/core/engine/commands/workflow/challenge.test.ts
index d12bce75c..1e5353df7 100644
--- a/.bkit/core/engine/commands/workflow/challenge.test.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.test.ts
@@ -855,6 +855,39 @@ describe("bkit challenge merge", () => {
     expect(deferrals()).toHaveLength(1);
     expect(fs.existsSync(path.join(cwd, "sub", "docs"))).toBe(false);
   });
+
+  it("appends fresh round-2 findings without exit 23 when round-1 challenge group is still open", async () => {
+    write(
+      PLAN,
+      [
+        plan(2),
+        "",
+        "## Derived Test Matrix",
+        "",
+        "<!-- prettier-ignore -->",
+        "| Test description | Type | Target file | Task |",
+        "| --- | --- | --- | --- |",
+        "| case 1 | Unit | `src/s1.test.ts` | 1 |",
+        "| case 2 | Unit | `src/s2.test.ts` | 2 |",
+        "",
+      ].join("\n"),
+    );
+    write(R1, report({ sev: "HIGH", loc: "src/a.ts:10" }));
+    const r1 = await merge(...args([R1], 1));
+    expect(r1.code).toBe(0);
+    expect(r1.json).toMatchObject({ route: "fix", fixTasks: "3", appended: 1, round: 1 });
+
+    // Round-1 challenge group (GROUP 2, TASK 3) remains open when round 2 reports a fresh finding.
+    write(R2, report({ sev: "HIGH", loc: "src/b.ts:20" }));
+    const r2 = await merge(...args([R2], 2));
+    expect(r2.code).toBe(0);
+    expect(r2.json).toMatchObject({ route: "fix", fixTasks: "4", appended: 1, round: 2 });
+    const merged = read(PLAN);
+    expect(merged).toContain("### TASK GROUP 2: Challenge round 1 findings");
+    expect(merged).toContain("### TASK GROUP 3: Challenge round 2 findings");
+    expect(checkPlanText(merged, planCaps(cwd)).problems).toEqual([]);
+    expect(checkPlanText(merged.replaceAll("- [x]", "- [ ]"), planCaps(cwd)).problems).toEqual([]);
+  });
 });
 
 describe("bkit challenge gate", () => {
diff --git a/.bkit/core/engine/commands/workflow/challenge.ts b/.bkit/core/engine/commands/workflow/challenge.ts
index 8cfa88793..1b44bcde0 100644
--- a/.bkit/core/engine/commands/workflow/challenge.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.ts
@@ -31,6 +31,7 @@ import { defaultRange } from "./feature-base.js";
 import { decisionItems } from "./open-decision.js";
 import { EXIT_ROW_REFUSED, EXIT_STAGE, appendLedgerRows } from "./ledgers.js";
 import {
+  challengeGroupTitle,
   derivedTestMatrix,
   nextFence,
   parsePlanBlocks,
@@ -343,7 +344,7 @@ function findingGroups(
   const lines = chunks.flatMap((chunk, g) => [
     ...(g === 0 ? [] : [""]),
     `<!-- bkit:group ${firstGroup + g} start -->`,
-    `### TASK GROUP ${firstGroup + g}: Challenge round ${round} findings`,
+    `### TASK GROUP ${firstGroup + g}: ${challengeGroupTitle(round)}`,
     ...chunk.flatMap((f) => taskBlock(next++, f, round)),
     `<!-- bkit:group ${firstGroup + g} end -->`,
   ]);
@@ -423,7 +424,9 @@ function planProblems(text: string, written: Written, added: number[], caps: Tas
   const problems = [
     ...written.refused,
     ...checkPlanText(text, caps)
-      .problems.filter((p) => at(p.line, written) || at(p.line, written.rows))
+      .problems.filter(
+        (p) => p.kind !== "packing" && (at(p.line, written) || at(p.line, written.rows)),
+      )
       .map((p) => `line ${p.line}: ${p.message}`),
   ];
   const kinds = readTestFirst(text);
diff --git a/.bkit/core/engine/commands/workflow/plan-blocks.ts b/.bkit/core/engine/commands/workflow/plan-blocks.ts
index d35ede28e..50eb8d0e8 100644
--- a/.bkit/core/engine/commands/workflow/plan-blocks.ts
+++ b/.bkit/core/engine/commands/workflow/plan-blocks.ts
@@ -35,6 +35,16 @@ export type PlanField = (typeof PLAN_FIELDS)[number];
 export const NO_MARKERS_REASON =
   "this plan has no task markers; run /bkit-build again to convert it";
 
+/** Heading title of an engine-appended test-takeover group. */
+export const TAKEOVER_GROUP_TITLE = "Planned tests the build took over";
+
+/** Heading title of an engine-appended build-challenge group for `round`. */
+export const challengeGroupTitle = (round: number): string => `Challenge round ${round} findings`;
+
+/** True when `title` names an engine-appended takeover or build-challenge group. */
+export const isEngineAppendedGroupTitle = (title: string): boolean =>
+  title === TAKEOVER_GROUP_TITLE || /^Challenge round \d+ findings$/.test(title);
+
 /** A CREATE / READ / UPDATE / DELETE line: `` `symbol` in `file`: what ``, or `` `file`: what ``. */
 export interface PlanRef {
   /** Absent on the file-only form. A Markdown section is `§ heading text`. */
diff --git a/.bkit/core/engine/commands/workflow/tasks.test.ts b/.bkit/core/engine/commands/workflow/tasks.test.ts
index cfeeeb0f7..25fc9d979 100644
--- a/.bkit/core/engine/commands/workflow/tasks.test.ts
+++ b/.bkit/core/engine/commands/workflow/tasks.test.ts
@@ -954,7 +954,7 @@ describe("bkit tasks takeover", () => {
     expect(takeover("adds a row")).toEqual([4]);
     const text = plan();
     expect(text).toContain("- [ ] **TASK 4:** Take over `adds a row` from TASK 1");
-    expect(checkPlanText(text, { ...CONFIG_DEFAULTS.tasks, maxPerGroup: 1 }).problems).toEqual([]);
+    expect(checkPlanText(text).problems).toEqual([]);
     expect(rows()).toEqual([
       expect.objectContaining({ task: 3, name: "adds a row" }),
       expect.objectContaining({ task: 4, name: "adds a row" }),
@@ -1042,4 +1042,47 @@ describe("bkit tasks takeover", () => {
     );
     expect((await pending()).json).toEqual({ plan: "plan.md", pending: null });
   });
+
+  it("addTakeoverTasks output passes checkPlanText under default caps after an open tail group", () => {
+    const openTailPlan = [
+      "# Plan",
+      "",
+      "## Derived Test Matrix",
+      "",
+      "| Test description | Type | Target file | Task |",
+      "| --- | --- | --- | --- |",
+      `| adds a row | Unit | \`${TEST}\` | 1 |`,
+      `| counts rows | Unit | \`${TEST}\` | 2 |`,
+      "",
+      "## Implementation Tasks",
+      "",
+      ...group(1, testTask(1, "adds a row", "x")),
+      "",
+      ...group(2, testTask(2, "counts rows", " ")),
+      "",
+      "## Tail",
+      "",
+      "Kept as written.",
+      "",
+    ].join("\n");
+    cwd = repo({ "plan.md": openTailPlan, [TEST]: "it('adds a row', () => {});\n" });
+    fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
+    expect(checkPlanText(plan(), CONFIG_DEFAULTS.tasks).problems).toEqual([]);
+
+    expect(takeover("adds a row")).toEqual([3]);
+    const text = plan();
+    expect(text).toContain("### TASK GROUP 3: Planned tests the build took over");
+    expect(checkPlanText(text, CONFIG_DEFAULTS.tasks).problems).toEqual([]);
+  });
+
+  it("addTakeoverTasks output passes checkPlanText under default caps after a red-recorded takeover group", () => {
+    setup();
+    expect(takeover("adds a row")).toEqual([3]);
+    recordRed(3, 3, "adds a row");
+    expect(takeover("adds a row")).toEqual([4]);
+    const text = plan();
+    expect(text).toContain("### TASK GROUP 3: Planned tests the build took over");
+    expect(text).toContain("### TASK GROUP 4: Planned tests the build took over");
+    expect(checkPlanText(text, CONFIG_DEFAULTS.tasks).problems).toEqual([]);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/tasks.ts b/.bkit/core/engine/commands/workflow/tasks.ts
index 83038b953..823ed96b3 100644
--- a/.bkit/core/engine/commands/workflow/tasks.ts
+++ b/.bkit/core/engine/commands/workflow/tasks.ts
@@ -28,6 +28,7 @@ import {
   type PlanGroup,
   type PlanRef,
   type PlanTaskBlock,
+  TAKEOVER_GROUP_TITLE,
   testTier,
 } from "./plan-blocks.js";
 import { positiveInt, readStatusRows, str } from "./status.js";
@@ -326,7 +327,7 @@ function withTakeoverTask(
     "",
     `<!-- bkit:group ${group} start -->`,
     "",
-    `### TASK GROUP ${group}: Planned tests the build took over`,
+    `### TASK GROUP ${group}: ${TAKEOVER_GROUP_TITLE}`,
     "",
     ...task,
     "",
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index fd0702caf..ea8a4e6d6 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -3049,6 +3049,42 @@ describe("bkit tests plan-check", () => {
     expect((await check()).code).toBe(2);
   });
 
+  it("plan-check --no-packing skips packing problems while keeping cap and format checks", async () => {
+    write("plan.md", groupBlock(1, okTask(1, 2), okTask(2, 2)), groupBlock(2, okTask(3, 1)));
+    const unpacked = await check("--existence=report");
+    expect(unpacked.code).toBe(1);
+    expect(unpacked.json.problems).toEqual([expect.objectContaining({ kind: "packing" })]);
+
+    const skipped = await check("--existence=report", "--no-packing");
+    expect(skipped.code).toBe(0);
+    expect(skipped.json.problems).toEqual([]);
+    expect(report()).toContain("Problems: 0");
+
+    write(
+      "plan.md",
+      matrix(MATRIX, ["orphan", "Unit", "`t0.test.ts`", "99"]),
+      groupBlock(
+        1,
+        okTask(1, 1, 1, ["  - **DELETE:** `src/old.ts`: gone"]),
+        okTask(2),
+        okTask(3),
+        okTask(4),
+        okTask(5),
+        taskBlock(6, testFirstField(1)),
+      ),
+      groupBlock(2, okTask(7)),
+      groupBlock(3, okTask(8)),
+      okTask(9),
+    );
+    const bad = await check("--existence=report", "--no-packing");
+    expect(bad.code).toBe(1);
+    const kinds = bad.json.problems.map((p: { kind: string }) => p.kind);
+    expect(kinds).not.toContain("packing");
+    expect(kinds).toEqual(
+      expect.arrayContaining(["cap", "field", "format", "matrix", "supersession"]),
+    );
+  });
+
   describe("--ledger-rows", () => {
     const row = (kind: string, key: string) =>
       JSON.stringify({ schema: 2, ts: 1792720147039, kind, key, repo: "o/r", summary: key });
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index c35c157cc..a19302eee 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -55,6 +55,7 @@ import {
   NO_MARKERS_REASON,
   derivedTestMatrix,
   fenceNeverClosed,
+  isEngineAppendedGroupTitle,
   parsePlanBlocks,
   reuseInventory,
   spanValue,
@@ -1280,7 +1281,11 @@ const kb1 = (bytes: number) => Math.round((bytes / 1024) * 10) / 10;
  * `Derived Test Matrix` row naming no task / an undefined task / two tasks or a test-bearing
  * task no row names, and a DELETE file with no Supersession row.
  */
-export function checkPlanText(text: string, caps: TaskCaps = CONFIG_DEFAULTS.tasks): PlanCheck {
+export function checkPlanText(
+  text: string,
+  caps: TaskCaps = CONFIG_DEFAULTS.tasks,
+  opts?: { packing?: boolean },
+): PlanCheck {
   const blocks = parsePlanBlocks(text);
   const lines = text.split(/\r?\n/);
   const problems: PlanProblem[] = blocks.errors.map((e) => ({
@@ -1446,24 +1451,28 @@ export function checkPlanText(text: string, caps: TaskCaps = CONFIG_DEFAULTS.tas
         message: `GROUP ${g.group} has ${g.tests} TEST FIRST tests, over the cap of ${caps.maxTestsPerGroup}`,
       });
   }
-  for (let i = 1; i < blocks.groups.length; i++) {
-    const prev = blocks.groups[i - 1]!;
-    const curr = blocks.groups[i]!;
-    const prevSize = groups[i - 1]!;
-    const currSize = groups[i]!;
-    if (
-      prev.tasks.length > 0 &&
-      curr.tasks.length > 0 &&
-      prev.tasks.every((t) => !t.done) &&
-      curr.tasks.every((t) => !t.done) &&
-      prevSize.tasks + currSize.tasks <= caps.maxPerGroup &&
-      prevSize.tests + currSize.tests <= caps.maxTestsPerGroup
-    )
-      problems.push({
-        line: curr.line,
-        kind: "packing",
-        message: `GROUP ${prev.group} and GROUP ${curr.group} have ${prevSize.tasks + currSize.tasks} tasks and ${prevSize.tests + currSize.tests} TEST FIRST tests combined (within caps of ${caps.maxPerGroup} tasks and ${caps.maxTestsPerGroup} tests); merge them into one group`,
-      });
+  if (opts?.packing !== false) {
+    for (let i = 1; i < blocks.groups.length; i++) {
+      const prev = blocks.groups[i - 1]!;
+      const curr = blocks.groups[i]!;
+      const prevSize = groups[i - 1]!;
+      const currSize = groups[i]!;
+      if (
+        prev.tasks.length > 0 &&
+        curr.tasks.length > 0 &&
+        !isEngineAppendedGroupTitle(prev.title) &&
+        !isEngineAppendedGroupTitle(curr.title) &&
+        prev.tasks.every((t) => !t.done) &&
+        curr.tasks.every((t) => !t.done) &&
+        prevSize.tasks + currSize.tasks <= caps.maxPerGroup &&
+        prevSize.tests + currSize.tests <= caps.maxTestsPerGroup
+      )
+        problems.push({
+          line: curr.line,
+          kind: "packing",
+          message: `GROUP ${prev.group} and GROUP ${curr.group} have ${prevSize.tasks + currSize.tasks} tasks and ${prevSize.tests + currSize.tests} TEST FIRST tests combined (within caps of ${caps.maxPerGroup} tasks and ${caps.maxTestsPerGroup} tests); merge them into one group`,
+        });
+    }
   }
   problems.sort((a, b) => a.line - b.line);
   return { groups, sizes, overCap, problems };
@@ -3318,6 +3327,11 @@ export const testsCommand: CommandSpec = {
           type: "boolean",
           help: "also refuse a plan whose `**Ledger rows:**` line is absent, unfilled or names a key with no docs/decisions.jsonl or docs/deferrals.jsonl row (the `ledgers check` test)",
         },
+        {
+          name: "no-packing",
+          type: "boolean",
+          help: "skip the adjacent-group packing check (mid-build checks)",
+        },
       ],
       output: {
         plan: "the plan file checked (as given)",
@@ -3349,7 +3363,9 @@ export const testsCommand: CommandSpec = {
           throw new CommandError(EXIT.USAGE, `--plan ${plan} does not exist`);
         const text = fs.readFileSync(planAbs, "utf-8");
         const caps = planCaps(ctx.cwd);
-        const { groups, sizes, problems } = checkPlanText(text, caps);
+        const { groups, sizes, problems } = checkPlanText(text, caps, {
+          packing: ctx.flags.noPacking !== true,
+        });
         if (ctx.flags.ledgerRows === true)
           problems.push(...ledgerRowProblems(toplevel(ctx.cwd), text));
         const existence = planExistence(text, toplevel(ctx.cwd));
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 73714a286..c3ca876a3 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -262,9 +262,9 @@ _No tracker connected, skip step._
          - **If** `From: verify` **and** it would take group `{GROUP}` over either cap → put it in a new group right after `{GROUP}`. Add 1 to every later group's number, in its markers and its `### TASK GROUP` heading.
          - **If** `From: holistic`, `From: tests` **or** `From: challenge` → put it in a new last group, keeping each new group within the caps.
      - A fix that changes what an earlier task's planned test asserts names that test (same file, same name) on the rewritten or new task's `**TEST FIRST:**` too: the build takes it over and records it failing again, and `tests plan-check` lists it under `takeovers`.
-     - Then check the plan:
+     - Check the plan:
        ```bash
-       "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"
+       "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --no-packing --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"
        ```
        **If** exit non-zero → **Failure Path** naming each problem in the report.
 6. Write the decisions through the engine. **If** an owner answer is left that step 5 did not record → one call naming each such question (`Q1` = the loop question on a loop pause, answered `Try again`, `Decide` or `Stop`; else the first item). **Else** → skip the call:
@@ -740,10 +740,10 @@ Run § Pending takeovers first.
 7. Route:
    - **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
      ```bash
-     "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="{OUTBOX}/build-plan-check-{GROUP}.md"
+     "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --no-packing --log="{OUTBOX}/build-plan-check-{GROUP}.md"
      ```
      Route — first match wins:
-     - **If** `CONVERT_RETRY` is not held **and** exit 1 with a `matrix` or `supersession` problem → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
+     - **If** `CONVERT_RETRY` is not held **and** exit 1 with `matrix` or `supersession` problems → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
      - **If** exit non-zero → **Failure Path**.
      - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 8.
      - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index a354f22bf..0b9d892bc 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -289,9 +289,9 @@ description: "Build Feature — Autonomous implementation"
          - **If** `From: verify` **and** it would take group `{GROUP}` over either cap → put it in a new group right after `{GROUP}`. Add 1 to every later group's number, in its markers and its `### TASK GROUP` heading.
          - **If** `From: holistic`, `From: tests` **or** `From: challenge` → put it in a new last group, keeping each new group within the caps.
      - A fix that changes what an earlier task's planned test asserts names that test (same file, same name) on the rewritten or new task's `**TEST FIRST:**` too: the build takes it over and records it failing again, and `tests plan-check` lists it under `takeovers`.
-     - Then check the plan:
+     - Check the plan:
        ```bash
-       "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"
+       "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --no-packing --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"
        ```
        **If** exit non-zero → **Failure Path** naming each problem in the report.
 6. Write the decisions through the engine. **If** an owner answer is left that step 5 did not record → one call naming each such question (`Q1` = the loop question on a loop pause, answered `Try again`, `Decide` or `Stop`; else the first item). **Else** → skip the call:
@@ -825,10 +825,10 @@ Run § Pending takeovers first.
 7. Route:
    - **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
      ```bash
-     "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="{OUTBOX}/build-plan-check-{GROUP}.md"
+     "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --no-packing --log="{OUTBOX}/build-plan-check-{GROUP}.md"
      ```
      Route — first match wins:
-     - **If** `CONVERT_RETRY` is not held **and** exit 1 with a `matrix` or `supersession` problem → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
+     - **If** `CONVERT_RETRY` is not held **and** exit 1 with `matrix` or `supersession` problems → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
      - **If** exit non-zero → **Failure Path**.
      - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 8.
      - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index deaf18620..5d0bb1c34 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -10483,7 +10483,7 @@ Place it:
 **If** `From: verify` **and** group `{GROUP}` stays within `MAX_TASKS_PER_GROUP` tasks and `MAX_TESTS_PER_GROUP` `TEST FIRST` tests with it → put it inside group `{GROUP}`.
 **If** `From: verify` **and** it would take group `{GROUP}` over either cap → put it in a new group right after `{GROUP}`. Add 1 to every later group's number, in its markers and its `### TASK GROUP` heading.
 A fix that changes what an earlier task's planned test asserts names that test (same file, same name) on the rewritten or new task's `**TEST FIRST:**` too: the build takes it over and records it failing again, and `tests plan-check` lists it under `takeovers`.
-Then check the plan:
+Check the plan:
 **If** exit non-zero → **Failure Path** naming each problem in the report.
 [commits] **If** a `TEST EXCEPTION` was written → commit the plan alone first:
 **If** `From: challenge` **and** either an item was answered `Fix now` **or** a task of `CHALLENGE_TASKS` was not an item:
@@ -10603,7 +10603,7 @@ Cut the group's own diff, from the commit it started at:
 Hold `parentSha` as `GROUP_BASE`. **If** `GROUP_BASE` = null → **Failure Path**.
 Tick the satisfied tasks in the plan. A task that the test-first report lists as a gap stays open:
 **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
-**If** `CONVERT_RETRY` is not held **and** exit 1 with a `matrix` or `supersession` problem → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
+**If** `CONVERT_RETRY` is not held **and** exit 1 with `matrix` or `supersession` problems → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
 **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 8.
 **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
 Test group files changed since the latest passing gate or fix run, falling back to `GROUP_BASE`. **If** `GROUP_BASE` is not held → derive it:
diff --git a/.bkit/version b/.bkit/version
index 08d428adb..ed7703bb2 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "6bf0e90fae894711f951811a122424eb8eaec00bcc0c0bfdafcc2750927b4daf",
     ".opencode/opencode.json": "d8f0749a9fb4c8587f647bba916d3d6017b061f1b866a46aa75cc053f9107740",
     ".claude/commands/bkit-auto.md": "f18c08ed463252cb0e48e58e35b50b424f4d8a3f4db6dc7f069e326b8ea813af",
-    ".claude/commands/bkit-build.md": "87bc9be9bea6a3a425b6a402e887ab7fbd61955af1cd7e88ebd983a65ecd3440",
+    ".claude/commands/bkit-build.md": "4f57a4ab26306f924988b949e22e99fa233cde03d9062cc62541b426fcedf1f2",
     ".claude/commands/bkit-debug.md": "eac76c654393ae0f9ced5780cb99bb938713aaf61e03c4b23e75edf1db15edf4",
     ".claude/commands/bkit-design.md": "309989706b03f29dde90fd7ce99b2d3d15d9024accd3b65f05b842c1ce181b2c",
     ".claude/commands/bkit-plan.md": "70db61cbb0f7ed499fd78a378dbecc2c3ef4548c8742b51f98cffca4c0549ae5",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "ad5534deab3f5dd139c643650eff44e92a241f6dadadb6a59ce937d67eec12fa",
     ".claude/agents/bkit-utility-update-documentation.md": "e85923244cbd89ae2c5b589381a8c9112d7bad7980637676d37edd873b2ea427",
     ".cursor/commands/bkit-auto.md": "9ee408fbb4d44896a6370186b3a60e9d1c30e77813b5a32797727160b1ad1157",
-    ".cursor/commands/bkit-build.md": "db165841ee06837a166139367ce6be35115bc1899355f44dc807562306401989",
+    ".cursor/commands/bkit-build.md": "946702a4b27dc20e42e4df3bfe91ff0377f22a19066a4cfea50039a66588ec83",
     ".cursor/commands/bkit-debug.md": "82360c2fed1b386f3c964581cb770685fed0f7cd6f9ed2425a1fa13f9f6cb56a",
     ".cursor/commands/bkit-design.md": "8fe73437268ca5b8db68dc6aa4ae61296e25a45c573743d1666dfa868d7b1dd8",
     ".cursor/commands/bkit-plan.md": "ee8c3cead2acddbbd07d09199dbd6d5da2af3afd1049c1086be2d78278f6bbbd",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "8861ee911b542e657505c38c08737783ed532b804d262bd410e002dc7121379d",
     ".opencode/agents/bkit-utility-update-documentation.md": "d2c6202ea285173dd34424ef354413a852fb1b94077711c4787542507bb45e46",
     ".opencode/commands/bkit-auto.md": "84e7dfc0a5ea241f6892b06a9aa3b2055b86446d3324a8a423081148cb544f0e",
-    ".opencode/commands/bkit-build.md": "3e30b24922e4fabd674f57235a732ac7c350b2bf3510d5c3bd9d271ed9239096",
+    ".opencode/commands/bkit-build.md": "beedb362c4399e6752ec49065e5a8964cacddab5c0560b93c5175bea703a3b98",
     ".opencode/commands/bkit-debug.md": "466a9e2649a783faa7a401e8e41e3e6bf70dcb4d1ab50a48a20805e89df4b554",
     ".opencode/commands/bkit-design.md": "9d7174ff0bef8d7520c953e9c1c3a8fe481a902302259d552799e9b98c1a7491",
     ".opencode/commands/bkit-plan.md": "cf22074ecf398cbf9e6a5f602a3cd9cd2dd358014f64db70a54f0b96a69594d2",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "2434def313378c0bd9e7a59a44f93e48f4db031547357c7a3fb44bbe14dd71d5",
     ".bkit/prompts.md": "50f193998512b8b71d053694228b33b0223d152aff87d3ad7fd586dd0a94d649",
     ".bkit/trackers.md": "4d7d9d1488f937225c03bd266c1fe5fad7bf79c199e5dda797e3d277b82e40e5",
-    ".bkit/workflows.md": "a971d41bd1b0787156642fc4eada7a02bc8c605386b65aaa3745c0ad8ff4e13a",
+    ".bkit/workflows.md": "1f74acf921ccba34ef0f84a226f6770cc9456ba6c820585c220698edd973f64c",
     ".bkit/README.md": "d2877766eb1978622a516248122c9f61aa78d76e631df71180cfa0b480a038e8",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "ae6358523d8033cf3ccdb6bb306e91f3feaa702effd8b73ecd838c1ace04fa87",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "65d998bd5f0299d1eaf33cd18110894f3c4cb95998698c9ccbfc63baec796df8",
     ".opencode/plugin/bkit-rules.js": "02bc8a76a4d1ec4f3fd23f299047270914c72662570964fa22894a7e0e0b04e8",
     ".bkit/router.md": "77538e88a48383850f5ebe0835bc4b80d3b33117c7fa72e49b98faba079d2ef5",
-    ".bkit/cli.md": "e234f4e5ad4ba94db98b1ae8b53f8d4a1c627f53c68c4720d418e8e59b27fe12",
+    ".bkit/cli.md": "e845843bec2b195baf1b26d53e3b0a360a683931092e3203843cf1f6e84cac1b",
     ".claude/agents/bkit-build-plan-tests.md": "f6a7c2f9eb927c14472d8deee0af7f26e9dfe6a89c23a8ff38168266c8189d4f",
     ".cursor/agents/bkit-build-plan-tests.md": "b5e79b8e1426ba0c1bd12c042d45e9b6f8e2415bd55e85602d0e7f3c9a0fc412",
     ".opencode/agents/bkit-build-plan-tests.md": "c6bbc4041f0fad0e6dba4a302cd92142fe27c1989739143886e2d7fd39eb5d58",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index d278672eb..e1b9f91cc 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -986,7 +986,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 5 — Plan Current | `@bkit-build-plan-current` (skipped when the mechanical trigger clears) | Orchestrator trigger `bkit branches anchor-read --field=baseSha --against=origin/dev` reads the plan's `bkit:anchor` (§ Anchor Block) and exits 12 — skipping the judgement, no agent, no artifact, its own comment naming the skip — on any of: no plan, no anchor, `baseSha` unreachable in this clone, nothing landed on `origin/dev` since it. Else it prints `value` (= `BASE_SHA`) and the agent derives its own changed-path list from it, intersects that against the paths the plan's tasks depend on, and reads per-path diffs for the intersection only. `Executable` tasks are not findings; `Reword` / `Broken` are. Judges the plan against the codebase — the design doc is not an input, and `designPath` / `designBaseSha` have no consumer here. The step's `verdict` is advisory on every value — PASS / CONCERNS / FAIL all → Step 6; CONCERNS / FAIL are recorded, comment-posted with `Affected`, and echoed as a console advisory, never blocking. Findings carry into Step 7 as a Read for `@bkit-build-plan-tasks`; build never revises the plan, a re-run of `/bkit-plan` does. |
 | 6 — Install Skills | `@bkit-build-install-skills` (skip if input contains `[skills=false]`) | If new skills installed → commit `chore({FID}): install-skills`. |
 | 7 — Plan Execute | `@bkit-build-plan-tests`, then `@bkit-build-plan-tasks` | `bkit context brief --next` writes `build-brief-{GROUP}-{n}.md` — the group's open task blocks, the earlier tasks they depend on as context, and the plan's `Reuse Inventory` rows and `Architecture & Component Changes` entries naming the open tasks' `CREATE` / `UPDATE` / `DELETE` files (rows and entries past the 8 KB work cap are left out and counted; execute then reads the plan section) — and prints `group` (null → Step 10), `workBytes` and `workCap`. When the session prompt carries run instructions beyond naming the issue, the orchestrator writes them once to `{SESSION_DIR}/brief-note.md` and passes `--note-file`, so each brief ends with a `Deviations` section the agents apply to the tasks it names. A `build-group-start` row records the commit the group starts from, once per group. The orchestrator passes paths only; each agent reads its brief, not the plan and not `build-input-{RUN}.md`. Tests half (§ Test-first): `bkit context brief --group --tests-only --file` writes `build-brief-tests-{GROUP}-{n}.md`, the open task blocks with a planned test left, the `Derived Test Matrix` rows naming their test files, no `Reuse Inventory` or `Architecture` entries; `tests` = 0 → nothing written, the tests half is skipped. `@bkit-build-plan-tests` writes the group's planned tests and nothing else (`steps finish --step=build-plan-tests --plan` refuses a diff touching a file no `TEST FIRST` line of the group names: exit 15, `source`, one re-ask), log `build-plan-tests-{GROUP}-log.md` (`WROTE` / `PASSES` / `BLOCKED` / `SOURCE` lines). Then the orchestrator runs `bkit tests red --group` once for the group: exit 0 or 3 → code half; exit 1 → the tests agent is re-invoked once with the red report, the second red's gaps stand and reach `tests green` as `unproven`, answered once at Step 15. Code half: `@bkit-build-plan-tasks`, per group `build-plan-tasks-{GROUP}-log.md`, attempt-numbered rows (`--attempt-of=build-plan-tasks:next`), one log appended across attempts. Writes stub-first then incremental `DONE — TASK {N}` / `BLOCKED — TASK {N}` log entries via `Bash echo >>`; writes source and never a planned test case (`steps finish` exit 11, `tests` naming each planned test whose own lines changed since its baseline and that no `BLOCKED — TASK {N}: test` line names, one re-ask; other tests in the same file are free). Does not modify the plan — ticking is verify's job (per-task `Edit`-tick phase after impl is done is a known timeout vector; verify absorbs recovery). `bkit tasks open --plan= --group= --log=` names each task with an unticked box and neither a `DONE` nor a `BLOCKED` line (a ticked task counts as done) and prints `handover`; verdict `HANDOVER` (turn cap near) or `handover` = true (such a task is left — the agent hit its turn cap) → Step 7 re-runs once for that group as a handover, not a failed attempt, its briefs leaving out the `DONE` tasks and the tests already proved red; the tracker comment shows `HANDOVER`; after that the verify→remediate loop (Step 8 → Step 9, bounded by `build.verify.maxAttempts`) absorbs the recovery. Else → Step 8. |
-| 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `bkit tasks tick --plan= --group= --tasks="<numbers>" --green=<tests-green artifact>` writes the `[x]` — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question when `ask` is true in a session, else Failure Path). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause when `ask` is true in a session, else Failure Path. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
+| 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `bkit tasks tick --plan= --group= --tasks="<numbers>" --green=<tests-green artifact>` writes the `[x]` — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report --no-packing` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question when `ask` is true in a session, else Failure Path). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause when `ask` is true in a session, else Failure Path. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
 | 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` (only if Step 8 CONCERNS, group gate FAIL, or the fixable-only attempt) | The verify header's `Loosened` line (`VERIFY_LOOSENED`) not `none` → no fixer this round: `@bkit-build-plan-tests` restores each named test (removed or loosened expectations back as at `base`, additions kept, a `WROTE` log line), `steps finish --step=build-plan-tests` commits it, `tests red --group` records it again, Step 8 re-runs. Else attempt-numbered: `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; reads the group's briefs for its task blocks. Group gate FAIL → Context hands the agent the group gate command (`tests run`, log `{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log`): it re-runs it after each fix until exit 0, treats each newly exposed failure as a gap of the same round, sweeps for other tests built on the same failing assumption, and logs `DONE — Group gate: exit 0` (or `BLOCKED — Group gate`); `PASS` needs that line. Prompt-enforced only: Step 8's re-run is the check. Stub-first artifact + flat append-only log (`DONE —` per gap fixed; `BLOCKED —` per blocked gap, appended via `Bash echo >>`); reads glob of own prior attempts to skip already-fixed gaps. Header `Fixed` = gaps with `DONE` this attempt. Resumed into this step (a `retry` decision) → the group's last verify round is read back first: `VERIFY_ATTEMPT` (`counters derive --position=current`), `VERIFY_VERDICT` and the group gate's verdict (`status route`), the gate counted SKIPPED when that round wrote no gate log. No progress — `bkit branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code` exit 1 (nothing changed outside `docs/plans`, `docs/*.jsonl`, `.bkit/*.jsonl`: only logs and ledgers), or `Fixed` = 0 → § Decision Pause; verify never re-runs on unchanged code. Else re-run Step 8 (its next row is the next `VERIFY_ATTEMPT`). No progress after a red gate → the loop question with the base-check verdict, not a bare stop. Over `build.verify.maxAttempts` → Failure Path. |
 | 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers per group on the header's `Tasks` line and the workflow ticks them — one `bkit tasks tick --plan= --group= --tasks="<numbers>"` call per task group; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`) when `ask` is true in a session, else Failure Path; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, strategy from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). |
 | 11 — Build Challenge | `@bkit-build-challenge-2`, plus `@bkit-build-challenge-1` on a large change (parallel) | At most `build.challenge.maxAttempts` rounds (`CHALLENGE_MAX`, `counters max --point=build.challenge`; `challenge merge --round` refuses a round over it, exit 2 → Failure Path): `CHALLENGE_DONE` (`bkit status resume` `challengeDone`, the last round already merged) → Step 12 without reviewing again. `bkit challenge gate` fetches `origin dev` (offline → the last fetch, logged), then sizes the diff from the feature's start commit, on every pass (`docs/plans/**` excluded): under 300 lines and 10 files is small → the security reviewer (`-2`) runs alone and the finish and merge drop challenge-1's artifact and report; else both run. Each reviewer reads the same `tmp/bkit-diff-{FID}.md`, written just before (§ Diff per reader); on `partial diff coverage` challenge-2 runs a targeted `git diff` on each omitted file touching a security-relevant path. Reviewers read the plan and the diff only. Each writes every finding as one task block under `Findings Log` (`build-challenge-1.md`, `build-challenge-2.md`): severity, class, `Fixable`, `Location`, `DONE WHEN`, and a `TEST FIRST` for every finding. `bkit challenge merge --plan={FID}-plan.md` then appends the `CRITICAL\|HIGH\|MEDIUM` findings to the plan as task blocks stamped `**Round:** N`, in new last groups of <= `bkit.workflows.tasks.maxPerGroup` tasks, plus one `Derived Test Matrix` row per appended task's test when the plan carries the table; a finding at the `Location` and severity of an earlier challenge task that is still open reopens that task instead (its `**Round:**` line gains the round, e.g. `1, 2`; listed in `reopened` and `fixTasks`), one already done in an earlier round gets a new task; writes each `LOW` one as a `docs/deferrals.jsonl` row (`reason` `low-severity`), drops findings a `build-decision-*.md` item accepted, and prints the route: `none` → Step 12; `fix` (every task fixable, in any round) → Step 7, whose brief takes the first new group, `CHALLENGE_ROUND` + 1 before the last round, `CHALLENGE_DONE` = true in it; `pause` (a `**Fixable:** false` task, or more findings than one merge takes, which writes nothing) → § Decision Pause. A re-run on the same reports appends nothing. Exit 22 (a report not in task-block form) or exit 23 (the findings fail `plan-check`: a missing `TEST FIRST`, a test cap passed; `problems` printed) → reviewers re-run once with the reason in their Context, then Failure Path. Resumed into an open challenge Decision Pause → the limit read (`CHALLENGE_MAX`) and sub-steps 2 and 5 run again (the merge finds its tasks in the plan, writes nothing and prints the round's open tasks as `fixTasks`) → back to the pause's question. The challenge row carries the `round` it ran as (`--field=round=`); `bkit status resume` reads it back as `challengeRound` — one more once a challenge's merge wrote tasks (its next row is `build-plan-tasks` or `build-decision`, not `build-run-tests`), at most `CHALLENGE_MAX`; `challengeDone` = true once a last-round challenge row has a route row after it. |
@@ -1014,7 +1014,7 @@ One mechanism for every build question: verify gaps logged `Fixable: false`, a n
 - **Hard blockers:** the unfixable gaps (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, and holistic gaps logged `Fixable: false`) and `**Fixable:** false` challenge findings. `Recommended: none — {why}`; "yes" never answers one. `Fix now` on one needs the owner's direction: with none, the pause asks what the fix should do and builds no task.
 - **Accept** by the owner: written ONLY after explicit human approval of that item. Agents NEVER write one on their own judgement. An `exception-refused` gap or an `UNPROVEN` item → a `**TEST EXCEPTION:**` field in the task's block, committed alone (`git commit -- {plan}`) so `tests green` honours them; each entry ends `— {reason} (owner, {YYYY-MM-DD})`, and the field replaces the task's existing one, never a second, so the plan-alone commit always changes its lines and blame points at it; other → `docs/decisions.jsonl` row (`by.step` `build-decision`, `rationale` `accepted by owner: …`). Verify and `bkit challenge merge` read the decision files' answers and drop accepted items. An accepted challenge task is also ticked `[x]` and its title ends ` — accepted by owner`, so the summary does not count it as unfinished. Group-gate failures are never items.
 - **Accept (assumed):** taken without the owner — a `decision-answer` row with `assumed: true` (`by` `headless`, with the runtime and reason). Settled for this build (verify, `acceptedLocations()`, gaps-remediate treat it as accepted), but it is not an acceptance: no `docs/decisions.jsonl` row, no `TEST EXCEPTION`. The build summary lists each one and keeps the verdict at CONCERNS; `/bkit-ship` asks the owner to confirm it (§ `/bkit-ship`, Confirm Assumed Items).
-- **Fix now:** a new task block with `DONE WHEN` + `TEST FIRST` and one `Derived Test Matrix` row per test in it, numbered above the plan's highest task. From verify: inside the paused group when it stays within `bkit.workflows.tasks.maxPerGroup` tasks and `bkit.workflows.tasks.maxTestsPerGroup` tests, else a new group straight after it, every later group renumbered. From holistic, tests or challenge: a new last group. The pause writes no test or fix code: Step 7 writes each test with `@bkit-build-plan-tests`, records its red with `tests red`, and only then writes the fix with `@bkit-build-plan-tasks`. Then `tests plan-check` (non-zero → Failure Path) → Step 7, whose brief picks the group holding the open task → Step 8 → onward. Fix now on a challenge task rewrites that task in place to the owner's direction (its `DONE WHEN`, `TEST FIRST` and `Derived Test Matrix` rows, keeping its number, title, group and meta line), and a challenge-originated fix reaches the challenge reviewers again through Steps 10-11. Each `Fix now` item then gets its task recorded with `decisions apply --fix-task`, passed alone when the answer is already recorded, so the row keeps who answered; an item whose row already has a `fixTask` reuses that task. Step 5 records it right after the task block, before `tests plan-check`, so a run stopped between the two finds it on resume. Taken without asking → a `Fix now` row with `by` `headless`.
+- **Fix now:** a new task block with `DONE WHEN` + `TEST FIRST` and one `Derived Test Matrix` row per test in it, numbered above the plan's highest task. From verify: inside the paused group when it stays within `bkit.workflows.tasks.maxPerGroup` tasks and `bkit.workflows.tasks.maxTestsPerGroup` tests, else a new group straight after it, every later group renumbered. From holistic, tests or challenge: a new last group. The pause writes no test or fix code: Step 7 writes each test with `@bkit-build-plan-tests`, records its red with `tests red`, and only then writes the fix with `@bkit-build-plan-tasks`. Then `tests plan-check --no-packing` (non-zero → Failure Path) → Step 7, whose brief picks the group holding the open task → Step 8 → onward. Fix now on a challenge task rewrites that task in place to the owner's direction (its `DONE WHEN`, `TEST FIRST` and `Derived Test Matrix` rows, keeping its number, title, group and meta line), and a challenge-originated fix reaches the challenge reviewers again through Steps 10-11. Each `Fix now` item then gets its task recorded with `decisions apply --fix-task`, passed alone when the answer is already recorded, so the row keeps who answered; an item whose row already has a `fixTask` reuses that task. Step 5 records it right after the task block, before `tests plan-check`, so a run stopped between the two finds it on resume. Taken without asking → a `Fix now` row with `by` `headless`.
 - **Try again** (loop questions only): when `decisions counts` prints `gateRerun` = true for a verify or holistic pause, re-run that gate first through **Gate rerun** step 5. Session and resume retries keep `--since-pass-of` and the base fallback. A nonempty selection runs the gate and refreshes its evidence. A zero-file selection records PASS with `0 changed files` in the scope and attaches no artifact or clamp record to the step. A gate that remains red takes the fix round. Otherwise, run one more fix round on the same problems, leaving the items undecided. `From: verify` → Step 9, `From: holistic` → Step 10's fix round, `From: tests` → Step 13. The round counts against the same limit. A verify or holistic pause at its used-up limit asks the loop question too (`--loop=verify`, `--loop=holistic`), in a session only.
 - **Allowance:** every route but Stop from a verify, holistic or tests pause runs `counters grant` for that loop (holistic counts the run's fix rounds against `build.holistic`); it writes a row only when the limit is used up and `ask` is true.
 - **Then:** `steps finish --step=build-decision --field=route={fix|retry|verify|holistic|tests|summary|continue} --comment-body` (decision posted to the tracker) → Step 7 (`fix`), the `tasks tick --decision` tick of the accepted gaps' tasks, made before the decision is recorded, then Step 11 (`continue` from a holistic pause, each task ticked in its own group) or Step 7 (`continue` from a verify pause), only when `bkit decisions skip` exits 0 on the decision file. A `retry` with `rerunFrom` = `verify` or `holistic` runs Pending takeovers and follows **Gate rerun** step 5 first; a gate that remains red enters its fix round. Other retries take Step 9 (verify or group-gate loop), Step 10's fix round (holistic loop) or Step 13 (tests loop). Other routes re-run Step 8 (`verify`), re-run Step 10 (`holistic`), take Step 12 (`tests`) or Step 15 (`summary`). The row's `route` is what `bkit status resume` reads to resume after a decision: `retry` resumes at Step 9 (`build-plan-gaps-remediate`) when the paused step was `build-plan-verify` or `build-group-gate`, at Step 10's fix round (`build-plan-gaps-remediate-holistic`) when it was `build-plan-verify-holistic` or `build-plan-gaps-remediate-holistic`, at Step 13 (`build-failure-diagnose`) when it was `build-run-tests`. A challenge decision with a fix to run → `fix`; one already in the last round also sets `CHALLENGE_DONE`, so Step 11 goes on to Step 12.
@@ -1841,7 +1841,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
 - **A takeover added mid-build:** a code step whose `BLOCKED` line names a test a ticked (`[x]`) task owns, with a change that removes or rewrites its lines, is contradicted. `steps finish` itself adds one takeover task per test (its `TEST FIRST` that test, `DEPENDS ON` the contradicting task when a `TASK N` line names one) in a new last group `Planned tests the build took over`, or in that group while its tests are unrecorded, plus a `Derived Test Matrix` row with the tier the file's name gives and a `build-takeover` status row. A chain of takeovers gives one entry, from the latest owner. The write is safe to repeat: an open takeover task naming the same file and name is reused while its test has no red record, and only a missing row is written. The finish still exits 11, lists the test in `tests` and in `contradicts` (`{test, name, from, task, takeover}`), and its `problem` tells the agent to put the test back, since a BLOCKED line does not keep it; the workflow's plain exit-11 re-ask carries that `problem`. Step 8 and a resumed gate re-run run § Pending takeovers (`tasks takeover --pending`, which runs Step 7 sub-steps 3-6 for the group) first. A holistic fix round goes back through Step 7, which runs a takeover group it added (its code step, verify and tick) and goes straight to Step 10 when no group is open. No owner pause: the summary lists each test that changed hands under `## Tests that changed hands`, saying whether its red proved it failing (`red`), changed hands without a failing run (`taken-over`), updated a passing existing test (`updated`), or was not recorded red.
 - **Resume-safe:** neither step ticks tasks. A resumed or handed-over group re-runs Step 7: the tests brief leaves out every test the group's red rows already proved and names no task with none left, the red skips those tests, the code brief leaves out the `DONE` tasks. A `passed-accepted` test is already landed: `DONE WHEN` already holds with no task code written → execute logs `DONE — TASK N: already landed`; never code undone to force a red.
 - **Plan caps, `package.json` `bkit.workflows.tasks`:** up to `bkit.workflows.tasks.maxPerGroup` tasks (default 5) and `bkit.workflows.tasks.maxTestsPerGroup` `TEST FIRST` tests (default 25) per group; per task `bkit.workflows.tasks.maxTestsPerTask` tests (default 10) across `bkit.workflows.tasks.maxTestFilesPerTask` test files (default 3). A group is one tests agent's work and then one code agent's work, so the code agent spends no turns on tests and a group carries more tasks than one agent writing both could; a bigger group still overflows a context. A key that is not a whole number >= 1 takes its default, and `bkit check` reports advisory `bkit-tasks-invalid`. `.github/ISSUE_TEMPLATE/bkit-change.yml` showing a key as `(default N)` with N other than the value `readBkitConfig` gives → advisory `bkit-tasks-form-stale`, naming the number to change in the form. Install and upgrade write the defaults when `tasks` or a key in it is missing; a value already set is never touched. `readBkitConfig` reads them (`CONFIG_DEFAULTS.tasks` in `settings.ts`); `tests plan-check` and `challenge merge` read the checkout's caps and refuse a plan over any cap, naming the task or group, its count and the cap; `repo info` prints them as `tasks`, which `/bkit-plan` and `/bkit-build` Step 1 hold as `{MAX_TASKS_PER_GROUP}`, `{MAX_TESTS_PER_GROUP}`, `{MAX_TESTS_PER_TASK}`, `{MAX_TEST_FILES_PER_TASK}` and pass in Context to every agent that writes, reviews, executes or verifies the plan: plan-generate, plan-review-1, plan-review-2, plan-scope-check, plan-update, convert, plan-tests, plan-execute, plan-verify and the challenge reviewers. Prompts name no cap value of their own; each uses the caps its Context names.
-- **One block reader:** `tests green`, `tests plan-check`, `challenge merge` and the run facts read a plan with `parsePlanBlocks` (`plan-blocks.ts`). A task group is `<!-- bkit:group N start -->`, `### TASK GROUP N: {title}` (`### GROUP N: {title}` is read too) … `<!-- bkit:group N end -->`; a task is `<!-- bkit:task N start -->`, `- [ ] **TASK N:** {title}` … `<!-- bkit:task N end -->` inside a group, its number unique across the plan, its fields uppercase `**LABEL:**` lines. Group numbers start at 1 and ascend through the file (the build runs groups in file order); task numbers start at 1 and ascend within a group, so a Decision Pause task numbered above the plan's highest can join its paused group. `DEPENDS ON`, `DONE WHEN`, `TEST FIRST` and `TEST EXCEPTION` are written once per task; a second one, or a bold `**TASK N:**` line inside another task's block, is refused. `DEPENDS ON: none (...)` names no task; `tests plan-check` refuses a task depending on itself, on a missing task or on a task in a later group, and flags adjacent non-empty unticked groups whose combined tasks and `TEST FIRST` tests fit within the group caps (`packing`). The readers beside it — `reuseInventory`, `derivedTestMatrix` (its `Task` column) and `supersessionInventory` — read the plan's `Reuse Inventory`, `Derived Test Matrix` and `Supersession Inventory` tables; a `CREATE` with no new row, a matrix row naming no task / an undefined task / two tasks or a test-bearing task no row names, and a `DELETE` with no `Supersession Inventory` row are each plan-check problems. CRLF reads like LF. A code fence never closed → `the code fence at line N is never closed; nothing after it is read`. Task-like text outside every block (a bold `task N` in any letter case, a bold field label; inline code and fenced blocks are prose) is a plan-level problem: `tests plan-check` refuses it, and `tests green` reports it as a `test-first-unread` gap (`task` null, `Fixable: false`) while auditing every task it could read.
+- **One block reader:** `tests green`, `tests plan-check`, `challenge merge` and the run facts read a plan with `parsePlanBlocks` (`plan-blocks.ts`). A task group is `<!-- bkit:group N start -->`, `### TASK GROUP N: {title}` (`### GROUP N: {title}` is read too) … `<!-- bkit:group N end -->`; a task is `<!-- bkit:task N start -->`, `- [ ] **TASK N:** {title}` … `<!-- bkit:task N end -->` inside a group, its number unique across the plan, its fields uppercase `**LABEL:**` lines. Group numbers start at 1 and ascend through the file (the build runs groups in file order); task numbers start at 1 and ascend within a group, so a Decision Pause task numbered above the plan's highest can join its paused group. `DEPENDS ON`, `DONE WHEN`, `TEST FIRST` and `TEST EXCEPTION` are written once per task; a second one, or a bold `**TASK N:**` line inside another task's block, is refused. `DEPENDS ON: none (...)` names no task; `tests plan-check` refuses a task depending on itself, on a missing task or on a task in a later group, and flags adjacent non-empty unticked authored groups whose combined tasks and `TEST FIRST` tests fit within the group caps (`packing`), unless `--no-packing` is passed or either group is an engine-appended takeover or challenge group. The readers beside it — `reuseInventory`, `derivedTestMatrix` (its `Task` column) and `supersessionInventory` — read the plan's `Reuse Inventory`, `Derived Test Matrix` and `Supersession Inventory` tables; a `CREATE` with no new row, a matrix row naming no task / an undefined task / two tasks or a test-bearing task no row names, and a `DELETE` with no `Supersession Inventory` row are each plan-check problems. CRLF reads like LF. A code fence never closed → `the code fence at line N is never closed; nothing after it is read`. Task-like text outside every block (a bold `task N` in any letter case, a bold field label; inline code and fenced blocks are prose) is a plan-level problem: `tests plan-check` refuses it, and `tests green` reports it as a `test-first-unread` gap (`task` null, `Fixable: false`) while auditing every task it could read.
 - **`fails on {what goes wrong}`, not an assertion:** a literal assertion can be one current code never passes (a value the path always prints) → the tests step writes a test no code could satisfy. A described failure leaves the tests step free to write a passable check; plan review-2 flags checks current code rules out.
 - **Unproven tests are asked once, at the end:** a planned test with no proven red (the tests step left it `vacuous`, `missing`, `no-report` or `lint`, or no red row names it) is no gap and stops nothing mid-run: `tests green` lists it as `unproven`, and Step 15 asks the owner once about all of them (§ Decision Pause, `UNPROVEN`). Ship asks again for any accepted headless. An `Accept` writes a `TEST EXCEPTION`, committed on the branch the build runs on — `feat/{FID}` in mint mode, never a separate `dev` commit.
 - **TEST EXCEPTION:** the only way out. A `**TEST EXCEPTION:**` field inside the task's block in the plan the build reads, tests named as in `TEST FIRST`, committed alone — by the human, or by the build orchestrator ONLY after explicit human approval in a Decision Pause. `tests green` blames the field's lines: honoured only when all are committed and their last commit does not touch the run's `status.jsonl`. Every workflow step commit writes it, so a line riding a step commit is refused. Subagents never commit; one breaking that rule with a commit of the plan alone would pass this check. The tests step writes no test the field names and the red skips them, so a re-run reaches the audit. Honoured → the named tests leave the `unproven` list for the report's cleared list; `not-green` never clears. Refused → report says why; the tests stay `unproven`. A task whose only test field is a `TEST EXCEPTION` (no `TEST FIRST`) gets the same blame check: honoured → its test-first check clears; refused → one `exception-refused` gap, `Fixable: false`, so verify fails and the build reaches the Decision Pause. A plain `TEST FIRST: n/a — {reason}` is not blamed. An issue's `TEST EXCEPTION` = a request: the repo can be public, so an issue author is not necessarily the owner; convert and plan-generate copy it word for word and never write their own, the copy rides their step commit and is refused, and the owner's Decision Pause Accept rewrites it with the owner's reason and date in a plan-alone commit.
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index d7a36947f..5b4deee6e 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -270,9 +270,9 @@ description: "Build Feature — Autonomous implementation"
          - **If** `From: verify` **and** it would take group `{GROUP}` over either cap → put it in a new group right after `{GROUP}`. Add 1 to every later group's number, in its markers and its `### TASK GROUP` heading.
          - **If** `From: holistic`, `From: tests` **or** `From: challenge` → put it in a new last group, keeping each new group within the caps.
      - A fix that changes what an earlier task's planned test asserts names that test (same file, same name) on the rewritten or new task's `**TEST FIRST:**` too: the build takes it over and records it failing again, and `tests plan-check` lists it under `takeovers`.
-     - Then check the plan:
+     - Check the plan:
        ```bash
-       "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"
+       "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --no-packing --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"
        ```
        **If** exit non-zero → **Failure Path** naming each problem in the report.
 6. Write the decisions through the engine. **If** an owner answer is left that step 5 did not record → one call naming each such question (`Q1` = the loop question on a loop pause, answered `Try again`, `Decide` or `Stop`; else the first item). **Else** → skip the call:
@@ -783,10 +783,10 @@ Run § Pending takeovers first.
 7. Route:
    - **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
      ```bash
-     "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="{OUTBOX}/build-plan-check-{GROUP}.md"
+     "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --no-packing --log="{OUTBOX}/build-plan-check-{GROUP}.md"
      ```
      Route — first match wins:
-     - **If** `CONVERT_RETRY` is not held **and** exit 1 with a `matrix` or `supersession` problem → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
+     - **If** `CONVERT_RETRY` is not held **and** exit 1 with `matrix` or `supersession` problems → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
      - **If** exit non-zero → **Failure Path**.
      - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 8.
      - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 80dc601a1..d99166cfc 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -269,9 +269,9 @@ Build Feature — Autonomous implementation
          - **If** `From: verify` **and** it would take group `{GROUP}` over either cap → put it in a new group right after `{GROUP}`. Add 1 to every later group's number, in its markers and its `### TASK GROUP` heading.
          - **If** `From: holistic`, `From: tests` **or** `From: challenge` → put it in a new last group, keeping each new group within the caps.
      - A fix that changes what an earlier task's planned test asserts names that test (same file, same name) on the rewritten or new task's `**TEST FIRST:**` too: the build takes it over and records it failing again, and `tests plan-check` lists it under `takeovers`.
-     - Then check the plan:
+     - Check the plan:
        ```bash
-       "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"
+       "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --no-packing --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"
        ```
        **If** exit non-zero → **Failure Path** naming each problem in the report.
 6. Write the decisions through the engine. **If** an owner answer is left that step 5 did not record → one call naming each such question (`Q1` = the loop question on a loop pause, answered `Try again`, `Decide` or `Stop`; else the first item). **Else** → skip the call:
@@ -782,10 +782,10 @@ Run § Pending takeovers first.
 7. Route:
    - **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
      ```bash
-     "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="{OUTBOX}/build-plan-check-{GROUP}.md"
+     "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --no-packing --log="{OUTBOX}/build-plan-check-{GROUP}.md"
      ```
      Route — first match wins:
-     - **If** `CONVERT_RETRY` is not held **and** exit 1 with a `matrix` or `supersession` problem → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
+     - **If** `CONVERT_RETRY` is not held **and** exit 1 with `matrix` or `supersession` problems → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
      - **If** exit non-zero → **Failure Path**.
      - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 8.
      - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 810cd01f4..e6e800e2d 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -273,9 +273,9 @@ $ARGUMENTS
          - **If** `From: verify` **and** it would take group `{GROUP}` over either cap → put it in a new group right after `{GROUP}`. Add 1 to every later group's number, in its markers and its `### TASK GROUP` heading.
          - **If** `From: holistic`, `From: tests` **or** `From: challenge` → put it in a new last group, keeping each new group within the caps.
      - A fix that changes what an earlier task's planned test asserts names that test (same file, same name) on the rewritten or new task's `**TEST FIRST:**` too: the build takes it over and records it failing again, and `tests plan-check` lists it under `takeovers`.
-     - Then check the plan:
+     - Check the plan:
        ```bash
-       "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"
+       "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --no-packing --log="docs/plans/{YYYYMM}/logs/{FID}/build-plan-check.md"
        ```
        **If** exit non-zero → **Failure Path** naming each problem in the report.
 6. Write the decisions through the engine. **If** an owner answer is left that step 5 did not record → one call naming each such question (`Q1` = the loop question on a loop pause, answered `Try again`, `Decide` or `Stop`; else the first item). **Else** → skip the call:
@@ -786,10 +786,10 @@ Run § Pending takeovers first.
 7. Route:
    - **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
      ```bash
-     "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --log="{OUTBOX}/build-plan-check-{GROUP}.md"
+     "{BKIT}" tests plan-check --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --existence=report --no-packing --log="{OUTBOX}/build-plan-check-{GROUP}.md"
      ```
      Route — first match wins:
-     - **If** `CONVERT_RETRY` is not held **and** exit 1 with a `matrix` or `supersession` problem → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
+     - **If** `CONVERT_RETRY` is not held **and** exit 1 with `matrix` or `supersession` problems → `CONVERT_RETRY` = the printed `problems` → Step 4 sub-step 2.
      - **If** exit non-zero → **Failure Path**.
      - **If** the printed `groups` hold a group numbered above `GROUP` → sub-step 8.
      - **Else** → `GATE_VERDICT` = SKIPPED → sub-step 10.
diff --git a/dist/commands/workflow/challenge.js b/dist/commands/workflow/challenge.js
index 7b977a132..48083385d 100644
--- a/dist/commands/workflow/challenge.js
+++ b/dist/commands/workflow/challenge.js
@@ -28,7 +28,7 @@ import { EXIT_BASE, diffNumstat } from "./context.js";
 import { defaultRange } from "./feature-base.js";
 import { decisionItems } from "./open-decision.js";
 import { EXIT_ROW_REFUSED, EXIT_STAGE, appendLedgerRows } from "./ledgers.js";
-import { derivedTestMatrix, nextFence, parsePlanBlocks, spansOf, testTier, } from "./plan-blocks.js";
+import { challengeGroupTitle, derivedTestMatrix, nextFence, parsePlanBlocks, spansOf, testTier, } from "./plan-blocks.js";
 import { readBkitConfig } from "../../shared/settings.js";
 import { grantCount } from "./counters.js";
 import { checkPlanText, planCaps, readTestFirst } from "./tests.js";
@@ -276,7 +276,7 @@ function findingGroups(findings, firstTask, firstGroup, round, caps) {
     const lines = chunks.flatMap((chunk, g) => [
         ...(g === 0 ? [] : [""]),
         `<!-- bkit:group ${firstGroup + g} start -->`,
-        `### TASK GROUP ${firstGroup + g}: Challenge round ${round} findings`,
+        `### TASK GROUP ${firstGroup + g}: ${challengeGroupTitle(round)}`,
         ...chunk.flatMap((f) => taskBlock(next++, f, round)),
         `<!-- bkit:group ${firstGroup + g} end -->`,
     ]);
@@ -335,7 +335,7 @@ function planProblems(text, written, added, caps) {
     const problems = [
         ...written.refused,
         ...checkPlanText(text, caps)
-            .problems.filter((p) => at(p.line, written) || at(p.line, written.rows))
+            .problems.filter((p) => p.kind !== "packing" && (at(p.line, written) || at(p.line, written.rows)))
             .map((p) => `line ${p.line}: ${p.message}`),
     ];
     const kinds = readTestFirst(text);
diff --git a/dist/commands/workflow/plan-blocks.js b/dist/commands/workflow/plan-blocks.js
index 430d825a4..0c2a1ed79 100644
--- a/dist/commands/workflow/plan-blocks.js
+++ b/dist/commands/workflow/plan-blocks.js
@@ -29,6 +29,12 @@ export const PLAN_FIELDS = [
 ];
 /** Why every plan reader (`tests`, `tasks`, `ledgers triage`) refuses a plan with no task blocks. */
 export const NO_MARKERS_REASON = "this plan has no task markers; run /bkit-build again to convert it";
+/** Heading title of an engine-appended test-takeover group. */
+export const TAKEOVER_GROUP_TITLE = "Planned tests the build took over";
+/** Heading title of an engine-appended build-challenge group for `round`. */
+export const challengeGroupTitle = (round) => `Challenge round ${round} findings`;
+/** True when `title` names an engine-appended takeover or build-challenge group. */
+export const isEngineAppendedGroupTitle = (title) => title === TAKEOVER_GROUP_TITLE || /^Challenge round \d+ findings$/.test(title);
 const tableCells = (row) => row
     .split("|")
     .slice(1, -1)
diff --git a/dist/commands/workflow/tasks.js b/dist/commands/workflow/tasks.js
index cc6190d97..3110acd3e 100644
--- a/dist/commands/workflow/tasks.js
+++ b/dist/commands/workflow/tasks.js
@@ -18,7 +18,7 @@ import { CommandError, EXIT, git, runGit } from "../lib.js";
 import { EXIT_DIFF_FAILED, fetchRemoteRef } from "./branches.js";
 import { decisionFileHeader, decisionItems } from "./open-decision.js";
 const DIFF_BASE = "origin/dev";
-import { codeSpan, derivedTestMatrix, NO_MARKERS_REASON, parsePlanBlocks, testTier, } from "./plan-blocks.js";
+import { codeSpan, derivedTestMatrix, NO_MARKERS_REASON, parsePlanBlocks, TAKEOVER_GROUP_TITLE, testTier, } from "./plan-blocks.js";
 import { positiveInt, readStatusRows, str } from "./status.js";
 import { writeStepRow } from "./steps.js";
 import { doneTasks, readTestFirst, redEntries, redKey, sameTestName, TAKEOVER_STEP, } from "./tests.js";
@@ -254,7 +254,7 @@ function withTakeoverTask(text, task, n, group, into, row) {
         return lines.join(eol);
     }
     const last = Math.max(...parsePlanBlocks(text).groups.map((g) => g.group));
-    lines.splice(endMarker(last) + 1, 0, "", `<!-- bkit:group ${group} start -->`, "", `### TASK GROUP ${group}: Planned tests the build took over`, "", ...task, "", `<!-- bkit:group ${group} end -->`);
+    lines.splice(endMarker(last) + 1, 0, "", `<!-- bkit:group ${group} start -->`, "", `### TASK GROUP ${group}: ${TAKEOVER_GROUP_TITLE}`, "", ...task, "", `<!-- bkit:group ${group} end -->`);
     return lines.join(eol);
 }
 /**
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index 394629b8a..91e3bc40d 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -30,7 +30,7 @@ import { readPackageJson } from "../../shared/package-json.js";
 import { COULD_NOT_RUN_EXIT_CODES, scriptCommand } from "../../shared/package-manager.js";
 import { CONFIG_DEFAULTS, readBkitConfig } from "../../shared/settings.js";
 import { FILE_FLAG, GROUP_FLAG, WORKFLOW_FLAG, positiveInt, readStatusRows, readRuns, statusFile, str, } from "./status.js";
-import { CODE_SPAN, NO_MARKERS_REASON, derivedTestMatrix, fenceNeverClosed, parsePlanBlocks, reuseInventory, spanValue, supersessionInventory, } from "./plan-blocks.js";
+import { CODE_SPAN, NO_MARKERS_REASON, derivedTestMatrix, fenceNeverClosed, isEngineAppendedGroupTitle, parsePlanBlocks, reuseInventory, spanValue, supersessionInventory, } from "./plan-blocks.js";
 import { writeStepRow } from "./steps.js";
 import { activeRunStart } from "./counters.js";
 import { REPORT_ENV, reportFailures, runGateUnderLock, runTestFile, runToLog, } from "./junit.js";
@@ -946,7 +946,7 @@ const kb1 = (bytes) => Math.round((bytes / 1024) * 10) / 10;
  * `Derived Test Matrix` row naming no task / an undefined task / two tasks or a test-bearing
  * task no row names, and a DELETE file with no Supersession row.
  */
-export function checkPlanText(text, caps = CONFIG_DEFAULTS.tasks) {
+export function checkPlanText(text, caps = CONFIG_DEFAULTS.tasks, opts) {
     const blocks = parsePlanBlocks(text);
     const lines = text.split(/\r?\n/);
     const problems = blocks.errors.map((e) => ({
@@ -1108,22 +1108,26 @@ export function checkPlanText(text, caps = CONFIG_DEFAULTS.tasks) {
                 message: `GROUP ${g.group} has ${g.tests} TEST FIRST tests, over the cap of ${caps.maxTestsPerGroup}`,
             });
     }
-    for (let i = 1; i < blocks.groups.length; i++) {
-        const prev = blocks.groups[i - 1];
-        const curr = blocks.groups[i];
-        const prevSize = groups[i - 1];
-        const currSize = groups[i];
-        if (prev.tasks.length > 0 &&
-            curr.tasks.length > 0 &&
-            prev.tasks.every((t) => !t.done) &&
-            curr.tasks.every((t) => !t.done) &&
-            prevSize.tasks + currSize.tasks <= caps.maxPerGroup &&
-            prevSize.tests + currSize.tests <= caps.maxTestsPerGroup)
-            problems.push({
-                line: curr.line,
-                kind: "packing",
-                message: `GROUP ${prev.group} and GROUP ${curr.group} have ${prevSize.tasks + currSize.tasks} tasks and ${prevSize.tests + currSize.tests} TEST FIRST tests combined (within caps of ${caps.maxPerGroup} tasks and ${caps.maxTestsPerGroup} tests); merge them into one group`,
-            });
+    if (opts?.packing !== false) {
+        for (let i = 1; i < blocks.groups.length; i++) {
+            const prev = blocks.groups[i - 1];
+            const curr = blocks.groups[i];
+            const prevSize = groups[i - 1];
+            const currSize = groups[i];
+            if (prev.tasks.length > 0 &&
+                curr.tasks.length > 0 &&
+                !isEngineAppendedGroupTitle(prev.title) &&
+                !isEngineAppendedGroupTitle(curr.title) &&
+                prev.tasks.every((t) => !t.done) &&
+                curr.tasks.every((t) => !t.done) &&
+                prevSize.tasks + currSize.tasks <= caps.maxPerGroup &&
+                prevSize.tests + currSize.tests <= caps.maxTestsPerGroup)
+                problems.push({
+                    line: curr.line,
+                    kind: "packing",
+                    message: `GROUP ${prev.group} and GROUP ${curr.group} have ${prevSize.tasks + currSize.tasks} tasks and ${prevSize.tests + currSize.tests} TEST FIRST tests combined (within caps of ${caps.maxPerGroup} tasks and ${caps.maxTestsPerGroup} tests); merge them into one group`,
+                });
+        }
     }
     problems.sort((a, b) => a.line - b.line);
     return { groups, sizes, overCap, problems };
@@ -2646,6 +2650,11 @@ export const testsCommand = {
                     type: "boolean",
                     help: "also refuse a plan whose `**Ledger rows:**` line is absent, unfilled or names a key with no docs/decisions.jsonl or docs/deferrals.jsonl row (the `ledgers check` test)",
                 },
+                {
+                    name: "no-packing",
+                    type: "boolean",
+                    help: "skip the adjacent-group packing check (mid-build checks)",
+                },
             ],
             output: {
                 plan: "the plan file checked (as given)",
@@ -2670,7 +2679,9 @@ export const testsCommand = {
                     throw new CommandError(EXIT.USAGE, `--plan ${plan} does not exist`);
                 const text = fs.readFileSync(planAbs, "utf-8");
                 const caps = planCaps(ctx.cwd);
-                const { groups, sizes, problems } = checkPlanText(text, caps);
+                const { groups, sizes, problems } = checkPlanText(text, caps, {
+                    packing: ctx.flags.noPacking !== true,
+                });
                 if (ctx.flags.ledgerRows === true)
                     problems.push(...ledgerRowProblems(toplevel(ctx.cwd), text));
                 const existence = planExistence(text, toplevel(ctx.cwd));
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index 568d4072b..d9f421ff9 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -190,3 +190,4 @@
 {"schema":3,"ts":1795761827706,"firstTs":1795761827706,"updates":1,"kind":"knowledge","key":"fk-referential-action-on-immutability-guarded-table-blocks-deletes","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":["1113",".bkit/core/docs/templates/bkit-audit-database.md"],"summary":"A foreign key with `ON DELETE SET NULL` or `CASCADE` on a table an immutability trigger guards makes deleting the referenced row fail","description":"Applies when a migration adds a foreign key to an append-only table, such as an audit or event ledger, that a trigger protects from UPDATE and DELETE. Nothing fails when the migration is applied. The failure appears later, when someone deletes a row the ledger points at, and the error names the trigger, not the foreign key.","rootCause":"The referential action is itself a write to the guarded table: `SET NULL` updates the referencing rows and `CASCADE` deletes them. The immutability trigger rejects that write, so the database rolls back the delete of the referenced row.","remediation":"Give an append-only table a plain `uuid` column with no foreign key, and accept that it can hold ids of rows that no longer exist. The database audit template checks for the pattern in Step 11 (Integrity).","status":"ACTIVE"}
 {"schema":3,"ts":1795914778036,"firstTs":1795914778036,"updates":1,"kind":"knowledge","key":"codex-spawn-agent-defaults-fork-turns-to-all","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"manual"},"references":["1111",".bkit/core/engine/render/hosts.ts",".bkit/core/engine/install/modules/codex.ts",".bkit/core/.bkit/providers.md"],"status":"ACTIVE","summary":"Codex spawn_agent defaults fork_turns to \"all\", copying the full parent conversation and locking the parent model and reasoning effort","rootCause":"Codex MultiAgentV2 spawn_agent defaults fork_turns to \"all\" when omitted, and .codex/agents/*.toml exposes no fork_turns config key; full-history forks copy the parent thread history and ignore role model and reasoning_effort overrides.","remediation":"Rewrite Agent tool invocations in rendered Codex workflow skills (.agents/skills/bkit-*/SKILL.md) via applyCodexToolRewrites to spawn_agent with fork_turns: \"none\" and include the Subagent spawns protocol bullet covering retries and re-asks while keeping followup_task for continuations."}
 {"schema":3,"ts":1795966595889,"firstTs":1795966595889,"updates":1,"kind":"knowledge","key":"bkit-generate-graph-refresh-reads-index-not-worktree","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"gemini-4-carbon"},"references":["1121","package.json","scripts/graphify/bkit-graphify.sh","docs/capabilities.md","DETAILS.md"],"summary":"pnpm bkit:generate runs bkit:graph:refresh against git write-tree (the index), reverting unstaged docs/capabilities.md and DETAILS.md in subagent steps where git add is forbidden","description":"bkit-build-plan-tasks forbids git add and git commit, then runs pnpm bkit:generate after code edits. Because bkit:graph:refresh builds in a throwaway checkout of git write-tree (the staged index) rather than the working tree, running pnpm bkit:generate with an unstaged worktree overwrites docs/capabilities.md and DETAILS.md with HEAD's graph.","rootCause":"scripts/graphify/bkit-graphify.sh refresh reads git write-tree so human pre-commit runs exclude unrelated unstaged edits, whereas build subagents leave all code edits unstaged for bkit steps finish.","remediation":"After pnpm bkit:generate in an unstaged subagent step, run bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check so docs/capabilities.md and DETAILS.md match the working tree before bkit steps finish commits them."}
+{"schema":3,"ts":1796078515085,"firstTs":1796078515085,"updates":1,"kind":"knowledge","key":"agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"gemini-4-carbon"},"references":["1129","scripts/gate/bkit-text-ceiling.mjs","scripts/gate/bkit-text-ceiling.json",".bkit/core/engine/audits/repo/agent-text-ceiling.test.ts"],"summary":"agent-text-ceiling.test.ts fails on both net word growth and net word shrinkage in .bkit/core/workflows/*.md and .bkit/core/prompts/*.md during unstaged subagent steps where git add is forbidden","description":"scripts/gate/bkit-text-ceiling.mjs check counts words on disk and requires exact equality with scripts/gate/bkit-text-ceiling.json, whereas lower counts only staged index files (requiring git add) and raise requires interactive terminal owner confirmation.","rootCause":"Subagent steps forbid git add, so an unstaged workflow or prompt edit that adds words fails check above the ceiling and one that removes more words than it adds fails check below the ceiling without a way to run lower.","remediation":"In an unstaged subagent step editing .bkit/core/workflows/*.md or .bkit/core/prompts/*.md, balance added tokens by trimming an equal number of filler words in the edited file, update matching ## Local Instructions lines in .bkit/instructions.md, and verify with pnpm bkit:text:ceiling check."}
