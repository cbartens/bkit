diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 5ca80bdeb..0ae73c423 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -880,16 +880,19 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate --file="{STATUS}" --attempt-of=build-plan-verify:current --group={GROUP} --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-<attempt>-log.md" --number=9 --post --title="Plan Gaps Remediate" --message="chore({FID}): plan-gaps-remediate group {GROUP} attempt <attempt>"
    ```
    **If** exit 11 → invoke `.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md` (via `send_message` to the active subagent or a fresh `invoke_subagent` / `swarm` spawn) again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-   Hold `fields.Fixed` as `VERIFY_FIXED`. Nothing routes on `verdict`: it goes on the step's row. Step 8 runs again and judges the fixes. A later PASS verification of the same group resolves a gaps-fix FAIL in the summary; separate warnings remain concerns.
-5. Check that the attempt changed source files, not only logs and ledgers:
+   Hold `fields.Fixed` as `VERIFY_FIXED`. `verdict` goes only on the row; Step 8 judges the fixes. A later PASS verify of this group resolves a gaps-fix FAIL in the summary; separate warnings stay concerns.
+5. Check that the attempt changed source files or the plan:
    ```bash
-   cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
+   cd "{WORKTREE_PATH}" || exit 2
+   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
+   R=$?; [ "$R" -ne 1 ] && exit "$R"
+   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
    ```
-   Exit 1 means no source file changed.
+   Exit 1 means neither changed.
    Route — first match wins:
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → also set `PAUSE_LOOP` = `verify`, so the pause asks the loop question about the red gate.
+     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`, so the pause asks the loop question.
      - Go to **Decision Pause**.
    - **If** exit 0 → re-run Step 8.
    - **Else** → **Failure Path**.
@@ -992,16 +995,19 @@ This step checks the whole feature against the plan after the last group, and ag
     "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
     ```
     **If** exit 11 → invoke `.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md` (via `send_message` to the active subagent or a fresh `invoke_subagent` / `swarm` spawn) again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-    Hold `fields.Fixed` as `HOLISTIC_FIXED`. Nothing routes on `verdict`: it only goes on the step's row. Sub-step 1 runs again and judges the fixes. A later PASS holistic verification resolves a holistic gaps-fix FAIL in the summary.
-12. Check that the attempt changed source files, as Step 9 sub-step 5 does:
+    Hold `fields.Fixed` as `HOLISTIC_FIXED`. `verdict` goes only on the row; sub-step 1 judges the fixes. A later PASS holistic verify resolves a gaps-fix FAIL in the summary.
+12. Check that the attempt changed source files or the plan:
     ```bash
-    cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
+    cd "{WORKTREE_PATH}" || exit 2
+    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
+    R=$?; [ "$R" -ne 1 ] && exit "$R"
+    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
     ```
-    Exit 1 means no source file changed.
+    Exit 1 means neither changed.
     Route — first match wins:
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → also set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question about the red gate.
+      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question.
       - Go to **Decision Pause**.
     - **If** exit 0 → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
     - **Else** → **Failure Path**.
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 9b36974bf..e53d7fcae 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -881,16 +881,19 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate --file="{STATUS}" --attempt-of=build-plan-verify:current --group={GROUP} --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-<attempt>-log.md" --number=9 --post --title="Plan Gaps Remediate" --message="chore({FID}): plan-gaps-remediate group {GROUP} attempt <attempt>"
    ```
    **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-   Hold `fields.Fixed` as `VERIFY_FIXED`. Nothing routes on `verdict`: it goes on the step's row. Step 8 runs again and judges the fixes. A later PASS verification of the same group resolves a gaps-fix FAIL in the summary; separate warnings remain concerns.
-5. Check that the attempt changed source files, not only logs and ledgers:
+   Hold `fields.Fixed` as `VERIFY_FIXED`. `verdict` goes only on the row; Step 8 judges the fixes. A later PASS verify of this group resolves a gaps-fix FAIL in the summary; separate warnings stay concerns.
+5. Check that the attempt changed source files or the plan:
    ```bash
-   cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
+   cd "{WORKTREE_PATH}" || exit 2
+   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
+   R=$?; [ "$R" -ne 1 ] && exit "$R"
+   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
    ```
-   Exit 1 means no source file changed.
+   Exit 1 means neither changed.
    Route — first match wins:
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → also set `PAUSE_LOOP` = `verify`, so the pause asks the loop question about the red gate.
+     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`, so the pause asks the loop question.
      - Go to **Decision Pause**.
    - **If** exit 0 → re-run Step 8.
    - **Else** → **Failure Path**.
@@ -993,16 +996,19 @@ This step checks the whole feature against the plan after the last group, and ag
     "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
     ```
     **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-    Hold `fields.Fixed` as `HOLISTIC_FIXED`. Nothing routes on `verdict`: it only goes on the step's row. Sub-step 1 runs again and judges the fixes. A later PASS holistic verification resolves a holistic gaps-fix FAIL in the summary.
-12. Check that the attempt changed source files, as Step 9 sub-step 5 does:
+    Hold `fields.Fixed` as `HOLISTIC_FIXED`. `verdict` goes only on the row; sub-step 1 judges the fixes. A later PASS holistic verify resolves a gaps-fix FAIL in the summary.
+12. Check that the attempt changed source files or the plan:
     ```bash
-    cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
+    cd "{WORKTREE_PATH}" || exit 2
+    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
+    R=$?; [ "$R" -ne 1 ] && exit "$R"
+    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
     ```
