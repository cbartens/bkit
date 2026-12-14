diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 0ae73c423..84117ec8e 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -757,7 +757,7 @@ Run § Pending takeovers first.
    Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`, `fields.Loosened` as `VERIFY_LOOSENED`.
 6. Tick satisfied tasks. Keep test-first gaps open:
    ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
+   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md" --commit
    ```
 7. Route:
    - **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
@@ -884,18 +884,17 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 5. Check that the attempt changed source files or the plan:
    ```bash
    cd "{WORKTREE_PATH}" || exit 2
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
-   R=$?; [ "$R" -ne 1 ] && exit "$R"
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+   R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null || R=$?
+   if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
    ```
    Exit 1 means neither changed.
    Route — first match wins:
+   - **If** exit >= 2 → **Failure Path**.
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`, so the pause asks the loop question.
+     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`.
      - Go to **Decision Pause**.
-   - **If** exit 0 → re-run Step 8.
-   - **Else** → **Failure Path**.
+   - **Else** → re-run Step 8.
 
 ### 🔒 Gate 9 — Plan Gaps Remediate
 
@@ -933,7 +932,7 @@ This step checks the whole feature against the plan after the last group, and ag
    Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`.
 4. Tick each group's satisfied tasks, with one call per task group. Set `{GROUP}` to that group and `{VERIFIED_TASKS}` to the numbers `Tasks:` names for it:
    ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}"
+   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --commit
    ```
 5. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
    ```bash
@@ -999,18 +998,17 @@ This step checks the whole feature against the plan after the last group, and ag
 12. Check that the attempt changed source files or the plan:
     ```bash
     cd "{WORKTREE_PATH}" || exit 2
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
-    R=$?; [ "$R" -ne 1 ] && exit "$R"
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+    R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null || R=$?
+    if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
     ```
     Exit 1 means neither changed.
     Route — first match wins:
+    - **If** exit >= 2 → **Failure Path**.
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question.
+      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`.
       - Go to **Decision Pause**.
-    - **If** exit 0 → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
-    - **Else** → **Failure Path**.
+    - **Else** → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
 
 ### 🔒 Gate 10 — Plan Verify Holistic
 
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index e53d7fcae..31aa1bd6f 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -758,7 +758,7 @@ Run § Pending takeovers first.
    Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`, `fields.Loosened` as `VERIFY_LOOSENED`.
 6. Tick satisfied tasks. Keep test-first gaps open:
    ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
+   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md" --commit
    ```
 7. Route:
    - **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
@@ -885,18 +885,17 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 5. Check that the attempt changed source files or the plan:
    ```bash
    cd "{WORKTREE_PATH}" || exit 2
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
-   R=$?; [ "$R" -ne 1 ] && exit "$R"
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+   R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null || R=$?
+   if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
    ```
    Exit 1 means neither changed.
    Route — first match wins:
+   - **If** exit >= 2 → **Failure Path**.
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`, so the pause asks the loop question.
+     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`.
      - Go to **Decision Pause**.
-   - **If** exit 0 → re-run Step 8.
-   - **Else** → **Failure Path**.
+   - **Else** → re-run Step 8.
 
 ### 🔒 Gate 9 — Plan Gaps Remediate
 
@@ -934,7 +933,7 @@ This step checks the whole feature against the plan after the last group, and ag
    Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`.
 4. Tick each group's satisfied tasks, with one call per task group. Set `{GROUP}` to that group and `{VERIFIED_TASKS}` to the numbers `Tasks:` names for it:
    ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}"
+   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --commit
    ```
 5. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
    ```bash
@@ -1000,18 +999,17 @@ This step checks the whole feature against the plan after the last group, and ag
 12. Check that the attempt changed source files or the plan:
     ```bash
     cd "{WORKTREE_PATH}" || exit 2
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
-    R=$?; [ "$R" -ne 1 ] && exit "$R"
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+    R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null || R=$?
+    if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
     ```
     Exit 1 means neither changed.
     Route — first match wins:
+    - **If** exit >= 2 → **Failure Path**.
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question.
+      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`.
       - Go to **Decision Pause**.
-    - **If** exit 0 → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
-    - **Else** → **Failure Path**.
+    - **Else** → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
 
 ### 🔒 Gate 10 — Plan Verify Holistic
 
diff --git a/.bkit/cli.md b/.bkit/cli.md
index 07b5145d5..0cd229d04 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -383,7 +383,7 @@ Tick a plan's task boxes, from the tasks a verify judged satisfied.
 <!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
-| `tick` | workflow | **`--plan`** `--group` `--tasks` `--decision` `--green` | Tick the named tasks of one task group, less those a `tests green` report gaps; exit 0 ticked (including none), 1 a plan with no task blocks, 2 a bad flag value or plan, a `--green` report with no Gaps section or fewer gap lines than its `Gaps:` header, or a `--decision` file that is not a verify or holistic pause of this group with a green gate. |
+| `tick` | workflow | **`--plan`** `--group` `--tasks` `--decision` `--green` `--commit` | Tick the named tasks of one task group, less those a `tests green` report gaps; exit 0 ticked (including none), 1 a plan with no task blocks, 2 a bad flag value or plan, a `--green` report with no Gaps section or fewer gap lines than its `Gaps:` header, or a `--decision` file that is not a verify or holistic pause of this group with a green gate. |
 | `open` | by hand | **`--plan`** **`--group`** **`--log`** | Print the group's unticked tasks holding neither a `DONE` nor a `BLOCKED` line in the plan-execute log (a ticked task counts as done), and whether any is open; exit 0 (including none), 1 a plan with no task blocks, 2 a missing file or group. |
 | `takeover` | workflow | **`--plan`** **`--file`** `--pending` | Print the takeover group whose tests half has not run: the plan's takeover tasks (allocated by `steps finish` on a code step that changed a recorded planned test whose owner is open or ticked, each named by a build-takeover row) in the earliest group holding a planned test with no `tests red` entry yet, or null. Writes nothing. Exit 0 (including nothing pending), 1 a plan with no task blocks, 2 a bad flag value or plan. |
 | `currency` | by hand | **`--plan`** `--base` `--against` | Print each task whose CREATE / READ / UPDATE / DELETE paths or symbols moved between --base and --against, with its matched paths, needles and diff hunks (run logs under docs/plans/*/logs/ are left out); exit 0 (including no match), 1 a plan with no task blocks, 2 a bad plan. |
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 30598833b..d79f1e9b5 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -383,7 +383,7 @@ Tick a plan's task boxes, from the tasks a verify judged satisfied.
 <!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
-| `tick` | workflow | **`--plan`** `--group` `--tasks` `--decision` `--green` | Tick the named tasks of one task group, less those a `tests green` report gaps; exit 0 ticked (including none), 1 a plan with no task blocks, 2 a bad flag value or plan, a `--green` report with no Gaps section or fewer gap lines than its `Gaps:` header, or a `--decision` file that is not a verify or holistic pause of this group with a green gate. |
+| `tick` | workflow | **`--plan`** `--group` `--tasks` `--decision` `--green` `--commit` | Tick the named tasks of one task group, less those a `tests green` report gaps; exit 0 ticked (including none), 1 a plan with no task blocks, 2 a bad flag value or plan, a `--green` report with no Gaps section or fewer gap lines than its `Gaps:` header, or a `--decision` file that is not a verify or holistic pause of this group with a green gate. |
 | `open` | by hand | **`--plan`** **`--group`** **`--log`** | Print the group's unticked tasks holding neither a `DONE` nor a `BLOCKED` line in the plan-execute log (a ticked task counts as done), and whether any is open; exit 0 (including none), 1 a plan with no task blocks, 2 a missing file or group. |
 | `takeover` | workflow | **`--plan`** **`--file`** `--pending` | Print the takeover group whose tests half has not run: the plan's takeover tasks (allocated by `steps finish` on a code step that changed a recorded planned test whose owner is open or ticked, each named by a build-takeover row) in the earliest group holding a planned test with no `tests red` entry yet, or null. Writes nothing. Exit 0 (including nothing pending), 1 a plan with no task blocks, 2 a bad flag value or plan. |
 | `currency` | by hand | **`--plan`** `--base` `--against` | Print each task whose CREATE / READ / UPDATE / DELETE paths or symbols moved between --base and --against, with its matched paths, needles and diff hunks (run logs under docs/plans/*/logs/ are left out); exit 0 (including no match), 1 a plan with no task blocks, 2 a bad plan. |
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index c40991729..53366bbbe 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -993,9 +993,9 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 5 — Plan Current | `@bkit-build-plan-current` (skipped when the mechanical trigger clears) | Orchestrator trigger `bkit branches anchor-read --field=baseSha --against-dev-base` reads the plan's `bkit:anchor` (§ Anchor Block) and exits 12 — skipping the judgement, no agent, no artifact, its own comment naming the skip — on any of: no plan, no anchor, `baseSha` unreachable in this clone, nothing landed since it on the `dev` the branch is based on (local `dev` while it is a fast-forward of `origin/dev`, so landings not yet pushed count; else `origin/dev`). Else it prints `value` (= `BASE_SHA`) and `against` (the ref it compared with), and the agent derives its own changed-path list from it, intersects that against the paths the plan's tasks depend on, and reads per-path diffs for the intersection only. `Executable` tasks are not findings; `Reword` / `Broken` are. Judges the plan against the codebase — the design doc is not an input, and `designPath` / `designBaseSha` have no consumer here. The step's `verdict` is advisory on every value — PASS / CONCERNS / FAIL all → Step 6; CONCERNS / FAIL are recorded, comment-posted with `Affected`, and echoed as a console advisory, never blocking. Findings carry into Step 7 as a Read for `@bkit-build-plan-tasks`; build never revises the plan, a re-run of `/bkit-plan` does. |
 | 6 — Install Skills | `@bkit-build-install-skills` (skip if input contains `[skills=false]`) | If new skills installed → commit `chore({FID}): install-skills`. |
 | 7 — Plan Execute | `@bkit-build-plan-tests`, then `@bkit-build-plan-tasks` | `bkit context brief --next` writes `build-brief-{GROUP}-{n}.md` — the group's open task blocks, the earlier tasks they depend on as context, and the plan's `Reuse Inventory` rows and `Architecture & Component Changes` entries naming the open tasks' `CREATE` / `UPDATE` / `DELETE` files (rows and entries past the 8 KB work cap are left out and counted; execute then reads the plan section) — and prints `group` (null → Step 10), `workBytes` and `workCap`. When the session prompt carries run instructions beyond naming the issue, the orchestrator writes them once to `{SESSION_DIR}/brief-note.md` and passes `--note-file`, so each brief ends with a `Deviations` section the agents apply to the tasks it names. A `build-group-start` row records the commit the group starts from, once per group. The orchestrator passes paths only; each agent reads its brief, not the plan and not `build-input-{RUN}.md`. Tests half (§ Test-first): `bkit context brief --group --tests-only --file` writes `build-brief-tests-{GROUP}-{n}.md`, the open task blocks with a planned test left, the `Derived Test Matrix` rows naming their test files, no `Reuse Inventory` or `Architecture` entries; `tests` = 0 → nothing written, the tests half is skipped. `@bkit-build-plan-tests` writes the group's planned tests and nothing else (`steps finish --step=build-plan-tests --plan` refuses a diff touching a file no `TEST FIRST` line of the group names: exit 15, `source`, one re-ask), log `build-plan-tests-{GROUP}-log.md` (`WROTE` / `PASSES` / `BLOCKED` / `SOURCE` lines). Then the orchestrator runs `bkit tests red --group` once for the group: exit 0 or 3 → code half; exit 1 → the tests agent is re-invoked once with the red report, the second red's gaps stand and reach `tests green` as `unproven`, answered once at Step 15. Code half: `@bkit-build-plan-tasks`, per group `build-plan-tasks-{GROUP}-log.md`, attempt-numbered rows (`--attempt-of=build-plan-tasks:next`), one log appended across attempts. Writes stub-first then incremental `DONE — TASK {N}` / `BLOCKED — TASK {N}` log entries via `Bash echo >>`; writes source and never a planned test case (`steps finish` exit 11, `tests` naming each recorded planned test whose own lines changed since its baseline and `contradicts` naming its takeover task, one re-ask; other tests in the same file are free). Does not modify the plan — ticking is verify's job (per-task `Edit`-tick phase after impl is done is a known timeout vector; verify absorbs recovery). `bkit tasks open --plan= --group= --log=` names each task with an unticked box and neither a `DONE` nor a `BLOCKED` line (a ticked task counts as done) and prints `handover`; verdict `HANDOVER` (turn cap near) or `handover` = true (such a task is left — the agent hit its turn cap) → Step 7 re-runs once for that group as a handover, not a failed attempt, its briefs leaving out the `DONE` tasks and the tests already proved red; the tracker comment shows `HANDOVER`; after that the verify→remediate loop (Step 8 → Step 9, bounded by `build.verify.maxAttempts`) absorbs the recovery. Else → Step 8. |