-    Exit 1 means no source file changed.
+    Exit 1 means neither changed.
     Route — first match wins:
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → also set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question about the red gate.
+      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question.
       - Go to **Decision Pause**.
     - **If** exit 0 → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
     - **Else** → **Failure Path**.
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 53158e710..c40991729 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -994,8 +994,8 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 6 — Install Skills | `@bkit-build-install-skills` (skip if input contains `[skills=false]`) | If new skills installed → commit `chore({FID}): install-skills`. |
 | 7 — Plan Execute | `@bkit-build-plan-tests`, then `@bkit-build-plan-tasks` | `bkit context brief --next` writes `build-brief-{GROUP}-{n}.md` — the group's open task blocks, the earlier tasks they depend on as context, and the plan's `Reuse Inventory` rows and `Architecture & Component Changes` entries naming the open tasks' `CREATE` / `UPDATE` / `DELETE` files (rows and entries past the 8 KB work cap are left out and counted; execute then reads the plan section) — and prints `group` (null → Step 10), `workBytes` and `workCap`. When the session prompt carries run instructions beyond naming the issue, the orchestrator writes them once to `{SESSION_DIR}/brief-note.md` and passes `--note-file`, so each brief ends with a `Deviations` section the agents apply to the tasks it names. A `build-group-start` row records the commit the group starts from, once per group. The orchestrator passes paths only; each agent reads its brief, not the plan and not `build-input-{RUN}.md`. Tests half (§ Test-first): `bkit context brief --group --tests-only --file` writes `build-brief-tests-{GROUP}-{n}.md`, the open task blocks with a planned test left, the `Derived Test Matrix` rows naming their test files, no `Reuse Inventory` or `Architecture` entries; `tests` = 0 → nothing written, the tests half is skipped. `@bkit-build-plan-tests` writes the group's planned tests and nothing else (`steps finish --step=build-plan-tests --plan` refuses a diff touching a file no `TEST FIRST` line of the group names: exit 15, `source`, one re-ask), log `build-plan-tests-{GROUP}-log.md` (`WROTE` / `PASSES` / `BLOCKED` / `SOURCE` lines). Then the orchestrator runs `bkit tests red --group` once for the group: exit 0 or 3 → code half; exit 1 → the tests agent is re-invoked once with the red report, the second red's gaps stand and reach `tests green` as `unproven`, answered once at Step 15. Code half: `@bkit-build-plan-tasks`, per group `build-plan-tasks-{GROUP}-log.md`, attempt-numbered rows (`--attempt-of=build-plan-tasks:next`), one log appended across attempts. Writes stub-first then incremental `DONE — TASK {N}` / `BLOCKED — TASK {N}` log entries via `Bash echo >>`; writes source and never a planned test case (`steps finish` exit 11, `tests` naming each recorded planned test whose own lines changed since its baseline and `contradicts` naming its takeover task, one re-ask; other tests in the same file are free). Does not modify the plan — ticking is verify's job (per-task `Edit`-tick phase after impl is done is a known timeout vector; verify absorbs recovery). `bkit tasks open --plan= --group= --log=` names each task with an unticked box and neither a `DONE` nor a `BLOCKED` line (a ticked task counts as done) and prints `handover`; verdict `HANDOVER` (turn cap near) or `handover` = true (such a task is left — the agent hit its turn cap) → Step 7 re-runs once for that group as a handover, not a failed attempt, its briefs leaving out the `DONE` tasks and the tests already proved red; the tracker comment shows `HANDOVER`; after that the verify→remediate loop (Step 8 → Step 9, bounded by `build.verify.maxAttempts`) absorbs the recovery. Else → Step 8. |
 | 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `bkit tasks tick --plan= --group= --tasks="<numbers>" --green=<tests-green artifact>` writes the `[x]` — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report --no-packing` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question, recommendation taken when `ask` is false or headless). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
-| 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` (only if Step 8 CONCERNS, group gate FAIL, or the fixable-only attempt) | The verify header's `Loosened` line (`VERIFY_LOOSENED`) not `none` → no fixer this round: `@bkit-build-plan-tests` restores each named test (removed or loosened expectations back as at `base`, additions kept, a `WROTE` log line), `steps finish --step=build-plan-tests` commits it, `tests red --group` records it again, Step 8 re-runs. Else attempt-numbered: `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; reads the group's briefs for its task blocks. Group gate FAIL → Context hands the agent the group gate command (`tests run`, log `{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log`): it re-runs it after each fix until exit 0, treats each newly exposed failure as a gap of the same round, sweeps for other tests built on the same failing assumption, and logs `DONE — Group gate: exit 0` (or `BLOCKED — Group gate`); `PASS` needs that line. Prompt-enforced only: Step 8's re-run is the check. Stub-first artifact + flat append-only log (`DONE —` per gap fixed; `BLOCKED —` per blocked gap, appended via `Bash echo >>`); reads glob of own prior attempts to skip already-fixed gaps. Header `Fixed` = gaps with `DONE` this attempt. Resumed into this step (a `retry` decision) → the group's last verify round is read back first: `VERIFY_ATTEMPT` (`counters derive --position=current`), `VERIFY_VERDICT` and the group gate's verdict (`status route`), the gate counted SKIPPED when that round wrote no gate log. No progress — `bkit branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code` exit 1 (nothing changed outside `docs/plans`, `docs/*.jsonl`, `.bkit/*.jsonl`: only logs and ledgers), or `Fixed` = 0 → § Decision Pause; verify never re-runs on unchanged code. Else re-run Step 8 (its next row is the next `VERIFY_ATTEMPT`). No progress after a red gate → the loop question with the base-check verdict, not a bare stop. Over `build.verify.maxAttempts` → Failure Path. |
-| 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers per group on the header's `Tasks` line and the workflow ticks them — one `bkit tasks tick --plan= --group= --tasks="<numbers>"` call per task group; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`), recommendation taken when `ask` is false or headless; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, strategy from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). |
+| 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` (only if Step 8 CONCERNS, group gate FAIL, or the fixable-only attempt) | The verify header's `Loosened` line (`VERIFY_LOOSENED`) not `none` → no fixer this round: `@bkit-build-plan-tests` restores each named test (removed or loosened expectations back as at `base`, additions kept, a `WROTE` log line), `steps finish --step=build-plan-tests` commits it, `tests red --group` records it again, Step 8 re-runs. Else attempt-numbered: `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; reads the group's briefs for its task blocks. Group gate FAIL → Context hands the agent the group gate command (`tests run`, log `{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log`): it re-runs it after each fix until exit 0, treats each newly exposed failure as a gap of the same round, sweeps for other tests built on the same failing assumption, and logs `DONE — Group gate: exit 0` (or `BLOCKED — Group gate`); `PASS` needs that line. Prompt-enforced only: Step 8's re-run is the check. Stub-first artifact + flat append-only log (`DONE —` per gap fixed; `BLOCKED —` per blocked gap, appended via `Bash echo >>`); reads glob of own prior attempts to skip already-fixed gaps. Header `Fixed` = gaps with `DONE` this attempt. Resumed into this step (a `retry` decision) → the group's last verify round is read back first: `VERIFY_ATTEMPT` (`counters derive --position=current`), `VERIFY_VERDICT` and the group gate's verdict (`status route`), the gate counted SKIPPED when that round wrote no gate log. No progress — `bkit branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1 (neither source files nor the run's plan file changed), or `Fixed` = 0 → § Decision Pause; verify never re-runs on unchanged code and plan. Else re-run Step 8 (its next row is the next `VERIFY_ATTEMPT`). No progress after a red gate → the loop question with the base-check verdict, not a bare stop. Over `build.verify.maxAttempts` → Failure Path. |
+| 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers per group on the header's `Tasks` line and the workflow ticks them — one `bkit tasks tick --plan= --group= --tasks="<numbers>"` call per task group; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`), recommendation taken when `ask` is false or headless; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, strategy from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). |
 | 11 — Build Challenge | `@bkit-build-challenge-2`, plus `@bkit-build-challenge-1` on a large change (parallel) | At most `build.challenge.maxAttempts` rounds (`CHALLENGE_MAX`, `counters max --point=build.challenge`; `challenge merge --round` refuses a round over it, exit 2 → Failure Path): `CHALLENGE_DONE` (`bkit status resume` `challengeDone`, the last round already merged) → Step 12 without reviewing again. `bkit challenge gate` fetches `origin dev` (offline → the last fetch, logged), then sizes the diff from the feature's start commit, on every pass (`docs/plans/**` excluded): under 300 lines and 10 files is small → the security reviewer (`-2`) runs alone and the finish and merge drop challenge-1's artifact and report; else both run. Each reviewer reads the same `tmp/bkit-diff-{FID}.md`, written just before (§ Diff per reader); on `partial diff coverage` challenge-2 runs a targeted `git diff` on each omitted file touching a security-relevant path. Reviewers read the plan and the diff only. Each writes every finding as one task block under `Findings Log` (`build-challenge-1.md`, `build-challenge-2.md`): severity, class, `Fixable`, `Location`, the `Goal` mark (`in`, `out`, or `unnamed-attacker` from the security reviewer), `DONE WHEN`, and a `TEST FIRST` for every finding. `bkit challenge merge --plan={FID}-plan.md` then appends the in-goal `CRITICAL\|HIGH\|MEDIUM` findings to the plan as task blocks stamped `**Round:** N`, in new last groups of <= `bkit.workflows.tasks.maxPerGroup` tasks, plus one `Derived Test Matrix` row per appended task's test when the plan carries the table; a finding at the `Location` and severity of an earlier challenge task that is still open reopens that task instead (its `**Round:**` line gains the round, e.g. `1, 2`; listed in `reopened` and `fixTasks`), one already done in an earlier round gets a new task; writes each `LOW` one as a `docs/deferrals.jsonl` row (`reason` `low-severity`), writes each out-of-goal finding (`out`, or `unnamed-attacker` below `HIGH`) as a deferral row with `reason` `out-of-goal` and never a task (the build summary lists them), drops findings a `build-decision-*.md` item accepted, and prints the route: `none` → Step 12; `fix` (every task fixable, in any round) → Step 7, whose brief takes the first new group, `CHALLENGE_ROUND` + 1 before the last round, `CHALLENGE_DONE` = true in it; `pause` (a `**Fixable:** false` task, an in-goal count that did not fall from round 1 to round 2 (`trend` `stuck` or `worse`, held as `CHALLENGE_TREND` with `CHALLENGE_IN_GOAL_COUNTS`; the Decision Pause asks about each task of `CHALLENGE_TASKS`), or more findings than one merge takes, which writes the round's `LOW` and `out-of-goal` deferral rows, then lists the in-goal locations as `CHALLENGE_OVERFLOW_LOCATIONS`) → § Decision Pause. A re-run on the same reports appends nothing. Exit 22 (a report not in task-block form) or exit 23 (the findings fail `plan-check`: a missing `TEST FIRST`, a test cap passed; `problems` printed) → reviewers re-run once with the reason in their Context, then Failure Path. Resumed into an open challenge Decision Pause → the limit read (`CHALLENGE_MAX`) and sub-steps 2 and 5 run again (the merge finds its tasks in the plan, writes nothing and prints the round's open tasks as `fixTasks`) → back to the pause's question. The challenge row carries the `round` it ran as (`--field=round=`); `bkit status resume` reads it back as `challengeRound` — one more once a challenge's merge wrote tasks (its next row is `build-plan-tasks` or `build-decision`, not `build-run-tests`), at most `CHALLENGE_MAX`; `challengeDone` = true once a last-round challenge row has a route row after it. |
 | 12 — Run Tests | — | `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration`, `static-unit` (§ Local gate scripts) — and saves the full output to `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log`; `--artifact` writes a copy clamped with `debug-evidence` to `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, which rides the step's commit (row `artifacts` + `clamped`), so the log survives the worktree. `.md`, not `.log`: `*.log` is gitignored. Exit 3 (no gate declared) / 4 (gate could not run, 126 / 127) → Failure Path, never a FAIL verdict. Pre-PR: no E2E (CI covers it on the resulting PR). Build does not run the live tier — the @live boundary needs a deployed URL, so it is validated post-merge by the push-only `bkit-tests-live` CI canary and reproduced on demand via `/bkit-debug`; build gates on local tiers only and records no `testsLiveSkipped` (out of build's scope by design, not skipped). A repo gating unit branch-coverage puts `test:coverage:unit` in `bkit:lane:unit`, so this gate and the CI unit lane run the same `package.json` script (one source for the threshold) and a coverage regression fails in the worktree here instead of only on the PR. `TEST_VERDICT` = PASS → Step 15. FAIL with a round left under `build.tests.maxAttempts` → `counters progress --check=build-run-tests --fix=build-failure-remediate`: `trend` `stuck` or `worse` → § Decision Pause (`TESTS_LOOP`: Stop / Try again), else Step 13 without asking; none left → § Decision Pause (`TESTS_LOOP`), recommendation taken when `ask` is false or headless. |
 | 13 — Failure Diagnose | `@bkit-debug-failure-diagnose` (only if Step 12 FAIL) | Gets `Strategy` and, when any test failed in an earlier round too, `Repeat tests` (`status route` `nextStrategy` / `repeatTests`), as Steps 9 and 10's fix rounds do. Reads the committed Step 12 test log `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`. Writes `build-failure-diagnose-{TEST_ATTEMPT}.md`. Resumed into Steps 13-14 → `TEST_ATTEMPT` is read back (`counters derive --step=build-run-tests --position=current`). |
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 182cc076d..f8dfa778c 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -2877,7 +2877,7 @@ describe("debug on dev", () => {
 
   it("build migration scan and debug off-dev no-leak scan pass --base=origin/dev", () => {
     const migration = commandLines(workflow("build"), "branches scan-diff").filter((l) =>
-      l.includes("--paths="),
+      /--paths=.*migrations/.test(l),
     );
     expect(migration.length).toBeGreaterThan(0);
     for (const line of migration) expect(line).toContain("--base=origin/dev");
@@ -3367,21 +3367,28 @@ describe("build gaps-fix source checks", () => {
     const calls = commandLines(build, "branches scan-diff").filter((l) =>
       l.includes("--since-step"),
     );
-    expect(calls).toHaveLength(2);
+    expect(calls).toHaveLength(4);
     const [step9, step10] = [
       stepBody(build, /Step 9 — /),
       stepBody(build, /Step 10 — Plan Verify Holistic/),
     ];
+    const planFlag = '--paths="^docs/plans/{YYYYMM}/{FID}-plan\\.md$"';
     const in9 = commandLines(step9, "branches scan-diff");
     const in10 = commandLines(step10, "branches scan-diff");
-    expect(in9).toHaveLength(1);
+    expect(in9).toHaveLength(2);
     expect(in9[0]).toContain("--since-step=build-plan-gaps-remediate ");
     expect(in9[0]).toContain('--file="{STATUS}"');
     expect(in9[0]).toContain("--code");
-    expect(in10).toHaveLength(1);
+    expect(in9[1]).toContain("--since-step=build-plan-gaps-remediate ");
+    expect(in9[1]).toContain('--file="{STATUS}"');
+    expect(in9[1]).toContain(planFlag);
+    expect(in10).toHaveLength(2);
     expect(in10[0]).toContain("--since-step=build-plan-gaps-remediate-holistic ");
     expect(in10[0]).toContain('--file="{STATUS}"');
     expect(in10[0]).toContain("--code");
+    expect(in10[1]).toContain("--since-step=build-plan-gaps-remediate-holistic ");
+    expect(in10[1]).toContain('--file="{STATUS}"');
+    expect(in10[1]).toContain(planFlag);
   });
 });
 
diff --git a/.bkit/core/engine/commands/workflow/branches.test.ts b/.bkit/core/engine/commands/workflow/branches.test.ts
index 177ab8215..0e333a72c 100644
--- a/.bkit/core/engine/commands/workflow/branches.test.ts
+++ b/.bkit/core/engine/commands/workflow/branches.test.ts
@@ -5454,6 +5454,38 @@ describe("branches scan-diff --since-step", { timeout: GIT_TIMEOUT }, () => {
     expect(r.code).toBe(0);
     expect(r.json).toEqual({ found: true, paths: ["src/fix.ts"] });
   });
+
+  it("scan-diff --since-step with --paths on the plan file finds a plan-only change", async () => {
+    const planPath = "docs/plans/202611/1-x-plan.md";
+    const planPattern = "^docs/plans/202611/1-x-plan\\.md$";
+
+    const planOnly = runWithEarlierStep("since-plan-only");
+    commit(planOnly.clone, { [planPath]: "# Plan\n" }, "plan fix");
+    finish(planOnly.clone);
+    const codeScan = await scan(planOnly.clone, planOnly.file);
+    expect(codeScan.code).toBe(1);
+    expect(codeScan.json).toEqual({ found: false, paths: [] });
+    const planScan = await run(planOnly.clone, [
+      "scan-diff",
+      `--since-step=${STEP}`,
+      `--paths=${planPattern}`,
+      `--file=${planOnly.file}`,
+    ]);
+    expect(planScan.code).toBe(0);
+    expect(planScan.json).toEqual({ found: true, paths: [planPath] });
+
+    const logsOnly = runWithEarlierStep("since-plan-logs-only");
+    commit(logsOnly.clone, { "docs/plans/202611/logs/1-x/note.md": "note\n" }, "subagent logs");
+    finish(logsOnly.clone);
+    const logScan = await run(logsOnly.clone, [
+      "scan-diff",
+      `--since-step=${STEP}`,
+      `--paths=${planPattern}`,
+      `--file=${logsOnly.file}`,
+    ]);
+    expect(logScan.code).toBe(1);
+    expect(logScan.json).toEqual({ found: false, paths: [] });
+  });
 });
 
 describe("restoreBranchRows", { timeout: GIT_TIMEOUT }, () => {
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 40ecfc27e..0d4ee6522 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -833,16 +833,19 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate --file="{STATUS}" --attempt-of=build-plan-verify:current --group={GROUP} --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-<attempt>-log.md" --number=9 --post --title="Plan Gaps Remediate" --message="chore({FID}): plan-gaps-remediate group {GROUP} attempt <attempt>"
    ```
    **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-   Hold `fields.Fixed` as `VERIFY_FIXED`. Nothing routes on `verdict`: it goes on the step's row. Step 8 runs again and judges the fixes. A later PASS verification of the same group resolves a gaps-fix FAIL in the summary; separate warnings remain concerns.
-5. Check that the attempt changed source files, not only logs and ledgers:
+   Hold `fields.Fixed` as `VERIFY_FIXED`. `verdict` goes only on the row; Step 8 judges the fixes. A later PASS verify of this group resolves a gaps-fix FAIL in the summary; separate warnings stay concerns.
+5. Check that the attempt changed source files or the plan:
    ```bash
-   cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
+   cd "{WORKTREE_PATH}" || exit 2
+   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
+   R=$?; [ "$R" -ne 1 ] && exit "$R"
+   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
    ```
-   Exit 1 means no source file changed.
+   Exit 1 means neither changed.
    Route — first match wins:
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → also set `PAUSE_LOOP` = `verify`, so the pause asks the loop question about the red gate.
+     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`, so the pause asks the loop question.
      - Go to **Decision Pause**.
    - **If** exit 0 → re-run Step 8.
    - **Else** → **Failure Path**.
@@ -945,16 +948,19 @@ This step checks the whole feature against the plan after the last group, and ag
     "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
     ```
     **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-    Hold `fields.Fixed` as `HOLISTIC_FIXED`. Nothing routes on `verdict`: it only goes on the step's row. Sub-step 1 runs again and judges the fixes. A later PASS holistic verification resolves a holistic gaps-fix FAIL in the summary.
-12. Check that the attempt changed source files, as Step 9 sub-step 5 does:
+    Hold `fields.Fixed` as `HOLISTIC_FIXED`. `verdict` goes only on the row; sub-step 1 judges the fixes. A later PASS holistic verify resolves a gaps-fix FAIL in the summary.
+12. Check that the attempt changed source files or the plan:
     ```bash
-    cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
+    cd "{WORKTREE_PATH}" || exit 2
+    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
+    R=$?; [ "$R" -ne 1 ] && exit "$R"
+    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
     ```
-    Exit 1 means no source file changed.
+    Exit 1 means neither changed.
     Route — first match wins:
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → also set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question about the red gate.
+      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question.
       - Go to **Decision Pause**.
     - **If** exit 0 → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
     - **Else** → **Failure Path**.
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index be01d6f7c..86bad579e 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -919,16 +919,19 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate --file="{STATUS}" --attempt-of=build-plan-verify:current --group={GROUP} --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-<attempt>-log.md" --number=9 --post --title="Plan Gaps Remediate" --message="chore({FID}): plan-gaps-remediate group {GROUP} attempt <attempt>"
    ```
    **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-   Hold `fields.Fixed` as `VERIFY_FIXED`. Nothing routes on `verdict`: it goes on the step's row. Step 8 runs again and judges the fixes. A later PASS verification of the same group resolves a gaps-fix FAIL in the summary; separate warnings remain concerns.
-5. Check that the attempt changed source files, not only logs and ledgers:
+   Hold `fields.Fixed` as `VERIFY_FIXED`. `verdict` goes only on the row; Step 8 judges the fixes. A later PASS verify of this group resolves a gaps-fix FAIL in the summary; separate warnings stay concerns.
+5. Check that the attempt changed source files or the plan:
    ```bash
-   cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
+   cd "{WORKTREE_PATH}" || exit 2
+   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
+   R=$?; [ "$R" -ne 1 ] && exit "$R"
+   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
    ```
-   Exit 1 means no source file changed.
+   Exit 1 means neither changed.
    Route — first match wins:
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → also set `PAUSE_LOOP` = `verify`, so the pause asks the loop question about the red gate.
+     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`, so the pause asks the loop question.
      - Go to **Decision Pause**.
    - **If** exit 0 → re-run Step 8.
    - **Else** → **Failure Path**.
@@ -1031,16 +1034,19 @@ This step checks the whole feature against the plan after the last group, and ag
     "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
     ```
     **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-    Hold `fields.Fixed` as `HOLISTIC_FIXED`. Nothing routes on `verdict`: it only goes on the step's row. Sub-step 1 runs again and judges the fixes. A later PASS holistic verification resolves a holistic gaps-fix FAIL in the summary.
-12. Check that the attempt changed source files, as Step 9 sub-step 5 does:
+    Hold `fields.Fixed` as `HOLISTIC_FIXED`. `verdict` goes only on the row; sub-step 1 judges the fixes. A later PASS holistic verify resolves a gaps-fix FAIL in the summary.
+12. Check that the attempt changed source files or the plan:
     ```bash
-    cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
+    cd "{WORKTREE_PATH}" || exit 2
+    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
+    R=$?; [ "$R" -ne 1 ] && exit "$R"
+    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
     ```
-    Exit 1 means no source file changed.
+    Exit 1 means neither changed.
     Route — first match wins:
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → also set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question about the red gate.
+      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question.
       - Go to **Decision Pause**.
     - **If** exit 0 → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
     - **Else** → **Failure Path**.
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index ce7dc8a79..e6834207e 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -10808,11 +10808,11 @@ Record the restore. The command reads the group's `TEST FIRST` files from the pl
 Record the group's red again:
 **If** exit 1 **or** `VERIFY_FIXED` = 0:
 Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-**If** `GATE_VERDICT` = FAIL → also set `PAUSE_LOOP` = `verify`, so the pause asks the loop question about the red gate.
+**If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`, so the pause asks the loop question.
 Go to **Decision Pause**.
 **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
 Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-**If** `GATE_VERDICT` = FAIL → also set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question about the red gate.
+**If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question.
 Go to **Decision Pause**.
 **Plan:** `docs/plans/{YYYYMM}/{FID}-plan.md`, in task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook). Each group holds at most `MAX_TASKS_PER_GROUP` tasks and at most `MAX_TESTS_PER_GROUP` `TEST FIRST` tests (`bkit.workflows.tasks`, held at Step 1). One group runs per pass of Steps 7-9. Only the verify steps and the **Decision Pause** tick a task `[x]`. The pause ticks a challenge task it accepts, whether the owner accepts it or the run assumes the accept.
 [secrets; workflow-pushes] List stray files first: `bkit workflows handover --list-stray` (`--workflow` / `--fid` / `--month` / `--worktree` as below) → on a feature branch remove only the `modified` / `untracked` files this run created by mistake, NEVER other agents' changes; on `dev` / `main` (`shared` = true) remove nothing (only the run's own record lands, through a throwaway checkout).
@@ -11016,8 +11016,8 @@ Read status.jsonl and derive the next `STRATEGY`:
 **Else** → read the group gate's verdict:
 **If** exit 0, 1 or 3 → re-run Step 8: the next verify round judges the restored diff, and a test the restore left unproven waits for Step 15 like any other.
 Finish. The command records the header's `Strategy`:
-Check that the attempt changed source files, as Step 9 sub-step 5 does:
-Check that the attempt changed source files, not only logs and ledgers:
+Check that the attempt changed source files or the plan:
+Check that the attempt changed source files or the plan:
 Strategy computed before invocation
 Verify round read back on resume
 No-progress attempt routed
diff --git a/.bkit/version b/.bkit/version
index f0444a933..8bca4ed6e 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "f302f9b80b0e246372dda0a9fdab43061bd435ebf8a7cab2e9bf6e68134813d1",
     ".claude/commands/bkit-auto.md": "2c300fbc7535e789c855bf65f0732c98362257f19052137b5dfd6311f1af7127",
-    ".claude/commands/bkit-build.md": "3a9c41e0cb37e0400686bee2b17baba8321741cce8ece4495defc9cc039412af",
+    ".claude/commands/bkit-build.md": "cf6c2b9bfd5efc0b95c1ae38faee17b24155f8896384c214122e3990c22d3068",
     ".claude/commands/bkit-debug.md": "9a864abed56a684078a89ad4384d68be0cabeef7291951d2474e3a33c48511e3",
     ".claude/commands/bkit-design.md": "9b9bb9f8169a58bc62799d09a1340b8d90a50685a223a98fc9767249f5348661",
     ".claude/commands/bkit-plan.md": "846e158ccea1904969356d263ad2f3b91e6d0f3f4bb58edff175bec4786742e5",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "4166fcc15da448a7ffabf3fe766cdad79533ae5237b8f762259320a0b23c4d03",
     ".claude/agents/bkit-utility-update-documentation.md": "c9f22ed8ab44d95b75a27b81fbc665a768b3a037fef4b52b52c0df54b41e7955",
     ".cursor/commands/bkit-auto.md": "3f060dd5776b5bb7ba87cd6dd070a454baad42d8b75726aed456d4206272106b",