-| 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `bkit tasks tick --plan= --group= --tasks="<numbers>" --green=<tests-green artifact>` writes the `[x]` — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report --no-packing` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question, recommendation taken when `ask` is false or headless). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
+| 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `bkit tasks tick --plan= --group= --tasks="<numbers>" --green=<tests-green artifact> --commit` writes and commits the `[x]` — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report --no-packing` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question, recommendation taken when `ask` is false or headless). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
 | 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` (only if Step 8 CONCERNS, group gate FAIL, or the fixable-only attempt) | The verify header's `Loosened` line (`VERIFY_LOOSENED`) not `none` → no fixer this round: `@bkit-build-plan-tests` restores each named test (removed or loosened expectations back as at `base`, additions kept, a `WROTE` log line), `steps finish --step=build-plan-tests` commits it, `tests red --group` records it again, Step 8 re-runs. Else attempt-numbered: `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; reads the group's briefs for its task blocks. Group gate FAIL → Context hands the agent the group gate command (`tests run`, log `{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log`): it re-runs it after each fix until exit 0, treats each newly exposed failure as a gap of the same round, sweeps for other tests built on the same failing assumption, and logs `DONE — Group gate: exit 0` (or `BLOCKED — Group gate`); `PASS` needs that line. Prompt-enforced only: Step 8's re-run is the check. Stub-first artifact + flat append-only log (`DONE —` per gap fixed; `BLOCKED —` per blocked gap, appended via `Bash echo >>`); reads glob of own prior attempts to skip already-fixed gaps. Header `Fixed` = gaps with `DONE` this attempt. Resumed into this step (a `retry` decision) → the group's last verify round is read back first: `VERIFY_ATTEMPT` (`counters derive --position=current`), `VERIFY_VERDICT` and the group gate's verdict (`status route`), the gate counted SKIPPED when that round wrote no gate log. No progress — `bkit branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1 (neither source files nor the run's plan file changed), or `Fixed` = 0 → § Decision Pause; verify never re-runs on unchanged code and plan. Else re-run Step 8 (its next row is the next `VERIFY_ATTEMPT`). No progress after a red gate → the loop question with the base-check verdict, not a bare stop. Over `build.verify.maxAttempts` → Failure Path. |
-| 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers per group on the header's `Tasks` line and the workflow ticks them — one `bkit tasks tick --plan= --group= --tasks="<numbers>"` call per task group; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`), recommendation taken when `ask` is false or headless; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, strategy from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). |
+| 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers per group on the header's `Tasks` line and the workflow ticks them — one `bkit tasks tick --plan= --group= --tasks="<numbers>" --commit` call per task group; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`), recommendation taken when `ask` is false or headless; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, strategy from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). |
 | 11 — Build Challenge | `@bkit-build-challenge-2`, plus `@bkit-build-challenge-1` on a large change (parallel) | At most `build.challenge.maxAttempts` rounds (`CHALLENGE_MAX`, `counters max --point=build.challenge`; `challenge merge --round` refuses a round over it, exit 2 → Failure Path): `CHALLENGE_DONE` (`bkit status resume` `challengeDone`, the last round already merged) → Step 12 without reviewing again. `bkit challenge gate` fetches `origin dev` (offline → the last fetch, logged), then sizes the diff from the feature's start commit, on every pass (`docs/plans/**` excluded): under 300 lines and 10 files is small → the security reviewer (`-2`) runs alone and the finish and merge drop challenge-1's artifact and report; else both run. Each reviewer reads the same `tmp/bkit-diff-{FID}.md`, written just before (§ Diff per reader); on `partial diff coverage` challenge-2 runs a targeted `git diff` on each omitted file touching a security-relevant path. Reviewers read the plan and the diff only. Each writes every finding as one task block under `Findings Log` (`build-challenge-1.md`, `build-challenge-2.md`): severity, class, `Fixable`, `Location`, the `Goal` mark (`in`, `out`, or `unnamed-attacker` from the security reviewer), `DONE WHEN`, and a `TEST FIRST` for every finding. `bkit challenge merge --plan={FID}-plan.md` then appends the in-goal `CRITICAL\|HIGH\|MEDIUM` findings to the plan as task blocks stamped `**Round:** N`, in new last groups of <= `bkit.workflows.tasks.maxPerGroup` tasks, plus one `Derived Test Matrix` row per appended task's test when the plan carries the table; a finding at the `Location` and severity of an earlier challenge task that is still open reopens that task instead (its `**Round:**` line gains the round, e.g. `1, 2`; listed in `reopened` and `fixTasks`), one already done in an earlier round gets a new task; writes each `LOW` one as a `docs/deferrals.jsonl` row (`reason` `low-severity`), writes each out-of-goal finding (`out`, or `unnamed-attacker` below `HIGH`) as a deferral row with `reason` `out-of-goal` and never a task (the build summary lists them), drops findings a `build-decision-*.md` item accepted, and prints the route: `none` → Step 12; `fix` (every task fixable, in any round) → Step 7, whose brief takes the first new group, `CHALLENGE_ROUND` + 1 before the last round, `CHALLENGE_DONE` = true in it; `pause` (a `**Fixable:** false` task, an in-goal count that did not fall from round 1 to round 2 (`trend` `stuck` or `worse`, held as `CHALLENGE_TREND` with `CHALLENGE_IN_GOAL_COUNTS`; the Decision Pause asks about each task of `CHALLENGE_TASKS`), or more findings than one merge takes, which writes the round's `LOW` and `out-of-goal` deferral rows, then lists the in-goal locations as `CHALLENGE_OVERFLOW_LOCATIONS`) → § Decision Pause. A re-run on the same reports appends nothing. Exit 22 (a report not in task-block form) or exit 23 (the findings fail `plan-check`: a missing `TEST FIRST`, a test cap passed; `problems` printed) → reviewers re-run once with the reason in their Context, then Failure Path. Resumed into an open challenge Decision Pause → the limit read (`CHALLENGE_MAX`) and sub-steps 2 and 5 run again (the merge finds its tasks in the plan, writes nothing and prints the round's open tasks as `fixTasks`) → back to the pause's question. The challenge row carries the `round` it ran as (`--field=round=`); `bkit status resume` reads it back as `challengeRound` — one more once a challenge's merge wrote tasks (its next row is `build-plan-tasks` or `build-decision`, not `build-run-tests`), at most `CHALLENGE_MAX`; `challengeDone` = true once a last-round challenge row has a route row after it. |
 | 12 — Run Tests | — | `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration`, `static-unit` (§ Local gate scripts) — and saves the full output to `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log`; `--artifact` writes a copy clamped with `debug-evidence` to `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, which rides the step's commit (row `artifacts` + `clamped`), so the log survives the worktree. `.md`, not `.log`: `*.log` is gitignored. Exit 3 (no gate declared) / 4 (gate could not run, 126 / 127) → Failure Path, never a FAIL verdict. Pre-PR: no E2E (CI covers it on the resulting PR). Build does not run the live tier — the @live boundary needs a deployed URL, so it is validated post-merge by the push-only `bkit-tests-live` CI canary and reproduced on demand via `/bkit-debug`; build gates on local tiers only and records no `testsLiveSkipped` (out of build's scope by design, not skipped). A repo gating unit branch-coverage puts `test:coverage:unit` in `bkit:lane:unit`, so this gate and the CI unit lane run the same `package.json` script (one source for the threshold) and a coverage regression fails in the worktree here instead of only on the PR. `TEST_VERDICT` = PASS → Step 15. FAIL with a round left under `build.tests.maxAttempts` → `counters progress --check=build-run-tests --fix=build-failure-remediate`: `trend` `stuck` or `worse` → § Decision Pause (`TESTS_LOOP`: Stop / Try again), else Step 13 without asking; none left → § Decision Pause (`TESTS_LOOP`), recommendation taken when `ask` is false or headless. |
 | 13 — Failure Diagnose | `@bkit-debug-failure-diagnose` (only if Step 12 FAIL) | Gets `Strategy` and, when any test failed in an earlier round too, `Repeat tests` (`status route` `nextStrategy` / `repeatTests`), as Steps 9 and 10's fix rounds do. Reads the committed Step 12 test log `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`. Writes `build-failure-diagnose-{TEST_ATTEMPT}.md`. Resumed into Steps 13-14 → `TEST_ATTEMPT` is read back (`counters derive --step=build-run-tests --position=current`). |
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index f8dfa778c..6a48e7089 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -1,7 +1,7 @@
 // Workflow shapes the reviews pinned: each test reads the shipped `.bkit/core/workflows/*.md`
 // and fails when the shape a command or route depends on is gone.
 
-import { execFileSync } from "node:child_process";
+import { execFileSync, spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
@@ -3390,8 +3390,195 @@ describe("build gaps-fix source checks", () => {
     expect(in10[1]).toContain('--file="{STATUS}"');
     expect(in10[1]).toContain(planFlag);
   });
+
+  it("Step 8 does not leave an uncommitted tasks tick plan edit before Step 9 plan scan-diff", () => {
+    const cases = [
+      {
+        label: "Step 8",
+        body: stepBody(build, /Step 8 — Plan Verify/),
+        finishStep: "build-plan-verify",
+        nextBoundary: /\n\d+\. Route:/,
+      },
+      {
+        label: "Step 10",
+        body: stepBody(build, /Step 10 — Plan Verify Holistic/),
+        finishStep: "build-plan-verify-holistic",
+        nextBoundary: /tests run --gate=/,
+      },
+    ];
+    for (const { label, body, finishStep, nextBoundary } of cases) {
+      expect(
+        verifyTickCommittedAtBoundary(body, finishStep, nextBoundary),
+        `${label}: tasks tick must be folded into or committed at ${finishStep} before the fix round plan scan-diff`,
+      ).toBe(true);
+    }
+  });
+
+  it("build gaps-fix no-progress blocks run the plan fallback under set -e and avoid exiting the host shell on exit 0", () => {
+    const fakeBkit = [
+      "fake_bkit() {",
+      '  case " $* " in',
+      '    *" --code "*) printf "%s\\n" "code" >&2; return "$CODE_RC" ;;',
+      '    *" --paths="*) printf "%s\\n" "paths" >&2; return "$PATHS_RC" ;;',
+      '    *) printf "%s\\n" "unexpected:$*" >&2; return 99 ;;',
+      "  esac",
+      "}",
+    ].join("\n");
+
+    const cases = [
+      {
+        label: "Step 9",
+        body: stepBody(build, /Step 9 — /),
+        sinceStep: "build-plan-gaps-remediate",
+      },
+      {
+        label: "Step 10",
+        body: stepBody(build, /Step 10 — Plan Verify Holistic/),
+        sinceStep: "build-plan-gaps-remediate-holistic",
+      },
+    ];
+
+    for (const { label, body, sinceStep } of cases) {
+      const fence = [...body.matchAll(/```bash\n([\s\S]*?)```/g)]
+        .map((m) => m[1]!)
+        .find((b) => b.includes(`--since-step=${sinceStep}`));
+      expect(fence, `${label}: missing scan-diff bash fence`).toBeDefined();
+      const rendered = fence!
+        .replaceAll("{WORKTREE_PATH}", os.tmpdir())
+        .replaceAll("{BKIT}", "fake_bkit")
+        .replaceAll("{STATUS}", "status.jsonl")
+        .replaceAll("{YYYYMM}", "202612")
+        .replaceAll("{FID}", "1216");
+
+      const runStrict = (codeRc: number, pathsRc: number) =>
+        spawnSync("sh", ["-ec", `${fakeBkit}\n${rendered}`], {
+          encoding: "utf8",
+          env: { ...process.env, CODE_RC: String(codeRc), PATHS_RC: String(pathsRc) },
+        });
+
+      const planOnly = runStrict(1, 0);
+      expect(planOnly.status, `${label}: sh -e plan-only fallback status`).toBe(0);
+      expect(planOnly.stderr.trim().split("\n"), `${label}: sh -e plan-only calls`).toEqual([
+        "code",
+        "paths",
+      ]);
+
+      const neither = runStrict(1, 1);
+      expect(neither.status, `${label}: sh -e no-change status`).toBe(1);
+      expect(neither.stderr.trim().split("\n"), `${label}: sh -e no-change calls`).toEqual([
+        "code",
+        "paths",
+      ]);
+
+      const diffFailed = runStrict(23, 0);
+      expect(diffFailed.status, `${label}: sh -e EXIT_DIFF_FAILED status`).toBe(23);
+      expect(
+        diffFailed.stderr.trim().split("\n"),
+        `${label}: sh -e EXIT_DIFF_FAILED calls`,
+      ).toEqual(["code"]);
+
+      const wrapperScript = [
+        fakeBkit,
+        rendered,
+        "BLOCK_STATUS=$?",
+        'printf "AFTER:%s:%s\\n" "$BLOCK_STATUS" "$(pwd)"',
+      ].join("\n");
+      const sourceEdit = spawnSync("sh", ["-c", wrapperScript], {
+        encoding: "utf8",
+        env: { ...process.env, CODE_RC: "0", PATHS_RC: "1" },
+      });
+      expect(sourceEdit.status, `${label}: cwd wrapper source-edit status`).toBe(0);
+      expect(sourceEdit.stdout, `${label}: cwd wrapper must continue after exit 0`).toMatch(
+        /^AFTER:0:.+/m,
+      );
+      expect(
+        sourceEdit.stderr.trim().split("\n"),
+        `${label}: cwd wrapper source-edit calls`,
+      ).toEqual(["code"]);
+    }
+  });
+
+  it("build gaps-fix no-progress blocks route non-0 and non-1 exits to Failure Path before Fixed 0", () => {
+    const cases = [
+      {
+        label: "Step 9",
+        body: stepBody(build, /Step 9 — /),
+        fixedVar: "VERIFY_FIXED",
+      },
+      {
+        label: "Step 10",
+        body: stepBody(build, /Step 10 — Plan Verify Holistic/),
+        fixedVar: "HOLISTIC_FIXED",
+      },
+    ];
+
+    for (const { label, body, fixedVar } of cases) {
+      const { hasFirstMatch, failureIdx, fixedZeroIdx } = noProgressRouteOrder(body, fixedVar);
+      expect(hasFirstMatch, `${label}: missing first-match route`).toBe(true);
+      expect(
+        failureIdx,
+        `${label}: must route non-0 and non-1 exits to Failure Path with an explicit If condition`,
+      ).toBeGreaterThanOrEqual(0);
+      expect(fixedZeroIdx, `${label}: missing ${fixedVar} = 0 route`).toBeGreaterThanOrEqual(0);
+      expect(
+        failureIdx,
+        `${label}: non-0/non-1 Failure Path route must precede ${fixedVar} = 0`,
+      ).toBeLessThan(fixedZeroIdx);
+    }
+  });
 });
 
+function verifyTickCommittedAtBoundary(
+  body: string,
+  finishStep: string,
+  nextBoundary: RegExp,
+): boolean {
+  const finishLine = commandLines(body, "steps finish").find((l) =>
+    l.includes(`--step=${finishStep} `),
+  );
+  const finishAt = body.indexOf(`--step=${finishStep} `);
+  if (!finishLine || finishAt < 0) return false;
+  const beforeFinish = body.slice(0, finishAt);
+  const afterFinish = body.slice(finishAt);
+  const ticksAfter = commandLines(afterFinish, "tasks tick");
+  if (ticksAfter.length === 0) {
+    return (
+      commandLines(beforeFinish, "tasks tick").length > 0 ||
+      finishLine.includes("--plan=") ||
+      /--tick\b/.test(finishLine)
+    );
+  }
+  const boundaryMatch = nextBoundary.exec(afterFinish);
+  if (!boundaryMatch) return false;
+  const betweenFinishAndFix = afterFinish.slice(0, boundaryMatch.index);
+  return (
+    ticksAfter.every((l) => l.includes("--commit")) || /\bgit commit\b/.test(betweenFinishAndFix)
+  );
+}
+
+function noProgressRouteOrder(
+  body: string,
+  fixedVar: string,
+): { hasFirstMatch: boolean; failureIdx: number; fixedZeroIdx: number } {
+  const scanAt = body.lastIndexOf("branches scan-diff");
+  if (scanAt < 0) return { hasFirstMatch: false, failureIdx: -1, fixedZeroIdx: -1 };
+  const afterScan = body.slice(scanAt);
+  const gateAt = afterScan.indexOf("### 🔒 Gate");
+  const route = gateAt === -1 ? afterScan : afterScan.slice(0, gateAt);
+  const bullets = route.split("\n").filter((l) => /^\s*- \*\*(?:If|Else)\*\*/.test(l));
+  const failureIdx = bullets.findIndex(
+    (l) =>
+      l.includes("**Failure Path**") &&
+      /\*\*If\*\*[^\n]*exit[^\n]*(?:>=?\s*2|not\s+0|!=?\s*0|neither\s+0|other\s+than\s+0)/i.test(l),
+  );
+  const fixedZeroIdx = bullets.findIndex((l) => new RegExp(`\`${fixedVar}\`\\s*=\\s*0`).test(l));
+  return {
+    hasFirstMatch: route.includes("Route — first match wins:"),
+    failureIdx,
+    fixedZeroIdx,
+  };
+}
+
 describe("Owner Answers comment posts", () => {
   const statusFlag = '--file="{REPO_ROOT}/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl"';
 
diff --git a/.bkit/core/engine/commands/workflow/tasks.test.ts b/.bkit/core/engine/commands/workflow/tasks.test.ts
index 4a0232cc1..4dd80b61e 100644
--- a/.bkit/core/engine/commands/workflow/tasks.test.ts
+++ b/.bkit/core/engine/commands/workflow/tasks.test.ts
@@ -680,6 +680,47 @@ describe("bkit tasks tick", () => {
     expect(noSelector.err).toMatch(/--tasks|--green/);
     expect(read(plan)).toBe(text);
   });
+
+  it("tick --commit commits only the ticked plan file and is a no-op when nothing was ticked", async () => {
+    const repo = dir();
+    const gitRun = (...args: string[]) =>
+      spawnSync(
+        "git",
+        ["-c", "user.name=t", "-c", "user.email=t@t", "-c", "commit.gpgsign=false", ...args],
+        { cwd: repo, encoding: "utf-8" },
+      );
+    expect(gitRun("init", "-q").status).toBe(0);
+    const plan = write("docs/plans/202612/1216-demo-plan.md", planText(group(1, task(1), task(2))));
+    const other = write("other.txt", "before\n");
+    expect(gitRun("add", "-A").status).toBe(0);
+    expect(gitRun("commit", "-q", "-m", "init").status).toBe(0);
+    const baseSha = gitRun("rev-parse", "HEAD").stdout.trim();
+
+    // Dirty another file and stage it to verify --commit commits ONLY the plan file.
+    fs.writeFileSync(other, "staged-unrelated\n");
+    expect(gitRun("add", "other.txt").status).toBe(0);
+
+    const ticked = await run(["tick", `--plan=${plan}`, "--group=1", "--tasks=1", "--commit"]);
+    expect(ticked.code).toBe(0);
+    expect(ticked.json.ticked).toEqual([1]);
+    expect(typeof ticked.json.commit).toBe("string");
+    expect(ticked.json.commit).not.toBe(baseSha);
+
+    // Only the plan file is in the new commit; other.txt stays staged and uncommitted.
+    const changed = gitRun("diff-tree", "--no-commit-id", "--name-only", "-r", "HEAD")
+      .stdout.trim()
+      .split("\n");
+    expect(changed).toEqual(["docs/plans/202612/1216-demo-plan.md"]);
+    expect(gitRun("diff", "--cached", "--name-only").stdout.trim()).toBe("other.txt");
+
+    // Re-running --commit when nothing is ticked creates no new commit.
+    const headAfterTick = gitRun("rev-parse", "HEAD").stdout.trim();
+    const noop = await run(["tick", `--plan=${plan}`, "--group=1", "--tasks=1", "--commit"]);
+    expect(noop.code).toBe(0);
+    expect(noop.json.ticked).toEqual([]);
+    expect(noop.json.commit).toBeNull();
+    expect(gitRun("rev-parse", "HEAD").stdout.trim()).toBe(headAfterTick);
+  });
 });
 
 describe("bkit tasks open", () => {
diff --git a/.bkit/core/engine/commands/workflow/tasks.ts b/.bkit/core/engine/commands/workflow/tasks.ts
index c22c84358..d1f603b0a 100644
--- a/.bkit/core/engine/commands/workflow/tasks.ts
+++ b/.bkit/core/engine/commands/workflow/tasks.ts
@@ -17,7 +17,7 @@ import * as path from "node:path";
 
 import { parseJson } from "../../shared/json.js";
 import type { TaskCaps } from "../../shared/settings.js";
-import { CommandError, EXIT, type CommandSpec, git, runGit } from "../lib.js";
+import { CommandError, EXIT, type CommandSpec, git, repoRoot, runGit } from "../lib.js";
 import { EXIT_DIFF_FAILED, fetchRemoteRef } from "./branches.js";
 import {
   acceptedTaskNumbers,
@@ -40,6 +40,9 @@ import {
 } from "./plan-blocks.js";
 import { positiveInt, readStatusRows, str } from "./status.js";
 import { writeStepRow } from "./steps.js";
+
+/** Exit code when `--commit` fails to stage or commit the ticked plan file. */
+const EXIT_TICK_COMMIT = 8;
 import {
   checkPlanText,
   doneTasks,
@@ -615,15 +618,25 @@ export const tasksCommand: CommandSpec = {
           type: "string",
           help: "a `bkit tests green` report: every task it gaps stays unticked (one of --tasks / --green / --decision)",
         },
+        {
+          name: "commit",
+          type: "boolean",
+          help: "commit the ticked plan file on its own when any task was ticked",
+        },
       ],
       output: {
         plan: "the plan file ticked, as given",
         group:
           "the group whose tasks were candidates; null for a holistic --decision without --group",
         ticked: "[task numbers] ticked by this call; a task already ticked is not repeated",
+        commit: "commit SHA when --commit committed the plan file; null otherwise",
+      },
+      exitCodes: {
+        [EXIT_TICK_COMMIT]: "git add or git commit failed when --commit was passed",
       },
       run: (ctx) => {
         const planArg = String(ctx.flags.plan);
+        const commit = ctx.flags.commit === true;
         const group = positiveInt(ctx.flags.group, "group");
         const tasksFlag = ctx.flags.tasks as string[] | undefined;
         const greenArg = str(ctx.flags.green);
@@ -706,11 +719,36 @@ export const tasksCommand: CommandSpec = {
           ticked.push(n);
         }
         if (ticked.length > 0) fs.writeFileSync(plan.file, lines.join(eol));
+        let commitSha: string | null = null;
+        if (commit && ticked.length > 0) {
+          const root = repoRoot(ctx.cwd) ?? ctx.cwd;
+          const relPlan = path.relative(root, plan.file).split(path.sep).join("/");
+          const addRes = runGit(root, ["add", "--", relPlan]);
+          if (!addRes.ok) {
+            throw new CommandError(
+              EXIT_TICK_COMMIT,
+              `git add failed for ${relPlan}: ${addRes.stderr || addRes.stdout}`,
+            );
+          }
+          const fidMatch = /^(.+)-plan\.md$/.exec(path.basename(plan.file));
+          const scope = fidMatch ? fidMatch[1]! : "tasks";
+          const groupPart = group === undefined ? "" : ` group ${group}`;
+          const message = `chore(${scope}): tick${groupPart} tasks ${ticked.join(", ")}`;
+          const commitRes = runGit(root, ["commit", "--only", "-m", message, "--", relPlan]);
+          if (!commitRes.ok) {
+            throw new CommandError(
+              EXIT_TICK_COMMIT,
+              `git commit failed for ${relPlan}: ${commitRes.stderr || commitRes.stdout}`,
+            );
+          }
+          commitSha = git(root, ["rev-parse", "HEAD"]);
+        }
         for (const n of ticked) ctx.log(`ticked TASK ${n}`);
         ctx.emit({
           plan: planArg,
           group: group ?? null,
           ticked,
+          commit: commitSha,
         });
         return EXIT.OK;
       },
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 0d4ee6522..faee635af 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -710,7 +710,7 @@ Run § Pending takeovers first.
    Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`, `fields.Loosened` as `VERIFY_LOOSENED`.
 6. Tick satisfied tasks. Keep test-first gaps open:
    ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
+   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md" --commit
    ```
 7. Route:
    - **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
@@ -837,18 +837,17 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 5. Check that the attempt changed source files or the plan:
    ```bash
    cd "{WORKTREE_PATH}" || exit 2
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
-   R=$?; [ "$R" -ne 1 ] && exit "$R"
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+   R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null || R=$?
+   if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
    ```
    Exit 1 means neither changed.
    Route — first match wins:
+   - **If** exit >= 2 → **Failure Path**.
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`, so the pause asks the loop question.
+     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`.
      - Go to **Decision Pause**.
-   - **If** exit 0 → re-run Step 8.
-   - **Else** → **Failure Path**.
+   - **Else** → re-run Step 8.
 
 ### 🔒 Gate 9 — Plan Gaps Remediate
 
@@ -886,7 +885,7 @@ This step checks the whole feature against the plan after the last group, and ag
    Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`.
 4. Tick each group's satisfied tasks, with one call per task group. Set `{GROUP}` to that group and `{VERIFIED_TASKS}` to the numbers `Tasks:` names for it:
    ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}"
+   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --commit
    ```
 5. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
    ```bash
@@ -952,18 +951,17 @@ This step checks the whole feature against the plan after the last group, and ag
 12. Check that the attempt changed source files or the plan:
     ```bash
     cd "{WORKTREE_PATH}" || exit 2
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
-    R=$?; [ "$R" -ne 1 ] && exit "$R"
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+    R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null || R=$?
+    if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
     ```
     Exit 1 means neither changed.
     Route — first match wins:
+    - **If** exit >= 2 → **Failure Path**.
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question.
+      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`.
       - Go to **Decision Pause**.
-    - **If** exit 0 → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
-    - **Else** → **Failure Path**.
+    - **Else** → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
 
 ### 🔒 Gate 10 — Plan Verify Holistic
 
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 86bad579e..28c8f81fe 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -796,7 +796,7 @@ Run § Pending takeovers first.
    Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`, `fields.Loosened` as `VERIFY_LOOSENED`.
 6. Tick satisfied tasks. Keep test-first gaps open:
    ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
+   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md" --commit
    ```
 7. Route:
    - **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
@@ -923,18 +923,17 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 5. Check that the attempt changed source files or the plan:
    ```bash
    cd "{WORKTREE_PATH}" || exit 2
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
-   R=$?; [ "$R" -ne 1 ] && exit "$R"
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+   R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null || R=$?
+   if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
    ```
    Exit 1 means neither changed.
    Route — first match wins:
+   - **If** exit >= 2 → **Failure Path**.
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`, so the pause asks the loop question.
+     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`.
      - Go to **Decision Pause**.
-   - **If** exit 0 → re-run Step 8.
-   - **Else** → **Failure Path**.
+   - **Else** → re-run Step 8.
 
 ### 🔒 Gate 9 — Plan Gaps Remediate
 
@@ -972,7 +971,7 @@ This step checks the whole feature against the plan after the last group, and ag
    Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`.
 4. Tick each group's satisfied tasks, with one call per task group. Set `{GROUP}` to that group and `{VERIFIED_TASKS}` to the numbers `Tasks:` names for it:
    ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}"
+   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --commit
    ```
 5. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
    ```bash
@@ -1038,18 +1037,17 @@ This step checks the whole feature against the plan after the last group, and ag
 12. Check that the attempt changed source files or the plan:
     ```bash
     cd "{WORKTREE_PATH}" || exit 2
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
-    R=$?; [ "$R" -ne 1 ] && exit "$R"
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+    R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null || R=$?
+    if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
     ```
     Exit 1 means neither changed.
     Route — first match wins:
+    - **If** exit >= 2 → **Failure Path**.
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question.
+      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`.
       - Go to **Decision Pause**.
-    - **If** exit 0 → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
-    - **Else** → **Failure Path**.
+    - **Else** → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
 
 ### 🔒 Gate 10 — Plan Verify Holistic
 
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index e6834207e..4976a4de0 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -10808,11 +10808,12 @@ Record the restore. The command reads the group's `TEST FIRST` files from the pl
 Record the group's red again:
 **If** exit 1 **or** `VERIFY_FIXED` = 0:
 Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-**If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`, so the pause asks the loop question.
+**If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`.
 Go to **Decision Pause**.
+**Else** → re-run Step 8.
 **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
 Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-**If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question.
+**If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`.
 Go to **Decision Pause**.
 **Plan:** `docs/plans/{YYYYMM}/{FID}-plan.md`, in task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook). Each group holds at most `MAX_TASKS_PER_GROUP` tasks and at most `MAX_TESTS_PER_GROUP` `TEST FIRST` tests (`bkit.workflows.tasks`, held at Step 1). One group runs per pass of Steps 7-9. Only the verify steps and the **Decision Pause** tick a task `[x]`. The pause ticks a challenge task it accepts, whether the owner accepts it or the run assumes the accept.
 [secrets; workflow-pushes] List stray files first: `bkit workflows handover --list-stray` (`--workflow` / `--fid` / `--month` / `--worktree` as below) → on a feature branch remove only the `modified` / `untracked` files this run created by mistake, NEVER other agents' changes; on `dev` / `main` (`shared` = true) remove nothing (only the run's own record lands, through a throwaway checkout).
diff --git a/.bkit/version b/.bkit/version
index 8bca4ed6e..700561e2e 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "f302f9b80b0e246372dda0a9fdab43061bd435ebf8a7cab2e9bf6e68134813d1",
     ".claude/commands/bkit-auto.md": "2c300fbc7535e789c855bf65f0732c98362257f19052137b5dfd6311f1af7127",
-    ".claude/commands/bkit-build.md": "cf6c2b9bfd5efc0b95c1ae38faee17b24155f8896384c214122e3990c22d3068",
+    ".claude/commands/bkit-build.md": "2a10a9c6d60c7603c7ba346e8ddeabc3d86ddc7611b268104d10e1fd2ceed1a3",
     ".claude/commands/bkit-debug.md": "9a864abed56a684078a89ad4384d68be0cabeef7291951d2474e3a33c48511e3",
     ".claude/commands/bkit-design.md": "9b9bb9f8169a58bc62799d09a1340b8d90a50685a223a98fc9767249f5348661",
     ".claude/commands/bkit-plan.md": "846e158ccea1904969356d263ad2f3b91e6d0f3f4bb58edff175bec4786742e5",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "4166fcc15da448a7ffabf3fe766cdad79533ae5237b8f762259320a0b23c4d03",
     ".claude/agents/bkit-utility-update-documentation.md": "c9f22ed8ab44d95b75a27b81fbc665a768b3a037fef4b52b52c0df54b41e7955",
     ".cursor/commands/bkit-auto.md": "3f060dd5776b5bb7ba87cd6dd070a454baad42d8b75726aed456d4206272106b",
-    ".cursor/commands/bkit-build.md": "e09b7bd5b25f58b96911aa8a8303a87277f0cfecc4489b7af8ee358afc0af132",
+    ".cursor/commands/bkit-build.md": "43f19d98f107ecd16288b4975b76ce309390c87961385054ca80d3baf0dd29bc",
     ".cursor/commands/bkit-debug.md": "23df843fce5a4744d2899f7687ba0dd102a06714e9b55415d8a9603fbf357f0c",
     ".cursor/commands/bkit-design.md": "7611f291ce4159fe5a99e0236583ce9b8866535cf4abe28b3fc92bceec2b1a92",
     ".cursor/commands/bkit-plan.md": "f20e68baf66df7aff2f229335531beddfb28ed480d9767a6f0796af5c2430f56",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "7d0f6969f0265445abf4ed67f512f2ef834d713e45210c8b4e20eebbe44766b1",
     ".opencode/agents/bkit-utility-update-documentation.md": "b8f988c3799f957eb310afc2eed7426af440779ff0a3fa617361353fd2ee8922",
     ".opencode/commands/bkit-auto.md": "77965a2b31df89e1a9fbd1b49dfbe3586dc2c1d4f1cf6fa5391172f78372cebf",
-    ".opencode/commands/bkit-build.md": "dbacb8a1f2f198829e3953ed07303cbeedb41ff8ecd9e51777da1783e5366bb4",
+    ".opencode/commands/bkit-build.md": "1679f6cc1de54c687a09eb86d1fa3cec35f6b14fcb8a65f0fc42027a9f146d68",
     ".opencode/commands/bkit-debug.md": "794267f8d17b54bdcd94cda449334327347225e2bd28de67def9a79acde9f232",
     ".opencode/commands/bkit-design.md": "531f67fde64efdfbbff73911d8a55a0d7dde4b907c60dab0beb2b18d994b643d",
     ".opencode/commands/bkit-plan.md": "6876dfdeac8cb188df20114853131c7689a0b196d91170527291790b54a8c6ff",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "c2dd248c899bfec12f7ed92e521afa642d52cc46ce8b0fe2e427cb690d993db7",
     ".bkit/prompts.md": "498d16eb248a3c36665408fddc3b6a18b2f926f8082079cf2534e36af2c6350b",
     ".bkit/trackers.md": "fc5e4dfd2328c855ee14f9608c7f09110accd4308fbf4ed8139ccab8f5922ee4",
-    ".bkit/workflows.md": "3c7437cfb9caa97c2ca875d44ca6b40f478ac58ca0e662d59e79a7033fa59f7b",
+    ".bkit/workflows.md": "8d22770434da336dd05d3e951d173e4f5ff1512d9547b0cda6152b86448a9bd9",
     ".bkit/README.md": "8c07b62f9bab1bf0e28e21ddb52f6930bfd212ffa396f6b9a3d77b7d7cbf585b",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "e07add463d6b376a8bf10d293dee8fb5a06b09f9c1436173348f38f543fdb427",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
     ".opencode/plugin/bkit-rules.js": "7b86e2f97ae16d1e6354ae94b16bad10e65b7758148d23331c20bf053e86949c",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "41c65196db57fb1186140b4a55d163277035a42af3f38f2749da4ac30eb4b3d2",
+    ".bkit/cli.md": "65f861b6437adf93758730a27da732301eeaf914a8fbe998836ecb0bbc10aae8",
     ".claude/agents/bkit-build-plan-tests.md": "bf418b62506ac6d2d1f68b70a0d684f896be36975f7aa9100a703cd42ec702ea",
     ".cursor/agents/bkit-build-plan-tests.md": "7ce5eb1625525a7559b09815757c8ff99fdf390d89282ebc9c13a772f6b43bdc",
     ".opencode/agents/bkit-build-plan-tests.md": "f4a08c8bc06a42fc80c172c4375a6d9809095e6b75971bdd609962ee8db6a005",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index a495f6bbc..2f2cfb6eb 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -993,9 +993,9 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 5 — Plan Current | `@bkit-build-plan-current` (skipped when the mechanical trigger clears) | Orchestrator trigger `bkit branches anchor-read --field=baseSha --against-dev-base` reads the plan's `bkit:anchor` (§ Anchor Block) and exits 12 — skipping the judgement, no agent, no artifact, its own comment naming the skip — on any of: no plan, no anchor, `baseSha` unreachable in this clone, nothing landed since it on the `dev` the branch is based on (local `dev` while it is a fast-forward of `origin/dev`, so landings not yet pushed count; else `origin/dev`). Else it prints `value` (= `BASE_SHA`) and `against` (the ref it compared with), and the agent derives its own changed-path list from it, intersects that against the paths the plan's tasks depend on, and reads per-path diffs for the intersection only. `Executable` tasks are not findings; `Reword` / `Broken` are. Judges the plan against the codebase — the design doc is not an input, and `designPath` / `designBaseSha` have no consumer here. The step's `verdict` is advisory on every value — PASS / CONCERNS / FAIL all → Step 6; CONCERNS / FAIL are recorded, comment-posted with `Affected`, and echoed as a console advisory, never blocking. Findings carry into Step 7 as a Read for `@bkit-build-plan-tasks`; build never revises the plan, a re-run of `/bkit-plan` does. |
 | 6 — Install Skills | `@bkit-build-install-skills` (skip if input contains `[skills=false]`) | If new skills installed → commit `chore({FID}): install-skills`. |
 | 7 — Plan Execute | `@bkit-build-plan-tests`, then `@bkit-build-plan-tasks` | `bkit context brief --next` writes `build-brief-{GROUP}-{n}.md` — the group's open task blocks, the earlier tasks they depend on as context, and the plan's `Reuse Inventory` rows and `Architecture & Component Changes` entries naming the open tasks' `CREATE` / `UPDATE` / `DELETE` files (rows and entries past the 8 KB work cap are left out and counted; execute then reads the plan section) — and prints `group` (null → Step 10), `workBytes` and `workCap`. When the session prompt carries run instructions beyond naming the issue, the orchestrator writes them once to `{SESSION_DIR}/brief-note.md` and passes `--note-file`, so each brief ends with a `Deviations` section the agents apply to the tasks it names. A `build-group-start` row records the commit the group starts from, once per group. The orchestrator passes paths only; each agent reads its brief, not the plan and not `build-input-{RUN}.md`. Tests half (§ Test-first): `bkit context brief --group --tests-only --file` writes `build-brief-tests-{GROUP}-{n}.md`, the open task blocks with a planned test left, the `Derived Test Matrix` rows naming their test files, no `Reuse Inventory` or `Architecture` entries; `tests` = 0 → nothing written, the tests half is skipped. `@bkit-build-plan-tests` writes the group's planned tests and nothing else (`steps finish --step=build-plan-tests --plan` refuses a diff touching a file no `TEST FIRST` line of the group names: exit 15, `source`, one re-ask), log `build-plan-tests-{GROUP}-log.md` (`WROTE` / `PASSES` / `BLOCKED` / `SOURCE` lines). Then the orchestrator runs `bkit tests red --group` once for the group: exit 0 or 3 → code half; exit 1 → the tests agent is re-invoked once with the red report, the second red's gaps stand and reach `tests green` as `unproven`, answered once at Step 15. Code half: `@bkit-build-plan-tasks`, per group `build-plan-tasks-{GROUP}-log.md`, attempt-numbered rows (`--attempt-of=build-plan-tasks:next`), one log appended across attempts. Writes stub-first then incremental `DONE — TASK {N}` / `BLOCKED — TASK {N}` log entries via `Bash echo >>`; writes source and never a planned test case (`steps finish` exit 11, `tests` naming each recorded planned test whose own lines changed since its baseline and `contradicts` naming its takeover task, one re-ask; other tests in the same file are free). Does not modify the plan — ticking is verify's job (per-task `Edit`-tick phase after impl is done is a known timeout vector; verify absorbs recovery). `bkit tasks open --plan= --group= --log=` names each task with an unticked box and neither a `DONE` nor a `BLOCKED` line (a ticked task counts as done) and prints `handover`; verdict `HANDOVER` (turn cap near) or `handover` = true (such a task is left — the agent hit its turn cap) → Step 7 re-runs once for that group as a handover, not a failed attempt, its briefs leaving out the `DONE` tasks and the tests already proved red; the tracker comment shows `HANDOVER`; after that the verify→remediate loop (Step 8 → Step 9, bounded by `build.verify.maxAttempts`) absorbs the recovery. Else → Step 8. |
-| 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `bkit tasks tick --plan= --group= --tasks="<numbers>" --green=<tests-green artifact>` writes the `[x]` — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report --no-packing` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question, recommendation taken when `ask` is false or headless). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
+| 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `bkit tasks tick --plan= --group= --tasks="<numbers>" --green=<tests-green artifact> --commit` writes and commits the `[x]` — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report --no-packing` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question, recommendation taken when `ask` is false or headless). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
 | 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` (only if Step 8 CONCERNS, group gate FAIL, or the fixable-only attempt) | The verify header's `Loosened` line (`VERIFY_LOOSENED`) not `none` → no fixer this round: `@bkit-build-plan-tests` restores each named test (removed or loosened expectations back as at `base`, additions kept, a `WROTE` log line), `steps finish --step=build-plan-tests` commits it, `tests red --group` records it again, Step 8 re-runs. Else attempt-numbered: `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; reads the group's briefs for its task blocks. Group gate FAIL → Context hands the agent the group gate command (`tests run`, log `{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log`): it re-runs it after each fix until exit 0, treats each newly exposed failure as a gap of the same round, sweeps for other tests built on the same failing assumption, and logs `DONE — Group gate: exit 0` (or `BLOCKED — Group gate`); `PASS` needs that line. Prompt-enforced only: Step 8's re-run is the check. Stub-first artifact + flat append-only log (`DONE —` per gap fixed; `BLOCKED —` per blocked gap, appended via `Bash echo >>`); reads glob of own prior attempts to skip already-fixed gaps. Header `Fixed` = gaps with `DONE` this attempt. Resumed into this step (a `retry` decision) → the group's last verify round is read back first: `VERIFY_ATTEMPT` (`counters derive --position=current`), `VERIFY_VERDICT` and the group gate's verdict (`status route`), the gate counted SKIPPED when that round wrote no gate log. No progress — `bkit branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1 (neither source files nor the run's plan file changed), or `Fixed` = 0 → § Decision Pause; verify never re-runs on unchanged code and plan. Else re-run Step 8 (its next row is the next `VERIFY_ATTEMPT`). No progress after a red gate → the loop question with the base-check verdict, not a bare stop. Over `build.verify.maxAttempts` → Failure Path. |
-| 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers per group on the header's `Tasks` line and the workflow ticks them — one `bkit tasks tick --plan= --group= --tasks="<numbers>"` call per task group; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`), recommendation taken when `ask` is false or headless; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, strategy from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). |
+| 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers per group on the header's `Tasks` line and the workflow ticks them — one `bkit tasks tick --plan= --group= --tasks="<numbers>" --commit` call per task group; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`), recommendation taken when `ask` is false or headless; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, strategy from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). |
 | 11 — Build Challenge | `@bkit-build-challenge-2`, plus `@bkit-build-challenge-1` on a large change (parallel) | At most `build.challenge.maxAttempts` rounds (`CHALLENGE_MAX`, `counters max --point=build.challenge`; `challenge merge --round` refuses a round over it, exit 2 → Failure Path): `CHALLENGE_DONE` (`bkit status resume` `challengeDone`, the last round already merged) → Step 12 without reviewing again. `bkit challenge gate` fetches `origin dev` (offline → the last fetch, logged), then sizes the diff from the feature's start commit, on every pass (`docs/plans/**` excluded): under 300 lines and 10 files is small → the security reviewer (`-2`) runs alone and the finish and merge drop challenge-1's artifact and report; else both run. Each reviewer reads the same `tmp/bkit-diff-{FID}.md`, written just before (§ Diff per reader); on `partial diff coverage` challenge-2 runs a targeted `git diff` on each omitted file touching a security-relevant path. Reviewers read the plan and the diff only. Each writes every finding as one task block under `Findings Log` (`build-challenge-1.md`, `build-challenge-2.md`): severity, class, `Fixable`, `Location`, the `Goal` mark (`in`, `out`, or `unnamed-attacker` from the security reviewer), `DONE WHEN`, and a `TEST FIRST` for every finding. `bkit challenge merge --plan={FID}-plan.md` then appends the in-goal `CRITICAL\|HIGH\|MEDIUM` findings to the plan as task blocks stamped `**Round:** N`, in new last groups of <= `bkit.workflows.tasks.maxPerGroup` tasks, plus one `Derived Test Matrix` row per appended task's test when the plan carries the table; a finding at the `Location` and severity of an earlier challenge task that is still open reopens that task instead (its `**Round:**` line gains the round, e.g. `1, 2`; listed in `reopened` and `fixTasks`), one already done in an earlier round gets a new task; writes each `LOW` one as a `docs/deferrals.jsonl` row (`reason` `low-severity`), writes each out-of-goal finding (`out`, or `unnamed-attacker` below `HIGH`) as a deferral row with `reason` `out-of-goal` and never a task (the build summary lists them), drops findings a `build-decision-*.md` item accepted, and prints the route: `none` → Step 12; `fix` (every task fixable, in any round) → Step 7, whose brief takes the first new group, `CHALLENGE_ROUND` + 1 before the last round, `CHALLENGE_DONE` = true in it; `pause` (a `**Fixable:** false` task, an in-goal count that did not fall from round 1 to round 2 (`trend` `stuck` or `worse`, held as `CHALLENGE_TREND` with `CHALLENGE_IN_GOAL_COUNTS`; the Decision Pause asks about each task of `CHALLENGE_TASKS`), or more findings than one merge takes, which writes the round's `LOW` and `out-of-goal` deferral rows, then lists the in-goal locations as `CHALLENGE_OVERFLOW_LOCATIONS`) → § Decision Pause. A re-run on the same reports appends nothing. Exit 22 (a report not in task-block form) or exit 23 (the findings fail `plan-check`: a missing `TEST FIRST`, a test cap passed; `problems` printed) → reviewers re-run once with the reason in their Context, then Failure Path. Resumed into an open challenge Decision Pause → the limit read (`CHALLENGE_MAX`) and sub-steps 2 and 5 run again (the merge finds its tasks in the plan, writes nothing and prints the round's open tasks as `fixTasks`) → back to the pause's question. The challenge row carries the `round` it ran as (`--field=round=`); `bkit status resume` reads it back as `challengeRound` — one more once a challenge's merge wrote tasks (its next row is `build-plan-tasks` or `build-decision`, not `build-run-tests`), at most `CHALLENGE_MAX`; `challengeDone` = true once a last-round challenge row has a route row after it. |
 | 12 — Run Tests | — | `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration`, `static-unit` (§ Local gate scripts) — and saves the full output to `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log`; `--artifact` writes a copy clamped with `debug-evidence` to `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, which rides the step's commit (row `artifacts` + `clamped`), so the log survives the worktree. `.md`, not `.log`: `*.log` is gitignored. Exit 3 (no gate declared) / 4 (gate could not run, 126 / 127) → Failure Path, never a FAIL verdict. Pre-PR: no E2E (CI covers it on the resulting PR). Build does not run the live tier — the @live boundary needs a deployed URL, so it is validated post-merge by the push-only `bkit-tests-live` CI canary and reproduced on demand via `/bkit-debug`; build gates on local tiers only and records no `testsLiveSkipped` (out of build's scope by design, not skipped). A repo gating unit branch-coverage puts `test:coverage:unit` in `bkit:lane:unit`, so this gate and the CI unit lane run the same `package.json` script (one source for the threshold) and a coverage regression fails in the worktree here instead of only on the PR. `TEST_VERDICT` = PASS → Step 15. FAIL with a round left under `build.tests.maxAttempts` → `counters progress --check=build-run-tests --fix=build-failure-remediate`: `trend` `stuck` or `worse` → § Decision Pause (`TESTS_LOOP`: Stop / Try again), else Step 13 without asking; none left → § Decision Pause (`TESTS_LOOP`), recommendation taken when `ask` is false or headless. |
 | 13 — Failure Diagnose | `@bkit-debug-failure-diagnose` (only if Step 12 FAIL) | Gets `Strategy` and, when any test failed in an earlier round too, `Repeat tests` (`status route` `nextStrategy` / `repeatTests`), as Steps 9 and 10's fix rounds do. Reads the committed Step 12 test log `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`. Writes `build-failure-diagnose-{TEST_ATTEMPT}.md`. Resumed into Steps 13-14 → `TEST_ATTEMPT` is read back (`counters derive --step=build-run-tests --position=current`). |
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 2a901103a..343aba41a 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -754,7 +754,7 @@ Run § Pending takeovers first.
    Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`, `fields.Loosened` as `VERIFY_LOOSENED`.
 6. Tick satisfied tasks. Keep test-first gaps open:
    ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
+   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md" --commit
    ```
 7. Route:
    - **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
@@ -881,18 +881,17 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 5. Check that the attempt changed source files or the plan:
    ```bash
    cd "{WORKTREE_PATH}" || exit 2
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
-   R=$?; [ "$R" -ne 1 ] && exit "$R"
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+   R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null || R=$?
+   if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
    ```
    Exit 1 means neither changed.
    Route — first match wins:
+   - **If** exit >= 2 → **Failure Path**.
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`, so the pause asks the loop question.
+     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`.
      - Go to **Decision Pause**.
-   - **If** exit 0 → re-run Step 8.
-   - **Else** → **Failure Path**.
+   - **Else** → re-run Step 8.
 
 ### 🔒 Gate 9 — Plan Gaps Remediate
 
@@ -930,7 +929,7 @@ This step checks the whole feature against the plan after the last group, and ag
    Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`.
 4. Tick each group's satisfied tasks, with one call per task group. Set `{GROUP}` to that group and `{VERIFIED_TASKS}` to the numbers `Tasks:` names for it:
    ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}"