-    ".cursor/commands/bkit-build.md": "6628305c49c83e614c8e5cd001db0b3913806c175d1b3ad7f55eab849c398334",
+    ".cursor/commands/bkit-build.md": "e09b7bd5b25f58b96911aa8a8303a87277f0cfecc4489b7af8ee358afc0af132",
     ".cursor/commands/bkit-debug.md": "23df843fce5a4744d2899f7687ba0dd102a06714e9b55415d8a9603fbf357f0c",
     ".cursor/commands/bkit-design.md": "7611f291ce4159fe5a99e0236583ce9b8866535cf4abe28b3fc92bceec2b1a92",
     ".cursor/commands/bkit-plan.md": "f20e68baf66df7aff2f229335531beddfb28ed480d9767a6f0796af5c2430f56",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "7d0f6969f0265445abf4ed67f512f2ef834d713e45210c8b4e20eebbe44766b1",
     ".opencode/agents/bkit-utility-update-documentation.md": "b8f988c3799f957eb310afc2eed7426af440779ff0a3fa617361353fd2ee8922",
     ".opencode/commands/bkit-auto.md": "77965a2b31df89e1a9fbd1b49dfbe3586dc2c1d4f1cf6fa5391172f78372cebf",
-    ".opencode/commands/bkit-build.md": "6985649145a4b59397f948ba7ba7686388c44dcfdd796908b16d8d38392bb35f",
+    ".opencode/commands/bkit-build.md": "dbacb8a1f2f198829e3953ed07303cbeedb41ff8ecd9e51777da1783e5366bb4",
     ".opencode/commands/bkit-debug.md": "794267f8d17b54bdcd94cda449334327347225e2bd28de67def9a79acde9f232",
     ".opencode/commands/bkit-design.md": "531f67fde64efdfbbff73911d8a55a0d7dde4b907c60dab0beb2b18d994b643d",
     ".opencode/commands/bkit-plan.md": "6876dfdeac8cb188df20114853131c7689a0b196d91170527291790b54a8c6ff",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "c2dd248c899bfec12f7ed92e521afa642d52cc46ce8b0fe2e427cb690d993db7",
     ".bkit/prompts.md": "498d16eb248a3c36665408fddc3b6a18b2f926f8082079cf2534e36af2c6350b",
     ".bkit/trackers.md": "fc5e4dfd2328c855ee14f9608c7f09110accd4308fbf4ed8139ccab8f5922ee4",