+   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --commit
    ```
 5. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
    ```bash
@@ -996,18 +995,17 @@ This step checks the whole feature against the plan after the last group, and ag
 12. Check that the attempt changed source files or the plan:
     ```bash
     cd "{WORKTREE_PATH}" || exit 2
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
-    R=$?; [ "$R" -ne 1 ] && exit "$R"
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+    R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null || R=$?
+    if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
     ```
     Exit 1 means neither changed.
     Route — first match wins:
+    - **If** exit >= 2 → **Failure Path**.
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question.
+      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`.
       - Go to **Decision Pause**.
-    - **If** exit 0 → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
-    - **Else** → **Failure Path**.
+    - **Else** → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
 
 ### 🔒 Gate 10 — Plan Verify Holistic
 
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 58e86a53f..2b96e9dc4 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -753,7 +753,7 @@ Run § Pending takeovers first.
    Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`, `fields.Loosened` as `VERIFY_LOOSENED`.
 6. Tick satisfied tasks. Keep test-first gaps open:
    ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
+   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md" --commit
    ```
 7. Route:
    - **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
@@ -880,18 +880,17 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 5. Check that the attempt changed source files or the plan:
    ```bash
    cd "{WORKTREE_PATH}" || exit 2
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
-   R=$?; [ "$R" -ne 1 ] && exit "$R"
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+   R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null || R=$?
+   if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
    ```
    Exit 1 means neither changed.
    Route — first match wins:
+   - **If** exit >= 2 → **Failure Path**.
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`, so the pause asks the loop question.
+     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`.
      - Go to **Decision Pause**.
-   - **If** exit 0 → re-run Step 8.
-   - **Else** → **Failure Path**.
+   - **Else** → re-run Step 8.
 
 ### 🔒 Gate 9 — Plan Gaps Remediate
 
@@ -929,7 +928,7 @@ This step checks the whole feature against the plan after the last group, and ag
    Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`.
 4. Tick each group's satisfied tasks, with one call per task group. Set `{GROUP}` to that group and `{VERIFIED_TASKS}` to the numbers `Tasks:` names for it:
    ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}"
+   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --commit
    ```
 5. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
    ```bash
@@ -995,18 +994,17 @@ This step checks the whole feature against the plan after the last group, and ag
 12. Check that the attempt changed source files or the plan:
     ```bash
     cd "{WORKTREE_PATH}" || exit 2
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
-    R=$?; [ "$R" -ne 1 ] && exit "$R"
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+    R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null || R=$?
+    if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
     ```
     Exit 1 means neither changed.
     Route — first match wins:
+    - **If** exit >= 2 → **Failure Path**.
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question.
+      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`.
       - Go to **Decision Pause**.
-    - **If** exit 0 → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
-    - **Else** → **Failure Path**.
+    - **Else** → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
 
 ### 🔒 Gate 10 — Plan Verify Holistic
 
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index e685dd341..39ae3adbc 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -757,7 +757,7 @@ Run § Pending takeovers first.
    Hold `verdict` as `VERIFY_VERDICT`, `failures` as `VERIFY_FAILURES`, `fields.Fixable` as `VERIFY_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`, `fields.Loosened` as `VERIFY_LOOSENED`.
 6. Tick satisfied tasks. Keep test-first gaps open:
    ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md"
+   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --green="docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md" --commit
    ```
 7. Route:
    - **If** `VERIFY_VERDICT` = PASS → list the plan's groups:
@@ -884,18 +884,17 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 5. Check that the attempt changed source files or the plan:
    ```bash
    cd "{WORKTREE_PATH}" || exit 2
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null
-   R=$?; [ "$R" -ne 1 ] && exit "$R"
-   "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+   R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code >/dev/null || R=$?
+   if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
    ```
    Exit 1 means neither changed.
    Route — first match wins:
+   - **If** exit >= 2 → **Failure Path**.
    - **If** exit 1 **or** `VERIFY_FIXED` = 0:
      - Set `PAUSE_STEP` = 9, `PAUSE_POINT` = `build.verify` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`, so the pause asks the loop question.
+     - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `verify`.
      - Go to **Decision Pause**.
-   - **If** exit 0 → re-run Step 8.
-   - **Else** → **Failure Path**.
+   - **Else** → re-run Step 8.
 
 ### 🔒 Gate 9 — Plan Gaps Remediate
 
@@ -933,7 +932,7 @@ This step checks the whole feature against the plan after the last group, and ag
    Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`, `fields.Tasks` as `VERIFIED_TASKS`.
 4. Tick each group's satisfied tasks, with one call per task group. Set `{GROUP}` to that group and `{VERIFIED_TASKS}` to the numbers `Tasks:` names for it:
    ```bash
-   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}"
+   "{BKIT}" tasks tick --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --group={GROUP} --tasks="{VERIFIED_TASKS}" --commit
    ```
 5. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
    ```bash
@@ -999,18 +998,17 @@ This step checks the whole feature against the plan after the last group, and ag
 12. Check that the attempt changed source files or the plan:
     ```bash
     cd "{WORKTREE_PATH}" || exit 2
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null
-    R=$?; [ "$R" -ne 1 ] && exit "$R"
-    "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null
+    R=0; "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code >/dev/null || R=$?
+    if [ "$R" -eq 1 ]; then "{BKIT}" branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$" >/dev/null; else (exit "$R"); fi
     ```
     Exit 1 means neither changed.
     Route — first match wins:
+    - **If** exit >= 2 → **Failure Path**.
     - **If** exit 1 **or** `HOLISTIC_FIXED` = 0:
       - Set `PAUSE_STEP` = 10, `PAUSE_POINT` = `build.holistic` and `PAUSE_QUESTION` = `VERIFY_GAPS`.
-      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`, so the pause asks the loop question.
+      - **If** `GATE_VERDICT` = FAIL → set `PAUSE_LOOP` = `holistic`.
       - Go to **Decision Pause**.