-    ".bkit/workflows.md": "6f318af80d5835df60b8fe9cf8025d9e800a643885aa43e104eb72a690417d9f",
+    ".bkit/workflows.md": "3c7437cfb9caa97c2ca875d44ca6b40f478ac58ca0e662d59e79a7033fa59f7b",
     ".bkit/README.md": "8c07b62f9bab1bf0e28e21ddb52f6930bfd212ffa396f6b9a3d77b7d7cbf585b",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "e07add463d6b376a8bf10d293dee8fb5a06b09f9c1436173348f38f543fdb427",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 5cc08589f..a495f6bbc 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -994,8 +994,8 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 6 — Install Skills | `@bkit-build-install-skills` (skip if input contains `[skills=false]`) | If new skills installed → commit `chore({FID}): install-skills`. |
 | 7 — Plan Execute | `@bkit-build-plan-tests`, then `@bkit-build-plan-tasks` | `bkit context brief --next` writes `build-brief-{GROUP}-{n}.md` — the group's open task blocks, the earlier tasks they depend on as context, and the plan's `Reuse Inventory` rows and `Architecture & Component Changes` entries naming the open tasks' `CREATE` / `UPDATE` / `DELETE` files (rows and entries past the 8 KB work cap are left out and counted; execute then reads the plan section) — and prints `group` (null → Step 10), `workBytes` and `workCap`. When the session prompt carries run instructions beyond naming the issue, the orchestrator writes them once to `{SESSION_DIR}/brief-note.md` and passes `--note-file`, so each brief ends with a `Deviations` section the agents apply to the tasks it names. A `build-group-start` row records the commit the group starts from, once per group. The orchestrator passes paths only; each agent reads its brief, not the plan and not `build-input-{RUN}.md`. Tests half (§ Test-first): `bkit context brief --group --tests-only --file` writes `build-brief-tests-{GROUP}-{n}.md`, the open task blocks with a planned test left, the `Derived Test Matrix` rows naming their test files, no `Reuse Inventory` or `Architecture` entries; `tests` = 0 → nothing written, the tests half is skipped. `@bkit-build-plan-tests` writes the group's planned tests and nothing else (`steps finish --step=build-plan-tests --plan` refuses a diff touching a file no `TEST FIRST` line of the group names: exit 15, `source`, one re-ask), log `build-plan-tests-{GROUP}-log.md` (`WROTE` / `PASSES` / `BLOCKED` / `SOURCE` lines). Then the orchestrator runs `bkit tests red --group` once for the group: exit 0 or 3 → code half; exit 1 → the tests agent is re-invoked once with the red report, the second red's gaps stand and reach `tests green` as `unproven`, answered once at Step 15. Code half: `@bkit-build-plan-tasks`, per group `build-plan-tasks-{GROUP}-log.md`, attempt-numbered rows (`--attempt-of=build-plan-tasks:next`), one log appended across attempts. Writes stub-first then incremental `DONE — TASK {N}` / `BLOCKED — TASK {N}` log entries via `Bash echo >>`; writes source and never a planned test case (`steps finish` exit 11, `tests` naming each recorded planned test whose own lines changed since its baseline and `contradicts` naming its takeover task, one re-ask; other tests in the same file are free). Does not modify the plan — ticking is verify's job (per-task `Edit`-tick phase after impl is done is a known timeout vector; verify absorbs recovery). `bkit tasks open --plan= --group= --log=` names each task with an unticked box and neither a `DONE` nor a `BLOCKED` line (a ticked task counts as done) and prints `handover`; verdict `HANDOVER` (turn cap near) or `handover` = true (such a task is left — the agent hit its turn cap) → Step 7 re-runs once for that group as a handover, not a failed attempt, its briefs leaving out the `DONE` tasks and the tests already proved red; the tracker comment shows `HANDOVER`; after that the verify→remediate loop (Step 8 → Step 9, bounded by `build.verify.maxAttempts`) absorbs the recovery. Else → Step 8. |
 | 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `bkit tasks tick --plan= --group= --tasks="<numbers>" --green=<tests-green artifact>` writes the `[x]` — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report --no-packing` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question, recommendation taken when `ask` is false or headless). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
-| 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` (only if Step 8 CONCERNS, group gate FAIL, or the fixable-only attempt) | The verify header's `Loosened` line (`VERIFY_LOOSENED`) not `none` → no fixer this round: `@bkit-build-plan-tests` restores each named test (removed or loosened expectations back as at `base`, additions kept, a `WROTE` log line), `steps finish --step=build-plan-tests` commits it, `tests red --group` records it again, Step 8 re-runs. Else attempt-numbered: `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; reads the group's briefs for its task blocks. Group gate FAIL → Context hands the agent the group gate command (`tests run`, log `{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log`): it re-runs it after each fix until exit 0, treats each newly exposed failure as a gap of the same round, sweeps for other tests built on the same failing assumption, and logs `DONE — Group gate: exit 0` (or `BLOCKED — Group gate`); `PASS` needs that line. Prompt-enforced only: Step 8's re-run is the check. Stub-first artifact + flat append-only log (`DONE —` per gap fixed; `BLOCKED —` per blocked gap, appended via `Bash echo >>`); reads glob of own prior attempts to skip already-fixed gaps. Header `Fixed` = gaps with `DONE` this attempt. Resumed into this step (a `retry` decision) → the group's last verify round is read back first: `VERIFY_ATTEMPT` (`counters derive --position=current`), `VERIFY_VERDICT` and the group gate's verdict (`status route`), the gate counted SKIPPED when that round wrote no gate log. No progress — `bkit branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code` exit 1 (nothing changed outside `docs/plans`, `docs/*.jsonl`, `.bkit/*.jsonl`: only logs and ledgers), or `Fixed` = 0 → § Decision Pause; verify never re-runs on unchanged code. Else re-run Step 8 (its next row is the next `VERIFY_ATTEMPT`). No progress after a red gate → the loop question with the base-check verdict, not a bare stop. Over `build.verify.maxAttempts` → Failure Path. |
-| 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers per group on the header's `Tasks` line and the workflow ticks them — one `bkit tasks tick --plan= --group= --tasks="<numbers>"` call per task group; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`), recommendation taken when `ask` is false or headless; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, strategy from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). |
+| 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` (only if Step 8 CONCERNS, group gate FAIL, or the fixable-only attempt) | The verify header's `Loosened` line (`VERIFY_LOOSENED`) not `none` → no fixer this round: `@bkit-build-plan-tests` restores each named test (removed or loosened expectations back as at `base`, additions kept, a `WROTE` log line), `steps finish --step=build-plan-tests` commits it, `tests red --group` records it again, Step 8 re-runs. Else attempt-numbered: `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; reads the group's briefs for its task blocks. Group gate FAIL → Context hands the agent the group gate command (`tests run`, log `{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log`): it re-runs it after each fix until exit 0, treats each newly exposed failure as a gap of the same round, sweeps for other tests built on the same failing assumption, and logs `DONE — Group gate: exit 0` (or `BLOCKED — Group gate`); `PASS` needs that line. Prompt-enforced only: Step 8's re-run is the check. Stub-first artifact + flat append-only log (`DONE —` per gap fixed; `BLOCKED —` per blocked gap, appended via `Bash echo >>`); reads glob of own prior attempts to skip already-fixed gaps. Header `Fixed` = gaps with `DONE` this attempt. Resumed into this step (a `retry` decision) → the group's last verify round is read back first: `VERIFY_ATTEMPT` (`counters derive --position=current`), `VERIFY_VERDICT` and the group gate's verdict (`status route`), the gate counted SKIPPED when that round wrote no gate log. No progress — `bkit branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1 (neither source files nor the run's plan file changed), or `Fixed` = 0 → § Decision Pause; verify never re-runs on unchanged code and plan. Else re-run Step 8 (its next row is the next `VERIFY_ATTEMPT`). No progress after a red gate → the loop question with the base-check verdict, not a bare stop. Over `build.verify.maxAttempts` → Failure Path. |
+| 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers per group on the header's `Tasks` line and the workflow ticks them — one `bkit tasks tick --plan= --group= --tasks="<numbers>"` call per task group; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`), recommendation taken when `ask` is false or headless; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, strategy from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). |
 | 11 — Build Challenge | `@bkit-build-challenge-2`, plus `@bkit-build-challenge-1` on a large change (parallel) | At most `build.challenge.maxAttempts` rounds (`CHALLENGE_MAX`, `counters max --point=build.challenge`; `challenge merge --round` refuses a round over it, exit 2 → Failure Path): `CHALLENGE_DONE` (`bkit status resume` `challengeDone`, the last round already merged) → Step 12 without reviewing again. `bkit challenge gate` fetches `origin dev` (offline → the last fetch, logged), then sizes the diff from the feature's start commit, on every pass (`docs/plans/**` excluded): under 300 lines and 10 files is small → the security reviewer (`-2`) runs alone and the finish and merge drop challenge-1's artifact and report; else both run. Each reviewer reads the same `tmp/bkit-diff-{FID}.md`, written just before (§ Diff per reader); on `partial diff coverage` challenge-2 runs a targeted `git diff` on each omitted file touching a security-relevant path. Reviewers read the plan and the diff only. Each writes every finding as one task block under `Findings Log` (`build-challenge-1.md`, `build-challenge-2.md`): severity, class, `Fixable`, `Location`, the `Goal` mark (`in`, `out`, or `unnamed-attacker` from the security reviewer), `DONE WHEN`, and a `TEST FIRST` for every finding. `bkit challenge merge --plan={FID}-plan.md` then appends the in-goal `CRITICAL\|HIGH\|MEDIUM` findings to the plan as task blocks stamped `**Round:** N`, in new last groups of <= `bkit.workflows.tasks.maxPerGroup` tasks, plus one `Derived Test Matrix` row per appended task's test when the plan carries the table; a finding at the `Location` and severity of an earlier challenge task that is still open reopens that task instead (its `**Round:**` line gains the round, e.g. `1, 2`; listed in `reopened` and `fixTasks`), one already done in an earlier round gets a new task; writes each `LOW` one as a `docs/deferrals.jsonl` row (`reason` `low-severity`), writes each out-of-goal finding (`out`, or `unnamed-attacker` below `HIGH`) as a deferral row with `reason` `out-of-goal` and never a task (the build summary lists them), drops findings a `build-decision-*.md` item accepted, and prints the route: `none` → Step 12; `fix` (every task fixable, in any round) → Step 7, whose brief takes the first new group, `CHALLENGE_ROUND` + 1 before the last round, `CHALLENGE_DONE` = true in it; `pause` (a `**Fixable:** false` task, an in-goal count that did not fall from round 1 to round 2 (`trend` `stuck` or `worse`, held as `CHALLENGE_TREND` with `CHALLENGE_IN_GOAL_COUNTS`; the Decision Pause asks about each task of `CHALLENGE_TASKS`), or more findings than one merge takes, which writes the round's `LOW` and `out-of-goal` deferral rows, then lists the in-goal locations as `CHALLENGE_OVERFLOW_LOCATIONS`) → § Decision Pause. A re-run on the same reports appends nothing. Exit 22 (a report not in task-block form) or exit 23 (the findings fail `plan-check`: a missing `TEST FIRST`, a test cap passed; `problems` printed) → reviewers re-run once with the reason in their Context, then Failure Path. Resumed into an open challenge Decision Pause → the limit read (`CHALLENGE_MAX`) and sub-steps 2 and 5 run again (the merge finds its tasks in the plan, writes nothing and prints the round's open tasks as `fixTasks`) → back to the pause's question. The challenge row carries the `round` it ran as (`--field=round=`); `bkit status resume` reads it back as `challengeRound` — one more once a challenge's merge wrote tasks (its next row is `build-plan-tasks` or `build-decision`, not `build-run-tests`), at most `CHALLENGE_MAX`; `challengeDone` = true once a last-round challenge row has a route row after it. |
 | 12 — Run Tests | — | `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration`, `static-unit` (§ Local gate scripts) — and saves the full output to `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log`; `--artifact` writes a copy clamped with `debug-evidence` to `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, which rides the step's commit (row `artifacts` + `clamped`), so the log survives the worktree. `.md`, not `.log`: `*.log` is gitignored. Exit 3 (no gate declared) / 4 (gate could not run, 126 / 127) → Failure Path, never a FAIL verdict. Pre-PR: no E2E (CI covers it on the resulting PR). Build does not run the live tier — the @live boundary needs a deployed URL, so it is validated post-merge by the push-only `bkit-tests-live` CI canary and reproduced on demand via `/bkit-debug`; build gates on local tiers only and records no `testsLiveSkipped` (out of build's scope by design, not skipped). A repo gating unit branch-coverage puts `test:coverage:unit` in `bkit:lane:unit`, so this gate and the CI unit lane run the same `package.json` script (one source for the threshold) and a coverage regression fails in the worktree here instead of only on the PR. `TEST_VERDICT` = PASS → Step 15. FAIL with a round left under `build.tests.maxAttempts` → `counters progress --check=build-run-tests --fix=build-failure-remediate`: `trend` `stuck` or `worse` → § Decision Pause (`TESTS_LOOP`: Stop / Try again), else Step 13 without asking; none left → § Decision Pause (`TESTS_LOOP`), recommendation taken when `ask` is false or headless. |
 | 13 — Failure Diagnose | `@bkit-debug-failure-diagnose` (only if Step 12 FAIL) | Gets `Strategy` and, when any test failed in an earlier round too, `Repeat tests` (`status route` `nextStrategy` / `repeatTests`), as Steps 9 and 10's fix rounds do. Reads the committed Step 12 test log `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`. Writes `build-failure-diagnose-{TEST_ATTEMPT}.md`. Resumed into Steps 13-14 → `TEST_ATTEMPT` is read back (`counters derive --step=build-run-tests --position=current`). |
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 27de097fd..2a901103a 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -877,16 +877,19 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate --file="{STATUS}" --attempt-of=build-plan-verify:current --group={GROUP} --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-<attempt>-log.md" --number=9 --post --title="Plan Gaps Remediate" --message="chore({FID}): plan-gaps-remediate group {GROUP} attempt <attempt>"
    ```
    **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-   Hold `fields.Fixed` as `VERIFY_FIXED`. Nothing routes on `verdict`: it goes on the step's row. Step 8 runs again and judges the fixes. A later PASS verification of the same group resolves a gaps-fix FAIL in the summary; separate warnings remain concerns.
-5. Check that the attempt changed source files, not only logs and ledgers:
+   Hold `fields.Fixed` as `VERIFY_FIXED`. `verdict` goes only on the row; Step 8 judges the fixes. A later PASS verify of this group resolves a gaps-fix FAIL in the summary; separate warnings stay concerns.
+5. Check that the attempt changed source files or the plan:
    ```bash
-   cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
+   cd "{WORKTREE_PATH}" || exit 2
+   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
+   R=$?; [ "$R" -ne 1 ] && exit "$R"
+   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
    ```
-   Exit 1 means no source file changed.
+   Exit 1 means neither changed.
    Route — first match wins:
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → also set `PAUSE_LOOP` = `verify`, so the pause asks the loop question about the red gate.
+     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`, so the pause asks the loop question.
      - Go to **Decision Pause**.
    - **If** exit 0 → re-run Step 8.
    - **Else** → **Failure Path**.
@@ -989,16 +992,19 @@ This step checks the whole feature against the plan after the last group, and ag
     "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
     ```
     **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-    Hold `fields.Fixed` as `HOLISTIC_FIXED`. Nothing routes on `verdict`: it only goes on the step's row. Sub-step 1 runs again and judges the fixes. A later PASS holistic verification resolves a holistic gaps-fix FAIL in the summary.
-12. Check that the attempt changed source files, as Step 9 sub-step 5 does:
+    Hold `fields.Fixed` as `HOLISTIC_FIXED`. `verdict` goes only on the row; sub-step 1 judges the fixes. A later PASS holistic verify resolves a gaps-fix FAIL in the summary.
+12. Check that the attempt changed source files or the plan:
     ```bash
-    cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
+    cd "{WORKTREE_PATH}" || exit 2
+    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
+    R=$?; [ "$R" -ne 1 ] && exit "$R"
+    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
     ```
-    Exit 1 means no source file changed.
+    Exit 1 means neither changed.
     Route — first match wins:
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → also set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question about the red gate.
+      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question.
       - Go to **Decision Pause**.
     - **If** exit 0 → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
     - **Else** → **Failure Path**.
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 8463f142c..58e86a53f 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -876,16 +876,19 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate --file="{STATUS}" --attempt-of=build-plan-verify:current --group={GROUP} --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-<attempt>-log.md" --number=9 --post --title="Plan Gaps Remediate" --message="chore({FID}): plan-gaps-remediate group {GROUP} attempt <attempt>"
    ```
    **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-   Hold `fields.Fixed` as `VERIFY_FIXED`. Nothing routes on `verdict`: it goes on the step's row. Step 8 runs again and judges the fixes. A later PASS verification of the same group resolves a gaps-fix FAIL in the summary; separate warnings remain concerns.
-5. Check that the attempt changed source files, not only logs and ledgers:
+   Hold `fields.Fixed` as `VERIFY_FIXED`. `verdict` goes only on the row; Step 8 judges the fixes. A later PASS verify of this group resolves a gaps-fix FAIL in the summary; separate warnings stay concerns.
+5. Check that the attempt changed source files or the plan:
    ```bash
-   cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
+   cd "{WORKTREE_PATH}" || exit 2
+   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
+   R=$?; [ "$R" -ne 1 ] && exit "$R"
+   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
    ```
-   Exit 1 means no source file changed.
+   Exit 1 means neither changed.
    Route — first match wins:
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → also set `PAUSE_LOOP` = `verify`, so the pause asks the loop question about the red gate.
+     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`, so the pause asks the loop question.
      - Go to **Decision Pause**.
    - **If** exit 0 → re-run Step 8.
    - **Else** → **Failure Path**.
@@ -988,16 +991,19 @@ This step checks the whole feature against the plan after the last group, and ag
     "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
     ```
     **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-    Hold `fields.Fixed` as `HOLISTIC_FIXED`. Nothing routes on `verdict`: it only goes on the step's row. Sub-step 1 runs again and judges the fixes. A later PASS holistic verification resolves a holistic gaps-fix FAIL in the summary.
-12. Check that the attempt changed source files, as Step 9 sub-step 5 does:
+    Hold `fields.Fixed` as `HOLISTIC_FIXED`. `verdict` goes only on the row; sub-step 1 judges the fixes. A later PASS holistic verify resolves a gaps-fix FAIL in the summary.
+12. Check that the attempt changed source files or the plan:
     ```bash
-    cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
+    cd "{WORKTREE_PATH}" || exit 2
+    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
+    R=$?; [ "$R" -ne 1 ] && exit "$R"
+    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
     ```
-    Exit 1 means no source file changed.
+    Exit 1 means neither changed.
     Route — first match wins:
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → also set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question about the red gate.
+      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question.
       - Go to **Decision Pause**.
     - **If** exit 0 → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
     - **Else** → **Failure Path**.
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 26c8276a9..e685dd341 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -880,16 +880,19 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate --file="{STATUS}" --attempt-of=build-plan-verify:current --group={GROUP} --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-<attempt>-log.md" --number=9 --post --title="Plan Gaps Remediate" --message="chore({FID}): plan-gaps-remediate group {GROUP} attempt <attempt>"
    ```
    **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-   Hold `fields.Fixed` as `VERIFY_FIXED`. Nothing routes on `verdict`: it goes on the step's row. Step 8 runs again and judges the fixes. A later PASS verification of the same group resolves a gaps-fix FAIL in the summary; separate warnings remain concerns.
-5. Check that the attempt changed source files, not only logs and ledgers:
+   Hold `fields.Fixed` as `VERIFY_FIXED`. `verdict` goes only on the row; Step 8 judges the fixes. A later PASS verify of this group resolves a gaps-fix FAIL in the summary; separate warnings stay concerns.
+5. Check that the attempt changed source files or the plan:
    ```bash
-   cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
+   cd "{WORKTREE_PATH}" || exit 2
+   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
+   R=$?; [ "$R" -ne 1 ] && exit "$R"
+   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
    ```
-   Exit 1 means no source file changed.
+   Exit 1 means neither changed.
    Route — first match wins:
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → also set `PAUSE_LOOP` = `verify`, so the pause asks the loop question about the red gate.
+     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`, so the pause asks the loop question.
      - Go to **Decision Pause**.
    - **If** exit 0 → re-run Step 8.
    - **Else** → **Failure Path**.
@@ -992,16 +995,19 @@ This step checks the whole feature against the plan after the last group, and ag
     "{BKIT}" steps finish --workflow=build --step=build-plan-gaps-remediate-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:current --agent=bkit-build-plan-gaps-remediate --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-<attempt>-log.md" --number=10 --post --title="Holistic Gaps Remediate" --message="chore({FID}): plan-gaps-remediate holistic attempt <attempt>"
     ```
     **If** exit 11 → invoke `@bkit-build-plan-gaps-remediate` again with `"<problem>"` → wait for subagent and re-run the block → **If** still non-zero → **Failure Path**.
-    Hold `fields.Fixed` as `HOLISTIC_FIXED`. Nothing routes on `verdict`: it only goes on the step's row. Sub-step 1 runs again and judges the fixes. A later PASS holistic verification resolves a holistic gaps-fix FAIL in the summary.
-12. Check that the attempt changed source files, as Step 9 sub-step 5 does:
+    Hold `fields.Fixed` as `HOLISTIC_FIXED`. `verdict` goes only on the row; sub-step 1 judges the fixes. A later PASS holistic verify resolves a gaps-fix FAIL in the summary.
+12. Check that the attempt changed source files or the plan:
     ```bash
-    cd "{WORKTREE_PATH}" && "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
+    cd "{WORKTREE_PATH}" || exit 2
+    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
+    R=$?; [ "$R" -ne 1 ] && exit "$R"
+    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
     ```
-    Exit 1 means no source file changed.
+    Exit 1 means neither changed.
     Route — first match wins:
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → also set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question about the red gate.
+      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question.
       - Go to **Decision Pause**.
     - **If** exit 0 → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
     - **Else** → **Failure Path**.