-    - **If** exit 0 → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
-    - **Else** → **Failure Path**.
+    - **Else** → Step 7, which runs a takeover group the fix added and goes straight to Step 10 when no group is open.
 
 ### 🔒 Gate 10 — Plan Verify Holistic
 
diff --git a/dist/commands/workflow/tasks.js b/dist/commands/workflow/tasks.js
index c1b3a63ec..9f5227f07 100644
--- a/dist/commands/workflow/tasks.js
+++ b/dist/commands/workflow/tasks.js
@@ -14,13 +14,15 @@
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { parseJson } from "../../shared/json.js";
-import { CommandError, EXIT, git, runGit } from "../lib.js";
+import { CommandError, EXIT, git, repoRoot, runGit } from "../lib.js";
 import { EXIT_DIFF_FAILED, fetchRemoteRef } from "./branches.js";
 import { acceptedTaskNumbers, decisionProblem, decisionFileHeader, pendingTakeoverGroup, pendingTakeoverGroups, } from "./open-decision.js";
 const DIFF_BASE = "origin/dev";
 import { codeSpan, derivedTestMatrix, NO_MARKERS_REASON, parsePlanBlocks, TAKEOVER_GROUP_TITLE, testTier, } from "./plan-blocks.js";
 import { positiveInt, readStatusRows, str } from "./status.js";
 import { writeStepRow } from "./steps.js";
+/** Exit code when `--commit` fails to stage or commit the ticked plan file. */
+const EXIT_TICK_COMMIT = 8;
 import { checkPlanText, doneTasks, redEntries, redKey, planCaps, sameTestName, TAKEOVER_STEP, } from "./tests.js";
 /** A task's heading line: the box and the number the tick addresses. */
 const TASK_BOX = /^(\s*)- \[([ xX])\] \*\*TASK (\d+):\*\*/;
@@ -489,14 +491,24 @@ export const tasksCommand = {
                     type: "string",
                     help: "a `bkit tests green` report: every task it gaps stays unticked (one of --tasks / --green / --decision)",
                 },
+                {
+                    name: "commit",
+                    type: "boolean",
+                    help: "commit the ticked plan file on its own when any task was ticked",
+                },
             ],
             output: {
                 plan: "the plan file ticked, as given",
                 group: "the group whose tasks were candidates; null for a holistic --decision without --group",
                 ticked: "[task numbers] ticked by this call; a task already ticked is not repeated",
+                commit: "commit SHA when --commit committed the plan file; null otherwise",
+            },
+            exitCodes: {
+                [EXIT_TICK_COMMIT]: "git add or git commit failed when --commit was passed",
             },
             run: (ctx) => {
                 const planArg = String(ctx.flags.plan);
+                const commit = ctx.flags.commit === true;
                 const group = positiveInt(ctx.flags.group, "group");
                 const tasksFlag = ctx.flags.tasks;
                 const greenArg = str(ctx.flags.green);
@@ -574,12 +586,31 @@ export const tasksCommand = {
                 }
                 if (ticked.length > 0)
                     fs.writeFileSync(plan.file, lines.join(eol));
+                let commitSha = null;
+                if (commit && ticked.length > 0) {
+                    const root = repoRoot(ctx.cwd) ?? ctx.cwd;
+                    const relPlan = path.relative(root, plan.file).split(path.sep).join("/");
+                    const addRes = runGit(root, ["add", "--", relPlan]);
+                    if (!addRes.ok) {
+                        throw new CommandError(EXIT_TICK_COMMIT, `git add failed for ${relPlan}: ${addRes.stderr || addRes.stdout}`);
+                    }
+                    const fidMatch = /^(.+)-plan\.md$/.exec(path.basename(plan.file));
+                    const scope = fidMatch ? fidMatch[1] : "tasks";
+                    const groupPart = group === undefined ? "" : ` group ${group}`;
+                    const message = `chore(${scope}): tick${groupPart} tasks ${ticked.join(", ")}`;
+                    const commitRes = runGit(root, ["commit", "--only", "-m", message, "--", relPlan]);
+                    if (!commitRes.ok) {
+                        throw new CommandError(EXIT_TICK_COMMIT, `git commit failed for ${relPlan}: ${commitRes.stderr || commitRes.stdout}`);
+                    }
+                    commitSha = git(root, ["rev-parse", "HEAD"]);
+                }
                 for (const n of ticked)
                     ctx.log(`ticked TASK ${n}`);
                 ctx.emit({
                     plan: planArg,
                     group: group ?? null,
                     ticked,
+                    commit: commitSha,
                 });
                 return EXIT.OK;
             },
