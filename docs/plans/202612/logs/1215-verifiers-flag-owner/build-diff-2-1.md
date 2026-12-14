diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-current.md b/.agents/plugins/bkit/agents/bkit-build-plan-current.md
index 32eab66da..9c9df2e9e 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-current.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-current.md
@@ -53,7 +53,7 @@ tools:
    - **If** the entry spans several lines → append it with a heredoc instead.
    - **If** any task `Broken` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. For each task block in the plan, record the paths, symbols and commands that its `CREATE`, `READ`, `UPDATE`, `DELETE` and `DONE WHEN` fields depend on. Together they are the task's in-scope set.
-6. Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against=origin/dev`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...origin/dev`, with that task's matched paths, needles and diff hunks.
+6. Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against={CURRENT_AGAINST}`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, with that task's matched paths, needles and diff hunks.
    - **If** no task is printed → no task is affected, which ends in `Verdict` = `PASS`. Read no diff.
    - **Else** → continue with the printed tasks only.
 7. For each matched task, read the diff hunks that `currency` printed. Read no path outside that task's matched set.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-verify.md b/.agents/plugins/bkit/agents/bkit-build-plan-verify.md
index 008bf9b34..ef6734c6f 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-verify.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-verify.md
@@ -62,16 +62,16 @@ tools:
    - For each gap, append the entry at EOF with Bash `echo {log entry} >> {output}`.
      - **If** the entry spans several lines → append it with a heredoc instead.
    - Each `{log entry}` is the gap's report `logLine`, with your decided `Fixable: true` or `Fixable: false` in place of the engine's `Fixable: null`.
-   - Each entry ends `— Fixable: true` or `— Fixable: false`, because the gap remediation reads that ending.
+   - Each entry ends `— Fixable: true` or `— Fixable: false`.
    - **If** any gap is `Fixable: false` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. Determine `Mode` from input Context (`Group` or `Holistic`).
 6. **If** `Mode` = `Group`:
    - The supplied briefs' task blocks are the work.
-   - Judge them against the supplied group diff (the changes since the group started), not the whole branch.
+   - Judge them against the supplied group diff, not the whole branch.
    - **If** a brief has a `Deviations` section → judge the tasks it names as the owner's instructions there direct.
    - Check that every task field and gate maps to real changes in the codebase.
    - Find missing components, skipped steps and unimplemented edge cases.
-   - A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group there is no group gate, so the holistic gate and the build's final test run cover a failing test.
+   - A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group, the holistic gate and the final test run cover it.
 7. **If** `Mode` = `Holistic`:
    - Run the same task and gate check across every group of the plan.
    - Check the integration between groups:
@@ -80,27 +80,29 @@ tools:
      - Shared state is consistent.
      - Cross-domain boundaries are respected.
    - Log each integration gap as one gap: append `INTEGRATION: {what does not work together, naming the groups or tasks} — Fixable: true|false` with Bash `echo >>`, and describe it under `Integration Gaps`.
-     - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`, because the holistic fix round closes it.
+     - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`.
      - **If** a supplied decision record accepts the gap → no gap. Name the record in `Notes`.
+     - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`.
 8. **If** a test-first audit report is supplied (its header has `Enforced`, `Verdict` and `Gaps`) → decide each of its gaps. A gap's `fixable` stands unless it is `null`. Decide each `null` one from the diff it names:
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
      - **Else** → `Fixable: true`.
-   - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is never a gap by itself: judge the rewritten test as you judge a new planned test of its task, against that task's `DONE WHEN` and its `Derived Test Matrix` row, and list it in `Notes`.
-   - `Unproven` section → list each test in `Notes`. No gap: the engine could not prove that test red before its code existed, and the owner answers it once, at the end of the build.
+   - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is no gap by itself: judge it as a new planned test of its task (its `DONE WHEN` and `Derived Test Matrix` row), and list it in `Notes`.
+   - `Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
    - `Updated tests` section → each test is an existing test the tests step changed. Its entry carries the engine's line diff of the test's own lines since `base`, and says whether the change is additive (no line removed). Read that diff, and the supplied group diff when the entry says the lines could not be read:
      - **If** the update only adds expectations → no gap. An additive change is one unless an added line disables or overrides an earlier expectation (a skip, an early return, a reassignment).
      - **Else** → the update removes or loosens an expectation. The tests step restores it and keeps the additions, because no code step may rewrite a planned test:
        - **If** a supplied earlier verify report of the group already logged `test-loosened` for that test → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: false``, because the tests step loosened it again, so the owner decides.
        - **Else** → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: true``, and name the test on the header's `Loosened` line, which sends it back to the tests step.
    - `Enforced: false` → record the reason in `Notes`. No gap.
-   - `Already landed` section → list each test, and the reason the tests step gave for its pass, in `Notes`. No gap.
+   - `Already landed` section → list each test and the tests step's reason in `Notes`. No gap.
    - A gap you leave `Fixable: false` is a `FAIL`.
-9. For each task, check that the codebase satisfies its `DONE WHEN` (a file exists, a signature matches, a test passes, a behaviour shows) and that the task has no test-first audit gap:
+9. For each task, check that the codebase satisfies its `DONE WHEN` and that the task has no test-first audit gap:
    - `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
    - A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
    - **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note, because an assumed accept is taken without the owner.
-   - **If** the task is satisfied → name its number on the header's `Tasks` line. The workflow ticks the plan.
+   - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`. **If** it is on the diff's `not shown whole` list → run `git diff` over the header's range first. A lowered ceiling is no gap. A raise with no `reason` change, and a task needing a raise with the file unchanged, keep their gap status.
+   - **If** the task is satisfied → name its number on the header's `Tasks` line.
    - **If** the task is not satisfied, or its work is missing:
      - Leave it off that line, and append its log entry.
      - **If** the gap is `Fixable: false` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
@@ -109,7 +111,7 @@ tools:
     - Set `Fixable`:
       - **If** any of those gaps is `Fixable: true` → `true`.
       - **Else** → `false`.
-    - Set `Loosened` = the tests you logged `test-loosened` at `Fixable: true`, each as `` `{file}` `{name}` ``, comma-separated; `none` when there are none.
+    - Set `Loosened` = the tests logged `test-loosened` at `Fixable: true`, formatted as the header line shows.
     - Set `Verdict` from the `Fixable` values you decided, never from the report's `null`. First match wins:
       - **If** any unresolved gap is `Fixable: false` → `FAIL`.
       - **If** any unresolved gap is `Fixable: true` → `CONCERNS`.
diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index ecbbc1283..5b0e8d390 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -553,13 +553,13 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 
 ## 🧠 Step 5 — Plan Current
 
-1. Resolve the plan's base commit and collect the code landed since it:
+1. Resolve the plan's base and the code landed since:
    ```bash
-   "{BKIT}" branches anchor-read --file=docs/plans/{YYYYMM}/{FID}-plan.md --field=baseSha --against=origin/dev
+   "{BKIT}" branches anchor-read --file=docs/plans/{YYYYMM}/{FID}-plan.md --field=baseSha --against-dev-base
    ```
    Route:
    - **If** exit 12 → sub-step 2.
-   - **If** exit 0 → hold `value` as `BASE_SHA` → sub-step 3.
+   - **If** exit 0 → hold `value` as `BASE_SHA`, `against` as `CURRENT_AGAINST` → sub-step 3.
    - **Else** → **Failure Path**.
 2. The plan has no anchor. Finish the step with no agent and no artifact, and let its comment name the skip:
    ```bash
@@ -567,7 +567,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```
    Every outcome → Step 6.
 3. **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-build-plan-current.md` using `invoke_subagent` tool (`TypeName: "self"`, `Workspace: "inherit"`):
-   Context: You are a subagent in the Build phase. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls). The plan was written against base commit `{BASE_SHA}`; judge it against `origin/dev`.
+   Context: You are a subagent in the Build phase. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls). The plan was written against base commit `{BASE_SHA}`; judge it against `{CURRENT_AGAINST}`.
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md`.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md`.
 4. Finish:
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 4b4e1a68a..fa9b4e455 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -554,13 +554,13 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 
 ## 🧠 Step 5 — Plan Current
 
-1. Resolve the plan's base commit and collect the code landed since it:
+1. Resolve the plan's base and the code landed since:
    ```bash
-   "{BKIT}" branches anchor-read --file=docs/plans/{YYYYMM}/{FID}-plan.md --field=baseSha --against=origin/dev
+   "{BKIT}" branches anchor-read --file=docs/plans/{YYYYMM}/{FID}-plan.md --field=baseSha --against-dev-base
    ```
    Route:
    - **If** exit 12 → sub-step 2.
-   - **If** exit 0 → hold `value` as `BASE_SHA` → sub-step 3.
+   - **If** exit 0 → hold `value` as `BASE_SHA`, `against` as `CURRENT_AGAINST` → sub-step 3.
    - **Else** → **Failure Path**.
 2. The plan has no anchor. Finish the step with no agent and no artifact, and let its comment name the skip:
    ```bash
@@ -568,7 +568,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```
    Every outcome → Step 6.
 3. **Subagent:** Invoke `@bkit-build-plan-current` using `spawn_agent` tool (`fork_turns: "none"`):
-   Context: You are a subagent in the Build phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. The plan was written against base commit `{BASE_SHA}`; judge it against `origin/dev`.
+   Context: You are a subagent in the Build phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. The plan was written against base commit `{BASE_SHA}`; judge it against `{CURRENT_AGAINST}`.
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md`.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md`.
 4. Finish:
diff --git a/.bkit/cli.md b/.bkit/cli.md
index ab7040b83..78f0db80a 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -96,7 +96,7 @@ Sync, push, land and rebase branches; stamp and read a doc's base-commit anchor.
 | `sync-dev` | workflow | — | After a merge, fast-forward local dev to origin/dev without checking it out or pushing; frozen install when the main checkout is on dev and moved. |
 | `land` | workflow | **`--workflow`** **`--fid`** `--month` `--token` `--issue` `--branch` `--pr` `--merged-sha` | Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock. |
 | `anchor-stamp` | workflow | **`--file`** **`--base-sha`** `--base-ref` `--design` | Put a <!-- bkit:anchor --> block recording the base commit and bkit release on top of a design/plan doc or audit report (idempotent). |
-| `anchor-read` | by hand | **`--file`** `--field` `--against` | Read a doc's anchor fields; with --against, decide whether anything landed since its baseSha. |
+| `anchor-read` | by hand | **`--file`** `--field` `--against` `--against-dev-base` | Read a doc's anchor fields; with --against, decide whether anything landed since its baseSha. |
 
 ### `challenge`
 
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 81ac68f83..1cb0b9540 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -96,7 +96,7 @@ Sync, push, land and rebase branches; stamp and read a doc's base-commit anchor.
 | `sync-dev` | workflow | — | After a merge, fast-forward local dev to origin/dev without checking it out or pushing; frozen install when the main checkout is on dev and moved. |
 | `land` | workflow | **`--workflow`** **`--fid`** `--month` `--token` `--issue` `--branch` `--pr` `--merged-sha` | Design / plan close: squash the branch onto origin/dev in a throwaway worktree and push it as dev (retrying with backoff when dev moved), else the PR squash-merge; then audit it, fast-forward local dev on a laptop and release the lock. |
 | `anchor-stamp` | workflow | **`--file`** **`--base-sha`** `--base-ref` `--design` | Put a <!-- bkit:anchor --> block recording the base commit and bkit release on top of a design/plan doc or audit report (idempotent). |
-| `anchor-read` | by hand | **`--file`** `--field` `--against` | Read a doc's anchor fields; with --against, decide whether anything landed since its baseSha. |
+| `anchor-read` | by hand | **`--file`** `--field` `--against` `--against-dev-base` | Read a doc's anchor fields; with --against, decide whether anything landed since its baseSha. |
 
 ### `challenge`
 
diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index a01f4b8d1..65ac8a4ca 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -364,7 +364,7 @@ The task executor and gap remediator pass a supplied helper identity to the gene

<!-- prettier-ignore -->
 | Agent | Scope |
 | --- | --- |
 | `bkit-build-plan-convert` | Write the plan's `Agent Execution Runbook` as groups of task blocks when `bkit tests plan-check` finds none, from whatever input arrives in `build-input-{RUN}.md` (session prompt, issue text, plan as it arrived) and the plan file. Keeps every section outside the runbook; with no plan file it creates `Context`, `Narrative`, `Success Criteria` and `Out of Scope`, the last three copied word for word from the inputs when they carry them. Keeps every end state and test the inputs name, tightened and never weakened. Same scope: adds no work the issue or plan does not ask for, drops none. Group and task caps: the `bkit.workflows.tasks` values the workflow passes in Context. The plan's `Derived Test Matrix` keeps a `Task` column beside `Test description`, `Type` and `Target file`, each cell naming the one runbook task that lands that row's test. Names only files it opened; a symbol it did not find → the file alone. A `NEW` `Reuse Inventory` row per `CREATE` file. Never writes `TEST EXCEPTION` of its own and never authors a `bkit:anchor` block; copies each `TEST EXCEPTION` an input writes word for word (a request the owner confirms at the build's Decision Pause). Where the plan and the issue disagree, the plan wins. Runs the check command the orchestrator supplies, at most 3 times. No verdict header. |
-| `bkit-build-plan-current` | Judge whether changes landed on `origin/dev` since the plan's `bkit:anchor` `baseSha` leave its tasks executable. Runs `bkit tasks currency --plan= --base={BASE_SHA} --against=origin/dev` — the engine records each task's in-scope paths and symbols in the plan block and prints only the tasks whose path or symbol moved in `{BASE_SHA}...origin/dev`, each with its matched paths, needles and diff hunks — and reads those hunks only, no whole-range diff, no path outside a matched set. Same output shape as `bkit-build-challenge-*`: header count + one append-only findings section. `Executable` tasks are not findings and are not logged; `Reword` / `Broken` are, and `Affected` = their count. PASS = no affected task; CONCERNS = any `Reword`; FAIL = any `Broken`. All three are advisory — build proceeds on every verdict and `@bkit-build-plan-tasks` reads the findings as its currency input. Judges the plan against the codebase — the design doc is not an input and a superseded design is not a finding. Commit distance and elapsed time never carry the verdict. Does not revise the plan: remediation is a `/bkit-plan` re-run, never `bkit-plan-update` from build. |
+| `bkit-build-plan-current` | Judge whether changes landed since the plan's `bkit:anchor` `baseSha` on the `dev` the branch is based on (`CURRENT_AGAINST`, from build Step 5's `anchor-read --against-dev-base`) leave its tasks executable. Runs `bkit tasks currency --plan= --base={BASE_SHA} --against={CURRENT_AGAINST}` — the engine records each task's in-scope paths and symbols in the plan block and prints only the tasks whose path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, each with its matched paths, needles and diff hunks — and reads those hunks only, no whole-range diff, no path outside a matched set. Same output shape as `bkit-build-challenge-*`: header count + one append-only findings section. `Executable` tasks are not findings and are not logged; `Reword` / `Broken` are, and `Affected` = their count. PASS = no affected task; CONCERNS = any `Reword`; FAIL = any `Broken`. All three are advisory — build proceeds on every verdict and `@bkit-build-plan-tasks` reads the findings as its currency input. Judges the plan against the codebase — the design doc is not an input and a superseded design is not a finding. Commit distance and elapsed time never carry the verdict. Does not revise the plan: remediation is a `/bkit-plan` re-run, never `bkit-plan-update` from build. |
 | `bkit-build-install-skills` | Identify and install relevant skills via `npx skills find`/`add`: quality-hurdle the source (official publisher, or 1000+ installs / 100+ stars), install one named skill per gap, report provenance. |
 | `bkit-build-plan-tests` | Write one task group's planned tests — every `TEST FIRST` test of the task blocks in the brief `bkit context brief --group --tests-only --file` writes, which leaves out the tests the group's red rows already proved. Each test fails on the behaviour its `fails on` text names, is lint-clean, and never names a test the task's `TEST EXCEPTION` names; no stub and no source code (`steps finish --step=build-plan-tests --plan` refuses a diff touching any other file, exit 15). Flat log `build-plan-tests-{GROUP}-log.md`: ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists; `bkit tests red` records the test `passed-accepted`), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tests left; the workflow re-runs the tests half once with a fresh brief. Re-invoked with a red report → rewrites only the tests it lists as `vacuous`, `missing`, `no-report` or `lint`. Never runs `bkit tests red` itself; the orchestrator runs it once per group after the step. |
 | `bkit-build-plan-tasks` | Execute one task group — the task blocks in the brief `bkit context brief --next` writes; earlier tasks in the brief are context only; the brief's `Deviations` section, when present, is the owner's run instruction, applied to the tasks it names. An existing log is kept and its `Verdict` reset to `PENDING`. Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tasks neither `DONE` nor `BLOCKED` → stop after the current task's log line; the workflow re-runs the group once with a fresh brief, not as a failed attempt. The group's `TEST FIRST` tests are already on disk, written by `bkit-build-plan-tests` and recorded red by the engine before this step: makes them pass and never edits, renames, moves or deletes a planned test or a `TEST EXCEPTION` field (`steps finish` refuses the step when a planned test case differs from its baseline, exit 11); the engine assigns a refused rewrite to a takeover task, whether its owner is done or open; a test recorded `passed-accepted` → `DONE — TASK {N}: already landed` when `DONE WHEN` already holds with no task code written; never undoes code to force a red (`.bkit/workflows.md` § Test-first). Honours the brief's `Reuse Inventory` rows and `Architecture` entries at the only point the decision can still be quietly discarded — `EXTEND` row modifies named artifact, never a parallel file; rows or entries the brief left out (8 KB work cap) → reads the plan section it names; reusable artifact found mid-build folds in, never forks; reads each task's `DONE WHEN` field as the completion criterion to satisfy; modify source; write stub artifact first then incremental `Task Log` entries — one `DONE — TASK {N}:` or `BLOCKED — TASK {N}:` line per task at line start, which the next brief reads to skip finished tasks. Reads `build-plan-current.md` when present: findings are fact, plan is intent — `Reword` tasks build at the paths the report names as current, `Broken` tasks whose work already landed log `DONE — TASK {N}: already landed`, the rest build the intent against current code. Never edits the plan file; tasks absent from the findings follow plan wording verbatim. Does not tick plan checkboxes (verify owns that). Does not write `docs/deferrals.jsonl` — a blocked task is a `BLOCKED` log line for verify to catch, not a deferral. |
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index a30f3e9ec..53158e710 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -990,7 +990,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 2 — Worktree Setup | — | `bkit worktrees setup` (create / resume / adopt; dependencies installed). No path moves — plan stays at canonical bucket from design close. `bkit workflows input` writes `build-input-{RUN}.md`: session prompt, issue text and the plan as it arrived — the whole plan again, so only `@bkit-build-plan-convert` reads it; it stays as the record of what the run was given. Every other build agent reads the plan or its group's brief, and run instructions in the session prompt (a redo, a resume, a constraint) reach the brief's `Deviations` section through `--note-file` (Step 7). |
 | 3 — Branch Sync | — | `bkit branches sync --merge-docs`: fetch `origin/dev`; when commits touching `docs/` or a ledger path (`LEDGERS`, `.bkit/core/engine/commands/workflow/branches.ts`) are behind, merge it — ledger conflicts union, other `docs/` conflicts take `dev`, a conflict outside `docs/` aborts the merge (exit 11 → Failure Path). A declared `bkit:generate` script then runs on a clean tree and its output is committed as `chore({FID}): regenerate after merging dev`; a failing script → exit 25 → Failure Path. |
 | 4 — Plan Convert | `@bkit-build-plan-convert`, run only when the plan is missing, has no task markers or is older than an issue comment | `bkit tests plan-check --existence=report` on `{FID}-plan.md` → `build-plan-check.md`. No plan (exit 2), a plan with no task markers (exit 1, problem `markers`) or with a `packing` / `matrix` / `supersession` problem, or a valid plan with issue comments posted after its last commit (`newerThanPlan` > 0 from Step 2's `workflows input`) → `@bkit-build-plan-convert` writes the plan in task-block form from `build-input-{RUN}.md` and the plan file, keeping any existing plan's other sections; where they disagree the newer text wins, so later comments change the plan before any code; convert copies each `TEST EXCEPTION` an input writes word for word and never writes its own; row `build-plan-convert`, then the check re-runs. Still failing → convert once more with the printed problems, then Failure Path. Any other problem (caps, a stray `TEST FIRST` line) → Failure Path before any code, naming each problem. A valid plan with no newer comments writes a no-agent skip row (`build-plan-convert`, `--attempt=1`, comment `Status=skipped (plan already in task-block form)`) and goes to Step 5. `bkit install` / `check` / `upgrade` list each `{FID}-plan.md` with no task markers whose FID has not shipped as advisory `plan-task-markers-missing`; nothing to do by hand, this step converts it. |
-| 5 — Plan Current | `@bkit-build-plan-current` (skipped when the mechanical trigger clears) | Orchestrator trigger `bkit branches anchor-read --field=baseSha --against=origin/dev` reads the plan's `bkit:anchor` (§ Anchor Block) and exits 12 — skipping the judgement, no agent, no artifact, its own comment naming the skip — on any of: no plan, no anchor, `baseSha` unreachable in this clone, nothing landed on `origin/dev` since it. Else it prints `value` (= `BASE_SHA`) and the agent derives its own changed-path list from it, intersects that against the paths the plan's tasks depend on, and reads per-path diffs for the intersection only. `Executable` tasks are not findings; `Reword` / `Broken` are. Judges the plan against the codebase — the design doc is not an input, and `designPath` / `designBaseSha` have no consumer here. The step's `verdict` is advisory on every value — PASS / CONCERNS / FAIL all → Step 6; CONCERNS / FAIL are recorded, comment-posted with `Affected`, and echoed as a console advisory, never blocking. Findings carry into Step 7 as a Read for `@bkit-build-plan-tasks`; build never revises the plan, a re-run of `/bkit-plan` does. |
+| 5 — Plan Current | `@bkit-build-plan-current` (skipped when the mechanical trigger clears) | Orchestrator trigger `bkit branches anchor-read --field=baseSha --against-dev-base` reads the plan's `bkit:anchor` (§ Anchor Block) and exits 12 — skipping the judgement, no agent, no artifact, its own comment naming the skip — on any of: no plan, no anchor, `baseSha` unreachable in this clone, nothing landed since it on the `dev` the branch is based on (local `dev` while it is a fast-forward of `origin/dev`, so landings not yet pushed count; else `origin/dev`). Else it prints `value` (= `BASE_SHA`) and `against` (the ref it compared with), and the agent derives its own changed-path list from it, intersects that against the paths the plan's tasks depend on, and reads per-path diffs for the intersection only. `Executable` tasks are not findings; `Reword` / `Broken` are. Judges the plan against the codebase — the design doc is not an input, and `designPath` / `designBaseSha` have no consumer here. The step's `verdict` is advisory on every value — PASS / CONCERNS / FAIL all → Step 6; CONCERNS / FAIL are recorded, comment-posted with `Affected`, and echoed as a console advisory, never blocking. Findings carry into Step 7 as a Read for `@bkit-build-plan-tasks`; build never revises the plan, a re-run of `/bkit-plan` does. |
 | 6 — Install Skills | `@bkit-build-install-skills` (skip if input contains `[skills=false]`) | If new skills installed → commit `chore({FID}): install-skills`. |
 | 7 — Plan Execute | `@bkit-build-plan-tests`, then `@bkit-build-plan-tasks` | `bkit context brief --next` writes `build-brief-{GROUP}-{n}.md` — the group's open task blocks, the earlier tasks they depend on as context, and the plan's `Reuse Inventory` rows and `Architecture & Component Changes` entries naming the open tasks' `CREATE` / `UPDATE` / `DELETE` files (rows and entries past the 8 KB work cap are left out and counted; execute then reads the plan section) — and prints `group` (null → Step 10), `workBytes` and `workCap`. When the session prompt carries run instructions beyond naming the issue, the orchestrator writes them once to `{SESSION_DIR}/brief-note.md` and passes `--note-file`, so each brief ends with a `Deviations` section the agents apply to the tasks it names. A `build-group-start` row records the commit the group starts from, once per group. The orchestrator passes paths only; each agent reads its brief, not the plan and not `build-input-{RUN}.md`. Tests half (§ Test-first): `bkit context brief --group --tests-only --file` writes `build-brief-tests-{GROUP}-{n}.md`, the open task blocks with a planned test left, the `Derived Test Matrix` rows naming their test files, no `Reuse Inventory` or `Architecture` entries; `tests` = 0 → nothing written, the tests half is skipped. `@bkit-build-plan-tests` writes the group's planned tests and nothing else (`steps finish --step=build-plan-tests --plan` refuses a diff touching a file no `TEST FIRST` line of the group names: exit 15, `source`, one re-ask), log `build-plan-tests-{GROUP}-log.md` (`WROTE` / `PASSES` / `BLOCKED` / `SOURCE` lines). Then the orchestrator runs `bkit tests red --group` once for the group: exit 0 or 3 → code half; exit 1 → the tests agent is re-invoked once with the red report, the second red's gaps stand and reach `tests green` as `unproven`, answered once at Step 15. Code half: `@bkit-build-plan-tasks`, per group `build-plan-tasks-{GROUP}-log.md`, attempt-numbered rows (`--attempt-of=build-plan-tasks:next`), one log appended across attempts. Writes stub-first then incremental `DONE — TASK {N}` / `BLOCKED — TASK {N}` log entries via `Bash echo >>`; writes source and never a planned test case (`steps finish` exit 11, `tests` naming each recorded planned test whose own lines changed since its baseline and `contradicts` naming its takeover task, one re-ask; other tests in the same file are free). Does not modify the plan — ticking is verify's job (per-task `Edit`-tick phase after impl is done is a known timeout vector; verify absorbs recovery). `bkit tasks open --plan= --group= --log=` names each task with an unticked box and neither a `DONE` nor a `BLOCKED` line (a ticked task counts as done) and prints `handover`; verdict `HANDOVER` (turn cap near) or `handover` = true (such a task is left — the agent hit its turn cap) → Step 7 re-runs once for that group as a handover, not a failed attempt, its briefs leaving out the `DONE` tasks and the tests already proved red; the tracker comment shows `HANDOVER`; after that the verify→remediate loop (Step 8 → Step 9, bounded by `build.verify.maxAttempts`) absorbs the recovery. Else → Step 8. |
 | 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `bkit tasks tick --plan= --group= --tasks="<numbers>" --green=<tests-green artifact>` writes the `[x]` — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report --no-packing` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question, recommendation taken when `ask` is false or headless). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
@@ -1009,7 +1009,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 
 One mechanism for every build question: verify gaps logged `Fixable: false`, a no-progress Step 9 attempt, challenge tasks no agent can fix (`**Fixable:** false`) or more findings than one merge takes, a failed test round after a round that made no progress, a used-up verify or tests limit, and the planned tests still unproven at Step 15. A used-up limit asks (a recommended Stop hands over resumably when `ask` is false or headless), and a go-on answer grants that loop one more allowance (§ Ask points). Every item applies `Decide or ask`: its `Recommended:` line reads `Recommended: A) {option} — step {n}: {why}` (`step 6 (goal: {goal}): {why}` when a goal decided; `Recommended: none — no step decides: {why}` for a hard blocker). `bkit decisions counts` refuses a new pause file whose recommendation names no step 1 to 6 (exit 6, nothing written) and writes `provenance: 1` on its `decision-counts` row; `decisions check` applies the same rule to a pause with that row, and a pause registered without it is read as written. `apply` copies each item's `step` and `goal` into its `decision-answer` row, and `bkit decisions record` takes `--step={n}` and, at step 6, `--goal={goal}`; `record --from-grill` reads each assumed grill line as `- Q{n} {title}: {answer} — step {n}: {why}` and keeps that why as the row's `reason` (the earlier line without a step keeps the engine's fixed reason).
 
-- **Base check:** at a pause after a red group gate (Step 8) or a red final run (Step 12), `bkit tests base --log= --out=` re-runs the failing tests on the base commit (a passing push-event CI run at that exact sha settles `none`; the last CI run on `dev` never settles anything) and prints a verdict `all|some|none|unknown` (`unknown` names its reason; `some` with unchecked cases names them too). `decisions counts --base-check=` words the engine's loop question from it: `all` recommends `Stop` and tells the owner to fix `dev` first (adopt mode: also merge `dev` into the branch before resuming), `Try again` stays offered in every case. The header carries `Gate: FAIL`, and the round counts include the gate's failing tests, so a red gate never shows `0 → 0`. Gate and suite failures are never items.
+- **Base check:** at a pause after a red group gate (Step 8) or a red final run (Step 12), `bkit tests base --log= --out=` re-runs the failing tests on the base commit (a passing push-event CI run at that exact sha settles `none`; the last CI run on `dev` never settles anything) and prints a verdict `all|some|none|unknown` (`unknown` names its reason; `some` with unchecked cases names them too). `decisions counts --base-check=` words the engine's loop question from it: `all` recommends `Stop` and tells the owner to fix `dev` first (adopt mode: also merge `dev` into the branch before resuming); `some` at a used-up limit recommends `Decide` (`Stop` with no items), because the failures red on base keep any further round from a green gate; `Try again` stays offered in every case. The header carries `Gate: FAIL`, and the round counts include the gate's failing tests, so a red gate never shows `0 → 0`. Gate and suite failures are never items.
 - **Resume into a red-gate pause:** `openDecision.gate` = `FAIL`, `openDecision` `status` = `OPEN` and the loop question is the pause's only undecided question → the resume skips the question and re-runs the gate first (`decisions route --rerun`, which grants no allowance); any other `Gate: FAIL` pause (a `DECIDED` / `ASSUMED` file, which keeps the owner's route, a file with no loop question, or undecided item questions) resumes at **Decision Pause** step 3. Green → the build continues without asking; still red → the pause is asked again with fresh numbers. `questions` = 0 when the pause has no readable question. A readable pause from a run started before `decisionLayout` can have questions with `counted` = false and resumes normally. An ordinary pause takes both `rerunFrom` and the owner's `show` lines from its latest valid `decisions counts`, including after a repair retry. A resumed pause that needs repair or has a valid counts row and needs an answer takes both from its successful `decisions check`. Each pause replaces both values, including an empty display or a null route. A readable uncounted legacy pause shows its in-file questions. On resume, only a pause that needs repair and has no counts row runs `decisions counts`. A checked file that holds items against a `Stop` loop question, or no item against a `Decide` one, therefore makes check exit 6 after the one fix, and the run ends in the **Failure Path**. That state arises only when the run stops inside **Decision Pause** step 2 between `decisions counts` and its re-run (step 2 itself recovers, since it re-runs both commands), for example after an en-dash `**Q2 – …:**` item that counts did not see and the rewrite writes correctly, or when the file is edited by hand after the check. A counted pause is never skipped as unwritten, so no resume rebuilds the row. After the Failure Path the next `/bkit-build` starts a new run, which never reads this run's pause file. Within the same run, moving the pause file away makes the resume follow the step rows, and the step that raised the pause writes it again under the same number, with a new `decision-counts` row that wins. Re-running `decisions counts` by hand needs the pause's own count flags: the last row wins, so a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`). An uncounted `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause with no readable questions first gets a bare `decisions counts`, since it takes no count flag. For other uncounted pauses without readable questions, `openDecision` skips the file and the build summary omits it: the step rows route the resume as if the file was never written, to the gate's step (Step 8, 10 or 12) or, after a fix step, to the step that fix step resumes at (Step 7 after a holistic fix, Step 8 after a plan-gaps fix). A pause the resume reaches again rebuilds the counts and base check and writes the file under the same number, since that number counts `build-decision` rows and the pause wrote none.
 - **Resume after the answers:** a run stopped after step 6 wrote the answers (`Status: DECIDED` or `ASSUMED`) but before `steps finish --step=build-decision` has a decision file no `build-decision` row names; `openDecision` returns it, so the resume goes back to step 3 and step 5 reuses the task each `fixTask` names. An item `bkit decisions answers` already lists as answered writes nothing again: no second `docs/decisions.jsonl` row, no second title suffix, no second `TEST EXCEPTION`. A decided file a `build-decision` row names is not reopened, and `decisions counts` is unchanged.
 - **Record:** the orchestrator writes `build-decision-{RUN}-{K}.md` with the file tool, and `bkit decisions check` refuses a file without lettered options with effects, a Recommended and a Default if unanswered line per question, or a file no `decision-counts` row names, or one numbered from `Q2` whose row holds no loop question, or one whose row's loop question was built for a different question count (exit 6, the `problem` printed); `decisions apply` (`--by=headless`, `owner` or `rerun`) writes no row for a file `decisions check` refuses and exits 6 (owner and rerun pass an old file). `bkit decisions counts` runs for every pause and records the engine's numbers as a `decision-counts` row (a bare row when no count applies). Only an old file keeps its own answer lines: a `Status` header, no `decision-counts` row, in a run whose `workflow-started` row has no `decisionLayout` field (started before this engine). Any other file's `Status:` and `Decision:` lines are never answers, and no answer row settles it while `decisions check` refuses it, nor one written before its first `decision-counts` row. Every answer is a `decision-answer` row in `status.jsonl`, never a line in the orchestrator's file; a pause is open while the `Status` the rows give is `OPEN`. The file holds the header (`Question` (`VERIFY_GAPS|CHALLENGE|TESTS_LOOP|CHANGED_TESTS|UNPROVEN`), `From` (`verify` / `holistic` / `challenge` / `tests` / `summary`), `Pause step`, `Group` (verify), `Verify attempt` or `Test attempt`, `Plan`), then one item per question in the question layout (§ Ask points). A loop pause's `{workflow} {point}: attempt {n} of {max}` line (`{n}` the rounds run, never above `{max}`: an `--attempt` above `--max` is the round the limit refused), `## Progress` block and loop question `Q1` (`--loop`) are never in the file: they are the counts row's `loop` and the `show` lines `decisions counts` prints; a `VERIFY_GAPS` item, verify or holistic, is titled `Task {N}` when its gap names a task, so the `tasks tick --decision` tick finds it; an item answered `Fix now` also gets a `fixTask` on its `decision-answer` row, naming the task that carries its fix, which the summary checks. Status ends `DECIDED`, or `ASSUMED` while an assumed accept is in it. The owner's own words go in `Owner:` lines at the end of the file.
@@ -1847,7 +1847,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
 | --- | --- | --- |
 | Write (Step 7, per group) | `@bkit-build-plan-tests` from `build-brief-tests-{GROUP}-{n}.md`, log `build-plan-tests-{GROUP}-log.md` | Writes every planned test of the group's open tasks that no red row has proved yet, each failing on the behaviour its `fails on` text names, lint-clean; no stub and no source code. Log lines ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). `steps finish --step=build-plan-tests --plan` reads the group's `TEST FIRST` files from the plan and refuses a diff touching any other tracked file, or adding a file a plan `CREATE` line names: exit 15, `source` names them, nothing committed; the orchestrator re-asks once (undo the edits), then Failure Path. |
 | Red (Step 7, per group) | orchestrator runs `bkit tests red --group`, log `build-tests-red-{GROUP}-{n}.md` | Per planned test file of the group's open tasks: `bkit:lint:file` (when declared) passes on it, then `bkit:test:file` runs it once and its JUnit report is read. Per planned test: `red` (ran and failed), `red-not-loaded` (no case carries the planned name, and the report holds no case or only non-passing cases whose name contains the file's stem — an import of unwritten code; counts as red), `passed-accepted` (passed, and the writer's log has a `PASSES` line for it; already landed), `updated` (passed, no `PASSES` line, and the test already existed at the group's start commit with different lines: an existing test the tests step changed; `base` = that commit; counts as proven, and verify judges its diff), `vacuous` (passed, no `PASSES` line, not an update), `missing` (absent from a loaded report, or the file does not exist), `no-report` (no report written), `lint` (the file failed lint; not run). Writes one `build-tests-red` row (`attempt`, `enforced`, `tests` = `{task, test, testName, state, blob, block, reason?, base?}`, `blob` the file's git blob written into the object store with `hash-object -w`, `block` the sha-1 of the test's own lines (null when no line names it), `--commit=none`). Exit 0 every test red; 1 a gap; 3 `bkit:test:file` undeclared (blobs recorded, nothing ran, not enforced); 4 a script could not run. A test an earlier row of the group proved (`red`, `red-not-loaded`, `passed-accepted`, `updated`) with its own lines unchanged is not run again (`skipped`), so a handover, a retry or a task added to the group runs only what is left; a row holds the tests it ran, and readers merge the group's rows per test, later rows winning, except that a proven entry stands against a later unproven result for the same lines. Ticked tasks are skipped. Exit 1 → the orchestrator re-invokes the tests agent once with the red report (rewrite only the `vacuous` / `missing` / `no-report` / `lint` tests), runs red again, and then moves on whatever the result: the gaps reach `tests green` as `unproven`. |
-| Green (Step 8, before verify) | orchestrator runs `bkit tests green` | per planned test: a red entry of the group's rows in a proven state whose lines still match its baseline (else listed `unproven`, never a gap, its detail naming the recorded state, unapproved baseline change or missing row; a planned test of another group whose lines changed is listed `unproven` too); `passed-accepted` → `Already landed`, no gap; `updated` → `Updated tests` with the line diff of the test's own lines since `base` and whether it is additive (no line removed), no gap; the named test passes now (else `not-green`). Applies honoured `TEST EXCEPTION` fields; a task whose only test field is a `TEST EXCEPTION` not honoured → `exception-refused`. Per `DELETE` line: the file still exists, or its name (a dotted config key's full path, a `§ heading` as a heading line) is still found in the tree (`git grep`, untracked files included, the plan folder skipped) → `delete-still-referenced`; a `DELETE` + `CREATE` of the same thing is a move, not checked; a file-only `DELETE` + a `CREATE` of the same file name: the new file and paths to it are no reference; a failed grep → the gap says `references not checked`. `--group=N` audits that group's tasks only; a group that is missing or has no tasks → exit 2. Writes `build-tests-green-N-{VERIFY_ATTEMPT}.md` (`Enforced` / `Gaps` / `Unproven` header, `Test exceptions`, `Already landed`, `Updated tests` and `Unproven` sections); prints `enforced`, `plan`, `verdict`, `gaps`, `alreadyLanded`, `unproven`, `updated`, `takenOver` and `log`. A persisted `changedTests` record is never approved; only an honoured `TEST EXCEPTION` field allows a changed test. |
+| Green (Step 8, before verify) | orchestrator runs `bkit tests green` | per planned test: a red entry of the group's rows in a proven state whose lines still match its baseline (else listed `unproven`, never a gap, its detail naming the recorded state, unapproved baseline change or missing row; a planned test of another group whose lines changed is listed `unproven` too); `passed-accepted` → `Already landed`, no gap; `updated` → `Updated tests` with the line diff of the test's own lines since `base` and whether it is additive (no line removed), no gap; the named test passes now (else `not-green`). Applies honoured `TEST EXCEPTION` fields; a task whose only test field is a `TEST EXCEPTION` not honoured → `exception-refused`. Per `DELETE` line: the file still exists, or its name (a dotted config key's full path, a `§ heading` as a heading line) is still found in the tree (`git grep`, untracked files included, the plan folder skipped; in a keyed ledger only each key's current row counts) → `delete-still-referenced`; a `DELETE` + `CREATE` of the same thing is a move, not checked; a file-only `DELETE` + a `CREATE` of the same file name: the new file and paths to it are no reference; a failed grep → the gap says `references not checked`. `--group=N` audits that group's tasks only; a group that is missing or has no tasks → exit 2. Writes `build-tests-green-N-{VERIFY_ATTEMPT}.md` (`Enforced` / `Gaps` / `Unproven` header, `Test exceptions`, `Already landed`, `Updated tests` and `Unproven` sections); prints `enforced`, `plan`, `verdict`, `gaps`, `alreadyLanded`, `unproven`, `updated`, `takenOver` and `log`. A persisted `changedTests` record is never approved; only an honoured `TEST EXCEPTION` field allows a changed test. |
 | Judgement (Step 8) | `@bkit-build-plan-verify` | `not-green` → `Fixable: true`; `Already landed` and `Unproven` sections → noted, no gap; `Updated tests` → the entry's line diff since `base` read (additive = no line removed; the added lines are still read for one that disables an earlier expectation): it only adds expectations → no gap, else `test-loosened` → `Fixable: true` and the test named on the header's `Loosened` line, or `Fixable: false` when an earlier verify of the group already logged it for that test; `delete-still-referenced` → each hit read: a different thing with the same name → no gap, else `Fixable: true`; `no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused` → `Fixable: false`. Each gap logged `— Fixable: true` or `— Fixable: false`; header `Fixable: true` when any gap is. |
 | Unproven (Step 15) | orchestrator runs `bkit tests green` over the whole plan, log `build-tests-green-final.md` | `unproven` non-empty → one § Decision Pause (`UNPROVEN`), one `Accept` / `Stop` item per test; `Accept` writes a `TEST EXCEPTION`. Asked once per run. |
 
@@ -1859,7 +1859,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
   - the table is written inline and each placeholder's text occurs in its lines as a whole word: each placeholder (`%s`, `%d`, `%i`, `%f`, `%j`, `%o`, `%p`, `%#`, `%$`, `$name`, `$name.path`) stands for the name's text at its place, `%%` for `%`, and the literal text matches in order; in the lines from the table's opening line up to the title, spaces removed, `.each` is followed by `([` or a backtick (a table passed as a variable or a call, or one holding a `...` spread, finds no name), and each placeholder's text, spaces removed, occurs there as a whole value, with no letter, digit, `_` or `$` on either side; `%#` and `%$` stand for digits only; empty text, or a template whose literal text is empty or only spaces, matches no name.
 - **Updating an existing test:** a `TEST FIRST` line may name a test that already exists (`tests plan-check` lists such names under `existing`, reported only). The tests step may add expectations to it, never remove or loosen one. If it passes after that, the red records it `updated` with the group's start commit as `base`, and verify reads its diff since `base` against that rule. The tests brief lists each such test under `Planned tests that already exist` with the line it starts on (`exists at {file}:{line}`), so the tests step updates it in place rather than writing a second test of that name. A loosened update is `test-loosened`: the first time `Fixable: true`, answered by the tests step (Step 9 sends the test back to it: removed or loosened expectations restored as at `base`, additions kept, the red recorded again, Step 8 re-run), never by the owner or a code step; loosened again → `Fixable: false` → § Decision Pause.
 - **Taking over a recorded test:** a later task can name an earlier task's test on `TEST FIRST`; its tests step rewrites it and records its new baseline. After checking `bkit.workflows` changes, a refused code or fix step collapses each changed recorded test to its latest owner in plan order (matching names with `sameTestName`) and allocates the deduplicated batch together in one takeover group, whether its owner is done or open. It reuses an eligible open later pure takeover task in a takeover group and otherwise packs new tasks into an unrecorded last takeover group or a new group within committed `HEAD` task, test and file caps, omitting any `DEPENDS ON` target in a later group. Regular planned tasks in future groups keep their own schedule in the Group Loop and never receive `build-takeover` rows. The allocator checks the generated plan with `checkPlanText` before writing. An allocation conflict writes nothing. The reason comes from the refused step, group, latest owner and validated SHA recorded blob. The finish retains exit 11 and records the allocation in the plan and `build-takeover` rows. Step 8 and resumed gate retries loop over pending takeover groups in ascending group order until every pending group's tests are recorded; holistic fixes return through Step 7. The summary lists the tests that changed hands.
-- **The tests step's own lock:** `steps finish --step=build-plan-tests` refuses a diff that changes an earlier task's recorded test no open task of the group names: exit 11, `tests` names each, nothing committed; the orchestrator re-asks the tests step once to put them back, then Failure Path. The same route covers Step 9's test-loosened restore. Only a per-test lock binds here: an earlier group's test whose baseline has no per-test block (no line carries its name, or its file was recorded `missing`) is locked by its whole file, which cannot tell this group's own new tests in that file from an edit, so the tests step's finish leaves it out.
+- **The tests step's own lock:** `steps finish --step=build-plan-tests` refuses a diff that changes an earlier task's recorded test no open task of the group names: exit 11, `tests` names each, nothing committed; the orchestrator re-asks the tests step once to put them back, then Failure Path. Its `problem` also names the takeover route: a change left to the code step, whose refused `steps finish --step=build-plan-tasks` adds a takeover task. The same route covers Step 9's test-loosened restore. Only a per-test lock binds here: an earlier group's test whose baseline has no per-test block (no line carries its name, or its file was recorded `missing`) is locked by its whole file, which cannot tell this group's own new tests in that file from an edit, so the tests step's finish leaves it out.
 - **Resume-safe:** neither step ticks tasks. A resumed or handed-over group re-runs Step 7: the tests brief leaves out every test the group's red rows already proved and names no task with none left, the red skips those tests, the code brief leaves out the `DONE` tasks. A `passed-accepted` test is already landed: `DONE WHEN` already holds with no task code written → execute logs `DONE — TASK N: already landed`; never code undone to force a red.
 - **Plan caps, `package.json` `bkit.workflows.tasks`:** up to `bkit.workflows.tasks.maxPerGroup` tasks (default 5) and `bkit.workflows.tasks.maxTestsPerGroup` `TEST FIRST` tests (default 25) per group; per task `bkit.workflows.tasks.maxTestsPerTask` tests (default 10) across `bkit.workflows.tasks.maxTestFilesPerTask` test files (default 3). A group is one tests agent's work and then one code agent's work, so the code agent spends no turns on tests and a group carries more tasks than one agent writing both could; a bigger group still overflows a context. A key that is not a whole number >= 1 takes its default, and `bkit check` reports advisory `bkit-tasks-invalid`. `.github/ISSUE_TEMPLATE/bkit-task.yml` (and a legacy `.github/ISSUE_TEMPLATE/bkit-change.yml` not yet migrated to it) showing a key as `(default N)` with N other than the value `readBkitConfig` gives → advisory `bkit-tasks-form-stale`, naming each affected file and the number to change. Install and upgrade write the defaults when `tasks` or a key in it is missing; a value already set is never touched. `readBkitConfig` reads them (`CONFIG_DEFAULTS.tasks` in `settings.ts`); `tests plan-check` and `challenge merge` read the checkout's caps and refuse a plan over any cap, naming the task or group, its count and the cap; `repo info` prints them as `tasks`, which `/bkit-plan` and `/bkit-build` Step 1 hold as `{MAX_TASKS_PER_GROUP}`, `{MAX_TESTS_PER_GROUP}`, `{MAX_TESTS_PER_TASK}`, `{MAX_TEST_FILES_PER_TASK}` and pass in Context to every agent that writes, reviews, executes or verifies the plan: plan-generate, plan-review-1, plan-review-2, plan-scope-check, plan-update, convert, plan-tests, plan-execute, plan-verify and the challenge reviewers. Prompts name no cap value of their own; each uses the caps its Context names.
 - **One block reader:** `tests green`, `tests plan-check`, `challenge merge` and the run facts read a plan with `parsePlanBlocks` (`plan-blocks.ts`). A task group is `<!-- bkit:group N start -->`, `### TASK GROUP N: {title}` (`### GROUP N: {title}` is read too) … `<!-- bkit:group N end -->`; a task is `<!-- bkit:task N start -->`, `- [ ] **TASK N:** {title}` … `<!-- bkit:task N end -->` inside a group, its number unique across the plan, its fields uppercase `**LABEL:**` lines. Group numbers start at 1 and ascend through the file (the build runs groups in file order); task numbers start at 1 and ascend within a group, so a Decision Pause task numbered above the plan's highest can join its paused group. `DEPENDS ON`, `DONE WHEN`, `TEST FIRST` and `TEST EXCEPTION` are written once per task; a second one, or a bold `**TASK N:**` line inside another task's block, is refused. `DEPENDS ON: none (...)` names no task; `tests plan-check` refuses a task depending on itself, on a missing task or on a task in a later group, and flags adjacent non-empty unticked authored groups whose combined tasks and `TEST FIRST` tests fit within the group caps (`packing`), unless `--no-packing` is passed or either group is an engine-appended takeover or challenge group. The readers beside it — `reuseInventory`, `derivedTestMatrix` (its `Task` column) and `supersessionInventory` — read the plan's `Reuse Inventory`, `Derived Test Matrix` and `Supersession Inventory` tables; a `CREATE` with no new row, a matrix row naming no task / an undefined task / two tasks or a test-bearing task no row names, and a `DELETE` with no `Supersession Inventory` row are each plan-check problems. CRLF reads like LF. A code fence never closed → `the code fence at line N is never closed; nothing after it is read`. Task-like text outside every block (a bold `task N` in any letter case, a bold field label; inline code and fenced blocks are prose) is a plan-level problem: `tests plan-check` refuses it, and `tests green` reports it as a `test-first-unread` gap (`task` null, `Fixable: false`) while auditing every task it could read.
diff --git a/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts b/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts
index e72bcd429..b938101dc 100644
--- a/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts
+++ b/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts
@@ -250,6 +250,50 @@ describe("bkit-text-ceiling lower and update", () => {
     expect(run(["check"], fx).status).toBe(0);
   });
 
+  it.each([
+    { label: "every total at its ceiling", wf: 10, ceilings: { workflows: 10, prompts: 5 } },
+    { label: "a total below its ceiling", wf: 8, ceilings: { workflows: 10, prompts: 5 } },
+  ])(
+    "update with nothing to raise ($label) refuses before asking and leaves the record unchanged",
+    async ({ wf, ceilings }) => {
+      const fx = makeFixture({ "a.md": wf }, { "p.md": 5 }, ceilings);
+      const before = fs.readFileSync(fx.record, "utf-8");
+      const confirm = vi.fn(() => true);
+      await expect(
+        callUpdate({ root: fx.root, record: fx.record, reason: "why", confirm }),
+      ).rejects.toThrow(/nothing to raise/);
+      expect(confirm).not.toHaveBeenCalled();
+      expect(fs.readFileSync(fx.record, "utf-8")).toBe(before);
+    },
+  );
+
+  it("update with a total below its ceiling and none above names the lower command", async () => {
+    const fx = makeFixture({ "a.md": 8 }, { "p.md": 5 }, { workflows: 10, prompts: 5 });
+    await expect(
+      callUpdate({ root: fx.root, record: fx.record, reason: "why", confirm: () => true }),
+    ).rejects.toThrow(/pnpm bkit:text:ceiling lower/);
+  });
+
+  it("update with nothing to raise names the other worktree whose total is above its ceiling, with a cd command", async () => {
+    const { fx, git } = repoFixture();
+    const parent = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-text-ceiling-wt-"));
+    made.push(parent);
+    const wt = path.join(parent, "build");
+    expect(git("worktree", "add", "-q", "-b", "build", wt).status).toBe(0);
+    fs.writeFileSync(path.join(wt, ".bkit/core/prompts/p1.md"), words(8));
+    const confirm = vi.fn(() => true);
+    const err = await callUpdate({ root: fx.root, record: fx.record, reason: "why", confirm }).then(
+      () => null,
+      (e: Error) => e,
+    );
+    expect(err?.message).toMatch(/nothing to raise/);
+    expect(err?.message).toContain(fs.realpathSync(wt));
+    expect(err?.message).toContain("prompts +3");
+    expect(err?.message).toContain(`cd '${fs.realpathSync(wt)}' && pnpm bkit:text:ceiling update`);
+    expect(err?.message).not.toContain(`cd '${fs.realpathSync(fx.root)}'`);
+    expect(confirm).not.toHaveBeenCalled();
+  });
+
   it("update from a non-interactive caller refuses and leaves the record unchanged", () => {
     const fx = makeFixture({ "a.md": 20 }, { "p.md": 5 }, { workflows: 10, prompts: 5 });
     const before = fs.readFileSync(fx.record, "utf-8");
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 6e1282abe..15946c4ef 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -3699,3 +3699,47 @@ describe("plan reviewer smaller-alternative finding", () => {
     expect(line!).toMatch(/Default if unanswered:[^\n]*plan as written/);
   });
 });
+
+describe("verify ceiling record exemption", () => {
+  const verifyPrompt = (): string =>
+    fs.readFileSync(
+      path.join(REPO_ROOT, ".bkit", "core", "prompts", "bkit-build-plan-verify.md"),
+      "utf-8",
+    );
+  const step9Bullet = (): string => {
+    const text = verifyPrompt();
+    const step9 = text.slice(text.indexOf("\n9. For each task"));
+    const bullet = step9.split("\n").find((l) => l.includes("bkit-text-ceiling.json"));
+    expect(bullet, "no ceiling bullet under step 9").toBeDefined();
+    return bullet!;
+  };
+
+  it("holistic integration step exempts a reason-carrying ceiling raise", () => {
+    const text = verifyPrompt();
+    const start = text.indexOf("7. **If** `Mode` = `Holistic`");
+    const end = text.indexOf("8. **If** a test-first audit report");
+    expect(start).toBeGreaterThanOrEqual(0);
+    expect(end).toBeGreaterThan(start);
+    const step7 = text.slice(start, end);
+    expect(step7).toContain("bkit-text-ceiling.json");
+    expect(step7).toContain("`reason`");
+    expect(step7).toMatch(/no gap/);
+  });
+
+  it("verify's ceiling bullet says a lowered ceiling is no gap", () => {
+    const bullet = step9Bullet();
+    const sentences = bullet.split(/(?<=\.)\s+/);
+    const lowered = sentences.find((s) => /lowered ceiling/i.test(s));
+    expect(lowered, "no sentence about a lowered ceiling").toBeDefined();
+    expect(lowered!).toMatch(/no gap/i);
+    expect(lowered!).not.toMatch(/keep their gap status/);
+    expect(bullet).toMatch(/raise with no `reason` change/);
+    expect(bullet).toMatch(/keep their gap status/);
+  });
+
+  it("verify reads the ceiling record from git when a partial diff leaves it out", () => {
+    const bullet = step9Bullet();
+    expect(bullet).toContain("`git diff`");
+    expect(bullet).toContain("not shown whole");
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/branches.test.ts b/.bkit/core/engine/commands/workflow/branches.test.ts
index 66e1a7afd..177ab8215 100644
--- a/.bkit/core/engine/commands/workflow/branches.test.ts
+++ b/.bkit/core/engine/commands/workflow/branches.test.ts
@@ -1652,6 +1652,7 @@ describe("branches anchor-read", { timeout: GIT_TIMEOUT }, () => {
       value: "origin/dev",
       skip: null,
       landed: null,
+      against: null,
     });
   });
 
@@ -1736,6 +1737,50 @@ describe("branches anchor-read", { timeout: GIT_TIMEOUT }, () => {
       const r = await run(clone, ["anchor-read", `--file=${plan}`, "--against=origin/nope"]);
       expect(r.code).toBe(2);
     });
+
+    describe("--against-dev-base (the dev a feature branch is based on)", () => {
+      it("sees a landing on local dev that is not pushed yet (#1220)", async () => {
+        const { clone, plan, base } = await planRepo();
+        // Commits the plan file too: two paths landed on local dev only.
+        commit(clone, { "src.txt": "local only\n" }, "local landing");
+        const pushedOnly = await run(clone, [
+          "anchor-read",
+          `--file=${plan}`,
+          "--against=origin/dev",
+        ]);
+        expect(pushedOnly.json).toMatchObject({ skip: "nothing-landed" });
+        const r = await run(clone, ["anchor-read", `--file=${plan}`, "--against-dev-base"]);
+        expect(r.code).toBe(0);
+        expect(r.json).toMatchObject({ baseSha: base, skip: null, landed: 2, against: "dev" });
+      });
+
+      it("compares with origin/dev when local dev is behind it", async () => {
+        const { origin, clone, plan } = await planRepo();
+        landOnDev(origin, { "new.txt": "n\n" });
+        git(clone, "fetch", "-q", "origin", "dev");
+        const r = await run(clone, ["anchor-read", `--file=${plan}`, "--against-dev-base"]);
+        expect(r.code).toBe(0);
+        expect(r.json).toMatchObject({ skip: null, landed: 1, against: "origin/dev" });
+      });
+
+      it("names the ref it skipped on when local dev and origin/dev match", async () => {
+        const { clone, plan } = await planRepo();
+        const r = await run(clone, ["anchor-read", `--file=${plan}`, "--against-dev-base"]);
+        expect(r.code).toBe(12);
+        expect(r.json).toMatchObject({ skip: "nothing-landed", against: "origin/dev" });
+      });
+
+      it("errors (2) when --against is given as well", async () => {
+        const { clone, plan } = await planRepo();
+        const r = await run(clone, [
+          "anchor-read",
+          `--file=${plan}`,
+          "--against=origin/dev",
+          "--against-dev-base",
+        ]);
+        expect(r.code).toBe(2);
+      });
+    });
   });
 
   it.each([
diff --git a/.bkit/core/engine/commands/workflow/branches.ts b/.bkit/core/engine/commands/workflow/branches.ts
index ef8306fbc..0453d33e2 100644
--- a/.bkit/core/engine/commands/workflow/branches.ts
+++ b/.bkit/core/engine/commands/workflow/branches.ts
@@ -88,6 +88,7 @@ import {
   addAllButCopied,
   assertShipEligible,
   copyExcludes,
+  devBase,
   droppedLogsDir,
   hasLeftovers,
   keepAside,
@@ -3668,10 +3669,16 @@ function anchorReadVerb(ctx: RunContext): number {
   if (field !== undefined && !(ANCHOR_FIELDS as readonly string[]).includes(field)) {
     throw new CommandError(EXIT.USAGE, `--field must be one of ${ANCHOR_FIELDS.join(", ")}`);
   }
-  const against = str(ctx.flags.against);
+  const named = str(ctx.flags.against);
+  const onDevBase = ctx.flags.againstDevBase === true;
+  if (named !== undefined && onDevBase) {
+    throw new CommandError(EXIT.USAGE, "give --against or --against-dev-base, not both");
+  }
+  // The dev the feature branch is based on: a landing on local dev not yet pushed still counts.
+  const against = onDevBase ? devBase(ctx.cwd) : named;
   const skip = (reason: string, message: string, fields: Record<string, unknown>) => {
     ctx.log(message);
-    ctx.emit({ ...fields, value: null, skip: reason, landed: null });
+    ctx.emit({ ...fields, value: null, skip: reason, landed: null, against: against ?? null });
     return EXIT_ANCHOR_SKIP;
   };
   const none = Object.fromEntries(ANCHOR_FIELDS.map((f) => [f, null]));
@@ -3684,7 +3691,7 @@ function anchorReadVerb(ctx: RunContext): number {
   const fields = Object.fromEntries(ANCHOR_FIELDS.map((f) => [f, anchor[f] ?? null]));
   const value = field === undefined ? null : (anchor[field as AnchorField] ?? null);
   if (against === undefined) {
-    ctx.emit({ ...fields, value, skip: null, landed: null });
+    ctx.emit({ ...fields, value, skip: null, landed: null, against: null });
     return EXIT.OK;
   }
   const base = anchor.baseSha ?? "";
@@ -3698,7 +3705,7 @@ function anchorReadVerb(ctx: RunContext): number {
   const landed = diff.stdout.split("\n").filter(Boolean).length;
   if (landed === 0)
     return skip("nothing-landed", `nothing landed on ${against} since ${base}`, fields);
-  ctx.emit({ ...fields, value, skip: null, landed });
+  ctx.emit({ ...fields, value, skip: null, landed, against });
   return EXIT.OK;
 }
 
@@ -4279,6 +4286,11 @@ export const branchesCommand: CommandSpec = {
           type: "string",
           help: `ref to compare baseSha with, e.g. ${UPSTREAM}: exits ${EXIT_ANCHOR_SKIP} when the check should be skipped`,
         },
+        {
+          name: "against-dev-base",
+          type: "boolean",
+          help: `as --against, on the ${DEV} a feature branch is based on: local ${DEV} while it is a fast-forward of ${UPSTREAM} (landings not yet pushed count), else ${UPSTREAM}; not with --against`,
+        },
       ],
       output: {
         baseSha: "anchor baseSha (null when absent)",
@@ -4290,6 +4302,7 @@ export const branchesCommand: CommandSpec = {
         value: "the --field value (null when absent or no --field)",
         skip: "with --against: no-file | no-anchor | unreachable | nothing-landed (null = run the check)",
         landed: "with --against: paths changed between baseSha and the ref",
+        against: "the ref compared with (null without --against or --against-dev-base)",
       },
       exitCodes: {
         [EXIT_ANCHOR_SKIP]:
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index f4519e82c..3d8cba35a 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -2219,7 +2219,12 @@ describe("bkit decisions counts", () => {
   });
 
   /** Counts a used-up verify limit (attempt 2 of 2, closing trend) whose run froze `ask`. */
-  async function usedUpVerify(ask: boolean, titles: string[], earlierPause = false) {
+  async function usedUpVerify(
+    ask: boolean,
+    titles: string[],
+    earlierPause = false,
+    base?: Record<string, unknown>,
+  ) {
     const { root, logs } = checkout();
     const out = orchestratorPause(logs, titles, 2);
     const status = statusOf(logs, [5, 2]);
@@ -2242,7 +2247,8 @@ describe("bkit decisions counts", () => {
       });
     }
     fs.writeFileSync(status, rows.map((x) => JSON.stringify(x)).join("\n") + "\n");
-    const r = await countsAt(root, out, status);
+    const extra = base === undefined ? [] : [`--base-check=${baseFile(root, base)}`];
+    const r = await countsAt(root, out, status, ...extra);
     return { r, logs };
   }
 
@@ -2253,6 +2259,23 @@ describe("bkit decisions counts", () => {
     expect(r.json.loopRecommended).toBe("Try again");
   });
 
+  it("a used-up limit with failures also red on dev recommends Decide even when the last round made progress", async () => {
+    const some = { verdict: "some", failing: 4, baseRed: 2, branch: 2 };
+    const { r, logs } = await usedUpVerify(true, ["Task 3 [src/a.ts:10]"], false, some);
+    expect(r.code).toBe(0);
+    expect(r.json.loopRecommended).toBe("Decide");
+    expect(countsRows(logs)[0]).toMatchObject({
+      loop: { recommended: "Decide", options: ["Try again", "Decide"] },
+    });
+    expect(shownOf(r.json)).toMatch(
+      /Recommended: B\) Decide — step 3: a round can fix 2 of 4; the build will still stop on the 2 from `dev`/,
+    );
+    expect(shownOf(r.json)).toContain("so no round here can get the gate green");
+    expect(shownOf(r.json)).not.toContain("the last round made progress");
+    const none = await usedUpVerify(true, [], false, some);
+    expect(none.r.json.loopRecommended).toBe("Stop");
+  });
+
   it("a used-up limit with ask false recommends Decide, and Stop with no items of its own", async () => {
     const withItems = await usedUpVerify(false, ["Task 3 [src/a.ts:10]"]);
     expect(withItems.r.code).toBe(0);
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index a6ea40216..ee1d2f8db 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -795,7 +795,12 @@ export const decisionsCommand: CommandSpec = {
                 b.undetermined > 0
                   ? ` ${b.undetermined} could not be checked: ${b.reason ?? "no reason given"}.`
                   : "";
-              reason = `a round can fix ${b.branch} of ${b.failing}; the build will still stop on the ${b.baseRed} from \`dev\`.${unchecked} ${trendReason}`;
+              // At a used-up limit, tests red on base keep every further round from a green gate.
+              if (limitUsed) loopRecommended = "Decide";
+              const why = limitUsed
+                ? `The limit is used up and the ${b.baseRed} from \`dev\` stay red in every round here, so no round here can get the gate green. Fix \`dev\`, then resume${own > 0 ? ", or decide the items below" : ""}.`
+                : trendReason;
+              reason = `a round can fix ${b.branch} of ${b.failing}; the build will still stop on the ${b.baseRed} from \`dev\`.${unchecked} ${why}`;
             } else if (b.verdict === "none") {
               reason = `none of the ${b.failing} failing tests fail on \`dev\`; the failures come from this branch or this run (a timeout, for example). ${trendReason}`;
             } else {
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index 0e0bb6bd2..f420df81a 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -3580,6 +3580,16 @@ describe("bkit steps finish — the tests step touches only tests, the code step
     expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
   });
 
+  it("the tests step's refusal names the code step's takeover route next to the restore", async () => {
+    const { cwd, body, args } = testsStepInGroup2();
+    write(cwd, TEST.file, body("2", "1"));
+    const r = await run(cwd, args);
+    expect(r.code).toBe(EXIT_TESTS_TOUCHED);
+    expect(r.json.problem).toContain("Restore its recorded lines");
+    expect(r.json.problem).toContain("`bkit steps finish --step=build-plan-tasks`");
+    expect(r.json.problem).toContain("adds a takeover task whose tests step rewrites it");
+  });
+
   it("the tests step's finish passes its own group's and taken-over tests", async () => {
     const { cwd, body, args } = testsStepInGroup2([
       `    - \`${TEST.file}\` \`${TEST.name}\` fails on the stub`,
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index d3bde3ac3..5df2621a9 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -1951,7 +1951,7 @@ async function finish(ctx: RunContext): Promise<number> {
       if (tests.length > 0) {
         const touched = [...new Set(tests.map((t) => t.test))];
         const named = tests.map((t) => `\`${t.test}\` "${t.name}"`).join(", ");
-        const problem = `${named} ${tests.length > 1 ? "are" : "is"} an earlier task's planned test that no open task of group ${group} names. Restore its recorded lines; other edits to the file stay. ${locked.map(recordedTestBaseline).join(" ")} To change its assertions, an open task of this group must name it on TEST FIRST (a takeover). (nothing written)`;
+        const problem = `${named} ${tests.length > 1 ? "are" : "is"} an earlier task's planned test that no open task of group ${group} names. Restore its recorded lines; other edits to the file stay. ${locked.map(recordedTestBaseline).join(" ")} To change its assertions, an open task of this group must name it on TEST FIRST, or leave the change to the code step: when \`bkit steps finish --step=build-plan-tasks\` finds the test changed, it refuses with exit ${EXIT_TESTS_TOUCHED} and adds a takeover task whose tests step rewrites it. (nothing written)`;
         ctx.log(problem);
         recordTestLockFriction(top, step, named);
         ctx.emit({
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index 6464e52c4..f081cfe3f 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -5604,6 +5604,45 @@ describe("bkit tests red / green", () => {
     ]);
   });
 
+  it("green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is", async () => {
+    fs.mkdirSync(path.join(cwd, "docs"), { recursive: true });
+    const ledger = path.join(cwd, "docs/decisions.jsonl");
+    const row = (ts: number, references: string[]) =>
+      JSON.stringify({
+        schema: 3,
+        ts,
+        kind: "decision",
+        key: "drop-the-shim",
+        repo: "o/r",
+        references,
+        summary: "Drop the shim",
+      });
+    fs.writeFileSync(
+      ledger,
+      `${row(1793000000001, ["src/legacyShim.ts"])}\n${row(1793000000002, [])}\n`,
+    );
+    writePlan([testTask(1, [[TEST, NAME]], ["  - **DELETE:** `src/legacyShim.ts`: gone"])]);
+    vi.stubEnv("FAKE_EXIT", "1");
+    vi.stubEnv("FAKE_JUNIT", junit(failed(NAME)));
+    expect((await red()).code).toBe(0);
+    vi.stubEnv("FAKE_EXIT", "0");
+    vi.stubEnv("FAKE_JUNIT", junit(passed(NAME)));
+    let r = await green();
+    expect(r.json.gaps).toEqual([]);
+    fs.appendFileSync(ledger, `${row(1793000000003, ["src/legacyShim.ts"])}\n`);
+    r = await green();
+    expect(r.json.gaps).toEqual([
+      {
+        task: 1,
+        kind: "delete-still-referenced",
+        detail:
+          "DELETE `src/legacyShim.ts` is still referenced as `legacyShim`: `docs/decisions.jsonl:3`",
+        fixable: null,
+        logLine: "TASK 1: delete-still-referenced — Fixable: null",
+      },
+    ]);
+  });
+
   it("green with no gaps prints verdict PASS and an empty gaps", async () => {
     writePlan([
       TASK_1,
diff --git a/.bkit/core/engine/commands/workflow/tests.ts b/.bkit/core/engine/commands/workflow/tests.ts
index 9bbfc7555..cd96a5362 100644
--- a/.bkit/core/engine/commands/workflow/tests.ts
+++ b/.bkit/core/engine/commands/workflow/tests.ts
@@ -28,6 +28,8 @@ import {
   BKIT_TEST_FILE_SCRIPT,
 } from "../../install/manifest.js";
 import { clampLogPath } from "../../ledgers/clamp-log.js";
+import { COMPACT_LEDGERS } from "../../ledgers/compact.js";
+import { fold, normalizeEvent, type TelemetryEvent } from "../../ledgers/telemetry.js";
 import {
   appendLine,
   createExclusive,
@@ -2101,6 +2103,30 @@ function namesOldPath(stem: string, targets: string[]) {
 /** The gap for a DELETE line whose file or symbol the tree still holds or refers to. */
 export const DELETE_STILL_REFERENCED = "delete-still-referenced";
 
+/** The repo-relative keyed ledgers, whose readers fold rows by key (`.bkit/jsonl.md` § Read Idiom). */
+const KEYED_LEDGERS: ReadonlySet<string> = new Set(Object.values(COMPACT_LEDGERS));
+
+/**
+ * The 1-based lines of a keyed ledger's `text` a reader still reads: each fold winner,
+ * plus every line that is not a JSON object row. A row a newer same-key row supersedes
+ * is left out.
+ */
+function currentLedgerLines(text: string): Set<number> {
+  const rows: Array<{ line: number; row: TelemetryEvent }> = [];
+  const lines = new Set<number>();
+  text.split("\n").forEach((body, i) => {
+    const parsed = parseJson(body.trim());
+    const value = parsed.ok ? parsed.value : undefined;
+    if (value !== null && typeof value === "object" && !Array.isArray(value))
+      rows.push({ line: i + 1, row: normalizeEvent(value) });
+    else lines.add(i + 1);
+  });
+  // `fold` keeps an already-normalized row as the same object, so a winner matches by reference.
+  const winners = new Set(fold(rows.map((r) => r.row)).values());
+  for (const r of rows) if (winners.has(r.row)) lines.add(r.line);
+  return lines;
+}
+
 /**
  * One `delete-still-referenced` gap per DELETE line of `tasks` the tree at `top` still
  * holds: a file-only line whose file exists, or whose file name (no extension) a tracked
@@ -2109,7 +2135,8 @@ export const DELETE_STILL_REFERENCED = "delete-still-referenced";
  * file and the folder it sits in are not searched. A line naming what a task of
  * `planTasks` CREATEs is a move, not checked. A file-only line whose file name a CREATE
  * of `planTasks` reuses is a file move: the created file, and lines whose every mention
- * of the name is a path to the created file, are not references. A word search hits
+ * of the name is a path to the created file, are not references. In a keyed ledger only
+ * the current row per key counts; a superseded row is history. A word search hits
  * other things of the same name, so this is a gap for verify to judge, never a refusal.
  */
 function deleteGaps(
@@ -2121,6 +2148,16 @@ function deleteGaps(
   const created = planTasks.flatMap((t) => t.create);
   const planDir = path.posix.dirname(planRel);
   const excludes = [`:(exclude)${planRel}`, ...(planDir === "." ? [] : [`:(exclude)${planDir}`])];
+  const ledgerLines = new Map<string, Set<number>>();
+  const current = (file: string, line: string) => {
+    if (!KEYED_LEDGERS.has(file)) return true;
+    let lines = ledgerLines.get(file);
+    if (lines === undefined) {
+      lines = currentLedgerLines(fs.readFileSync(path.join(top, file), "utf-8"));
+      ledgerLines.set(file, lines);
+    }
+    return lines.has(Number(line));
+  };
   const grep = (term: string, word: boolean, keep?: (file: string, text: string) => boolean) => {
     const res = spawnSync(
       "git",
@@ -2149,7 +2186,10 @@ function deleteGaps(
       .split("\n")
       .filter(Boolean)
       .map((l) => l.split("\0"))
-      .filter(([file, , text]) => keep === undefined || keep(file!, text ?? ""))
+      .filter(
+        ([file, line, text]) =>
+          current(file!, line!) && (keep === undefined || keep(file!, text ?? "")),
+      )
       .map((parts) => parts.slice(0, 2).join(":"));
     return { hits };
   };
diff --git a/.bkit/core/engine/commands/workflow/worktrees.test.ts b/.bkit/core/engine/commands/workflow/worktrees.test.ts
index e409c87b7..2229896c5 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.test.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.test.ts
@@ -1509,6 +1509,45 @@ describe("bkit worktrees remove", () => {
       expect(remoteHas(origin)).toBe(false);
     });
 
+    /** Two branch commits squashed onto local dev only; origin/dev never sees them. */
+    function squashOntoLocalDev(cwd: string) {
+      withOrigin(cwd);
+      git(cwd, "push", "-q", "origin", "dev");
+      const wt = linked(cwd, FID, true);
+      fs.writeFileSync(path.join(wt, "a.txt"), "branch a\n");
+      git(wt, "add", "a.txt");
+      git(wt, "commit", "-qm", "branch a");
+      fs.writeFileSync(path.join(wt, "b.txt"), "branch b\n");
+      git(wt, "add", "b.txt");
+      git(wt, "commit", "-qm", "branch b");
+      git(cwd, "merge", "-q", "--squash", `feat/${FID}`);
+      git(cwd, "commit", "-qm", "squash-land branch");
+      return wt;
+    }
+
+    it("removes the worktree when its work landed on local dev only, as a squash", async () => {
+      const cwd = repo();
+      const wt = squashOntoLocalDev(cwd);
+      const r = await remove(cwd, `--branch=feat/${FID}`);
+      expect(r.code).toBe(0);
+      expect(r.json).toMatchObject({ removed: true, reason: null, branchDeleted: true });
+      expect(fs.existsSync(wt)).toBe(false);
+      expect(git(cwd, "branch", "--list", `feat/${FID}`)).toBe("");
+    });
+
+    it("still refuses as not-landed when a branch file differs from local dev", async () => {
+      const cwd = repo();
+      const wt = squashOntoLocalDev(cwd);
+      fs.writeFileSync(path.join(wt, "a.txt"), "branch a\nunlanded edit\n");
+      git(wt, "commit", "-qam", "unlanded edit");
+      const r = await remove(cwd, `--branch=feat/${FID}`);
+      expect(r.json).toMatchObject({ removed: false, reason: "not-landed", branchDeleted: false });
+      expect(r.err).toContain("a.txt");
+      expect(r.err).not.toContain("b.txt");
+      expect(fs.existsSync(wt)).toBe(true);
+      expect(git(cwd, "branch", "--list", `feat/${FID}`)).toContain(`feat/${FID}`);
+    });
+
     it("an unmarked worktree holding the branch blocks BOTH deletes and is named", async () => {
       const cwd = repo();
       const origin = withOrigin(cwd);
diff --git a/.bkit/core/engine/commands/workflow/worktrees.ts b/.bkit/core/engine/commands/workflow/worktrees.ts
index 99d077bd4..0513b640a 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.ts
@@ -68,6 +68,7 @@ import { WORKFLOW_FLAG, readRuns } from "./status.js";
 
 const WORKFLOWS = ["design", "plan", "build", "debug", "ship"];
 const ORIGIN_DEV = `origin/${DEV}`;
+const LOCAL_DEV = `refs/heads/${DEV}`;
 
 export const EXIT_REBASE_CONFLICT = 3;
 export const EXIT_FETCH = 4;
@@ -1555,49 +1556,81 @@ function committedLines(root: string, rev: string, file: string): string[] {
   return result.stdout.split("\n").filter(Boolean);
 }
 
-/** True when some origin/dev commit since the merge base holds the branch's tree entry for the file. */
-function devHeldEntry(root: string, base: string, file: string, entry: string | null): boolean {
+/** True when some `target` commit since the merge base holds the branch's tree entry for the file. */
+function devHeldEntry(
+  root: string,
+  base: string,
+  file: string,
+  entry: string | null,
+  target: string,
+): boolean {
   const log = cleanupRead(
     root,
-    ["rev-list", "--full-history", `${base}..${ORIGIN_DEV}`, "--", file],
+    ["rev-list", "--full-history", `${base}..${target}`, "--", file],
     true,
   );
-  if (!log.ok) throw new Error(`cannot inspect ${base}..${ORIGIN_DEV} for ${file}: ${log.stderr}`);
+  if (!log.ok) throw new Error(`cannot inspect ${base}..${target} for ${file}: ${log.stderr}`);
   return log.stdout
     .split("\n")
     .filter(Boolean)
     .some((commit) => treeEntry(root, commit, file) === entry);
 }
 
-/** Branch changes absent from dev, including deletions and tree-entry mode/type. */
-export function notOnDev(root: string, branch: string): string[] {
-  const base = git(root, ["merge-base", ORIGIN_DEV, branch]);
-  if (base === null) return [`${branch}: no common history with ${ORIGIN_DEV}`];
+/**
+ * Files the branch changed whose content `target` does not hold, including deletions
+ * and tree-entry mode/type. Throws when the comparison cannot be made.
+ */
+function unlandedFiles(root: string, branch: string, target: string): string[] {
+  const base = git(root, ["merge-base", target, branch]);
+  if (base === null) throw new Error(`${branch}: no common history with ${target}`);
   const changed = cleanupRead(root, ["diff", "--name-only", "-z", "--no-renames", base, branch]);
-  if (!changed.ok) return [`cannot inspect ${branch}: ${changed.stderr}`];
+  if (!changed.ok) throw new Error(`cannot inspect ${branch}: ${changed.stderr}`);
+  return changed.stdout
+    .split("\0")
+    .filter((file) => file !== "" && file !== "docs/roadmap.md")
+    .filter((file) => {
+      const feature = treeEntry(root, branch, file);
+      const dev = treeEntry(root, target, file);
+      if (feature === dev) return false;
+      if (devHeldEntry(root, base, file, feature, target)) return false;
+      if (
+        feature === null ||
+        dev === null ||
+        !file.endsWith(".jsonl") ||
+        !/^100(?:644|755) blob /.test(feature) ||
+        feature.split(" ").slice(0, 2).join(" ") !== dev.split(" ").slice(0, 2).join(" ")
+      )
+        return true;
+      const before = new Set(committedLines(root, base, file));
+      const onDev = new Set(committedLines(root, target, file));
+      return committedLines(root, branch, file).some(
+        (line) => !before.has(line) && !onDev.has(line),
+      );
+    });
+}
+
+/** Branch changes absent from origin/dev, including deletions and tree-entry mode/type. */
+export function notOnDev(root: string, branch: string): string[] {
   try {
-    return changed.stdout
-      .split("\0")
-      .filter((file) => file !== "" && file !== "docs/roadmap.md")
-      .filter((file) => {
-        const feature = treeEntry(root, branch, file);
-        const dev = treeEntry(root, ORIGIN_DEV, file);
-        if (feature === dev) return false;
-        if (devHeldEntry(root, base, file, feature)) return false;
-        if (
-          feature === null ||
-          dev === null ||
-          !file.endsWith(".jsonl") ||
-          !/^100(?:644|755) blob /.test(feature) ||
-          feature.split(" ").slice(0, 2).join(" ") !== dev.split(" ").slice(0, 2).join(" ")
-        )
-          return true;
-        const before = new Set(committedLines(root, base, file));
-        const onDev = new Set(committedLines(root, ORIGIN_DEV, file));
-        return committedLines(root, branch, file).some(
-          (line) => !before.has(line) && !onDev.has(line),
-        );
-      });
+    return unlandedFiles(root, branch, ORIGIN_DEV);
+  } catch (error) {
+    return [(error as Error).message];
+  }
+}
+
+/**
+ * Branch changes absent from both origin/dev and local dev, so work squash-landed on
+ * local dev and not yet pushed counts as landed. A file is landed when either branch
+ * holds its content; any comparison that cannot be made keeps every file unlanded.
+ */
+function notLanded(root: string, branch: string): string[] {
+  try {
+    const remote = unlandedFiles(root, branch, ORIGIN_DEV);
+    if (remote.length === 0) return remote;
+    if (git(root, ["rev-parse", "--verify", "--quiet", `${LOCAL_DEV}^{commit}`]) === null)
+      return remote;
+    const local = new Set(unlandedFiles(root, branch, LOCAL_DEV));
+    return remote.filter((file) => local.has(file));
   } catch (error) {
     return [(error as Error).message];
   }
@@ -1821,9 +1854,11 @@ export function removeWorktree(
         log(`cannot read local ${branch}; cleanup evidence unavailable — preserved`);
         return result(false, "unavailable");
       }
-      const missing = notOnDev(root, expected);
+      const missing = notLanded(root, expected);
       if (missing.length > 0) {
-        log(`${branch} carries work ${ORIGIN_DEV} does not — preserved: ${missing.join(", ")}`);
+        log(
+          `${branch} carries work neither ${ORIGIN_DEV} nor local ${DEV} holds — preserved: ${missing.join(", ")}`,
+        );
         return result(false, "not-landed");
       }
       const remote = remoteHas(root, branch);
@@ -1833,7 +1868,7 @@ export function removeWorktree(
       }
       if (remote === "yes") {
         fetchBranch(root, branch);
-        const remoteMissing = notOnDev(root, `refs/remotes/origin/${branch}`);
+        const remoteMissing = notLanded(root, `refs/remotes/origin/${branch}`);
         if (remoteMissing.length > 0) {
           log(
             `remote origin/${branch} holds unlanded work — local worktree and remote branch preserved: ${remoteMissing.join(", ")}`,
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 668d57782..7d63e3ea4 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -506,13 +506,13 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 
 ## 🧠 Step 5 — Plan Current
 
-1. Resolve the plan's base commit and collect the code landed since it:
+1. Resolve the plan's base and the code landed since:
    ```bash
-   "{BKIT}" branches anchor-read --file=docs/plans/{YYYYMM}/{FID}-plan.md --field=baseSha --against=origin/dev
+   "{BKIT}" branches anchor-read --file=docs/plans/{YYYYMM}/{FID}-plan.md --field=baseSha --against-dev-base
    ```
    Route:
    - **If** exit 12 → sub-step 2.
-   - **If** exit 0 → hold `value` as `BASE_SHA` → sub-step 3.
+   - **If** exit 0 → hold `value` as `BASE_SHA`, `against` as `CURRENT_AGAINST` → sub-step 3.
    - **Else** → **Failure Path**.
 2. The plan has no anchor. Finish the step with no agent and no artifact, and let its comment name the skip:
    ```bash
@@ -520,7 +520,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```
    Every outcome → Step 6.
 3. **Subagent:** Invoke `@bkit-build-plan-current` using `Agent` tool:
-   Context: You are a subagent in the Build phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. The plan was written against base commit `{BASE_SHA}`; judge it against `origin/dev`.
+   Context: You are a subagent in the Build phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. The plan was written against base commit `{BASE_SHA}`; judge it against `{CURRENT_AGAINST}`.
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md`.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md`.
 4. Finish:
diff --git a/.bkit/core/engine/shared/settings.test.ts b/.bkit/core/engine/shared/settings.test.ts
index 46d5fef41..2a5332cba 100644
--- a/.bkit/core/engine/shared/settings.test.ts
+++ b/.bkit/core/engine/shared/settings.test.ts
@@ -333,10 +333,11 @@ describe("readBkitConfig", () => {
     const asks = readBkitConfig(
       root(JSON.stringify({ bkit: { workflows: { build: { verify: { ask: true } } } } })),
     ).asks;
-    expect(asks["build.verify"]).toEqual({ ask: true, max: 2 });
-    for (const p of ASK_POINTS.filter((p) => p !== "design.grill" && p !== "build.verify"))
-      expect(asks[p]).toEqual({ ask: false, max: 2 });
-    expect(asks["design.grill"]).toEqual({ ask: true, max: 6 });
+    expect(asks).toEqual({
+      ...Object.fromEntries(ASK_POINTS.map((p) => [p, { ask: false, max: 2 }])),
+      "build.verify": { ask: true, max: 2 },
+      "design.grill": { ask: true, max: 6 },
+    });
   });
 
   it("reads each ask point's ask and limit, falling back per key", () => {
diff --git a/.bkit/core/prompts/bkit-build-plan-current.md b/.bkit/core/prompts/bkit-build-plan-current.md
index 423101aee..52c6c94d8 100644
--- a/.bkit/core/prompts/bkit-build-plan-current.md
+++ b/.bkit/core/prompts/bkit-build-plan-current.md
@@ -55,7 +55,7 @@ autoCompactWindow: 300000
    - **If** the entry spans several lines → append it with a heredoc instead.
    - **If** any task `Broken` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. For each task block in the plan, record the paths, symbols and commands that its `CREATE`, `READ`, `UPDATE`, `DELETE` and `DONE WHEN` fields depend on. Together they are the task's in-scope set.
-6. Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against=origin/dev`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...origin/dev`, with that task's matched paths, needles and diff hunks.
+6. Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against={CURRENT_AGAINST}`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, with that task's matched paths, needles and diff hunks.
    - **If** no task is printed → no task is affected, which ends in `Verdict` = `PASS`. Read no diff.
    - **Else** → continue with the printed tasks only.
 7. For each matched task, read the diff hunks that `currency` printed. Read no path outside that task's matched set.
diff --git a/.bkit/core/prompts/bkit-build-plan-verify.md b/.bkit/core/prompts/bkit-build-plan-verify.md
index 244678748..ac22b32c2 100644
--- a/.bkit/core/prompts/bkit-build-plan-verify.md
+++ b/.bkit/core/prompts/bkit-build-plan-verify.md
@@ -64,16 +64,16 @@ autoCompactWindow: 300000
    - For each gap, append the entry at EOF with Bash `echo {log entry} >> {output}`.
      - **If** the entry spans several lines → append it with a heredoc instead.
    - Each `{log entry}` is the gap's report `logLine`, with your decided `Fixable: true` or `Fixable: false` in place of the engine's `Fixable: null`.
-   - Each entry ends `— Fixable: true` or `— Fixable: false`, because the gap remediation reads that ending.
+   - Each entry ends `— Fixable: true` or `— Fixable: false`.
    - **If** any gap is `Fixable: false` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. Determine `Mode` from input Context (`Group` or `Holistic`).
 6. **If** `Mode` = `Group`:
    - The supplied briefs' task blocks are the work.
-   - Judge them against the supplied group diff (the changes since the group started), not the whole branch.
+   - Judge them against the supplied group diff, not the whole branch.
    - **If** a brief has a `Deviations` section → judge the tasks it names as the owner's instructions there direct.
    - Check that every task field and gate maps to real changes in the codebase.
    - Find missing components, skipped steps and unimplemented edge cases.
-   - A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group there is no group gate, so the holistic gate and the build's final test run cover a failing test.
+   - A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group, the holistic gate and the final test run cover it.
 7. **If** `Mode` = `Holistic`:
    - Run the same task and gate check across every group of the plan.
    - Check the integration between groups:
@@ -82,27 +82,29 @@ autoCompactWindow: 300000
      - Shared state is consistent.
      - Cross-domain boundaries are respected.
    - Log each integration gap as one gap: append `INTEGRATION: {what does not work together, naming the groups or tasks} — Fixable: true|false` with Bash `echo >>`, and describe it under `Integration Gaps`.
-     - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`, because the holistic fix round closes it.
+     - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`.
      - **If** a supplied decision record accepts the gap → no gap. Name the record in `Notes`.
+     - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`.
 8. **If** a test-first audit report is supplied (its header has `Enforced`, `Verdict` and `Gaps`) → decide each of its gaps. A gap's `fixable` stands unless it is `null`. Decide each `null` one from the diff it names:
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
      - **Else** → `Fixable: true`.
-   - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is never a gap by itself: judge the rewritten test as you judge a new planned test of its task, against that task's `DONE WHEN` and its `Derived Test Matrix` row, and list it in `Notes`.
-   - `Unproven` section → list each test in `Notes`. No gap: the engine could not prove that test red before its code existed, and the owner answers it once, at the end of the build.
+   - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is no gap by itself: judge it as a new planned test of its task (its `DONE WHEN` and `Derived Test Matrix` row), and list it in `Notes`.
+   - `Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
    - `Updated tests` section → each test is an existing test the tests step changed. Its entry carries the engine's line diff of the test's own lines since `base`, and says whether the change is additive (no line removed). Read that diff, and the supplied group diff when the entry says the lines could not be read:
      - **If** the update only adds expectations → no gap. An additive change is one unless an added line disables or overrides an earlier expectation (a skip, an early return, a reassignment).
      - **Else** → the update removes or loosens an expectation. The tests step restores it and keeps the additions, because no code step may rewrite a planned test:
        - **If** a supplied earlier verify report of the group already logged `test-loosened` for that test → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: false``, because the tests step loosened it again, so the owner decides.
        - **Else** → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: true``, and name the test on the header's `Loosened` line, which sends it back to the tests step.
    - `Enforced: false` → record the reason in `Notes`. No gap.
-   - `Already landed` section → list each test, and the reason the tests step gave for its pass, in `Notes`. No gap.
+   - `Already landed` section → list each test and the tests step's reason in `Notes`. No gap.
    - A gap you leave `Fixable: false` is a `FAIL`.
-9. For each task, check that the codebase satisfies its `DONE WHEN` (a file exists, a signature matches, a test passes, a behaviour shows) and that the task has no test-first audit gap:
+9. For each task, check that the codebase satisfies its `DONE WHEN` and that the task has no test-first audit gap:
    - `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
    - A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
    - **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note, because an assumed accept is taken without the owner.
-   - **If** the task is satisfied → name its number on the header's `Tasks` line. The workflow ticks the plan.
+   - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`. **If** it is on the diff's `not shown whole` list → run `git diff` over the header's range first. A lowered ceiling is no gap. A raise with no `reason` change, and a task needing a raise with the file unchanged, keep their gap status.
+   - **If** the task is satisfied → name its number on the header's `Tasks` line.
    - **If** the task is not satisfied, or its work is missing:
      - Leave it off that line, and append its log entry.
      - **If** the gap is `Fixable: false` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
@@ -111,7 +113,7 @@ autoCompactWindow: 300000
     - Set `Fixable`:
       - **If** any of those gaps is `Fixable: true` → `true`.
       - **Else** → `false`.
-    - Set `Loosened` = the tests you logged `test-loosened` at `Fixable: true`, each as `` `{file}` `{name}` ``, comma-separated; `none` when there are none.
+    - Set `Loosened` = the tests logged `test-loosened` at `Fixable: true`, formatted as the header line shows.
     - Set `Verdict` from the `Fixable` values you decided, never from the report's `null`. First match wins:
       - **If** any unresolved gap is `Fixable: false` → `FAIL`.
       - **If** any unresolved gap is `Fixable: true` → `CONCERNS`.
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index b9930261f..6d99f496d 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -592,13 +592,13 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 
 ## 🧠 Step 5 — Plan Current
 
-1. Resolve the plan's base commit and collect the code landed since it:
+1. Resolve the plan's base and the code landed since:
    ```bash
-   "{BKIT}" branches anchor-read --file=docs/plans/{YYYYMM}/{FID}-plan.md --field=baseSha --against=origin/dev
+   "{BKIT}" branches anchor-read --file=docs/plans/{YYYYMM}/{FID}-plan.md --field=baseSha --against-dev-base
    ```
    Route:
    - **If** exit 12 → sub-step 2.
-   - **If** exit 0 → hold `value` as `BASE_SHA` → sub-step 3.
+   - **If** exit 0 → hold `value` as `BASE_SHA`, `against` as `CURRENT_AGAINST` → sub-step 3.
    - **Else** → **Failure Path**.
 2. The plan has no anchor. Finish the step with no agent and no artifact, and let its comment name the skip:
    ```bash
@@ -606,7 +606,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```
    Every outcome → Step 6.
 3. **Subagent:** Invoke `@bkit-build-plan-current` using `Agent` tool:
-   Context: You are a subagent in the Build phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. The plan was written against base commit `{BASE_SHA}`; judge it against `origin/dev`.
+   Context: You are a subagent in the Build phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. The plan was written against base commit `{BASE_SHA}`; judge it against `{CURRENT_AGAINST}`.
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md`.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md`.
 4. Finish:
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 49bf194c1..f6eb9549f 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -125,3 +125,4 @@
 {"schema":3,"ts":1796791927596,"kind":"friction","key":"owner-pause/design.draft","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.draft","description":"The design workflow stopped and asked the owner (`owner-pause` at design.draft).","source":"orchestrator","status":"OPEN","run":{"parentSha":"9c312645ee48d85416dd0585e3a9a09cc76044eb"},"recurrenceCount":1}
 {"schema":3,"ts":1797147596982,"kind":"friction","key":"owner-pause/design.draft","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.draft","description":"The design workflow stopped and asked the owner (`owner-pause` at design.draft).","source":"orchestrator","status":"OPEN","run":{"parentSha":"9c312645ee48d85416dd0585e3a9a09cc76044eb"},"recurrenceCount":2,"lastConfirmed":1797147596982}
 {"schema":3,"ts":1797149868674,"kind":"friction","key":"owner-pause/design.grill","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.grill","description":"The design workflow stopped and asked the owner (`owner-pause` at design.grill).","source":"orchestrator","status":"OPEN","run":{"parentSha":"9c312645ee48d85416dd0585e3a9a09cc76044eb"},"recurrenceCount":2,"lastConfirmed":1797149868674}
+{"schema":3,"ts":1797228030071,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":13,"lastConfirmed":1797228030071}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 04a02b025..47f041a39 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -10507,7 +10507,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 | **Pre-merge CI** | Ship re-resolves CI against the PR head it is about to merge (`bkit runs gate` at Step 10), not the read taken at Step 2: on Path B the Step 4 merge of `origin/dev` moves the head before `gh pr merge`, so the earlier read describes a SHA that is no longer being merged. A failed query is not a pass — an API error (403 on PAT scope, for one) is gate code 20, never green. Anything short of a `completed` run whose capstone concluded `success` refuses the merge. |
 | **Artifact tree** | A subagent's artifact is asserted under the working directory its dispatch supplied: `{WORKTREE_PATH}` for every worktree-phase agent, ship's included. The subagent's reported path is not evidence: the working-directory line in the dispatch Context is prose, and agents have written to the main checkout despite it. design / plan additionally assert no `{FID}` artifact is left untracked in the main checkout before the close squash — an untracked file at the same path makes `git merge --squash` fail with `untracked working tree files would be overwritten`. |
 | **Main-checkout staging** | Every `git add` and every `git commit` that targets the main checkout carries an explicit pathspec. `add` alone is not enough: a pathspec-less `git commit` commits the whole index, sweeping in work a user staged themselves. Worktree-phase `git add -A` is unrestricted, because that tree holds only this feature's work. |
-| **Close squash** | design / plan close, every runtime: `bkit branches land` fetches `origin/dev`, adds a detached `.worktrees/_land-{FID}` there, squashes `{BRANCH}` into it with `-X ours`, then appends back any `.jsonl` row the branch added that the squash dropped (a ledger without `merge=union`, e.g. a consumer's `.bkit/friction.jsonl`). Non-zero squash, staged non-doc files (`CLOSE_DOCS`; a staged path that is local `dev`'s own content — a branch carrying unpushed `dev` commits — is named as such, with the unpushed count and `git push origin dev`), or a staged `{FID}-design.md` / `{FID}-plan.md` blob that differs from the branch's → stop; nothing pushed, branch and worktree kept — presence on `dev` proves nothing on a re-run, and `-X ours` keeps `dev`'s side of a conflicting hunk. Roadmap row, then commit via `bkit ledgers commit --squash-of={BRANCH}` and `git push origin HEAD:dev`. Push rejected because `dev` moved → drop the throwaway worktree, refetch, rebuild, push again: `LAND_ATTEMPTS` pushes, waits doubling from `LAND_BACKOFF_START_S` to `LAND_BACKOFF_CAP_S` with jitter; all used → exit 8, nothing landed. A push with no server answer → exit 8, nothing landed, no PR. A server refusal → PR close (roadmap commit on the branch in the checkout holding it, push, open or reuse the PR, squash-merge; a refused merge on an OPEN PR → merge `origin/dev`'s `docs/` and ledger commits into the branch in the checkout holding it (ledger conflicts union, other `docs/` conflicts take `dev`; any other conflict → exit 17) and push, then retry on the same schedule, then exit 17 with the PR left open — never GitHub's server-side update-branch, which ignores `merge=union` and conflicts on every ledger both sides appended to). The throwaway worktree is removed on every path. `RUNTIME_DEVPUSHES=true` only, after landing: local `dev` fast-forwards to the landed commit when that is a pure fast-forward (`merge --ff-only` when the main checkout is on `dev`, else the pointer alone); local `dev` already past the landed commit and on `origin/dev` (a later close fast-forwarded it) → `current`; local-only commits on `dev` (listed as `origin/dev..dev`) or git refusing (an uncommitted edit the move would overwrite) skip it with a log line, never failing the close; then the workflow-created worktree and `feat/{FID}` go. Nothing is deleted until `origin/dev` holds the branch's work: any file the branch changed that differs on `origin/dev` (`.jsonl`: any line the branch added that `origin/dev` lacks; `docs/roadmap.md` excepted) → exit 18, branch and worktree kept; uncommitted or untracked files in `.worktrees/{FID}` (the `bkit.workflows.worktree.copy` entries and `.bkit/.env` excepted) → close succeeds, worktree and branch kept (`worktree.reason: uncommitted`) with the file list logged. The main checkout is never written to: the `close-transport` row is written only when the run's own checkout is the branch (`RUNTIME_DEVPUSHES=false`); otherwise its `shape` / `sha` / `scan` go to a log line and the cross-check reads the landed commit's copy. Gate 12 reads `status.jsonl` from `origin/dev` (`bkit steps gate --ref=origin/dev`), so it passes whether or not local `dev` moved. |
+| **Close squash** | design / plan close, every runtime: `bkit branches land` fetches `origin/dev`, adds a detached `.worktrees/_land-{FID}` there, squashes `{BRANCH}` into it with `-X ours`, then appends back any `.jsonl` row the branch added that the squash dropped (a ledger without `merge=union`, e.g. a consumer's `.bkit/friction.jsonl`). Non-zero squash, staged non-doc files (`CLOSE_DOCS`; a staged path that is local `dev`'s own content — a branch carrying unpushed `dev` commits — is named as such, with the unpushed count and `git push origin dev`), or a staged `{FID}-design.md` / `{FID}-plan.md` blob that differs from the branch's → stop; nothing pushed, branch and worktree kept — presence on `dev` proves nothing on a re-run, and `-X ours` keeps `dev`'s side of a conflicting hunk. Roadmap row, then commit via `bkit ledgers commit --squash-of={BRANCH}` and `git push origin HEAD:dev`. Push rejected because `dev` moved → drop the throwaway worktree, refetch, rebuild, push again: `LAND_ATTEMPTS` pushes, waits doubling from `LAND_BACKOFF_START_S` to `LAND_BACKOFF_CAP_S` with jitter; all used → exit 8, nothing landed. A push with no server answer → exit 8, nothing landed, no PR. A server refusal → PR close (roadmap commit on the branch in the checkout holding it, push, open or reuse the PR, squash-merge; a refused merge on an OPEN PR → merge `origin/dev`'s `docs/` and ledger commits into the branch in the checkout holding it (ledger conflicts union, other `docs/` conflicts take `dev`; any other conflict → exit 17) and push, then retry on the same schedule, then exit 17 with the PR left open — never GitHub's server-side update-branch, which ignores `merge=union` and conflicts on every ledger both sides appended to). The throwaway worktree is removed on every path. `RUNTIME_DEVPUSHES=true` only, after landing: local `dev` fast-forwards to the landed commit when that is a pure fast-forward (`merge --ff-only` when the main checkout is on `dev`, else the pointer alone); local `dev` already past the landed commit and on `origin/dev` (a later close fast-forwarded it) → `current`; local-only commits on `dev` (listed as `origin/dev..dev`) or git refusing (an uncommitted edit the move would overwrite) skip it with a log line, never failing the close; then the workflow-created worktree and `feat/{FID}` go. Nothing is deleted until `origin/dev` holds the branch's work: any file the branch changed that differs on `origin/dev` (`.jsonl`: any line the branch added that `origin/dev` lacks; `docs/roadmap.md` excepted) → exit 18, branch and worktree kept; uncommitted or untracked files in `.worktrees/{FID}` (excepted: the `bkit.workflows.worktree.copy` entries, `.bkit/.env`, and, when they are the only change and nothing is staged, the `engine-call` rows the engine appended after `HEAD` to the run's `status.jsonl`) → close succeeds, worktree and branch kept (`worktree.reason: uncommitted`) with the file list logged. The main checkout is never written to: the `close-transport` row is written only when the run's own checkout is the branch (`RUNTIME_DEVPUSHES=false`); otherwise its `shape` / `sha` / `scan` go to a log line and the cross-check reads the landed commit's copy. Gate 12 reads `status.jsonl` from `origin/dev` (`bkit steps gate --ref=origin/dev`), so it passes whether or not local `dev` moved. |
 ```
 
 ### tracker-writes-are-best-effort
@@ -11795,7 +11795,7 @@ Put each `READ` / `UPDATE` line for these documents in the task that needs it.
 **Role:** Senior reviewer judging whether changes landed since the plan was written leave it executable.
 **Evidence not distance:** A task is affected only where a path, symbol, signature or contract it depends on has moved. Commit count and elapsed time never decide the verdict.
 For each task block in the plan, record the paths, symbols and commands that its `CREATE`, `READ`, `UPDATE`, `DELETE` and `DONE WHEN` fields depend on. Together they are the task's in-scope set.
-[narrow-text-search-first] Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against=origin/dev`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...origin/dev`, with that task's matched paths, needles and diff hunks.
+[narrow-text-search-first] Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against={CURRENT_AGAINST}`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, with that task's matched paths, needles and diff hunks.
 **If** no task is printed → no task is affected, which ends in `Verdict` = `PASS`. Read no diff.
 **Else** → continue with the printed tasks only.
 [command-output] For each matched task, read the diff hunks that `currency` printed. Read no path outside that task's matched set.
@@ -11927,15 +11927,15 @@ Give it that name as one literal string, not a name built when the tests run (a
 ```text
 **Role:** Senior verifier checking that plan deliverables actually exist in the codebase.
 Each `{log entry}` is the gap's report `logLine`, with your decided `Fixable: true` or `Fixable: false` in place of the engine's `Fixable: null`.
-Each entry ends `— Fixable: true` or `— Fixable: false`, because the gap remediation reads that ending.
+Each entry ends `— Fixable: true` or `— Fixable: false`.
 Determine `Mode` from input Context (`Group` or `Holistic`).
 **If** `Mode` = `Group`:
 The supplied briefs' task blocks are the work.
-Judge them against the supplied group diff (the changes since the group started), not the whole branch.
+Judge them against the supplied group diff, not the whole branch.
 **If** a brief has a `Deviations` section → judge the tasks it names as the owner's instructions there direct.
 Check that every task field and gate maps to real changes in the codebase.
 Find missing components, skipped steps and unimplemented edge cases.
-A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group there is no group gate, so the holistic gate and the build's final test run cover a failing test.
+A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group, the holistic gate and the final test run cover it.
 **If** `Mode` = `Holistic`:
 Run the same task and gate check across every group of the plan.
 Check the integration between groups:
@@ -11944,26 +11944,28 @@ The API contracts match.
 Shared state is consistent.
 Cross-domain boundaries are respected.
 Log each integration gap as one gap: append `INTEGRATION: {what does not work together, naming the groups or tasks} — Fixable: true|false` with Bash `echo >>`, and describe it under `Integration Gaps`.
-`Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`, because the holistic fix round closes it.
+`Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`.
 **If** a supplied decision record accepts the gap → no gap. Name the record in `Notes`.
+A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`.
 **If** a test-first audit report is supplied (its header has `Enforced`, `Verdict` and `Gaps`) → decide each of its gaps. A gap's `fixable` stands unless it is `null`. Decide each `null` one from the diff it names:
 `delete-still-referenced` → read each hit:
 **If** the hit is a different thing with the same name → no gap.
 **Else** → `Fixable: true`.
-`Unproven` section → list each test in `Notes`. No gap: the engine could not prove that test red before its code existed, and the owner answers it once, at the end of the build.
+`Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
 `Updated tests` section → each test is an existing test the tests step changed. Its entry carries the engine's line diff of the test's own lines since `base`, and says whether the change is additive (no line removed). Read that diff, and the supplied group diff when the entry says the lines could not be read:
 **If** the update only adds expectations → no gap. An additive change is one unless an added line disables or overrides an earlier expectation (a skip, an early return, a reassignment).
 **Else** → the update removes or loosens an expectation. The tests step restores it and keeps the additions, because no code step may rewrite a planned test:
 **If** a supplied earlier verify report of the group already logged `test-loosened` for that test → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: false``, because the tests step loosened it again, so the owner decides.
 **Else** → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: true``, and name the test on the header's `Loosened` line, which sends it back to the tests step.
 `Enforced: false` → record the reason in `Notes`. No gap.
-`Already landed` section → list each test, and the reason the tests step gave for its pass, in `Notes`. No gap.
+`Already landed` section → list each test and the tests step's reason in `Notes`. No gap.
 A gap you leave `Fixable: false` is a `FAIL`.
-For each task, check that the codebase satisfies its `DONE WHEN` (a file exists, a signature matches, a test passes, a behaviour shows) and that the task has no test-first audit gap:
+For each task, check that the codebase satisfies its `DONE WHEN` and that the task has no test-first audit gap:
 `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
 A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
 **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note, because an assumed accept is taken without the owner.
-**If** the task is satisfied → name its number on the header's `Tasks` line. The workflow ticks the plan.
+A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`. **If** it is on the diff's `not shown whole` list → run `git diff` over the header's range first. A lowered ceiling is no gap. A raise with no `reason` change, and a task needing a raise with the file unchanged, keep their gap status.
+**If** the task is satisfied → name its number on the header's `Tasks` line.
 **If** the task is not satisfied, or its work is missing:
 Leave it off that line, and append its log entry.
 Update **Create** via `Edit`:
@@ -11971,13 +11973,13 @@ Set `Failures` = the count of unresolved gaps.
 Set `Fixable`:
 **If** any of those gaps is `Fixable: true` → `true`.
 **Else** → `false`.
-Set `Loosened` = the tests you logged `test-loosened` at `Fixable: true`, each as `` `{file}` `{name}` ``, comma-separated; `none` when there are none.
+Set `Loosened` = the tests logged `test-loosened` at `Fixable: true`, formatted as the header line shows.
 Set `Verdict` from the `Fixable` values you decided, never from the report's `null`. First match wins:
 **If** any unresolved gap is `Fixable: false` → `FAIL`.
 **If** any unresolved gap is `Fixable: true` → `CONCERNS`.
 **If** `Mode` = `Holistic` **and** the `Groups Verified` count differs from the plan's group count → `CONCERNS`.
 **Else** → `PASS`.
-`Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is never a gap by itself: judge the rewritten test as you judge a new planned test of its task, against that task's `DONE WHEN` and its `Derived Test Matrix` row, and list it in `Notes`.
+`Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is no gap by itself: judge it as a new planned test of its task (its `DONE WHEN` and `Derived Test Matrix` row), and list it in `Notes`.
 ```
 
 #### bkit-debug-abort-handover
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index 91759faaf..b44fe3f2d 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -364,7 +364,7 @@ The task executor and gap remediator pass a supplied helper identity to the gene
 | Agent | Scope |
 | --- | --- |
 | `bkit-build-plan-convert` | Write the plan's `Agent Execution Runbook` as groups of task blocks when `bkit tests plan-check` finds none, from whatever input arrives in `build-input-{RUN}.md` (session prompt, issue text, plan as it arrived) and the plan file. Keeps every section outside the runbook; with no plan file it creates `Context`, `Narrative`, `Success Criteria` and `Out of Scope`, the last three copied word for word from the inputs when they carry them. Keeps every end state and test the inputs name, tightened and never weakened. Same scope: adds no work the issue or plan does not ask for, drops none. Group and task caps: the `bkit.workflows.tasks` values the workflow passes in Context. The plan's `Derived Test Matrix` keeps a `Task` column beside `Test description`, `Type` and `Target file`, each cell naming the one runbook task that lands that row's test. Names only files it opened; a symbol it did not find → the file alone. A `NEW` `Reuse Inventory` row per `CREATE` file. Never writes `TEST EXCEPTION` of its own and never authors a `bkit:anchor` block; copies each `TEST EXCEPTION` an input writes word for word (a request the owner confirms at the build's Decision Pause). Where the plan and the issue disagree, the plan wins. Runs the check command the orchestrator supplies, at most 3 times. No verdict header. |
-| `bkit-build-plan-current` | Judge whether changes landed on `origin/dev` since the plan's `bkit:anchor` `baseSha` leave its tasks executable. Runs `bkit tasks currency --plan= --base={BASE_SHA} --against=origin/dev` — the engine records each task's in-scope paths and symbols in the plan block and prints only the tasks whose path or symbol moved in `{BASE_SHA}...origin/dev`, each with its matched paths, needles and diff hunks — and reads those hunks only, no whole-range diff, no path outside a matched set. Same output shape as `bkit-build-challenge-*`: header count + one append-only findings section. `Executable` tasks are not findings and are not logged; `Reword` / `Broken` are, and `Affected` = their count. PASS = no affected task; CONCERNS = any `Reword`; FAIL = any `Broken`. All three are advisory — build proceeds on every verdict and `@bkit-build-plan-tasks` reads the findings as its currency input. Judges the plan against the codebase — the design doc is not an input and a superseded design is not a finding. Commit distance and elapsed time never carry the verdict. Does not revise the plan: remediation is a `/bkit-plan` re-run, never `bkit-plan-update` from build. |
+| `bkit-build-plan-current` | Judge whether changes landed since the plan's `bkit:anchor` `baseSha` on the `dev` the branch is based on (`CURRENT_AGAINST`, from build Step 5's `anchor-read --against-dev-base`) leave its tasks executable. Runs `bkit tasks currency --plan= --base={BASE_SHA} --against={CURRENT_AGAINST}` — the engine records each task's in-scope paths and symbols in the plan block and prints only the tasks whose path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, each with its matched paths, needles and diff hunks — and reads those hunks only, no whole-range diff, no path outside a matched set. Same output shape as `bkit-build-challenge-*`: header count + one append-only findings section. `Executable` tasks are not findings and are not logged; `Reword` / `Broken` are, and `Affected` = their count. PASS = no affected task; CONCERNS = any `Reword`; FAIL = any `Broken`. All three are advisory — build proceeds on every verdict and `@bkit-build-plan-tasks` reads the findings as its currency input. Judges the plan against the codebase — the design doc is not an input and a superseded design is not a finding. Commit distance and elapsed time never carry the verdict. Does not revise the plan: remediation is a `/bkit-plan` re-run, never `bkit-plan-update` from build. |
 | `bkit-build-install-skills` | Identify and install relevant skills via `npx skills find`/`add`: quality-hurdle the source (official publisher, or 1000+ installs / 100+ stars), install one named skill per gap, report provenance. |
 | `bkit-build-plan-tests` | Write one task group's planned tests — every `TEST FIRST` test of the task blocks in the brief `bkit context brief --group --tests-only --file` writes, which leaves out the tests the group's red rows already proved. Each test fails on the behaviour its `fails on` text names, is lint-clean, and never names a test the task's `TEST EXCEPTION` names; no stub and no source code (`steps finish --step=build-plan-tests --plan` refuses a diff touching any other file, exit 15). Flat log `build-plan-tests-{GROUP}-log.md`: ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists; `bkit tests red` records the test `passed-accepted`), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tests left; the workflow re-runs the tests half once with a fresh brief. Re-invoked with a red report → rewrites only the tests it lists as `vacuous`, `missing`, `no-report` or `lint`. Never runs `bkit tests red` itself; the orchestrator runs it once per group after the step. |
 | `bkit-build-plan-tasks` | Execute one task group — the task blocks in the brief `bkit context brief --next` writes; earlier tasks in the brief are context only; the brief's `Deviations` section, when present, is the owner's run instruction, applied to the tasks it names. An existing log is kept and its `Verdict` reset to `PENDING`. Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tasks neither `DONE` nor `BLOCKED` → stop after the current task's log line; the workflow re-runs the group once with a fresh brief, not as a failed attempt. The group's `TEST FIRST` tests are already on disk, written by `bkit-build-plan-tests` and recorded red by the engine before this step: makes them pass and never edits, renames, moves or deletes a planned test or a `TEST EXCEPTION` field (`steps finish` refuses the step when a planned test case differs from its baseline, exit 11); the engine assigns a refused rewrite to a takeover task, whether its owner is done or open; a test recorded `passed-accepted` → `DONE — TASK {N}: already landed` when `DONE WHEN` already holds with no task code written; never undoes code to force a red (`.bkit/workflows.md` § Test-first). Honours the brief's `Reuse Inventory` rows and `Architecture` entries at the only point the decision can still be quietly discarded — `EXTEND` row modifies named artifact, never a parallel file; rows or entries the brief left out (8 KB work cap) → reads the plan section it names; reusable artifact found mid-build folds in, never forks; reads each task's `DONE WHEN` field as the completion criterion to satisfy; modify source; write stub artifact first then incremental `Task Log` entries — one `DONE — TASK {N}:` or `BLOCKED — TASK {N}:` line per task at line start, which the next brief reads to skip finished tasks. Reads `build-plan-current.md` when present: findings are fact, plan is intent — `Reword` tasks build at the paths the report names as current, `Broken` tasks whose work already landed log `DONE — TASK {N}: already landed`, the rest build the intent against current code. Never edits the plan file; tasks absent from the findings follow plan wording verbatim. Does not tick plan checkboxes (verify owns that). Does not write `docs/deferrals.jsonl` — a blocked task is a `BLOCKED` log line for verify to catch, not a deferral. |
diff --git a/.bkit/stats.jsonl b/.bkit/stats.jsonl
index 13d195847..008a1a46f 100644
--- a/.bkit/stats.jsonl
+++ b/.bkit/stats.jsonl
@@ -861,3 +861,7 @@
 {"schema":3,"ts":1797153949291,"kind":"compliance","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-close-workflow"},"summary":"Compliance rule skip-ci-not-head recorded verdict pass for design.","run":{"parentSha":"fe8c0c56faa82adc6c9bd871b3ddfad79252251c"},"rule":{"id":"skip-ci-not-head","verdict":"pass"}}
 {"schema":3,"ts":1797153966145,"kind":"counter","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-close-workflow"},"summary":"Workflow design close recorded counter DESIGN_ATTEMPT=1.","run":{"parentSha":"fe8c0c56faa82adc6c9bd871b3ddfad79252251c"},"counter":{"name":"DESIGN_ATTEMPT","value":1,"source":"shell-bus"}}
 {"schema":3,"ts":1797153966146,"kind":"outcome","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-close-workflow"},"summary":"Workflow design close ended done at fe8c0c56faa82adc6c9bd871b3ddfad79252251c.","run":{"parentSha":"fe8c0c56faa82adc6c9bd871b3ddfad79252251c"},"time":{"start":1796782127000,"end":1797153949000,"totalMinutes":6197},"ending":"done","lines":{"total":{"added":13068,"deleted":3753,"changed":16821,"files":412},"code":{"added":4178,"deleted":1221,"files":109},"tests":{"added":6448,"deleted":350,"files":36},"docs":{"added":2442,"deleted":2182,"files":267},"merges":0},"steps":{"total":{"n":14,"totalMinutes":107.4},"byStep":{"design-start-workflow":{"n":2,"totalMinutes":0.6},"design-worktree-setup":{"n":2,"totalMinutes":0.2},"design-grill":{"n":1,"totalMinutes":48.6},"design-brainstorm-ideate":{"n":1,"totalMinutes":5.7},"design-generate":{"n":1,"totalMinutes":7.7},"design-review":{"n":1,"totalMinutes":10.5},"design-spike":{"n":1,"totalMinutes":23},"design-apply-review":{"n":1,"totalMinutes":8.3},"design-organise":{"n":1,"totalMinutes":2.1},"design-summary":{"n":1,"totalMinutes":0.2},"design-workstream-suggest":{"n":1,"totalMinutes":0.3},"design-close-workflow":{"n":1,"totalMinutes":0.2}}},"ledgers":{"deferrals":{"repo":658,"added":7},"failures":{"repo":337,"added":0},"friction":{"added":2}},"context":{"host":"claude-code","byAgent":{"bkit-design-generate":{"peak":183700,"runs":1},"bkit-design-update":{"peak":172806,"runs":1},"bkit-design-review-1":{"peak":204996,"runs":1},"bkit-design-brainstorm-ideate-1":{"peak":108442,"runs":1},"bkit-design-review-2":{"peak":138582,"runs":1},"bkit-design-brainstorm-ideate-3":{"peak":111069,"runs":1},"bkit-design-spike":{"peak":205632,"runs":1},"bkit-design-brainstorm-ideate-2":{"peak":56184,"runs":1},"bkit-design-organise":{"peak":78174,"runs":1}}},"models":[{"role":"main","host":"claude-code","model":"claude-opus-5-5","effort":"medium","agent":null,"source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-5","effort":"high","agent":"bkit-design-generate","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-5","effort":"high","agent":"bkit-design-update","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-5","effort":"xhigh","agent":"bkit-design-review-1","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-5","effort":"high","agent":"bkit-design-brainstorm-ideate-1","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-5","effort":"xhigh","agent":"bkit-design-review-2","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-5","effort":"high","agent":"bkit-design-brainstorm-ideate-3","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-5","effort":"high","agent":"bkit-design-spike","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-5","effort":"high","agent":"bkit-design-brainstorm-ideate-2","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-5","effort":"high","agent":"bkit-design-organise","source":"read"}]}
+{"schema":3,"ts":1797218689359,"kind":"compliance","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-close-workflow"},"summary":"Compliance rule no-mirror-edit recorded verdict pass for plan.","run":{"parentSha":"f971c8bca485ec33f78fdf9bc79f86a9990dca7c"},"rule":{"id":"no-mirror-edit","verdict":"pass"}}
+{"schema":3,"ts":1797218689360,"kind":"compliance","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-close-workflow"},"summary":"Compliance rule skip-ci-not-head recorded verdict pass for plan.","run":{"parentSha":"f971c8bca485ec33f78fdf9bc79f86a9990dca7c"},"rule":{"id":"skip-ci-not-head","verdict":"pass"}}
+{"schema":3,"ts":1797218693950,"kind":"counter","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-close-workflow"},"summary":"Workflow plan close recorded counter PLAN_ATTEMPT=1.","run":{"parentSha":"f971c8bca485ec33f78fdf9bc79f86a9990dca7c"},"counter":{"name":"PLAN_ATTEMPT","value":1,"source":"shell-bus"}}
+{"schema":3,"ts":1797218693951,"kind":"outcome","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-close-workflow"},"summary":"Workflow plan close ended done at f971c8bca485ec33f78fdf9bc79f86a9990dca7c.","run":{"parentSha":"f971c8bca485ec33f78fdf9bc79f86a9990dca7c"},"time":{"start":1797216026000,"end":1797218689000,"totalMinutes":44.4},"ending":"done","lines":{"total":{"added":0,"deleted":0,"changed":0,"files":0},"code":{"added":0,"deleted":0,"files":0},"tests":{"added":0,"deleted":0,"files":0},"docs":{"added":0,"deleted":0,"files":0},"merges":0},"steps":{"total":{"n":8,"totalMinutes":31.5},"byStep":{"plan-start-workflow":{"n":1,"totalMinutes":0.1},"plan-worktree-setup":{"n":1,"totalMinutes":0.1},"plan-generate":{"n":1,"totalMinutes":3.9},"plan-fetch-context":{"n":1,"totalMinutes":0.5},"plan-review":{"n":1,"totalMinutes":13.4},"plan-apply-review":{"n":1,"totalMinutes":12.4},"plan-summary":{"n":1,"totalMinutes":0.3},"plan-close-workflow":{"n":1,"totalMinutes":0.8}}},"ledgers":{"deferrals":{"repo":655,"added":5},"failures":{"repo":337,"added":0},"friction":{"added":0}},"plan":{"source":"file","total":{"tasks":8,"kb":90},"groups":[{"tasks":[{"tests":2,"testFiles":2},{"tests":6,"testFiles":2},{"tests":5,"testFiles":3},{"tests":1,"testFiles":1},{"tests":1,"testFiles":1}]},{"tasks":[{"tests":4,"testFiles":2},{"tests":1,"testFiles":1},{"tests":0,"testFiles":0}]}]},"context":{"host":"claude-code","byAgent":{"bkit-plan-review-1":{"peak":263302,"runs":1},"bkit-plan-generate":{"peak":266930,"runs":1},"bkit-plan-review-2":{"peak":266010,"runs":1},"bkit-plan-scope-check":{"peak":153137,"runs":1},"bkit-plan-update":{"peak":219941,"runs":1}}},"models":[{"role":"main","host":"claude-code","model":"claude-opus-5-5","effort":"medium","agent":null,"source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-5","effort":"xhigh","agent":"bkit-plan-review-1","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-5","effort":"high","agent":"bkit-plan-generate","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-5","effort":"xhigh","agent":"bkit-plan-review-2","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-5","effort":"medium","agent":"bkit-plan-scope-check","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-5","effort":"high","agent":"bkit-plan-update","source":"read"}]}
diff --git a/.bkit/version b/.bkit/version
index 41c1aeda5..39f95c0f2 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "f302f9b80b0e246372dda0a9fdab43061bd435ebf8a7cab2e9bf6e68134813d1",
     ".claude/commands/bkit-auto.md": "2c300fbc7535e789c855bf65f0732c98362257f19052137b5dfd6311f1af7127",
-    ".claude/commands/bkit-build.md": "8429d7a9bbc5674b714fbea54bb12d13b727577fb72254279ae22a2387d302e5",
+    ".claude/commands/bkit-build.md": "cb39cd5b483807b7bcb7bcdbbd3aaf27d97ff67833bbfa790498fdfecc8c463b",
     ".claude/commands/bkit-debug.md": "9a864abed56a684078a89ad4384d68be0cabeef7291951d2474e3a33c48511e3",
     ".claude/commands/bkit-design.md": "9b9bb9f8169a58bc62799d09a1340b8d90a50685a223a98fc9767249f5348661",
     ".claude/commands/bkit-plan.md": "846e158ccea1904969356d263ad2f3b91e6d0f3f4bb58edff175bec4786742e5",
@@ -21,7 +21,7 @@
     ".claude/agents/bkit-build-challenge-2.md": "2512c68e28fed0c5f9dd7e623570c1b09800585a16490085ed1973634239eaa5",
     ".claude/agents/bkit-build-install-skills.md": "68ba8b4919c8c6a021a9a36f10675532c9bd9f24c0910bac2fae060ec778616c",
     ".claude/agents/bkit-build-plan-gaps-remediate.md": "fa904207992738587ebf3512f3393d54ac69a101a9633e428f99debb56ccc435",
-    ".claude/agents/bkit-build-plan-verify.md": "ce451f7bc06c3de052c8495e2f55904c16a7eaa271f8d601f7ed30daa5bafeca",
+    ".claude/agents/bkit-build-plan-verify.md": "f6eb13ae7a9c00ca4bf7bf2ca2184bc40566abb7d9b1aebd175766913d0f9b34",
     ".claude/agents/bkit-debug-abort-handover.md": "41290d660abf1af6d4ed3f92911a76ecf2c493d247462acef0589cd2de4b1a1a",
     ".claude/agents/bkit-debug-failure-diagnose.md": "afec54cb0180bb77489c0be0d42a89510eb5c5f4da6f865abfa37f67d233870d",
     ".claude/agents/bkit-debug-failure-remediate.md": "58c63015437327bfbfcee01f4c198b5c88d0e464bd6bad0198aa9934ab8d11cd",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "4166fcc15da448a7ffabf3fe766cdad79533ae5237b8f762259320a0b23c4d03",
     ".claude/agents/bkit-utility-update-documentation.md": "c9f22ed8ab44d95b75a27b81fbc665a768b3a037fef4b52b52c0df54b41e7955",
     ".cursor/commands/bkit-auto.md": "3f060dd5776b5bb7ba87cd6dd070a454baad42d8b75726aed456d4206272106b",
-    ".cursor/commands/bkit-build.md": "2bb0ab86d4c538b99078bafbb4429b2016b612dbef50c05331b2894e19c80660",
+    ".cursor/commands/bkit-build.md": "03b1c3f9139710cb5177b3e3670a345194b37d3b46e0346c0431eff0b3ed12e6",
     ".cursor/commands/bkit-debug.md": "23df843fce5a4744d2899f7687ba0dd102a06714e9b55415d8a9603fbf357f0c",
     ".cursor/commands/bkit-design.md": "7611f291ce4159fe5a99e0236583ce9b8866535cf4abe28b3fc92bceec2b1a92",
     ".cursor/commands/bkit-plan.md": "f20e68baf66df7aff2f229335531beddfb28ed480d9767a6f0796af5c2430f56",
@@ -53,7 +53,7 @@
     ".cursor/agents/bkit-build-challenge-2.md": "c84e4c1059f99b9a4475e4c4c61ac69ce50ee0f4f93aa8075a4cf694f2420c1a",
     ".cursor/agents/bkit-build-install-skills.md": "ddcda6288687b0559cddebd0a01753feb411778b4e3262194dbb627f5123c9b8",
     ".cursor/agents/bkit-build-plan-gaps-remediate.md": "2dd9a4684e85999a040df0cf81be0c08d2d33c848f11b7308680fe898462cd10",
-    ".cursor/agents/bkit-build-plan-verify.md": "ca5db7a338b8ae7c18ba9e6a514cefbe4884498c89620d84c8c4e61e0ed78c61",
+    ".cursor/agents/bkit-build-plan-verify.md": "5cab9539385bb8744deb9ac7bc0947935b375857d30e03c5359221da463ebdd8",
     ".cursor/agents/bkit-debug-abort-handover.md": "f121e816cf473e2ffc5cd15be88232d7320826e50f9ca32bc70c0d9c83700178",
     ".cursor/agents/bkit-debug-failure-diagnose.md": "67a2eeaf23495ad9114a9bd0b71a1402768de0989480c6d964e89257cf495951",
     ".cursor/agents/bkit-debug-failure-remediate.md": "35a5ec36bb296b93950408f3ef9b780940dd015526544fcf4114392428c8bb47",
@@ -79,7 +79,7 @@
     ".opencode/agents/bkit-build-challenge-2.md": "efb311c27af98553d83b6d8472018f2ee1f9479ebd2245b9395d88f18ece0d70",
     ".opencode/agents/bkit-build-install-skills.md": "0708da65441cd8554bf20b19bdcdb7dd81efd95346ec9a8721b52a33d4b2378a",
     ".opencode/agents/bkit-build-plan-gaps-remediate.md": "45cd5a59ca3b272a7c2c54c2ebf3fead4ea8a5365ffa50bb8978b64c7b1a82b7",
-    ".opencode/agents/bkit-build-plan-verify.md": "8fc34baf1908c08a22f5030d16446fd66656be4b3b4bc8a14a1dc9302cce2828",
+    ".opencode/agents/bkit-build-plan-verify.md": "56e256345bcf7eff2ed620a306fa303df543a1eeb000da8b954105b78661b7b6",
     ".opencode/agents/bkit-debug-abort-handover.md": "1292bda556da8b149b173a08fcc0033c7f309a160f596331c75185da08e74a3c",
     ".opencode/agents/bkit-debug-failure-diagnose.md": "d5ce258727e22b8f186d39be0fd7a9cad00ca1a6a44b276c5686c44e56f8b726",
     ".opencode/agents/bkit-debug-failure-remediate.md": "df880cc17ce864db4a709faef591e1d2433c346d288084dd0289791c8177583d",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "7d0f6969f0265445abf4ed67f512f2ef834d713e45210c8b4e20eebbe44766b1",
     ".opencode/agents/bkit-utility-update-documentation.md": "b8f988c3799f957eb310afc2eed7426af440779ff0a3fa617361353fd2ee8922",
     ".opencode/commands/bkit-auto.md": "77965a2b31df89e1a9fbd1b49dfbe3586dc2c1d4f1cf6fa5391172f78372cebf",
-    ".opencode/commands/bkit-build.md": "2a60d8fcfb620b21251ff1b1a4c294bc101dd8350e20e8186f7743f3c585f5df",
+    ".opencode/commands/bkit-build.md": "6b4791725cb7aa8684f2ceff756ec88553e0968854e814020e6ed97bdd0faf0f",
     ".opencode/commands/bkit-debug.md": "794267f8d17b54bdcd94cda449334327347225e2bd28de67def9a79acde9f232",
     ".opencode/commands/bkit-design.md": "531f67fde64efdfbbff73911d8a55a0d7dde4b907c60dab0beb2b18d994b643d",
     ".opencode/commands/bkit-plan.md": "6876dfdeac8cb188df20114853131c7689a0b196d91170527291790b54a8c6ff",
@@ -110,16 +110,16 @@
     ".claude/agents/bkit-design-spike.md": "6acfabe57fef9612a88771edd8f67d1008e7845e33da44f4097d39af4296b7c2",
     ".cursor/agents/bkit-design-spike.md": "29ce7e3ea5335b3a2e3bdc90e977db80e918d879877bb12d989347a06d1588e8",
     ".opencode/agents/bkit-design-spike.md": "448f0549c2b7df3e046f76738bbcb65f6905df49d952944a85f111b44ab29388",
-    ".claude/agents/bkit-build-plan-current.md": "3e2d28d2a2db50571ae30119a2e02b0922cbbb830aa6324bab9fab04f8c8b63e",
-    ".cursor/agents/bkit-build-plan-current.md": "4e4e20c0f0ec3f20112ecf2587537112ffa0e08ce500627a4cec655896c13ba1",
-    ".opencode/agents/bkit-build-plan-current.md": "6e6b67100ec7a189dc5591f9e19e71b02032dc166f1d4ce3fc216f8af1a99d33",
+    ".claude/agents/bkit-build-plan-current.md": "b48763627fe80d43765bc372e009a7e9b908423db97e91ec92f8da4dfa0eb726",
+    ".cursor/agents/bkit-build-plan-current.md": "07084679e94dabb3a141711356c7fd684a913f0b5c40966d5a8b834b29a0e6a3",
+    ".opencode/agents/bkit-build-plan-current.md": "d5ceff3e24e270b9175111edfd0aae58ba3a0a9b4754100a2595d54ed0aaf51f",
     "package.json": "a0cebac668584ed5f2f314a6de9c1304a20e0b4a505bd9119ab2489272a1dd2c",
     ".codex/agents/bkit-build-challenge-1.toml": "f2ed38b2b25673af85382f8c945a04c642b80ebb55f7e62c5e793c947ac74fcd",
     ".codex/agents/bkit-build-challenge-2.toml": "a5b364d194c70d0eb75ab070bd9ead935a87f45e58969bd5513bb3cfd064a4ee",
     ".codex/agents/bkit-build-install-skills.toml": "4176cd2aae9844d1f43075cc8d5bd3a43f92504409234c393233d2a36ff6a57d",
-    ".codex/agents/bkit-build-plan-current.toml": "9c3654bc337c267d94180b120cae0fd16d76628d08b93cfdaa50936f0c8a2e17",
+    ".codex/agents/bkit-build-plan-current.toml": "c85145d717ee2a5f39d472714a4807179563bac4d44c28f9cea268b556753724",
     ".codex/agents/bkit-build-plan-gaps-remediate.toml": "630c3e354d0371e33d4aefc2dd031905f2fa184cc5f44b66cde3f900070772c3",
-    ".codex/agents/bkit-build-plan-verify.toml": "ae55f1cede71ad42a02abf42b7639e0a9dd7180f5c2165fa85e4d17138584324",
+    ".codex/agents/bkit-build-plan-verify.toml": "6f439cdef68da4156706871e10b0cf85c83a47e4c7ba1791c26bb83108d4dfe6",
     ".codex/agents/bkit-debug-abort-handover.toml": "b4615a7e65b82f16e8dc7b24b569f475ee6704ccd8fc6e415d25dd6f938a9df0",
     ".codex/agents/bkit-debug-failure-diagnose.toml": "e88971c5cf936188e70af4f2ba226964711309224c37ffa94c515da5d68662b9",
     ".codex/agents/bkit-debug-failure-remediate.toml": "30092bd1c3cb3cca7fbed86ca1387d369cbfdb7cabcbbb5f4c0046219e5eda5b",
@@ -209,9 +209,9 @@
     ".bkit/install.md": "03111b13ce5931717f85be756d4882dd9cc417fc529d4dbdc20c850ebedefde4",
     ".bkit/jsonl.md": "38091f78746f00ec8e340992853238c894cdde2c27c96cc2b7222f0f5a21f80b",
     ".bkit/providers.md": "c2dd248c899bfec12f7ed92e521afa642d52cc46ce8b0fe2e427cb690d993db7",
-    ".bkit/prompts.md": "6f4ac543b5996bda844a60be25ecc4fb4d31beb2289cd22a72524a2dd5a08570",
+    ".bkit/prompts.md": "498d16eb248a3c36665408fddc3b6a18b2f926f8082079cf2534e36af2c6350b",
     ".bkit/trackers.md": "fc5e4dfd2328c855ee14f9608c7f09110accd4308fbf4ed8139ccab8f5922ee4",
-    ".bkit/workflows.md": "b7da6f10d424f3bf755b95f90913ec76381c92c32a152f9c82b24b0c4e99701b",
+    ".bkit/workflows.md": "6f318af80d5835df60b8fe9cf8025d9e800a643885aa43e104eb72a690417d9f",
     ".bkit/README.md": "8c07b62f9bab1bf0e28e21ddb52f6930bfd212ffa396f6b9a3d77b7d7cbf585b",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "e07add463d6b376a8bf10d293dee8fb5a06b09f9c1436173348f38f543fdb427",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
     ".opencode/plugin/bkit-rules.js": "7b86e2f97ae16d1e6354ae94b16bad10e65b7758148d23331c20bf053e86949c",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "9aa59531235ae8ece1fa2bcde2927ea54eca7ebe86e0e312f4e4933a15cfbf4c",
+    ".bkit/cli.md": "a37f501aff97de89fa4fbdff243ebe1602eeb30584a183c2360fc28f3e9a3fb2",
     ".claude/agents/bkit-build-plan-tests.md": "bf418b62506ac6d2d1f68b70a0d684f896be36975f7aa9100a703cd42ec702ea",
     ".cursor/agents/bkit-build-plan-tests.md": "7ce5eb1625525a7559b09815757c8ff99fdf390d89282ebc9c13a772f6b43bdc",
     ".opencode/agents/bkit-build-plan-tests.md": "f4a08c8bc06a42fc80c172c4375a6d9809095e6b75971bdd609962ee8db6a005",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 0e4e23b34..5cc08589f 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -990,7 +990,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 2 — Worktree Setup | — | `bkit worktrees setup` (create / resume / adopt; dependencies installed). No path moves — plan stays at canonical bucket from design close. `bkit workflows input` writes `build-input-{RUN}.md`: session prompt, issue text and the plan as it arrived — the whole plan again, so only `@bkit-build-plan-convert` reads it; it stays as the record of what the run was given. Every other build agent reads the plan or its group's brief, and run instructions in the session prompt (a redo, a resume, a constraint) reach the brief's `Deviations` section through `--note-file` (Step 7). |
 | 3 — Branch Sync | — | `bkit branches sync --merge-docs`: fetch `origin/dev`; when commits touching `docs/` or a ledger path (`LEDGERS`, `.bkit/core/engine/commands/workflow/branches.ts`) are behind, merge it — ledger conflicts union, other `docs/` conflicts take `dev`, a conflict outside `docs/` aborts the merge (exit 11 → Failure Path). A declared `bkit:generate` script then runs on a clean tree and its output is committed as `chore({FID}): regenerate after merging dev`; a failing script → exit 25 → Failure Path. |
 | 4 — Plan Convert | `@bkit-build-plan-convert`, run only when the plan is missing, has no task markers or is older than an issue comment | `bkit tests plan-check --existence=report` on `{FID}-plan.md` → `build-plan-check.md`. No plan (exit 2), a plan with no task markers (exit 1, problem `markers`) or with a `packing` / `matrix` / `supersession` problem, or a valid plan with issue comments posted after its last commit (`newerThanPlan` > 0 from Step 2's `workflows input`) → `@bkit-build-plan-convert` writes the plan in task-block form from `build-input-{RUN}.md` and the plan file, keeping any existing plan's other sections; where they disagree the newer text wins, so later comments change the plan before any code; convert copies each `TEST EXCEPTION` an input writes word for word and never writes its own; row `build-plan-convert`, then the check re-runs. Still failing → convert once more with the printed problems, then Failure Path. Any other problem (caps, a stray `TEST FIRST` line) → Failure Path before any code, naming each problem. A valid plan with no newer comments writes a no-agent skip row (`build-plan-convert`, `--attempt=1`, comment `Status=skipped (plan already in task-block form)`) and goes to Step 5. `bkit install` / `check` / `upgrade` list each `{FID}-plan.md` with no task markers whose FID has not shipped as advisory `plan-task-markers-missing`; nothing to do by hand, this step converts it. |
-| 5 — Plan Current | `@bkit-build-plan-current` (skipped when the mechanical trigger clears) | Orchestrator trigger `bkit branches anchor-read --field=baseSha --against=origin/dev` reads the plan's `bkit:anchor` (§ Anchor Block) and exits 12 — skipping the judgement, no agent, no artifact, its own comment naming the skip — on any of: no plan, no anchor, `baseSha` unreachable in this clone, nothing landed on `origin/dev` since it. Else it prints `value` (= `BASE_SHA`) and the agent derives its own changed-path list from it, intersects that against the paths the plan's tasks depend on, and reads per-path diffs for the intersection only. `Executable` tasks are not findings; `Reword` / `Broken` are. Judges the plan against the codebase — the design doc is not an input, and `designPath` / `designBaseSha` have no consumer here. The step's `verdict` is advisory on every value — PASS / CONCERNS / FAIL all → Step 6; CONCERNS / FAIL are recorded, comment-posted with `Affected`, and echoed as a console advisory, never blocking. Findings carry into Step 7 as a Read for `@bkit-build-plan-tasks`; build never revises the plan, a re-run of `/bkit-plan` does. |
+| 5 — Plan Current | `@bkit-build-plan-current` (skipped when the mechanical trigger clears) | Orchestrator trigger `bkit branches anchor-read --field=baseSha --against-dev-base` reads the plan's `bkit:anchor` (§ Anchor Block) and exits 12 — skipping the judgement, no agent, no artifact, its own comment naming the skip — on any of: no plan, no anchor, `baseSha` unreachable in this clone, nothing landed since it on the `dev` the branch is based on (local `dev` while it is a fast-forward of `origin/dev`, so landings not yet pushed count; else `origin/dev`). Else it prints `value` (= `BASE_SHA`) and `against` (the ref it compared with), and the agent derives its own changed-path list from it, intersects that against the paths the plan's tasks depend on, and reads per-path diffs for the intersection only. `Executable` tasks are not findings; `Reword` / `Broken` are. Judges the plan against the codebase — the design doc is not an input, and `designPath` / `designBaseSha` have no consumer here. The step's `verdict` is advisory on every value — PASS / CONCERNS / FAIL all → Step 6; CONCERNS / FAIL are recorded, comment-posted with `Affected`, and echoed as a console advisory, never blocking. Findings carry into Step 7 as a Read for `@bkit-build-plan-tasks`; build never revises the plan, a re-run of `/bkit-plan` does. |
 | 6 — Install Skills | `@bkit-build-install-skills` (skip if input contains `[skills=false]`) | If new skills installed → commit `chore({FID}): install-skills`. |
 | 7 — Plan Execute | `@bkit-build-plan-tests`, then `@bkit-build-plan-tasks` | `bkit context brief --next` writes `build-brief-{GROUP}-{n}.md` — the group's open task blocks, the earlier tasks they depend on as context, and the plan's `Reuse Inventory` rows and `Architecture & Component Changes` entries naming the open tasks' `CREATE` / `UPDATE` / `DELETE` files (rows and entries past the 8 KB work cap are left out and counted; execute then reads the plan section) — and prints `group` (null → Step 10), `workBytes` and `workCap`. When the session prompt carries run instructions beyond naming the issue, the orchestrator writes them once to `{SESSION_DIR}/brief-note.md` and passes `--note-file`, so each brief ends with a `Deviations` section the agents apply to the tasks it names. A `build-group-start` row records the commit the group starts from, once per group. The orchestrator passes paths only; each agent reads its brief, not the plan and not `build-input-{RUN}.md`. Tests half (§ Test-first): `bkit context brief --group --tests-only --file` writes `build-brief-tests-{GROUP}-{n}.md`, the open task blocks with a planned test left, the `Derived Test Matrix` rows naming their test files, no `Reuse Inventory` or `Architecture` entries; `tests` = 0 → nothing written, the tests half is skipped. `@bkit-build-plan-tests` writes the group's planned tests and nothing else (`steps finish --step=build-plan-tests --plan` refuses a diff touching a file no `TEST FIRST` line of the group names: exit 15, `source`, one re-ask), log `build-plan-tests-{GROUP}-log.md` (`WROTE` / `PASSES` / `BLOCKED` / `SOURCE` lines). Then the orchestrator runs `bkit tests red --group` once for the group: exit 0 or 3 → code half; exit 1 → the tests agent is re-invoked once with the red report, the second red's gaps stand and reach `tests green` as `unproven`, answered once at Step 15. Code half: `@bkit-build-plan-tasks`, per group `build-plan-tasks-{GROUP}-log.md`, attempt-numbered rows (`--attempt-of=build-plan-tasks:next`), one log appended across attempts. Writes stub-first then incremental `DONE — TASK {N}` / `BLOCKED — TASK {N}` log entries via `Bash echo >>`; writes source and never a planned test case (`steps finish` exit 11, `tests` naming each recorded planned test whose own lines changed since its baseline and `contradicts` naming its takeover task, one re-ask; other tests in the same file are free). Does not modify the plan — ticking is verify's job (per-task `Edit`-tick phase after impl is done is a known timeout vector; verify absorbs recovery). `bkit tasks open --plan= --group= --log=` names each task with an unticked box and neither a `DONE` nor a `BLOCKED` line (a ticked task counts as done) and prints `handover`; verdict `HANDOVER` (turn cap near) or `handover` = true (such a task is left — the agent hit its turn cap) → Step 7 re-runs once for that group as a handover, not a failed attempt, its briefs leaving out the `DONE` tasks and the tests already proved red; the tracker comment shows `HANDOVER`; after that the verify→remediate loop (Step 8 → Step 9, bounded by `build.verify.maxAttempts`) absorbs the recovery. Else → Step 8. |
 | 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `bkit tasks tick --plan= --group= --tasks="<numbers>" --green=<tests-green artifact>` writes the `[x]` — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report --no-packing` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question, recommendation taken when `ask` is false or headless). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
@@ -1009,7 +1009,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 
 One mechanism for every build question: verify gaps logged `Fixable: false`, a no-progress Step 9 attempt, challenge tasks no agent can fix (`**Fixable:** false`) or more findings than one merge takes, a failed test round after a round that made no progress, a used-up verify or tests limit, and the planned tests still unproven at Step 15. A used-up limit asks (a recommended Stop hands over resumably when `ask` is false or headless), and a go-on answer grants that loop one more allowance (§ Ask points). Every item applies `Decide or ask`: its `Recommended:` line reads `Recommended: A) {option} — step {n}: {why}` (`step 6 (goal: {goal}): {why}` when a goal decided; `Recommended: none — no step decides: {why}` for a hard blocker). `bkit decisions counts` refuses a new pause file whose recommendation names no step 1 to 6 (exit 6, nothing written) and writes `provenance: 1` on its `decision-counts` row; `decisions check` applies the same rule to a pause with that row, and a pause registered without it is read as written. `apply` copies each item's `step` and `goal` into its `decision-answer` row, and `bkit decisions record` takes `--step={n}` and, at step 6, `--goal={goal}`; `record --from-grill` reads each assumed grill line as `- Q{n} {title}: {answer} — step {n}: {why}` and keeps that why as the row's `reason` (the earlier line without a step keeps the engine's fixed reason).
 
-- **Base check:** at a pause after a red group gate (Step 8) or a red final run (Step 12), `bkit tests base --log= --out=` re-runs the failing tests on the base commit (a passing push-event CI run at that exact sha settles `none`; the last CI run on `dev` never settles anything) and prints a verdict `all|some|none|unknown` (`unknown` names its reason; `some` with unchecked cases names them too). `decisions counts --base-check=` words the engine's loop question from it: `all` recommends `Stop` and tells the owner to fix `dev` first (adopt mode: also merge `dev` into the branch before resuming), `Try again` stays offered in every case. The header carries `Gate: FAIL`, and the round counts include the gate's failing tests, so a red gate never shows `0 → 0`. Gate and suite failures are never items.
+- **Base check:** at a pause after a red group gate (Step 8) or a red final run (Step 12), `bkit tests base --log= --out=` re-runs the failing tests on the base commit (a passing push-event CI run at that exact sha settles `none`; the last CI run on `dev` never settles anything) and prints a verdict `all|some|none|unknown` (`unknown` names its reason; `some` with unchecked cases names them too). `decisions counts --base-check=` words the engine's loop question from it: `all` recommends `Stop` and tells the owner to fix `dev` first (adopt mode: also merge `dev` into the branch before resuming); `some` at a used-up limit recommends `Decide` (`Stop` with no items), because the failures red on base keep any further round from a green gate; `Try again` stays offered in every case. The header carries `Gate: FAIL`, and the round counts include the gate's failing tests, so a red gate never shows `0 → 0`. Gate and suite failures are never items.
 - **Resume into a red-gate pause:** `openDecision.gate` = `FAIL`, `openDecision` `status` = `OPEN` and the loop question is the pause's only undecided question → the resume skips the question and re-runs the gate first (`decisions route --rerun`, which grants no allowance); any other `Gate: FAIL` pause (a `DECIDED` / `ASSUMED` file, which keeps the owner's route, a file with no loop question, or undecided item questions) resumes at **Decision Pause** step 3. Green → the build continues without asking; still red → the pause is asked again with fresh numbers. `questions` = 0 when the pause has no readable question. A readable pause from a run started before `decisionLayout` can have questions with `counted` = false and resumes normally. An ordinary pause takes both `rerunFrom` and the owner's `show` lines from its latest valid `decisions counts`, including after a repair retry. A resumed pause that needs repair or has a valid counts row and needs an answer takes both from its successful `decisions check`. Each pause replaces both values, including an empty display or a null route. A readable uncounted legacy pause shows its in-file questions. On resume, only a pause that needs repair and has no counts row runs `decisions counts`. A checked file that holds items against a `Stop` loop question, or no item against a `Decide` one, therefore makes check exit 6 after the one fix, and the run ends in the **Failure Path**. That state arises only when the run stops inside **Decision Pause** step 2 between `decisions counts` and its re-run (step 2 itself recovers, since it re-runs both commands), for example after an en-dash `**Q2 – …:**` item that counts did not see and the rewrite writes correctly, or when the file is edited by hand after the check. A counted pause is never skipped as unwritten, so no resume rebuilds the row. After the Failure Path the next `/bkit-build` starts a new run, which never reads this run's pause file. Within the same run, moving the pause file away makes the resume follow the step rows, and the step that raised the pause writes it again under the same number, with a new `decision-counts` row that wins. Re-running `decisions counts` by hand needs the pause's own count flags: the last row wins, so a flag left out drops what it wrote (`Gate: FAIL` from `--base-check`). An uncounted `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` pause with no readable questions first gets a bare `decisions counts`, since it takes no count flag. For other uncounted pauses without readable questions, `openDecision` skips the file and the build summary omits it: the step rows route the resume as if the file was never written, to the gate's step (Step 8, 10 or 12) or, after a fix step, to the step that fix step resumes at (Step 7 after a holistic fix, Step 8 after a plan-gaps fix). A pause the resume reaches again rebuilds the counts and base check and writes the file under the same number, since that number counts `build-decision` rows and the pause wrote none.
 - **Resume after the answers:** a run stopped after step 6 wrote the answers (`Status: DECIDED` or `ASSUMED`) but before `steps finish --step=build-decision` has a decision file no `build-decision` row names; `openDecision` returns it, so the resume goes back to step 3 and step 5 reuses the task each `fixTask` names. An item `bkit decisions answers` already lists as answered writes nothing again: no second `docs/decisions.jsonl` row, no second title suffix, no second `TEST EXCEPTION`. A decided file a `build-decision` row names is not reopened, and `decisions counts` is unchanged.
 - **Record:** the orchestrator writes `build-decision-{RUN}-{K}.md` with the file tool, and `bkit decisions check` refuses a file without lettered options with effects, a Recommended and a Default if unanswered line per question, or a file no `decision-counts` row names, or one numbered from `Q2` whose row holds no loop question, or one whose row's loop question was built for a different question count (exit 6, the `problem` printed); `decisions apply` (`--by=headless`, `owner` or `rerun`) writes no row for a file `decisions check` refuses and exits 6 (owner and rerun pass an old file). `bkit decisions counts` runs for every pause and records the engine's numbers as a `decision-counts` row (a bare row when no count applies). Only an old file keeps its own answer lines: a `Status` header, no `decision-counts` row, in a run whose `workflow-started` row has no `decisionLayout` field (started before this engine). Any other file's `Status:` and `Decision:` lines are never answers, and no answer row settles it while `decisions check` refuses it, nor one written before its first `decision-counts` row. Every answer is a `decision-answer` row in `status.jsonl`, never a line in the orchestrator's file; a pause is open while the `Status` the rows give is `OPEN`. The file holds the header (`Question` (`VERIFY_GAPS|CHALLENGE|TESTS_LOOP|CHANGED_TESTS|UNPROVEN`), `From` (`verify` / `holistic` / `challenge` / `tests` / `summary`), `Pause step`, `Group` (verify), `Verify attempt` or `Test attempt`, `Plan`), then one item per question in the question layout (§ Ask points). A loop pause's `{workflow} {point}: attempt {n} of {max}` line (`{n}` the rounds run, never above `{max}`: an `--attempt` above `--max` is the round the limit refused), `## Progress` block and loop question `Q1` (`--loop`) are never in the file: they are the counts row's `loop` and the `show` lines `decisions counts` prints; a `VERIFY_GAPS` item, verify or holistic, is titled `Task {N}` when its gap names a task, so the `tasks tick --decision` tick finds it; an item answered `Fix now` also gets a `fixTask` on its `decision-answer` row, naming the task that carries its fix, which the summary checks. Status ends `DECIDED`, or `ASSUMED` while an assumed accept is in it. The owner's own words go in `Owner:` lines at the end of the file.
@@ -1847,7 +1847,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
 | --- | --- | --- |
 | Write (Step 7, per group) | `@bkit-build-plan-tests` from `build-brief-tests-{GROUP}-{n}.md`, log `build-plan-tests-{GROUP}-log.md` | Writes every planned test of the group's open tasks that no red row has proved yet, each failing on the behaviour its `fails on` text names, lint-clean; no stub and no source code. Log lines ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). `steps finish --step=build-plan-tests --plan` reads the group's `TEST FIRST` files from the plan and refuses a diff touching any other tracked file, or adding a file a plan `CREATE` line names: exit 15, `source` names them, nothing committed; the orchestrator re-asks once (undo the edits), then Failure Path. |
 | Red (Step 7, per group) | orchestrator runs `bkit tests red --group`, log `build-tests-red-{GROUP}-{n}.md` | Per planned test file of the group's open tasks: `bkit:lint:file` (when declared) passes on it, then `bkit:test:file` runs it once and its JUnit report is read. Per planned test: `red` (ran and failed), `red-not-loaded` (no case carries the planned name, and the report holds no case or only non-passing cases whose name contains the file's stem — an import of unwritten code; counts as red), `passed-accepted` (passed, and the writer's log has a `PASSES` line for it; already landed), `updated` (passed, no `PASSES` line, and the test already existed at the group's start commit with different lines: an existing test the tests step changed; `base` = that commit; counts as proven, and verify judges its diff), `vacuous` (passed, no `PASSES` line, not an update), `missing` (absent from a loaded report, or the file does not exist), `no-report` (no report written), `lint` (the file failed lint; not run). Writes one `build-tests-red` row (`attempt`, `enforced`, `tests` = `{task, test, testName, state, blob, block, reason?, base?}`, `blob` the file's git blob written into the object store with `hash-object -w`, `block` the sha-1 of the test's own lines (null when no line names it), `--commit=none`). Exit 0 every test red; 1 a gap; 3 `bkit:test:file` undeclared (blobs recorded, nothing ran, not enforced); 4 a script could not run. A test an earlier row of the group proved (`red`, `red-not-loaded`, `passed-accepted`, `updated`) with its own lines unchanged is not run again (`skipped`), so a handover, a retry or a task added to the group runs only what is left; a row holds the tests it ran, and readers merge the group's rows per test, later rows winning, except that a proven entry stands against a later unproven result for the same lines. Ticked tasks are skipped. Exit 1 → the orchestrator re-invokes the tests agent once with the red report (rewrite only the `vacuous` / `missing` / `no-report` / `lint` tests), runs red again, and then moves on whatever the result: the gaps reach `tests green` as `unproven`. |
-| Green (Step 8, before verify) | orchestrator runs `bkit tests green` | per planned test: a red entry of the group's rows in a proven state whose lines still match its baseline (else listed `unproven`, never a gap, its detail naming the recorded state, unapproved baseline change or missing row; a planned test of another group whose lines changed is listed `unproven` too); `passed-accepted` → `Already landed`, no gap; `updated` → `Updated tests` with the line diff of the test's own lines since `base` and whether it is additive (no line removed), no gap; the named test passes now (else `not-green`). Applies honoured `TEST EXCEPTION` fields; a task whose only test field is a `TEST EXCEPTION` not honoured → `exception-refused`. Per `DELETE` line: the file still exists, or its name (a dotted config key's full path, a `§ heading` as a heading line) is still found in the tree (`git grep`, untracked files included, the plan folder skipped) → `delete-still-referenced`; a `DELETE` + `CREATE` of the same thing is a move, not checked; a file-only `DELETE` + a `CREATE` of the same file name: the new file and paths to it are no reference; a failed grep → the gap says `references not checked`. `--group=N` audits that group's tasks only; a group that is missing or has no tasks → exit 2. Writes `build-tests-green-N-{VERIFY_ATTEMPT}.md` (`Enforced` / `Gaps` / `Unproven` header, `Test exceptions`, `Already landed`, `Updated tests` and `Unproven` sections); prints `enforced`, `plan`, `verdict`, `gaps`, `alreadyLanded`, `unproven`, `updated`, `takenOver` and `log`. A persisted `changedTests` record is never approved; only an honoured `TEST EXCEPTION` field allows a changed test. |
+| Green (Step 8, before verify) | orchestrator runs `bkit tests green` | per planned test: a red entry of the group's rows in a proven state whose lines still match its baseline (else listed `unproven`, never a gap, its detail naming the recorded state, unapproved baseline change or missing row; a planned test of another group whose lines changed is listed `unproven` too); `passed-accepted` → `Already landed`, no gap; `updated` → `Updated tests` with the line diff of the test's own lines since `base` and whether it is additive (no line removed), no gap; the named test passes now (else `not-green`). Applies honoured `TEST EXCEPTION` fields; a task whose only test field is a `TEST EXCEPTION` not honoured → `exception-refused`. Per `DELETE` line: the file still exists, or its name (a dotted config key's full path, a `§ heading` as a heading line) is still found in the tree (`git grep`, untracked files included, the plan folder skipped; in a keyed ledger only each key's current row counts) → `delete-still-referenced`; a `DELETE` + `CREATE` of the same thing is a move, not checked; a file-only `DELETE` + a `CREATE` of the same file name: the new file and paths to it are no reference; a failed grep → the gap says `references not checked`. `--group=N` audits that group's tasks only; a group that is missing or has no tasks → exit 2. Writes `build-tests-green-N-{VERIFY_ATTEMPT}.md` (`Enforced` / `Gaps` / `Unproven` header, `Test exceptions`, `Already landed`, `Updated tests` and `Unproven` sections); prints `enforced`, `plan`, `verdict`, `gaps`, `alreadyLanded`, `unproven`, `updated`, `takenOver` and `log`. A persisted `changedTests` record is never approved; only an honoured `TEST EXCEPTION` field allows a changed test. |
 | Judgement (Step 8) | `@bkit-build-plan-verify` | `not-green` → `Fixable: true`; `Already landed` and `Unproven` sections → noted, no gap; `Updated tests` → the entry's line diff since `base` read (additive = no line removed; the added lines are still read for one that disables an earlier expectation): it only adds expectations → no gap, else `test-loosened` → `Fixable: true` and the test named on the header's `Loosened` line, or `Fixable: false` when an earlier verify of the group already logged it for that test; `delete-still-referenced` → each hit read: a different thing with the same name → no gap, else `Fixable: true`; `no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused` → `Fixable: false`. Each gap logged `— Fixable: true` or `— Fixable: false`; header `Fixable: true` when any gap is. |
 | Unproven (Step 15) | orchestrator runs `bkit tests green` over the whole plan, log `build-tests-green-final.md` | `unproven` non-empty → one § Decision Pause (`UNPROVEN`), one `Accept` / `Stop` item per test; `Accept` writes a `TEST EXCEPTION`. Asked once per run. |
 
@@ -1859,7 +1859,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
   - the table is written inline and each placeholder's text occurs in its lines as a whole word: each placeholder (`%s`, `%d`, `%i`, `%f`, `%j`, `%o`, `%p`, `%#`, `%$`, `$name`, `$name.path`) stands for the name's text at its place, `%%` for `%`, and the literal text matches in order; in the lines from the table's opening line up to the title, spaces removed, `.each` is followed by `([` or a backtick (a table passed as a variable or a call, or one holding a `...` spread, finds no name), and each placeholder's text, spaces removed, occurs there as a whole value, with no letter, digit, `_` or `$` on either side; `%#` and `%$` stand for digits only; empty text, or a template whose literal text is empty or only spaces, matches no name.
 - **Updating an existing test:** a `TEST FIRST` line may name a test that already exists (`tests plan-check` lists such names under `existing`, reported only). The tests step may add expectations to it, never remove or loosen one. If it passes after that, the red records it `updated` with the group's start commit as `base`, and verify reads its diff since `base` against that rule. The tests brief lists each such test under `Planned tests that already exist` with the line it starts on (`exists at {file}:{line}`), so the tests step updates it in place rather than writing a second test of that name. A loosened update is `test-loosened`: the first time `Fixable: true`, answered by the tests step (Step 9 sends the test back to it: removed or loosened expectations restored as at `base`, additions kept, the red recorded again, Step 8 re-run), never by the owner or a code step; loosened again → `Fixable: false` → § Decision Pause.
 - **Taking over a recorded test:** a later task can name an earlier task's test on `TEST FIRST`; its tests step rewrites it and records its new baseline. After checking `bkit.workflows` changes, a refused code or fix step collapses each changed recorded test to its latest owner in plan order (matching names with `sameTestName`) and allocates the deduplicated batch together in one takeover group, whether its owner is done or open. It reuses an eligible open later pure takeover task in a takeover group and otherwise packs new tasks into an unrecorded last takeover group or a new group within committed `HEAD` task, test and file caps, omitting any `DEPENDS ON` target in a later group. Regular planned tasks in future groups keep their own schedule in the Group Loop and never receive `build-takeover` rows. The allocator checks the generated plan with `checkPlanText` before writing. An allocation conflict writes nothing. The reason comes from the refused step, group, latest owner and validated SHA recorded blob. The finish retains exit 11 and records the allocation in the plan and `build-takeover` rows. Step 8 and resumed gate retries loop over pending takeover groups in ascending group order until every pending group's tests are recorded; holistic fixes return through Step 7. The summary lists the tests that changed hands.
-- **The tests step's own lock:** `steps finish --step=build-plan-tests` refuses a diff that changes an earlier task's recorded test no open task of the group names: exit 11, `tests` names each, nothing committed; the orchestrator re-asks the tests step once to put them back, then Failure Path. The same route covers Step 9's test-loosened restore. Only a per-test lock binds here: an earlier group's test whose baseline has no per-test block (no line carries its name, or its file was recorded `missing`) is locked by its whole file, which cannot tell this group's own new tests in that file from an edit, so the tests step's finish leaves it out.
+- **The tests step's own lock:** `steps finish --step=build-plan-tests` refuses a diff that changes an earlier task's recorded test no open task of the group names: exit 11, `tests` names each, nothing committed; the orchestrator re-asks the tests step once to put them back, then Failure Path. Its `problem` also names the takeover route: a change left to the code step, whose refused `steps finish --step=build-plan-tasks` adds a takeover task. The same route covers Step 9's test-loosened restore. Only a per-test lock binds here: an earlier group's test whose baseline has no per-test block (no line carries its name, or its file was recorded `missing`) is locked by its whole file, which cannot tell this group's own new tests in that file from an edit, so the tests step's finish leaves it out.
 - **Resume-safe:** neither step ticks tasks. A resumed or handed-over group re-runs Step 7: the tests brief leaves out every test the group's red rows already proved and names no task with none left, the red skips those tests, the code brief leaves out the `DONE` tasks. A `passed-accepted` test is already landed: `DONE WHEN` already holds with no task code written → execute logs `DONE — TASK N: already landed`; never code undone to force a red.
 - **Plan caps, `package.json` `bkit.workflows.tasks`:** up to `bkit.workflows.tasks.maxPerGroup` tasks (default 5) and `bkit.workflows.tasks.maxTestsPerGroup` `TEST FIRST` tests (default 25) per group; per task `bkit.workflows.tasks.maxTestsPerTask` tests (default 10) across `bkit.workflows.tasks.maxTestFilesPerTask` test files (default 3). A group is one tests agent's work and then one code agent's work, so the code agent spends no turns on tests and a group carries more tasks than one agent writing both could; a bigger group still overflows a context. A key that is not a whole number >= 1 takes its default, and `bkit check` reports advisory `bkit-tasks-invalid`. `.github/ISSUE_TEMPLATE/bkit-task.yml` (and a legacy `.github/ISSUE_TEMPLATE/bkit-change.yml` not yet migrated to it) showing a key as `(default N)` with N other than the value `readBkitConfig` gives → advisory `bkit-tasks-form-stale`, naming each affected file and the number to change. Install and upgrade write the defaults when `tasks` or a key in it is missing; a value already set is never touched. `readBkitConfig` reads them (`CONFIG_DEFAULTS.tasks` in `settings.ts`); `tests plan-check` and `challenge merge` read the checkout's caps and refuse a plan over any cap, naming the task or group, its count and the cap; `repo info` prints them as `tasks`, which `/bkit-plan` and `/bkit-build` Step 1 hold as `{MAX_TASKS_PER_GROUP}`, `{MAX_TESTS_PER_GROUP}`, `{MAX_TESTS_PER_TASK}`, `{MAX_TEST_FILES_PER_TASK}` and pass in Context to every agent that writes, reviews, executes or verifies the plan: plan-generate, plan-review-1, plan-review-2, plan-scope-check, plan-update, convert, plan-tests, plan-execute, plan-verify and the challenge reviewers. Prompts name no cap value of their own; each uses the caps its Context names.
 - **One block reader:** `tests green`, `tests plan-check`, `challenge merge` and the run facts read a plan with `parsePlanBlocks` (`plan-blocks.ts`). A task group is `<!-- bkit:group N start -->`, `### TASK GROUP N: {title}` (`### GROUP N: {title}` is read too) … `<!-- bkit:group N end -->`; a task is `<!-- bkit:task N start -->`, `- [ ] **TASK N:** {title}` … `<!-- bkit:task N end -->` inside a group, its number unique across the plan, its fields uppercase `**LABEL:**` lines. Group numbers start at 1 and ascend through the file (the build runs groups in file order); task numbers start at 1 and ascend within a group, so a Decision Pause task numbered above the plan's highest can join its paused group. `DEPENDS ON`, `DONE WHEN`, `TEST FIRST` and `TEST EXCEPTION` are written once per task; a second one, or a bold `**TASK N:**` line inside another task's block, is refused. `DEPENDS ON: none (...)` names no task; `tests plan-check` refuses a task depending on itself, on a missing task or on a task in a later group, and flags adjacent non-empty unticked authored groups whose combined tasks and `TEST FIRST` tests fit within the group caps (`packing`), unless `--no-packing` is passed or either group is an engine-appended takeover or challenge group. The readers beside it — `reuseInventory`, `derivedTestMatrix` (its `Task` column) and `supersessionInventory` — read the plan's `Reuse Inventory`, `Derived Test Matrix` and `Supersession Inventory` tables; a `CREATE` with no new row, a matrix row naming no task / an undefined task / two tasks or a test-bearing task no row names, and a `DELETE` with no `Supersession Inventory` row are each plan-check problems. CRLF reads like LF. A code fence never closed → `the code fence at line N is never closed; nothing after it is read`. Task-like text outside every block (a bold `task N` in any letter case, a bold field label; inline code and fenced blocks are prose) is a plan-level problem: `tests plan-check` refuses it, and `tests green` reports it as a `test-first-unread` gap (`task` null, `Fixable: false`) while auditing every task it could read.
diff --git a/.claude/agents/bkit-build-plan-current.md b/.claude/agents/bkit-build-plan-current.md
index 01f23aa41..fb4862b92 100644
--- a/.claude/agents/bkit-build-plan-current.md
+++ b/.claude/agents/bkit-build-plan-current.md
@@ -56,7 +56,7 @@ autoCompactWindow: 300000
    - **If** the entry spans several lines → append it with a heredoc instead.
    - **If** any task `Broken` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. For each task block in the plan, record the paths, symbols and commands that its `CREATE`, `READ`, `UPDATE`, `DELETE` and `DONE WHEN` fields depend on. Together they are the task's in-scope set.
-6. Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against=origin/dev`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...origin/dev`, with that task's matched paths, needles and diff hunks.
+6. Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against={CURRENT_AGAINST}`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, with that task's matched paths, needles and diff hunks.
    - **If** no task is printed → no task is affected, which ends in `Verdict` = `PASS`. Read no diff.
    - **Else** → continue with the printed tasks only.
 7. For each matched task, read the diff hunks that `currency` printed. Read no path outside that task's matched set.
diff --git a/.claude/agents/bkit-build-plan-verify.md b/.claude/agents/bkit-build-plan-verify.md
index 892489afa..b6f19b946 100644
--- a/.claude/agents/bkit-build-plan-verify.md
+++ b/.claude/agents/bkit-build-plan-verify.md
@@ -65,16 +65,16 @@ autoCompactWindow: 300000
    - For each gap, append the entry at EOF with Bash `echo {log entry} >> {output}`.
      - **If** the entry spans several lines → append it with a heredoc instead.
    - Each `{log entry}` is the gap's report `logLine`, with your decided `Fixable: true` or `Fixable: false` in place of the engine's `Fixable: null`.
-   - Each entry ends `— Fixable: true` or `— Fixable: false`, because the gap remediation reads that ending.
+   - Each entry ends `— Fixable: true` or `— Fixable: false`.
    - **If** any gap is `Fixable: false` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. Determine `Mode` from input Context (`Group` or `Holistic`).
 6. **If** `Mode` = `Group`:
    - The supplied briefs' task blocks are the work.
-   - Judge them against the supplied group diff (the changes since the group started), not the whole branch.
+   - Judge them against the supplied group diff, not the whole branch.
    - **If** a brief has a `Deviations` section → judge the tasks it names as the owner's instructions there direct.
    - Check that every task field and gate maps to real changes in the codebase.
    - Find missing components, skipped steps and unimplemented edge cases.
-   - A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group there is no group gate, so the holistic gate and the build's final test run cover a failing test.
+   - A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group, the holistic gate and the final test run cover it.
 7. **If** `Mode` = `Holistic`:
    - Run the same task and gate check across every group of the plan.
    - Check the integration between groups:
@@ -83,27 +83,29 @@ autoCompactWindow: 300000
      - Shared state is consistent.
      - Cross-domain boundaries are respected.
    - Log each integration gap as one gap: append `INTEGRATION: {what does not work together, naming the groups or tasks} — Fixable: true|false` with Bash `echo >>`, and describe it under `Integration Gaps`.
-     - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`, because the holistic fix round closes it.
+     - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`.
      - **If** a supplied decision record accepts the gap → no gap. Name the record in `Notes`.
+     - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`.
 8. **If** a test-first audit report is supplied (its header has `Enforced`, `Verdict` and `Gaps`) → decide each of its gaps. A gap's `fixable` stands unless it is `null`. Decide each `null` one from the diff it names:
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
      - **Else** → `Fixable: true`.
-   - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is never a gap by itself: judge the rewritten test as you judge a new planned test of its task, against that task's `DONE WHEN` and its `Derived Test Matrix` row, and list it in `Notes`.
-   - `Unproven` section → list each test in `Notes`. No gap: the engine could not prove that test red before its code existed, and the owner answers it once, at the end of the build.
+   - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is no gap by itself: judge it as a new planned test of its task (its `DONE WHEN` and `Derived Test Matrix` row), and list it in `Notes`.
+   - `Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
    - `Updated tests` section → each test is an existing test the tests step changed. Its entry carries the engine's line diff of the test's own lines since `base`, and says whether the change is additive (no line removed). Read that diff, and the supplied group diff when the entry says the lines could not be read:
      - **If** the update only adds expectations → no gap. An additive change is one unless an added line disables or overrides an earlier expectation (a skip, an early return, a reassignment).
      - **Else** → the update removes or loosens an expectation. The tests step restores it and keeps the additions, because no code step may rewrite a planned test:
        - **If** a supplied earlier verify report of the group already logged `test-loosened` for that test → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: false``, because the tests step loosened it again, so the owner decides.
        - **Else** → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: true``, and name the test on the header's `Loosened` line, which sends it back to the tests step.
    - `Enforced: false` → record the reason in `Notes`. No gap.
-   - `Already landed` section → list each test, and the reason the tests step gave for its pass, in `Notes`. No gap.
+   - `Already landed` section → list each test and the tests step's reason in `Notes`. No gap.
    - A gap you leave `Fixable: false` is a `FAIL`.
-9. For each task, check that the codebase satisfies its `DONE WHEN` (a file exists, a signature matches, a test passes, a behaviour shows) and that the task has no test-first audit gap:
+9. For each task, check that the codebase satisfies its `DONE WHEN` and that the task has no test-first audit gap:
    - `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
    - A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
    - **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note, because an assumed accept is taken without the owner.
-   - **If** the task is satisfied → name its number on the header's `Tasks` line. The workflow ticks the plan.
+   - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`. **If** it is on the diff's `not shown whole` list → run `git diff` over the header's range first. A lowered ceiling is no gap. A raise with no `reason` change, and a task needing a raise with the file unchanged, keep their gap status.
+   - **If** the task is satisfied → name its number on the header's `Tasks` line.
    - **If** the task is not satisfied, or its work is missing:
      - Leave it off that line, and append its log entry.
      - **If** the gap is `Fixable: false` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
@@ -112,7 +114,7 @@ autoCompactWindow: 300000
     - Set `Fixable`:
       - **If** any of those gaps is `Fixable: true` → `true`.
       - **Else** → `false`.
-    - Set `Loosened` = the tests you logged `test-loosened` at `Fixable: true`, each as `` `{file}` `{name}` ``, comma-separated; `none` when there are none.
+    - Set `Loosened` = the tests logged `test-loosened` at `Fixable: true`, formatted as the header line shows.
     - Set `Verdict` from the `Fixable` values you decided, never from the report's `null`. First match wins:
       - **If** any unresolved gap is `Fixable: false` → `FAIL`.
       - **If** any unresolved gap is `Fixable: true` → `CONCERNS`.
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index d6e40eeaf..454c95160 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -550,13 +550,13 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 
 ## 🧠 Step 5 — Plan Current
 
-1. Resolve the plan's base commit and collect the code landed since it:
+1. Resolve the plan's base and the code landed since:
    ```bash
-   "{BKIT}" branches anchor-read --file=docs/plans/{YYYYMM}/{FID}-plan.md --field=baseSha --against=origin/dev
+   "{BKIT}" branches anchor-read --file=docs/plans/{YYYYMM}/{FID}-plan.md --field=baseSha --against-dev-base
    ```
    Route:
    - **If** exit 12 → sub-step 2.
-   - **If** exit 0 → hold `value` as `BASE_SHA` → sub-step 3.
+   - **If** exit 0 → hold `value` as `BASE_SHA`, `against` as `CURRENT_AGAINST` → sub-step 3.
    - **Else** → **Failure Path**.
 2. The plan has no anchor. Finish the step with no agent and no artifact, and let its comment name the skip:
    ```bash
@@ -564,7 +564,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```
    Every outcome → Step 6.
 3. **Subagent:** Invoke `@bkit-build-plan-current` using `Agent` tool:
-   Context: You are a subagent in the Build phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. The plan was written against base commit `{BASE_SHA}`; judge it against `origin/dev`.
+   Context: You are a subagent in the Build phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. The plan was written against base commit `{BASE_SHA}`; judge it against `{CURRENT_AGAINST}`.
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md`.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md`.
 4. Finish:
diff --git a/.codex/agents/bkit-build-plan-current.toml b/.codex/agents/bkit-build-plan-current.toml
index 8b2981467..e4e251cd8 100644
--- a/.codex/agents/bkit-build-plan-current.toml
+++ b/.codex/agents/bkit-build-plan-current.toml
@@ -43,7 +43,7 @@ developer_instructions = """
    - **If** the entry spans several lines → append it with a heredoc instead.
    - **If** any task `Broken` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. For each task block in the plan, record the paths, symbols and commands that its `CREATE`, `READ`, `UPDATE`, `DELETE` and `DONE WHEN` fields depend on. Together they are the task's in-scope set.
-6. Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against=origin/dev`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...origin/dev`, with that task's matched paths, needles and diff hunks.
+6. Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against={CURRENT_AGAINST}`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, with that task's matched paths, needles and diff hunks.
    - **If** no task is printed → no task is affected, which ends in `Verdict` = `PASS`. Read no diff.
    - **Else** → continue with the printed tasks only.
 7. For each matched task, read the diff hunks that `currency` printed. Read no path outside that task's matched set.
diff --git a/.codex/agents/bkit-build-plan-verify.toml b/.codex/agents/bkit-build-plan-verify.toml
index 39ea26af5..accae8f4b 100644
--- a/.codex/agents/bkit-build-plan-verify.toml
+++ b/.codex/agents/bkit-build-plan-verify.toml
@@ -52,16 +52,16 @@ developer_instructions = """
    - For each gap, append the entry at EOF with Bash `echo {log entry} >> {output}`.
      - **If** the entry spans several lines → append it with a heredoc instead.
    - Each `{log entry}` is the gap's report `logLine`, with your decided `Fixable: true` or `Fixable: false` in place of the engine's `Fixable: null`.
-   - Each entry ends `— Fixable: true` or `— Fixable: false`, because the gap remediation reads that ending.
+   - Each entry ends `— Fixable: true` or `— Fixable: false`.
    - **If** any gap is `Fixable: false` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. Determine `Mode` from input Context (`Group` or `Holistic`).
 6. **If** `Mode` = `Group`:
    - The supplied briefs' task blocks are the work.
-   - Judge them against the supplied group diff (the changes since the group started), not the whole branch.
+   - Judge them against the supplied group diff, not the whole branch.
    - **If** a brief has a `Deviations` section → judge the tasks it names as the owner's instructions there direct.
    - Check that every task field and gate maps to real changes in the codebase.
    - Find missing components, skipped steps and unimplemented edge cases.
-   - A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group there is no group gate, so the holistic gate and the build's final test run cover a failing test.
+   - A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group, the holistic gate and the final test run cover it.
 7. **If** `Mode` = `Holistic`:
    - Run the same task and gate check across every group of the plan.
    - Check the integration between groups:
@@ -70,27 +70,29 @@ developer_instructions = """
      - Shared state is consistent.
      - Cross-domain boundaries are respected.
    - Log each integration gap as one gap: append `INTEGRATION: {what does not work together, naming the groups or tasks} — Fixable: true|false` with Bash `echo >>`, and describe it under `Integration Gaps`.
-     - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`, because the holistic fix round closes it.
+     - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`.
      - **If** a supplied decision record accepts the gap → no gap. Name the record in `Notes`.
+     - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`.
 8. **If** a test-first audit report is supplied (its header has `Enforced`, `Verdict` and `Gaps`) → decide each of its gaps. A gap's `fixable` stands unless it is `null`. Decide each `null` one from the diff it names:
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
      - **Else** → `Fixable: true`.
-   - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is never a gap by itself: judge the rewritten test as you judge a new planned test of its task, against that task's `DONE WHEN` and its `Derived Test Matrix` row, and list it in `Notes`.
-   - `Unproven` section → list each test in `Notes`. No gap: the engine could not prove that test red before its code existed, and the owner answers it once, at the end of the build.
+   - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is no gap by itself: judge it as a new planned test of its task (its `DONE WHEN` and `Derived Test Matrix` row), and list it in `Notes`.
+   - `Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
    - `Updated tests` section → each test is an existing test the tests step changed. Its entry carries the engine's line diff of the test's own lines since `base`, and says whether the change is additive (no line removed). Read that diff, and the supplied group diff when the entry says the lines could not be read:
      - **If** the update only adds expectations → no gap. An additive change is one unless an added line disables or overrides an earlier expectation (a skip, an early return, a reassignment).
      - **Else** → the update removes or loosens an expectation. The tests step restores it and keeps the additions, because no code step may rewrite a planned test:
        - **If** a supplied earlier verify report of the group already logged `test-loosened` for that test → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: false``, because the tests step loosened it again, so the owner decides.
        - **Else** → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: true``, and name the test on the header's `Loosened` line, which sends it back to the tests step.
    - `Enforced: false` → record the reason in `Notes`. No gap.
-   - `Already landed` section → list each test, and the reason the tests step gave for its pass, in `Notes`. No gap.
+   - `Already landed` section → list each test and the tests step's reason in `Notes`. No gap.
    - A gap you leave `Fixable: false` is a `FAIL`.
-9. For each task, check that the codebase satisfies its `DONE WHEN` (a file exists, a signature matches, a test passes, a behaviour shows) and that the task has no test-first audit gap:
+9. For each task, check that the codebase satisfies its `DONE WHEN` and that the task has no test-first audit gap:
    - `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
    - A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
    - **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note, because an assumed accept is taken without the owner.
-   - **If** the task is satisfied → name its number on the header's `Tasks` line. The workflow ticks the plan.
+   - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`. **If** it is on the diff's `not shown whole` list → run `git diff` over the header's range first. A lowered ceiling is no gap. A raise with no `reason` change, and a task needing a raise with the file unchanged, keep their gap status.
+   - **If** the task is satisfied → name its number on the header's `Tasks` line.
    - **If** the task is not satisfied, or its work is missing:
      - Leave it off that line, and append its log entry.
      - **If** the gap is `Fixable: false` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
@@ -99,7 +101,7 @@ developer_instructions = """
     - Set `Fixable`:
       - **If** any of those gaps is `Fixable: true` → `true`.
       - **Else** → `false`.
-    - Set `Loosened` = the tests you logged `test-loosened` at `Fixable: true`, each as `` `{file}` `{name}` ``, comma-separated; `none` when there are none.
+    - Set `Loosened` = the tests logged `test-loosened` at `Fixable: true`, formatted as the header line shows.
     - Set `Verdict` from the `Fixable` values you decided, never from the report's `null`. First match wins:
       - **If** any unresolved gap is `Fixable: false` → `FAIL`.
       - **If** any unresolved gap is `Fixable: true` → `CONCERNS`.
diff --git a/.cursor/agents/bkit-build-plan-current.md b/.cursor/agents/bkit-build-plan-current.md
index 8ffa07ab8..2c12edb70 100644
--- a/.cursor/agents/bkit-build-plan-current.md
+++ b/.cursor/agents/bkit-build-plan-current.md
@@ -53,7 +53,7 @@ tools:
    - **If** the entry spans several lines → append it with a heredoc instead.
    - **If** any task `Broken` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. For each task block in the plan, record the paths, symbols and commands that its `CREATE`, `READ`, `UPDATE`, `DELETE` and `DONE WHEN` fields depend on. Together they are the task's in-scope set.
-6. Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against=origin/dev`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...origin/dev`, with that task's matched paths, needles and diff hunks.
+6. Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against={CURRENT_AGAINST}`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, with that task's matched paths, needles and diff hunks.
    - **If** no task is printed → no task is affected, which ends in `Verdict` = `PASS`. Read no diff.
    - **Else** → continue with the printed tasks only.
 7. For each matched task, read the diff hunks that `currency` printed. Read no path outside that task's matched set.
diff --git a/.cursor/agents/bkit-build-plan-verify.md b/.cursor/agents/bkit-build-plan-verify.md
index bff290c2d..4071f261f 100644
--- a/.cursor/agents/bkit-build-plan-verify.md
+++ b/.cursor/agents/bkit-build-plan-verify.md
@@ -62,16 +62,16 @@ tools:
    - For each gap, append the entry at EOF with Bash `echo {log entry} >> {output}`.
      - **If** the entry spans several lines → append it with a heredoc instead.
    - Each `{log entry}` is the gap's report `logLine`, with your decided `Fixable: true` or `Fixable: false` in place of the engine's `Fixable: null`.
-   - Each entry ends `— Fixable: true` or `— Fixable: false`, because the gap remediation reads that ending.
+   - Each entry ends `— Fixable: true` or `— Fixable: false`.
    - **If** any gap is `Fixable: false` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. Determine `Mode` from input Context (`Group` or `Holistic`).
 6. **If** `Mode` = `Group`:
    - The supplied briefs' task blocks are the work.
-   - Judge them against the supplied group diff (the changes since the group started), not the whole branch.
+   - Judge them against the supplied group diff, not the whole branch.
    - **If** a brief has a `Deviations` section → judge the tasks it names as the owner's instructions there direct.
    - Check that every task field and gate maps to real changes in the codebase.
    - Find missing components, skipped steps and unimplemented edge cases.
-   - A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group there is no group gate, so the holistic gate and the build's final test run cover a failing test.
+   - A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group, the holistic gate and the final test run cover it.
 7. **If** `Mode` = `Holistic`:
    - Run the same task and gate check across every group of the plan.
    - Check the integration between groups:
@@ -80,27 +80,29 @@ tools:
      - Shared state is consistent.
      - Cross-domain boundaries are respected.
    - Log each integration gap as one gap: append `INTEGRATION: {what does not work together, naming the groups or tasks} — Fixable: true|false` with Bash `echo >>`, and describe it under `Integration Gaps`.
-     - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`, because the holistic fix round closes it.
+     - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`.
      - **If** a supplied decision record accepts the gap → no gap. Name the record in `Notes`.
+     - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`.
 8. **If** a test-first audit report is supplied (its header has `Enforced`, `Verdict` and `Gaps`) → decide each of its gaps. A gap's `fixable` stands unless it is `null`. Decide each `null` one from the diff it names:
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
      - **Else** → `Fixable: true`.
-   - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is never a gap by itself: judge the rewritten test as you judge a new planned test of its task, against that task's `DONE WHEN` and its `Derived Test Matrix` row, and list it in `Notes`.
-   - `Unproven` section → list each test in `Notes`. No gap: the engine could not prove that test red before its code existed, and the owner answers it once, at the end of the build.
+   - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is no gap by itself: judge it as a new planned test of its task (its `DONE WHEN` and `Derived Test Matrix` row), and list it in `Notes`.
+   - `Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
    - `Updated tests` section → each test is an existing test the tests step changed. Its entry carries the engine's line diff of the test's own lines since `base`, and says whether the change is additive (no line removed). Read that diff, and the supplied group diff when the entry says the lines could not be read:
      - **If** the update only adds expectations → no gap. An additive change is one unless an added line disables or overrides an earlier expectation (a skip, an early return, a reassignment).
      - **Else** → the update removes or loosens an expectation. The tests step restores it and keeps the additions, because no code step may rewrite a planned test:
        - **If** a supplied earlier verify report of the group already logged `test-loosened` for that test → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: false``, because the tests step loosened it again, so the owner decides.
        - **Else** → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: true``, and name the test on the header's `Loosened` line, which sends it back to the tests step.
    - `Enforced: false` → record the reason in `Notes`. No gap.
-   - `Already landed` section → list each test, and the reason the tests step gave for its pass, in `Notes`. No gap.
+   - `Already landed` section → list each test and the tests step's reason in `Notes`. No gap.
    - A gap you leave `Fixable: false` is a `FAIL`.
-9. For each task, check that the codebase satisfies its `DONE WHEN` (a file exists, a signature matches, a test passes, a behaviour shows) and that the task has no test-first audit gap:
+9. For each task, check that the codebase satisfies its `DONE WHEN` and that the task has no test-first audit gap:
    - `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
    - A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
    - **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note, because an assumed accept is taken without the owner.
-   - **If** the task is satisfied → name its number on the header's `Tasks` line. The workflow ticks the plan.
+   - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`. **If** it is on the diff's `not shown whole` list → run `git diff` over the header's range first. A lowered ceiling is no gap. A raise with no `reason` change, and a task needing a raise with the file unchanged, keep their gap status.
+   - **If** the task is satisfied → name its number on the header's `Tasks` line.
    - **If** the task is not satisfied, or its work is missing:
      - Leave it off that line, and append its log entry.
      - **If** the gap is `Fixable: false` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
@@ -109,7 +111,7 @@ tools:
     - Set `Fixable`:
       - **If** any of those gaps is `Fixable: true` → `true`.
       - **Else** → `false`.
-    - Set `Loosened` = the tests you logged `test-loosened` at `Fixable: true`, each as `` `{file}` `{name}` ``, comma-separated; `none` when there are none.
+    - Set `Loosened` = the tests logged `test-loosened` at `Fixable: true`, formatted as the header line shows.
     - Set `Verdict` from the `Fixable` values you decided, never from the report's `null`. First match wins:
       - **If** any unresolved gap is `Fixable: false` → `FAIL`.
       - **If** any unresolved gap is `Fixable: true` → `CONCERNS`.
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 34ba4fad2..7edbd8e79 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -549,13 +549,13 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 
 ## 🧠 Step 5 — Plan Current
 
-1. Resolve the plan's base commit and collect the code landed since it:
+1. Resolve the plan's base and the code landed since:
    ```bash
-   "{BKIT}" branches anchor-read --file=docs/plans/{YYYYMM}/{FID}-plan.md --field=baseSha --against=origin/dev
+   "{BKIT}" branches anchor-read --file=docs/plans/{YYYYMM}/{FID}-plan.md --field=baseSha --against-dev-base
    ```
    Route:
    - **If** exit 12 → sub-step 2.
-   - **If** exit 0 → hold `value` as `BASE_SHA` → sub-step 3.
+   - **If** exit 0 → hold `value` as `BASE_SHA`, `against` as `CURRENT_AGAINST` → sub-step 3.
    - **Else** → **Failure Path**.
 2. The plan has no anchor. Finish the step with no agent and no artifact, and let its comment name the skip:
    ```bash
@@ -563,7 +563,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```
    Every outcome → Step 6.
 3. **Subagent:** Invoke `/bkit-build-plan-current` using `Task` tool:
-   Context: You are a subagent in the Build phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. The plan was written against base commit `{BASE_SHA}`; judge it against `origin/dev`.
+   Context: You are a subagent in the Build phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. The plan was written against base commit `{BASE_SHA}`; judge it against `{CURRENT_AGAINST}`.
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md`.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md`.
 4. Finish:
diff --git a/.opencode/agents/bkit-build-plan-current.md b/.opencode/agents/bkit-build-plan-current.md
index 327e2c823..8c28c0f34 100644
--- a/.opencode/agents/bkit-build-plan-current.md
+++ b/.opencode/agents/bkit-build-plan-current.md
@@ -54,7 +54,7 @@ tools:
    - **If** the entry spans several lines → append it with a heredoc instead.
    - **If** any task `Broken` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. For each task block in the plan, record the paths, symbols and commands that its `CREATE`, `READ`, `UPDATE`, `DELETE` and `DONE WHEN` fields depend on. Together they are the task's in-scope set.
-6. Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against=origin/dev`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...origin/dev`, with that task's matched paths, needles and diff hunks.
+6. Run `bkit tasks currency --plan={plan file} --base={BASE_SHA} --against={CURRENT_AGAINST}`. It prints each task whose in-scope path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, with that task's matched paths, needles and diff hunks.
    - **If** no task is printed → no task is affected, which ends in `Verdict` = `PASS`. Read no diff.
    - **Else** → continue with the printed tasks only.
 7. For each matched task, read the diff hunks that `currency` printed. Read no path outside that task's matched set.
diff --git a/.opencode/agents/bkit-build-plan-verify.md b/.opencode/agents/bkit-build-plan-verify.md
index 2d8061532..bd2214ae1 100644
--- a/.opencode/agents/bkit-build-plan-verify.md
+++ b/.opencode/agents/bkit-build-plan-verify.md
@@ -63,16 +63,16 @@ tools:
    - For each gap, append the entry at EOF with Bash `echo {log entry} >> {output}`.
      - **If** the entry spans several lines → append it with a heredoc instead.
    - Each `{log entry}` is the gap's report `logLine`, with your decided `Fixable: true` or `Fixable: false` in place of the engine's `Fixable: null`.
-   - Each entry ends `— Fixable: true` or `— Fixable: false`, because the gap remediation reads that ending.
+   - Each entry ends `— Fixable: true` or `— Fixable: false`.
    - **If** any gap is `Fixable: false` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. Determine `Mode` from input Context (`Group` or `Holistic`).
 6. **If** `Mode` = `Group`:
    - The supplied briefs' task blocks are the work.
-   - Judge them against the supplied group diff (the changes since the group started), not the whole branch.
+   - Judge them against the supplied group diff, not the whole branch.
    - **If** a brief has a `Deviations` section → judge the tasks it names as the owner's instructions there direct.
    - Check that every task field and gate maps to real changes in the codebase.
    - Find missing components, skipped steps and unimplemented edge cases.
-   - A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group there is no group gate, so the holistic gate and the build's final test run cover a failing test.
+   - A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group, the holistic gate and the final test run cover it.
 7. **If** `Mode` = `Holistic`:
    - Run the same task and gate check across every group of the plan.
    - Check the integration between groups:
@@ -81,27 +81,29 @@ tools:
      - Shared state is consistent.
      - Cross-domain boundaries are respected.
    - Log each integration gap as one gap: append `INTEGRATION: {what does not work together, naming the groups or tasks} — Fixable: true|false` with Bash `echo >>`, and describe it under `Integration Gaps`.
-     - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`, because the holistic fix round closes it.
+     - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`.
      - **If** a supplied decision record accepts the gap → no gap. Name the record in `Notes`.
+     - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`.
 8. **If** a test-first audit report is supplied (its header has `Enforced`, `Verdict` and `Gaps`) → decide each of its gaps. A gap's `fixable` stands unless it is `null`. Decide each `null` one from the diff it names:
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
      - **Else** → `Fixable: true`.
-   - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is never a gap by itself: judge the rewritten test as you judge a new planned test of its task, against that task's `DONE WHEN` and its `Derived Test Matrix` row, and list it in `Notes`.
-   - `Unproven` section → list each test in `Notes`. No gap: the engine could not prove that test red before its code existed, and the owner answers it once, at the end of the build.
+   - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is no gap by itself: judge it as a new planned test of its task (its `DONE WHEN` and `Derived Test Matrix` row), and list it in `Notes`.
+   - `Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
    - `Updated tests` section → each test is an existing test the tests step changed. Its entry carries the engine's line diff of the test's own lines since `base`, and says whether the change is additive (no line removed). Read that diff, and the supplied group diff when the entry says the lines could not be read:
      - **If** the update only adds expectations → no gap. An additive change is one unless an added line disables or overrides an earlier expectation (a skip, an early return, a reassignment).
      - **Else** → the update removes or loosens an expectation. The tests step restores it and keeps the additions, because no code step may rewrite a planned test:
        - **If** a supplied earlier verify report of the group already logged `test-loosened` for that test → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: false``, because the tests step loosened it again, so the owner decides.
        - **Else** → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: true``, and name the test on the header's `Loosened` line, which sends it back to the tests step.
    - `Enforced: false` → record the reason in `Notes`. No gap.
-   - `Already landed` section → list each test, and the reason the tests step gave for its pass, in `Notes`. No gap.
+   - `Already landed` section → list each test and the tests step's reason in `Notes`. No gap.
    - A gap you leave `Fixable: false` is a `FAIL`.
-9. For each task, check that the codebase satisfies its `DONE WHEN` (a file exists, a signature matches, a test passes, a behaviour shows) and that the task has no test-first audit gap:
+9. For each task, check that the codebase satisfies its `DONE WHEN` and that the task has no test-first audit gap:
    - `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
    - A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
    - **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note, because an assumed accept is taken without the owner.
-   - **If** the task is satisfied → name its number on the header's `Tasks` line. The workflow ticks the plan.
+   - A `reason` change in `bkit-text-ceiling.json` is the owner's raise: no gap. Name it in `Notes`. **If** it is on the diff's `not shown whole` list → run `git diff` over the header's range first. A lowered ceiling is no gap. A raise with no `reason` change, and a task needing a raise with the file unchanged, keep their gap status.
+   - **If** the task is satisfied → name its number on the header's `Tasks` line.
    - **If** the task is not satisfied, or its work is missing:
      - Leave it off that line, and append its log entry.
      - **If** the gap is `Fixable: false` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
@@ -110,7 +112,7 @@ tools:
     - Set `Fixable`:
       - **If** any of those gaps is `Fixable: true` → `true`.
       - **Else** → `false`.
-    - Set `Loosened` = the tests you logged `test-loosened` at `Fixable: true`, each as `` `{file}` `{name}` ``, comma-separated; `none` when there are none.
+    - Set `Loosened` = the tests logged `test-loosened` at `Fixable: true`, formatted as the header line shows.
     - Set `Verdict` from the `Fixable` values you decided, never from the report's `null`. First match wins:
       - **If** any unresolved gap is `Fixable: false` → `FAIL`.
       - **If** any unresolved gap is `Fixable: true` → `CONCERNS`.
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index df3b542bc..eb8f4c0cc 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -553,13 +553,13 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 
 ## 🧠 Step 5 — Plan Current
 
-1. Resolve the plan's base commit and collect the code landed since it:
+1. Resolve the plan's base and the code landed since:
    ```bash
-   "{BKIT}" branches anchor-read --file=docs/plans/{YYYYMM}/{FID}-plan.md --field=baseSha --against=origin/dev
+   "{BKIT}" branches anchor-read --file=docs/plans/{YYYYMM}/{FID}-plan.md --field=baseSha --against-dev-base
    ```
    Route:
    - **If** exit 12 → sub-step 2.
-   - **If** exit 0 → hold `value` as `BASE_SHA` → sub-step 3.
+   - **If** exit 0 → hold `value` as `BASE_SHA`, `against` as `CURRENT_AGAINST` → sub-step 3.
    - **Else** → **Failure Path**.
 2. The plan has no anchor. Finish the step with no agent and no artifact, and let its comment name the skip:
    ```bash
@@ -567,7 +567,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
    ```
    Every outcome → Step 6.
 3. **Subagent:** Invoke `/bkit-build-plan-current` using `subagent` tool:
-   Context: You are a subagent in the Build phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. The plan was written against base commit `{BASE_SHA}`; judge it against `origin/dev`.
+   Context: You are a subagent in the Build phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. The plan was written against base commit `{BASE_SHA}`; judge it against `{CURRENT_AGAINST}`.
    Read: `docs/plans/{YYYYMM}/{FID}-plan.md`.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md`.
 4. Finish:
diff --git a/DETAILS.md b/DETAILS.md
index 6bca4fd55..5570246f9 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>347 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2478 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2479 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>518 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>272 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/dist/commands/workflow/branches.js b/dist/commands/workflow/branches.js
index 4627a3dc3..6d416996e 100644
--- a/dist/commands/workflow/branches.js
+++ b/dist/commands/workflow/branches.js
@@ -35,7 +35,7 @@ import { defaultRange } from "./feature-base.js";
 import { stepBase } from "./step-base.js";
 import { readRuns, readStatusRows, readStatusRowsAt } from "./status.js";
 import { declaredName, testSource } from "./test-blocks.js";
-import { EXIT_REFUSED as EXIT_SHIP_INELIGIBLE, addAllButCopied, assertShipEligible, copyExcludes, droppedLogsDir, hasLeftovers, keepAside, notOnDev, rebaseNoteFile, recordRebase, removeWorktree, worktreeDir, } from "./worktrees.js";
+import { EXIT_REFUSED as EXIT_SHIP_INELIGIBLE, addAllButCopied, assertShipEligible, copyExcludes, devBase, droppedLogsDir, hasLeftovers, keepAside, notOnDev, rebaseNoteFile, recordRebase, removeWorktree, worktreeDir, } from "./worktrees.js";
 import { COULD_NOT_RUN_EXIT_CODES, LOCKFILE_REGENERATE, installCommand, scriptCommand, } from "../../shared/package-manager.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { str } from "./status.js";
@@ -3039,10 +3039,16 @@ function anchorReadVerb(ctx) {
     if (field !== undefined && !ANCHOR_FIELDS.includes(field)) {
         throw new CommandError(EXIT.USAGE, `--field must be one of ${ANCHOR_FIELDS.join(", ")}`);
     }
-    const against = str(ctx.flags.against);
+    const named = str(ctx.flags.against);
+    const onDevBase = ctx.flags.againstDevBase === true;
+    if (named !== undefined && onDevBase) {
+        throw new CommandError(EXIT.USAGE, "give --against or --against-dev-base, not both");
+    }
+    // The dev the feature branch is based on: a landing on local dev not yet pushed still counts.
+    const against = onDevBase ? devBase(ctx.cwd) : named;
     const skip = (reason, message, fields) => {
         ctx.log(message);
-        ctx.emit({ ...fields, value: null, skip: reason, landed: null });
+        ctx.emit({ ...fields, value: null, skip: reason, landed: null, against: against ?? null });
         return EXIT_ANCHOR_SKIP;
     };
     const none = Object.fromEntries(ANCHOR_FIELDS.map((f) => [f, null]));
@@ -3056,7 +3062,7 @@ function anchorReadVerb(ctx) {
     const fields = Object.fromEntries(ANCHOR_FIELDS.map((f) => [f, anchor[f] ?? null]));
     const value = field === undefined ? null : (anchor[field] ?? null);
     if (against === undefined) {
-        ctx.emit({ ...fields, value, skip: null, landed: null });
+        ctx.emit({ ...fields, value, skip: null, landed: null, against: null });
         return EXIT.OK;
     }
     const base = anchor.baseSha ?? "";
@@ -3071,7 +3077,7 @@ function anchorReadVerb(ctx) {
     const landed = diff.stdout.split("\n").filter(Boolean).length;
     if (landed === 0)
         return skip("nothing-landed", `nothing landed on ${against} since ${base}`, fields);
-    ctx.emit({ ...fields, value, skip: null, landed });
+    ctx.emit({ ...fields, value, skip: null, landed, against });
     return EXIT.OK;
 }
 // ---------------------------------------------------------------------------
@@ -3600,6 +3606,11 @@ export const branchesCommand = {
                     type: "string",
                     help: `ref to compare baseSha with, e.g. ${UPSTREAM}: exits ${EXIT_ANCHOR_SKIP} when the check should be skipped`,
                 },
+                {
+                    name: "against-dev-base",
+                    type: "boolean",
+                    help: `as --against, on the ${DEV} a feature branch is based on: local ${DEV} while it is a fast-forward of ${UPSTREAM} (landings not yet pushed count), else ${UPSTREAM}; not with --against`,
+                },
             ],
             output: {
                 baseSha: "anchor baseSha (null when absent)",
@@ -3611,6 +3622,7 @@ export const branchesCommand = {
                 value: "the --field value (null when absent or no --field)",
                 skip: "with --against: no-file | no-anchor | unreachable | nothing-landed (null = run the check)",
                 landed: "with --against: paths changed between baseSha and the ref",
+                against: "the ref compared with (null without --against or --against-dev-base)",
             },
             exitCodes: {
                 [EXIT_ANCHOR_SKIP]: "--against: skip the check (no file, no anchor, base unreachable, nothing landed)",
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 57787633a..e3c45691c 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -600,7 +600,13 @@ export const decisionsCommand = {
                             const unchecked = b.undetermined > 0
                                 ? ` ${b.undetermined} could not be checked: ${b.reason ?? "no reason given"}.`
                                 : "";
-                            reason = `a round can fix ${b.branch} of ${b.failing}; the build will still stop on the ${b.baseRed} from \`dev\`.${unchecked} ${trendReason}`;
+                            // At a used-up limit, tests red on base keep every further round from a green gate.
+                            if (limitUsed)
+                                loopRecommended = "Decide";
+                            const why = limitUsed
+                                ? `The limit is used up and the ${b.baseRed} from \`dev\` stay red in every round here, so no round here can get the gate green. Fix \`dev\`, then resume${own > 0 ? ", or decide the items below" : ""}.`
+                                : trendReason;
+                            reason = `a round can fix ${b.branch} of ${b.failing}; the build will still stop on the ${b.baseRed} from \`dev\`.${unchecked} ${why}`;
                         }
                         else if (b.verdict === "none") {
                             reason = `none of the ${b.failing} failing tests fail on \`dev\`; the failures come from this branch or this run (a timeout, for example). ${trendReason}`;
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index 15370eb44..4fc4f992f 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -1611,7 +1611,7 @@ async function finish(ctx) {
             if (tests.length > 0) {
                 const touched = [...new Set(tests.map((t) => t.test))];
                 const named = tests.map((t) => `\`${t.test}\` "${t.name}"`).join(", ");
-                const problem = `${named} ${tests.length > 1 ? "are" : "is"} an earlier task's planned test that no open task of group ${group} names. Restore its recorded lines; other edits to the file stay. ${locked.map(recordedTestBaseline).join(" ")} To change its assertions, an open task of this group must name it on TEST FIRST (a takeover). (nothing written)`;
+                const problem = `${named} ${tests.length > 1 ? "are" : "is"} an earlier task's planned test that no open task of group ${group} names. Restore its recorded lines; other edits to the file stay. ${locked.map(recordedTestBaseline).join(" ")} To change its assertions, an open task of this group must name it on TEST FIRST, or leave the change to the code step: when \`bkit steps finish --step=build-plan-tasks\` finds the test changed, it refuses with exit ${EXIT_TESTS_TOUCHED} and adds a takeover task whose tests step rewrites it. (nothing written)`;
                 ctx.log(problem);
                 recordTestLockFriction(top, step, named);
                 ctx.emit({
diff --git a/dist/commands/workflow/tests.js b/dist/commands/workflow/tests.js
index 5a904df64..cd581b25b 100644
--- a/dist/commands/workflow/tests.js
+++ b/dist/commands/workflow/tests.js
@@ -22,6 +22,8 @@ import * as os from "node:os";
 import * as path from "node:path";
 import { BKIT_GATE_CHANGED_SCRIPT, BKIT_LINT_FILE_SCRIPT, BKIT_TEST_FILE_SCRIPT, } from "../../install/manifest.js";
 import { clampLogPath } from "../../ledgers/clamp-log.js";
+import { COMPACT_LEDGERS } from "../../ledgers/compact.js";
+import { fold, normalizeEvent } from "../../ledgers/telemetry.js";
 import { appendLine, createExclusive, statusTimestamp, validateCiSelection, testRunProblem, } from "../../ledgers/status.js";
 import { CommandError, EXIT, git, outboxRel, outboxRoot, runGit, wholeNumber, } from "../lib.js";
 import { parseJson } from "../../shared/json.js";
@@ -1623,6 +1625,31 @@ function namesOldPath(stem, targets) {
 }
 /** The gap for a DELETE line whose file or symbol the tree still holds or refers to. */
 export const DELETE_STILL_REFERENCED = "delete-still-referenced";
+/** The repo-relative keyed ledgers, whose readers fold rows by key (`.bkit/jsonl.md` § Read Idiom). */
+const KEYED_LEDGERS = new Set(Object.values(COMPACT_LEDGERS));
+/**
+ * The 1-based lines of a keyed ledger's `text` a reader still reads: each fold winner,
+ * plus every line that is not a JSON object row. A row a newer same-key row supersedes
+ * is left out.
+ */
+function currentLedgerLines(text) {
+    const rows = [];
+    const lines = new Set();
+    text.split("\n").forEach((body, i) => {
+        const parsed = parseJson(body.trim());
+        const value = parsed.ok ? parsed.value : undefined;
+        if (value !== null && typeof value === "object" && !Array.isArray(value))
+            rows.push({ line: i + 1, row: normalizeEvent(value) });
+        else
+            lines.add(i + 1);
+    });
+    // `fold` keeps an already-normalized row as the same object, so a winner matches by reference.
+    const winners = new Set(fold(rows.map((r) => r.row)).values());
+    for (const r of rows)
+        if (winners.has(r.row))
+            lines.add(r.line);
+    return lines;
+}
 /**
  * One `delete-still-referenced` gap per DELETE line of `tasks` the tree at `top` still
  * holds: a file-only line whose file exists, or whose file name (no extension) a tracked
@@ -1631,13 +1658,25 @@ export const DELETE_STILL_REFERENCED = "delete-still-referenced";
  * file and the folder it sits in are not searched. A line naming what a task of
  * `planTasks` CREATEs is a move, not checked. A file-only line whose file name a CREATE
  * of `planTasks` reuses is a file move: the created file, and lines whose every mention
- * of the name is a path to the created file, are not references. A word search hits
+ * of the name is a path to the created file, are not references. In a keyed ledger only
+ * the current row per key counts; a superseded row is history. A word search hits
  * other things of the same name, so this is a gap for verify to judge, never a refusal.
  */
 function deleteGaps(top, planRel, tasks, planTasks) {
     const created = planTasks.flatMap((t) => t.create);
     const planDir = path.posix.dirname(planRel);
     const excludes = [`:(exclude)${planRel}`, ...(planDir === "." ? [] : [`:(exclude)${planDir}`])];
+    const ledgerLines = new Map();
+    const current = (file, line) => {
+        if (!KEYED_LEDGERS.has(file))
+            return true;
+        let lines = ledgerLines.get(file);
+        if (lines === undefined) {
+            lines = currentLedgerLines(fs.readFileSync(path.join(top, file), "utf-8"));
+            ledgerLines.set(file, lines);
+        }
+        return lines.has(Number(line));
+    };
     const grep = (term, word, keep) => {
         const res = spawnSync("git", [
             "grep",
@@ -1663,7 +1702,7 @@ function deleteGaps(top, planRel, tasks, planTasks) {
             .split("\n")
             .filter(Boolean)
             .map((l) => l.split("\0"))
-            .filter(([file, , text]) => keep === undefined || keep(file, text ?? ""))
+            .filter(([file, line, text]) => current(file, line) && (keep === undefined || keep(file, text ?? "")))
             .map((parts) => parts.slice(0, 2).join(":"));
         return { hits };
     };
diff --git a/dist/commands/workflow/worktrees.js b/dist/commands/workflow/worktrees.js
index fd3569039..14b172e93 100644
--- a/dist/commands/workflow/worktrees.js
+++ b/dist/commands/workflow/worktrees.js
@@ -31,6 +31,7 @@ import { detect } from "./runtime.js";
 import { WORKFLOW_FLAG, readRuns } from "./status.js";
 const WORKFLOWS = ["design", "plan", "build", "debug", "ship"];
 const ORIGIN_DEV = `origin/${DEV}`;
+const LOCAL_DEV = `refs/heads/${DEV}`;
 export const EXIT_REBASE_CONFLICT = 3;
 export const EXIT_FETCH = 4;
 export const EXIT_INSTALL = 5;
@@ -1330,45 +1331,71 @@ function committedLines(root, rev, file) {
         throw new Error(`cannot read ${rev}:${file}: ${result.stderr}`);
     return result.stdout.split("\n").filter(Boolean);
 }
-/** True when some origin/dev commit since the merge base holds the branch's tree entry for the file. */
-function devHeldEntry(root, base, file, entry) {
-    const log = cleanupRead(root, ["rev-list", "--full-history", `${base}..${ORIGIN_DEV}`, "--", file], true);
+/** True when some `target` commit since the merge base holds the branch's tree entry for the file. */
+function devHeldEntry(root, base, file, entry, target) {
+    const log = cleanupRead(root, ["rev-list", "--full-history", `${base}..${target}`, "--", file], true);
     if (!log.ok)
-        throw new Error(`cannot inspect ${base}..${ORIGIN_DEV} for ${file}: ${log.stderr}`);
+        throw new Error(`cannot inspect ${base}..${target} for ${file}: ${log.stderr}`);
     return log.stdout
         .split("\n")
         .filter(Boolean)
         .some((commit) => treeEntry(root, commit, file) === entry);
 }
-/** Branch changes absent from dev, including deletions and tree-entry mode/type. */
-export function notOnDev(root, branch) {
-    const base = git(root, ["merge-base", ORIGIN_DEV, branch]);
+/**
+ * Files the branch changed whose content `target` does not hold, including deletions
+ * and tree-entry mode/type. Throws when the comparison cannot be made.
+ */
+function unlandedFiles(root, branch, target) {
+    const base = git(root, ["merge-base", target, branch]);
     if (base === null)
-        return [`${branch}: no common history with ${ORIGIN_DEV}`];
+        throw new Error(`${branch}: no common history with ${target}`);
     const changed = cleanupRead(root, ["diff", "--name-only", "-z", "--no-renames", base, branch]);
     if (!changed.ok)
-        return [`cannot inspect ${branch}: ${changed.stderr}`];
+        throw new Error(`cannot inspect ${branch}: ${changed.stderr}`);
+    return changed.stdout
+        .split("\0")
+        .filter((file) => file !== "" && file !== "docs/roadmap.md")
+        .filter((file) => {
+        const feature = treeEntry(root, branch, file);
+        const dev = treeEntry(root, target, file);
+        if (feature === dev)
+            return false;
+        if (devHeldEntry(root, base, file, feature, target))
+            return false;
+        if (feature === null ||
+            dev === null ||
+            !file.endsWith(".jsonl") ||
+            !/^100(?:644|755) blob /.test(feature) ||
+            feature.split(" ").slice(0, 2).join(" ") !== dev.split(" ").slice(0, 2).join(" "))
+            return true;
+        const before = new Set(committedLines(root, base, file));
+        const onDev = new Set(committedLines(root, target, file));
+        return committedLines(root, branch, file).some((line) => !before.has(line) && !onDev.has(line));
+    });
+}
+/** Branch changes absent from origin/dev, including deletions and tree-entry mode/type. */
+export function notOnDev(root, branch) {
     try {
-        return changed.stdout
-            .split("\0")
-            .filter((file) => file !== "" && file !== "docs/roadmap.md")
-            .filter((file) => {
-            const feature = treeEntry(root, branch, file);
-            const dev = treeEntry(root, ORIGIN_DEV, file);
-            if (feature === dev)
-                return false;
-            if (devHeldEntry(root, base, file, feature))
-                return false;
-            if (feature === null ||
-                dev === null ||
-                !file.endsWith(".jsonl") ||
-                !/^100(?:644|755) blob /.test(feature) ||
-                feature.split(" ").slice(0, 2).join(" ") !== dev.split(" ").slice(0, 2).join(" "))
-                return true;
-            const before = new Set(committedLines(root, base, file));
-            const onDev = new Set(committedLines(root, ORIGIN_DEV, file));
-            return committedLines(root, branch, file).some((line) => !before.has(line) && !onDev.has(line));
-        });
+        return unlandedFiles(root, branch, ORIGIN_DEV);
+    }
+    catch (error) {
+        return [error.message];
+    }
+}
+/**
+ * Branch changes absent from both origin/dev and local dev, so work squash-landed on
+ * local dev and not yet pushed counts as landed. A file is landed when either branch
+ * holds its content; any comparison that cannot be made keeps every file unlanded.
+ */
+function notLanded(root, branch) {
+    try {
+        const remote = unlandedFiles(root, branch, ORIGIN_DEV);
+        if (remote.length === 0)
+            return remote;
+        if (git(root, ["rev-parse", "--verify", "--quiet", `${LOCAL_DEV}^{commit}`]) === null)
+            return remote;
+        const local = new Set(unlandedFiles(root, branch, LOCAL_DEV));
+        return remote.filter((file) => local.has(file));
     }
     catch (error) {
         return [error.message];
@@ -1569,9 +1596,9 @@ export function removeWorktree(cwd, fid, branch, log, options = {}) {
                 log(`cannot read local ${branch}; cleanup evidence unavailable — preserved`);
                 return result(false, "unavailable");
             }
-            const missing = notOnDev(root, expected);
+            const missing = notLanded(root, expected);
             if (missing.length > 0) {
-                log(`${branch} carries work ${ORIGIN_DEV} does not — preserved: ${missing.join(", ")}`);
+                log(`${branch} carries work neither ${ORIGIN_DEV} nor local ${DEV} holds — preserved: ${missing.join(", ")}`);
                 return result(false, "not-landed");
             }
             const remote = remoteHas(root, branch);
@@ -1581,7 +1608,7 @@ export function removeWorktree(cwd, fid, branch, log, options = {}) {
             }
             if (remote === "yes") {
                 fetchBranch(root, branch);
-                const remoteMissing = notOnDev(root, `refs/remotes/origin/${branch}`);
+                const remoteMissing = notLanded(root, `refs/remotes/origin/${branch}`);
                 if (remoteMissing.length > 0) {
                     log(`remote origin/${branch} holds unlanded work — local worktree and remote branch preserved: ${remoteMissing.join(", ")}`);
                     return result(false, "remote-not-landed");
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 33b325f59..dce9eb04f 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>347 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2478 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2479 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>518 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>272 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -312,7 +312,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>91 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_workflows["workflows<br/>118 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>88 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>89 symbols · 1 files"]
       end
     end
     subgraph gn_bkit_core_engine_install[".bkit/core/engine/install"]
diff --git a/docs/decisions.jsonl b/docs/decisions.jsonl
index 054456f74..77a3c70fc 100644
--- a/docs/decisions.jsonl
+++ b/docs/decisions.jsonl
@@ -998,3 +998,18 @@
 {"schema":3,"ts":1797146556269,"firstTs":1797146556105,"updates":2,"kind":"decision","key":"1208-record-each-workflow-accepted-task-4","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"ship","step":"ship-confirm-decisions"},"references":["1208-record-each-workflow","docs/plans/202612/logs/1208-record-each-workflow/build-decision-1-1.md"],"summary":"1208-record-each-workflow: Task 4 accepted (run 1 decision 1, confirmed at ship)","rationale":"accepted by owner: Owner, in the manager chat on 2026-12-13, answering \"Do you confirm the run's assumed accept for #1208 Task 4? That test passed in four full reruns and missed only in one run that was cut short; the miss is logged in docs/failures.jsonl.\": ok","status":"ACTIVE","decided":{"by":"owner"}}
 {"schema":3,"ts":1796968663546,"firstTs":1796968663546,"updates":1,"kind":"decision","key":"885-necessity-simplicity-across-task-5-text-ceiling-raise-accepted","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-decision"},"references":["885-necessity-simplicity-across","#885","scripts/gate/bkit-text-ceiling.json","de45aca20","docs/plans/202612/885-necessity-simplicity-across-plan.md","docs/plans/202612/logs/885-necessity-simplicity-across/build-decision-2-1.md"],"summary":"885-necessity-simplicity-across step 10: the owner accepted the holistic gap on task 5, the prompts text ceiling raise from 79691 to 79713 made during the build","description":"Holistic verify (run 2, attempt 1) found no owner record for the raise of scripts/gate/bkit-text-ceiling.json in commit de45aca20 (prompts 79691 to 79713, workflows 56702 to 56701) and left task 5 open, Fixable false. The owner answered Q1 = A at the decision pause.","rationale":"accepted by owner: I raised the text ceiling myself at my terminal (prompts 79691->79713, workflows 56702->56701); scripts/gate/bkit-text-ceiling.json is the record.","status":"ACTIVE"}
 {"schema":3,"ts":1797153213856,"firstTs":1797153213856,"updates":1,"kind":"decision","key":"1136-non-grill-ask-defaults-false","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:1136-ask-defaults"},"references":["1136","https://github.com/cbartens/bkit/issues/1136",".bkit/core/engine/shared/settings.ts",".bkit/core/engine/install/modules/core.ts",".bkit/workflows.md § Ask points","671-ask-points-hard-limits-assumed-accepts","1180-shared-decision-order","1180-headless-recommended-stop","1136-orchestrators-top-model-per-host"],"summary":"New installs and omitted keys default the seven non-grill ask points to `ask: false`; `design.grill` stays `ask: true`.","description":"`CONFIG_DEFAULTS.asks` sets `ask: false` on build.verify, build.holistic, build.challenge, build.tests, debug.fix, debug.soak and ship.merge, and `ask: true` on design.grill; every limit is unchanged (6 grill turns, 2 attempts elsewhere). Install seeds these values only into missing keys, and `readBkitConfig` falls back to them for a missing or invalid key, so an explicit consumer setting wins. No migration: committed package.json ask blocks stay as they are. With ask false a run takes the option its question recommends by Decision order (Decide or ask), including a resumable Stop. A hard blocker (`Recommended: none`) still asks in a live session and enters the Failure Path headless, and ship still asks the owner to confirm assumed accepts.","rationale":"Owner decision on #1136 (Success Criteria, Breaking Changes). It matches the ask blocks bkit's own package.json already runs and #1012 finding U1, which proposed the switch once recommendation quality was addressed; #1180 addressed it with one Decision order and the same recommended answer whether or not the owner is asked.","alternatives":"Add a third ask value `auto` (out of scope in #1136). Migrate existing consumer ask blocks to false (not done: the defaults apply to new installs and omitted keys only).","status":"ACTIVE","decided":{"by":"owner"}}
+{"schema":3,"ts":1797216812627,"firstTs":1797216812627,"updates":1,"kind":"decision","key":"1225-load-wait-shares-host-budget-exit-81","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-generate","subagent":"bkit-plan-generate","modelSource":"unavailable"},"references":["1225","docs/plans/202612/logs/1225-test-commands-enforce/plan-v1-draft.md","724-lock-wait-is-host-budget-not-constant","724-tests-run-lock-wait-exit-81","966-tests-lock-outcome-by-status-file"],"summary":"A test verb waits for machine load within the tests-lock host wait budget, then exits 81 with the load reading and runs nothing","description":"Plan for #1225 (Q4, assumed unless the owner answers otherwise). The load wait and the tests-lock wait share one budget per CLI process: --lock-wait-s, else LOCAL_STACK_LOCK_WAIT_S, else BKIT_LOCK_WAIT_S, else 60 s. The load is re-read every 5 s. On timeout the engine writes the tests-lock status file with lock=tests, outcome=load-high and holder naming the reading, the limit and the seconds waited, returns 75 without starting the command, and classifyLockOutcome maps it to lock-wait: exit 81, lockHolder holds the reading, no test-run or build-tests-red row. tests red and tests green gain exit 81; tests base keeps exit 0 with a null verdict.","rationale":"Reuses the owner's wait-then-81 contract end to end, including the pre-push hook's status-file forwarding to bkit branches push; workflows already end the turn and re-run on 81.","alternatives":"Exit 81 at once with no wait; a separate wait setting and a new load output key.","status":"ACTIVE","decided":{"by":"agent","step":2}}
+{"schema":3,"ts":1797216812631,"firstTs":1797216812631,"updates":1,"kind":"decision","key":"1225-load-check-local-runtime-only","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-generate","subagent":"bkit-plan-generate","modelSource":"unavailable"},"references":["1225","docs/plans/202612/logs/1225-test-commands-enforce/plan-v1-draft.md","724-tests-lock-fixed-slots-not-live-load"],"summary":"The machine-load check runs only on the LOCAL runtime; CI and cloud runtimes skip it","description":"Plan for #1225 (Q6, assumed unless the owner answers otherwise). The engine reuses classify in .bkit/core/engine/commands/workflow/runtime.ts; any runtime other than LOCAL (CI=true / CI=1 included) runs no check. Windows reads a load of 0 from os.loadavg(), so the command always starts there.","rationale":"A container or cloud VM can report the host's load, which says nothing about this run; the repo already gives non-local runtimes their own tests-lock default.","alternatives":"Every runtime except CI; every runtime including CI.","status":"ACTIVE","decided":{"by":"agent","step":2}}
+{"schema":3,"ts":1797216813020,"firstTs":1797216813020,"updates":1,"kind":"decision","key":"1225-load-measured-by-engine","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-generate","subagent":"bkit-plan-generate","modelSource":"unavailable"},"references":["1225","docs/plans/202612/logs/1225-test-commands-enforce/plan-v1-draft.md",".agents/rules.md"],"summary":"bkit reads the 1-minute load itself with Node's os.loadavg() instead of running a project-configured wait-for-room script","description":"Plan for #1225 (Q2, assumed unless the owner answers otherwise). The limit is compared with os.loadavg()[0]; no consumer script or exit-code contract is added.","rationale":".agents/rules.md Stack-agnostic asks for a package.json script only for an app-stack need; the load average is a machine reading Node provides on every platform, so the engine owns it with no consumer setup (Engine over agents).","alternatives":"A project-configured package.json script (the issue's waitForRoom idea); both, with the script as an override.","status":"ACTIVE","decided":{"by":"agent","step":3}}
+{"schema":3,"ts":1797216813424,"firstTs":1797216813424,"updates":1,"kind":"decision","key":"1225-max-load-per-core-setting","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-generate","subagent":"bkit-plan-generate","modelSource":"unavailable"},"references":["1225","docs/plans/202612/logs/1225-test-commands-enforce/plan-v1-draft.md",".bkit/core/engine/shared/settings.ts"],"summary":"bkit.workflows.maxLoadPerCore (default 1, 0 = off) sets the load limit as a multiple of the machine's logical cores, seeded on install and upgrade","description":"Plan for #1225 (Q3, assumed unless the owner answers otherwise). The limit is maxLoadPerCore x os.availableParallelism(); a test command starts only while the 1-minute load is below it. readBkitConfig reads a finite number >= 0, else 1. SEEDED_BKIT_DEFAULTS adds it if missing, like minFreeGb. Default 1 equals the current brief rule (10) on a 10-core machine. On by default is a behaviour change for every consumer and needs the owner's confirmation.","rationale":"One committed, visible key that means the same on machines with different core counts, needing no per-machine environment setup.","alternatives":"An absolute bkit.workflows.maxLoad, unset = off; a per-machine BKIT_MAX_LOAD environment variable; the issue's bkit.workflows.tests.waitForRoom command name.","status":"ACTIVE","decided":{"by":"agent","step":5}}
+{"schema":3,"ts":1797216813427,"firstTs":1797216813427,"updates":1,"kind":"decision","key":"1225-load-check-in-engine-runners","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-generate","subagent":"bkit-plan-generate","modelSource":"unavailable"},"references":["1225","docs/plans/202612/logs/1225-test-commands-enforce/plan-v1-draft.md",".bkit/core/engine/commands/workflow/junit.ts"],"summary":"The load check runs in the engine runners runGateUnderLock and runTestFile, and before bkit:lint:file in tests red, before any command starts","description":"Plan for #1225 (Q5, assumed unless the owner answers otherwise). The check sits in .bkit/core/engine/commands/workflow/junit.ts before runToLog, so tests run, tests changed, bkit ci push-gate, tests red, tests green and tests base all pass through it; the machine-lock template is unchanged. A command started after the check carries BKIT_LOAD_CHECKED=1, so a nested bkit test verb skips the check and never waits on its parent's load. Raw pnpm bkit:gate:* calls are not checked.","rationale":"One implementation covers gates and light runs on every host, with no consumer template merge and no per-OS Bash load parsing.","alternatives":"An admission condition inside the machine-lock template's queue; both.","status":"ACTIVE","decided":{"by":"agent","step":5}}
+{"schema":3,"ts":1797224243872,"firstTs":1797224243872,"updates":1,"kind":"decision","key":"1198-cursor-compaction-documented-limitation","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-close-workflow"},"references":["1198","https://github.com/cbartens/bkit/issues/690","docs/plans/202612/1198-use-one-compaction-design.md","docs/plans/202612/logs/1198-use-one-compaction/design-spike.md"],"summary":"Cursor (CLI and IDE) gets no compaction recommendation, summarize trigger or hook; providers.md records it as a limitation and #690 carries the IDE recheck","description":"The spike found no Cursor surface that reports the chat's context size: the transcript holds no token fields, and stop / afterAgentResponse hook token counts are sums over the agent loop. A stop-hook followup of /summarize reached the model as plain text on the CLI. The Cursor IDE probe was not run (needs the GUI) and goes to the #690 recheck list.","rationale":"answered by owner: ok (to the recommended A, write it down as a limitation)","alternatives":"Probe the IDE before the build and add an after-the-loop driver splicing session-rules-advisory.js if the IDE runs the followup as a command and a hook input carries the true size (no such input found).","status":"ACTIVE","decided":{"by":"owner"}}
+{"schema":3,"ts":1797224243873,"firstTs":1797224243873,"updates":1,"kind":"decision","key":"1198-antigravity-workers-compaction-out-of-scope","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-close-workflow"},"references":["1198","https://github.com/cbartens/bkit/issues/1046","docs/plans/202612/1198-use-one-compaction-design.md"],"summary":"Antigravity subagents and swarm workers get no compaction recommendation; providers.md records them as a documented limitation","description":"Workers never run step verbs, bkit does not know a worker's conversation id (discovery belongs to #1046), and only a user can run /compact in a chat.","rationale":"answered by owner: ok (to the recommended A, a size warning nobody can act on costs tokens and saves nothing)","alternatives":"Record-only hook in each worker copied into the status log; discover child conversations from the orchestrator (#1046) and report their sizes per step.","status":"ACTIVE","decided":{"by":"owner"}}
+{"schema":3,"ts":1797224243874,"firstTs":1797224243874,"updates":1,"kind":"decision","key":"1198-compaction-advice-at-steps-finish-only","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-close-workflow"},"references":["1198","docs/plans/202612/1198-use-one-compaction-design.md","1198-compaction-advice-mid-step-hooks"],"summary":"The compaction size check runs only in bkit steps finish; bkit stats flags the mid-step question when more than 1 in 5 crossing chats went unadvised over the last 20 runs","description":"steps done and steps gate never run the check. Close-time counts measure how often a crossing goes unadvised, so the mid-step question returns with data instead of a guess.","rationale":"answered by owner: ok (to the recommended A, only at the end of each step for now)","alternatives":"An Antigravity hook check inside the step now: catches the crossing earlier, but costs about one extra full-context request (~300k tokens) per first crossing and adds a second parser and temp state.","status":"ACTIVE","decided":{"by":"owner"}}
+{"schema":3,"ts":1797224243875,"firstTs":1797224243875,"updates":1,"kind":"decision","key":"1198-compaction-advice-once-per-chat-per-run","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-close-workflow"},"references":["1198","docs/plans/202612/1198-use-one-compaction-design.md"],"summary":"bkit recommends compaction at most once per chat per run, with no re-arm after the chat is compacted","description":"Matches the design interview's Q5 rule (recommend once, then move on) and needs no below-window state.","rationale":"answered by owner: ok (to the recommended A, once per chat per run)","alternatives":"Re-arm after a later reading below the window (new state, covers very long runs).","status":"ACTIVE","decided":{"by":"owner"}}
+{"schema":3,"ts":1797224243876,"firstTs":1797224243876,"updates":1,"kind":"decision","key":"1198-compaction-tip-flags-mismatch","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-close-workflow"},"references":["1198","549-compaction-threshold-is-a-tip-not-shipped","docs/plans/202612/1198-use-one-compaction-design.md"],"summary":"The compaction-window setup tip fires when the Claude or Codex setting is missing or differs from bkit.autoCompactWindow, and names both values","description":"Still a tip, not a shipped setting, so decision 549 holds; a consumer who chose another value on purpose silences it through bkit.advisories.ignore.","rationale":"answered by owner: ok (to the recommended B, also flag a mismatch)","alternatives":"Fire only when the setting is missing (a consumer's settings can silently differ from the one number).","status":"ACTIVE","decided":{"by":"owner"}}
+{"schema":3,"ts":1797224243877,"firstTs":1797224243877,"updates":1,"kind":"decision","key":"1198-release-agents-out-of-scope","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-close-workflow"},"references":["1198","668-subagent-autocompact-window-300k",".claude/agents/utility-new-release.md",".claude/agents/utility-pre-release-check.md","docs/plans/202612/1198-use-one-compaction-design.md"],"summary":"#1198 leaves the repo-only release agents utility-new-release and utility-pre-release-check untouched: no test, no render path, no edit","description":"They are hand-authored bkit-repo files, not part of what bkit ships, so they stay outside the configurable-window change.","rationale":"answered by owner: do nothing, not part of bkit, not part of scope","alternatives":"Keep the literal and add a test that it equals the configured value; drop the line; bring them into the render path.","status":"ACTIVE","decided":{"by":"owner"}}
+{"schema":3,"ts":1797224291554,"firstTs":1797224291554,"updates":1,"kind":"decision","key":"883-unsettled-high-after-round-two-stops-for-human-rounds","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-close-workflow"},"references":["883","docs/plans/202612/883-validate-findings-make-design.md"],"summary":"After round 2 of a build challenge, a still-unsettled High or Critical finding stops the run until a human grants more rounds; nothing is accepted as assumed or left to ship","description":"Applies in attended and headless runs alike: the run stops and waits for a human to grant additional rounds. No Accept (assumed), no hand-off to ship's confirm, no manager right to grant rounds in this design; a manager grant under /bkit-manage is a possible later change.","rationale":"answered by owner: no, I think I want this to just stop and wait for human to grant additional rounds, maybe later we give manager the right to add more rounds but not now, two rounds should be enough to fix everything so let make process stop if 2 not enough to make this visible and we work on making 2 rounds enough and if not human grants more or maybe manager in bkit-manage later ... letting this finish just postpones the issue to ship ... that is not right so maybe we also need to refine our project goals ... if something is not right i.e. critical or high it needs fixing simple as that, continuing an unattended run despite it is not the right path","alternatives":"A) hard stop on the Failure Path; B) record Accept (assumed) and have ship confirm before merge (recommended); C) end the build as held with the item open","status":"ACTIVE","decided":{"by":"owner"}}
+{"schema":3,"ts":1797224291556,"firstTs":1797224291556,"updates":1,"kind":"decision","key":"883-confidence-words-proven-likely-possible","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-close-workflow"},"references":["883","785","docs/plans/202612/883-validate-findings-make-design.md"],"summary":"The finding confidence field uses the words proven, likely and possible","description":"Each word names what the reviewer's claim rests on: a reproduction, a reading, a suspicion; none clashes with a severity or status word.","rationale":"answered by owner: ok","alternatives":"certain | likely | uncertain; HIGH | MEDIUM | LOW","status":"ACTIVE","decided":{"by":"owner"}}
+{"schema":3,"ts":1797224291557,"firstTs":1797224291557,"updates":1,"kind":"decision","key":"883-finding-fields-read-from-first-line-too","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-close-workflow"},"references":["883","docs/plans/202612/883-validate-findings-make-design.md"],"summary":"Reviewer compliance with the new finding fields is watched in live runs, and the reader also accepts the fields on the item's first line","description":"Keeps the all-unmarked warning and friction row, and removes the one miss the spike observed (a confidence written on the first line was not read) at no run cost.","rationale":"answered by owner: ok","alternatives":"A) land and watch only; B) one live review run per host before landing","status":"ACTIVE","decided":{"by":"owner"}}
+{"schema":3,"ts":1797224291558,"firstTs":1797224291558,"updates":1,"kind":"decision","key":"883-reproduce-without-test-file-script-read-only","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-close-workflow"},"references":["883","docs/plans/202612/883-validate-findings-make-design.md"],"summary":"Where a consumer declares no bkit:test:file script, the orchestrator reproduces a finding with a read-only command and test-only findings stay unsettled","description":"No whole-gate run per finding: that would take minutes per check and hold the tests lock that the build's test step needs.","rationale":"answered by owner: ok","alternatives":"B) run the consumer's whole declared test gate through bkit tests run --gate","status":"ACTIVE","decided":{"by":"owner"}}
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index bc0eee489..97fd9c6f7 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -706,3 +706,15 @@
 {"schema":3,"ts":1797153731675,"firstTs":1797153731675,"updates":1,"kind":"deferral","key":"1198-compaction-signals-pager-dashboard","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-apply-review","subagent":"bkit-design-update","model":"claude-opus-5-5"},"references":["1198","docs/plans/202612/logs/1198-use-one-compaction/design-review-2.md § OUT OF SCOPE","docs/plans/202612/logs/1198-use-one-compaction/design-v2-reviewed.md § Out of Scope (a pager, hosted dashboard or log drain for the new signals)","docs/observability.md § Scope"],"type":"feature","category":"observability","severity":"LOW","reason":"scope-declared","summary":"Pager, hosted dashboard or log drain for the compaction-advice signals","description":"The 1198 design records compaction advice, unadvised crossings and unreadable sizes in status.jsonl, stderr and bkit stats. bkit runs no pager, hosted dashboard or log drain (docs/observability.md § Scope), so alerting on these signals stays out of scope.","status":"OPEN"}
 {"schema":3,"ts":1797153731676,"firstTs":1797153731676,"updates":1,"kind":"deferral","key":"1198-cursor-live-context-size-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-apply-review","subagent":"bkit-design-update","model":"claude-opus-5-5"},"references":["1198","docs/plans/202612/logs/1198-use-one-compaction/design-review-2.md § OUT OF SCOPE","docs/plans/202612/logs/1198-use-one-compaction/design-v2-reviewed.md § Out of Scope (automatic Cursor /summarize and any Cursor recommendation)","docs/plans/202612/logs/1198-use-one-compaction/design-spike.md","690"],"type":"feature","category":"agentic","severity":"MEDIUM","reason":"hard-blocked","summary":"Read a live Cursor chat's context size so bkit can recommend or trigger /summarize at the window","description":"Blocker: Cursor exposes no local token count for a chat. The 1198 spike found that a Cursor agent shell names the chat (CURSOR_CONVERSATION_ID, AGENT_TRANSCRIPTS) but neither the transcripts nor the chat store hold token counts, hook token numbers are per-loop sums, and a stop-hook followup_message /summarize reaches the model as plain text on the Cursor CLI. Codex needs no reading (it has its own setting); opencode is now readable through opencode.db. Recheck on #690 when Cursor documents a size source or a supported summarize call for the open chat.","status":"OPEN"}
 {"schema":3,"ts":1797153739963,"firstTs":1797151248853,"updates":2,"kind":"deferral","key":"1198-compaction-advice-antigravity-workers","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-apply-review","subagent":"bkit-design-update","model":"claude-opus-5-5"},"references":["1198","https://github.com/cbartens/bkit/issues/1198","1046","https://github.com/cbartens/bkit/issues/1046","docs/plans/202612/logs/1198-use-one-compaction/design-v1-draft.md § Out of Scope (recommendations inside Antigravity subagents and swarm workers)","docs/plans/202612/logs/1198-use-one-compaction/design-v2-reviewed.md § Out of Scope (recommendations inside Antigravity subagents and swarm workers)","docs/plans/202612/logs/1198-use-one-compaction/design-review-2.md § OUT OF SCOPE"],"type":"feature","category":"agentic","severity":"LOW","reason":"scope-declared","summary":"Report Antigravity subagent and swarm-worker context sizes against bkit.autoCompactWindow","description":"The 1198 design leaves Antigravity subagents and swarm workers as a documented limitation: bkit does not know their conversation ids, they never run step verbs, and only a user can run /compact. Once child-conversation discovery from #1046 exists, the orchestrator could report workers that crossed the window in the status log and progress comment.","status":"OPEN"}
+{"schema":3,"ts":1797216846946,"firstTs":1797216846946,"updates":1,"kind":"deferral","key":"1225-manager-briefs-drop-load-rule","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-generate","subagent":"bkit-plan-generate","modelSource":"unavailable"},"references":["1225","260","docs/plans/202612/logs/1225-test-commands-enforce/plan-v1-draft.md § Out of Scope"],"type":"issue","category":"agentic","severity":"LOW","reason":"scope-declared","summary":"Drop the 'start tests only while the 1-minute load is below 10' rule from the manager's helper briefs once the engine enforces the load limit","description":"The #1225 plan makes bkit's test verbs wait for room below bkit.workflows.maxLoadPerCore x cores. The rule the manager copies into every helper brief lives in the manager prompt comments on #260, not in a repo file, so this plan cannot remove it. Its Out of Scope section declares the removal out of scope.","remediation":"After #1225 ships, the next #260 manager prompt version drops the brief's load rule and keeps only the instruction to re-run a command that exits 81.","status":"OPEN"}
+{"schema":3,"ts":1797218546680,"firstTs":1797218546680,"updates":1,"kind":"deferral","key":"1225-raw-gate-calls-skip-load-check","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["1225","#822","724-host-hook-catches-raw-test-runners","docs/plans/202612/logs/1225-test-commands-enforce/plan-v2-reviewed.md § Out of Scope"],"type":"feature","category":"testing","severity":"MEDIUM","reason":"scope-declared","status":"OPEN","summary":"Raw `pnpm bkit:gate:*` and raw test-runner calls outside the bkit test verbs skip the machine-load check","description":"The #1225 plan puts the load check in the engine runners (`runGateUnderLock`, `runTestFile`) and before `bkit:lint:file` in `tests red`. A gate or runner an agent starts directly, outside the verbs, never reaches those runners, so it starts at any load. Covering it needs a per-host hook with host parity, the same design #822 tracks for the tests lock.","remediation":"Fold the load check into the per-host hook #822 designs for raw test runners, so a raw gate or runner call waits for room like a verb does."}
+{"schema":3,"ts":1797218546682,"firstTs":1797218546682,"updates":1,"kind":"deferral","key":"1225-load-sensitive-tests-assert-behaviour","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["1225","docs/plans/202612/logs/1225-test-commands-enforce/plan-v2-reviewed.md § Out of Scope","docs/failures.jsonl"],"type":"issue","category":"testing","severity":"LOW","reason":"scope-declared","status":"OPEN","summary":"Load-sensitive tests should assert behaviour instead of wall-clock time","description":"Several open failure rows record tests that fail under machine load because they assert timing. Holding back test starts under load (#1225) lowers how often they fail, but it does not fix them; each fix is a test-assertion change in its own file.","remediation":"Work through the open `...-flaky-under-machine-load` failure rows and rewrite each test to assert the behaviour, not elapsed time."}
+{"schema":3,"ts":1797218546683,"firstTs":1797218546683,"updates":1,"kind":"deferral","key":"1225-credit-load-waits-in-tests-progress","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["1225","1052","docs/plans/202612/logs/1225-test-commands-enforce/plan-v2-reviewed.md § Out of Scope",".bkit/core/engine/commands/workflow/tests.ts"],"type":"feature","category":"agentic","severity":"LOW","reason":"scope-declared","status":"OPEN","summary":"Count load waits in `bkit tests progress` and the timing budgets, so a long load wait does not read as a slow run","description":"`bkit tests progress` credits only waits it sees in the tests-lock queue. A helper waiting for machine load under #1225 is charged against a host fallback budget and can read as a slow or stuck run. Changing how helper budgets are credited needs its own design decision.","remediation":"Once a host sets a fallback budget shorter than the wait budget, record load waits where `observeHelper` can see them and credit them like queue waits."}
+{"schema":3,"ts":1797218546684,"firstTs":1793237840753,"updates":2,"kind":"deferral","key":"724-timeout-budget-and-ci-serialisation-unchanged","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["724","https://github.com/cbartens/bkit/issues/724","docs/plans/202610/logs/724-machine-wide-test/plan-input-1.md § Out of Scope","vitest.timeout-budget.ts","1225","docs/plans/202612/logs/1225-test-commands-enforce/plan-v2-reviewed.md § Out of Scope"],"type":"issue","category":"testing","severity":"LOW","reason":"scope-declared","status":"OPEN","summary":"Retuning `vitest.timeout-budget.ts` once the tests lock lowers local load, and any CI serialisation, stay outside #724","description":"Issue #724's Out of Scope excludes changing `vitest.timeout-budget.ts` and serialising anything on CI (a CI runner has one job). Once the tests lock is in use, the load-scaled factor may rarely exceed 1 locally; whether to tighten MAX_LOAD_FACTOR is a separate measurement. The #1225 plan also leaves the timeout budget unchanged: its machine-load check lowers local load further, so the measurement waits until that check has run on real builds.","remediation":"After the tests lock ships, sample `[test-timeout-budget]` lines from local gate logs for a few weeks; lower MAX_LOAD_FACTOR in `vitest.timeout-budget.ts` if the factor stays near 1."}
+{"schema":3,"ts":1797224630036,"firstTs":1797224630036,"updates":1,"kind":"deferral","key":"883-oos-manager-grants-challenge-rounds","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-update","subagent":"bkit-design-update","model":"claude-opus-5-5"},"references":["883","260","docs/plans/202612/883-validate-findings-make-design.md § Out of Scope","883-unsettled-high-after-round-two-stops-for-human-rounds"],"type":"feature","category":"workflow","severity":"LOW","reason":"scope-declared","summary":"Let the manager under /bkit-manage grant a build extra challenge rounds when a High or Critical finding is still unsettled after round 2","description":"The owner decided on 14 December 2026 that only a human grants more rounds for now; a manager grant was named as a possible later change, not part of #883.","remediation":"Design a manager-granted allowance row for build.challenge under /bkit-manage, with the owner's approval of when the manager may grant it.","status":"OPEN"}
+{"schema":3,"ts":1797224630038,"firstTs":1797224630038,"updates":1,"kind":"deferral","key":"883-oos-refine-runs-finish-unattended-goal","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-update","subagent":"bkit-design-update","model":"claude-opus-5-5"},"references":["883",".agents/rules.md § Project Goals","docs/plans/202612/883-validate-findings-make-design.md § Out of Scope","883-unsettled-high-after-round-two-stops-for-human-rounds"],"type":"feature","category":"process","severity":"LOW","reason":"scope-declared","summary":"Refine the Runs finish unattended project goal so an unfixed High or Critical finding is a correct stop, not a defect","description":"In answering #883 the owner said finishing an unattended run despite an unfixed High or Critical finding is not the right path, and that the project goals may need refining; changing .agents/rules.md is outside #883.","remediation":"Propose a revised Runs finish unattended wording in .agents/rules.md Project Goals for the owner to approve.","status":"OPEN"}
+{"schema":3,"ts":1797215720824,"firstTs":1797215720824,"updates":1,"kind":"deferral","key":"1215-verifiers-flag-owner-challenge-low-bkit-core-prompts-bkit-build-plan-verify-md-115-d19497cd","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1215-verifiers-flag-owner"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A second verify attempt copies an earlier report's `Loosened` tests into its own header, because the word cut turned \"the tests you logged\" into \"the tests logged\", so the next round restores tests and runs no fixer","description":"LOW build challenge finding at .bkit/core/prompts/bkit-build-plan-verify.md:115: A second verify attempt copies an earlier report's `Loosened` tests into its own header, because the word cut turned \"the tests you logged\" into \"the tests logged\", so the next round restores tests and runs no fixer. Done when: step 10's `Loosened` bullet again limits the field to the tests this report logged `test-loosened` at `Fixable: true` (for example \"the tests you logged\"). An earlier report's loosened tests, supplied through the `build-plan-verify-{GROUP}-*.md` glob, then never reach `VERIFY_LOOSENED`. The plan's Q1 allows only cuts that drop no rule.","source":".bkit/core/prompts/bkit-build-plan-verify.md:115","status":"OPEN"}
+{"schema":3,"ts":1797215720828,"firstTs":1797215720828,"updates":1,"kind":"deferral","key":"1215-verifiers-flag-owner-challenge-low-bkit-core-prompts-bkit-build-plan-verify-md-105-1453840c","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1215-verifiers-flag-owner"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The owner raises the limit twice in one build with the same `--reason` text (re-run from shell history), and the group verify of the second raise logs it as a gap, because `update` writes the reason as given and the rule reads an unchanged reason as \"not the owner's command\"","description":"LOW build challenge finding at .bkit/core/prompts/bkit-build-plan-verify.md:105: The owner raises the limit twice in one build with the same `--reason` text (re-run from shell history), and the group verify of the second raise logs it as a gap, because `update` writes the reason as given and the rule reads an unchanged reason as \"not the owner's command\". Done when: no agent can settle this, because the plan's Edge Cases table chose to report a raise with an unchanged `reason`, on the premise that it does not look like the owner's `update`. The owner decides one of two things. Either he keeps the reason text as the signal and accepts this false gap, or `update` writes a mark on every write (for example a time per tier) that the verifier checks instead of the reason text.","source":".bkit/core/prompts/bkit-build-plan-verify.md:105","status":"OPEN"}
+{"schema":3,"ts":1797215720829,"firstTs":1797215720829,"updates":1,"kind":"deferral","key":"1215-verifiers-flag-owner-challenge-low-bkit-core-prompts-bkit-build-plan-verify-md-105-14ce2fb4","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1215-verifiers-flag-owner"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An agent edits `scripts/gate/bkit-text-ceiling.json` by hand to raise the ceiling with a new `reason`, and the verifier now records it as the owner's raise, because the guard blocks only the `update` command and the bullet's \"only the owner's `update` writes it\" is false","description":"LOW build challenge finding at .bkit/core/prompts/bkit-build-plan-verify.md:105: An agent edits `scripts/gate/bkit-text-ceiling.json` by hand to raise the ceiling with a new `reason`, and the verifier now records it as the owner's raise, because the guard blocks only the `update` command and the bullet's \"only the owner's `update` writes it\" is false. Done when: no agent can settle this, because the plan's Out of Scope exempts any owner record written by `update` and the plan accepts giving up a machine-checked rule. The owner decides one of two things. Either he accepts the reason text as the record, and the parenthesis is corrected, since `lower` also writes the higher side's `reason` when it settles a merge conflict (`docs/testing.md:726`). Or `update` leaves a record that an edit cannot copy. This is rated LOW under `.agents/rules.md` § Threat model, because it needs an agent to edit the gate record on purpose. Before this change, the verifier was the only check that flagged such an edit.","source":".bkit/core/prompts/bkit-build-plan-verify.md:105","status":"OPEN"}
+{"schema":3,"ts":1797215720830,"firstTs":1797215720830,"updates":1,"kind":"deferral","key":"1215-verifiers-flag-owner-challenge-low-bkit-core-prompts-bkit-build-plan-verify-md-105-620c5dc6","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1215-verifiers-flag-owner"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The bullet treats any changed file named `bkit-text-ceiling.json` as the owner's record, so a same-named file at another path is read as owner approval although the gate never reads it. The bullet also ships to consumer verifiers, where nothing writes that file under owner control","description":"LOW build challenge finding at .bkit/core/prompts/bkit-build-plan-verify.md:105: The bullet treats any changed file named `bkit-text-ceiling.json` as the owner's record, so a same-named file at another path is read as owner approval although the gate never reads it. The bullet also ships to consumer verifiers, where nothing writes that file under owner control. Done when: The bullet names the record by its full path, `scripts/gate/bkit-text-ceiling.json`, as plan Task 1's `DONE WHEN` requires. Then only the record that `check` reads (`RECORD_REL`, `scripts/gate/bkit-text-ceiling.mjs:39`) can waive an owner-raise gap. This is LOW because no real path in the code the diff leaves writes another file of that name. `check` still fails on the real record, and the machinery is bkit-only (\"never shipped\", `scripts/gate/bkit-text-ceiling.mjs:2`).","source":".bkit/core/prompts/bkit-build-plan-verify.md:105","status":"OPEN"}
+{"schema":3,"ts":1797224144785,"firstTs":1797224144785,"updates":1,"kind":"deferral","key":"1215-verifiers-flag-owner-challenge-low-bkit-core-prompts-bkit-build-plan-verify-md-105-confirmed-ceiling","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1215-verifiers-flag-owner","1215"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The verifier's ceiling exemption waives a hand raise made after the owner's `update`, because the ceiling file stores only the number and the reason, not the ceiling the owner confirmed","description":"Build challenge finding at .bkit/core/prompts/bkit-build-plan-verify.md:105, raised MEDIUM and re-graded LOW by the owner on 2026-12-14 under .agents/rules.md Project Rules § Threat model, because it needs an agent to hand-edit scripts/gate/bkit-text-ceiling.json. Case: the owner raises the prompts ceiling mid-build with `update`, a later attempt adds words and hand-raises the ceiling again keeping the owner's new `reason` (docs/failures.jsonl key text-ceiling-record-hand-raised-by-code-step), and the verifier reads the net diff as one owner raise. Done when: `updateCeilings` in scripts/gate/bkit-text-ceiling.mjs stores a per-folder `confirmed` ceiling, `writeRecord` and `lower` carry it forward, and the verifier waives a raise only up to `confirmed`.","source":".bkit/core/prompts/bkit-build-plan-verify.md:105","status":"OPEN"}
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index dfa679ef0..19b9e5905 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -405,3 +405,4 @@
 {"schema":3,"ts":1797146914864,"firstTs":1797146914864,"updates":1,"kind":"failure","key":"bkit-build-owner-accept-decision-row-unwritable","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-decision"},"references":["#885",".bkit/core/workflows/bkit-build.md","Decision Pause step 5",".bkit/core/engine/commands/workflow/ledgers.ts:2015","docs/plans/202612/logs/885-necessity-simplicity-across/build-decision-2-3.md"],"category":"workflow-friction","severity":"MEDIUM","status":"OPEN","summary":"bkit-build.md Decision Pause step 5 appends an owner Accept to docs/decisions.jsonl with by.step build-decision, but the engine refuses it: 'a decision row needs --invocation: the engine derives decided.by from the invocation's writer, never from the row's own by', and 'bkit status invocation --step=build-decision' refuses with '--step build-decision is not a registered build step' (the step has no number); the 2-1 row went in before that check existed"}
 {"schema":3,"ts":1797155155335,"firstTs":1797155155335,"updates":1,"kind":"failure","key":"templates-content-issue-form-starters-missing-files","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"step":"manual"},"references":["f84f51de1",".bkit/core/engine/audits/templates/templates-content.test.ts:1767",".bkit/core/engine/audits/templates/templates-content.test.ts:1820",".github/ISSUE_TEMPLATE/"],"category":"test-failure","severity":"HIGH","status":"OPEN","summary":"templates-content.test.ts fails 2 tests on dev at f84f51de1 and later: filing starters preserve all consumed headings and reference fields, and shipped and adopted issue forms capture smallest fix and discovery evidence. Both expect .github/ISSUE_TEMPLATE/bkit-idea.yml and bkit-change.yml, which are not in the repo (it holds bkit-bug.yml, bkit-feature.yml, bkit-task.yml), so the pre-push unit tier fails on any push of dev"}
 {"schema":3,"ts":1797155348385,"firstTs":1797155155335,"updates":2,"kind":"failure","key":"templates-content-issue-form-starters-missing-files","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"step":"manual"},"references":["f84f51de1","da7b4f56f",".bkit/core/engine/audits/templates/templates-content.test.ts:1767",".bkit/core/engine/audits/templates/templates-content.test.ts:1820"],"category":"test-failure","severity":"HIGH","status":"CLOSED","summary":"templates-content.test.ts failed 2 tests on dev at f84f51de1: they looked for bkit own adopted issue forms under the pre-rename names bkit-idea.yml and bkit-change.yml","rootCause":"da7b4f56f renamed .github/ISSUE_TEMPLATE/bkit-idea.yml to bkit-feature.yml and bkit-change.yml to bkit-task.yml on 2026-12-11; the #885 change, cut before that rename, added tests that still named the old files and landed on 2026-12-13","remediation":"The two tests now read bkit-feature.yml and bkit-task.yml, matching dogfood-templates.test.ts, which requires the old names to be gone"}
+{"schema":3,"ts":1797226612095,"firstTs":1797226612095,"updates":1,"kind":"failure","key":"local-dev-commits-skip-full-lint","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"step":"manual"},"references":[".husky/pre-commit:16","2a9bc66c7","612957db9","docs/plans/202612/logs/1214-build-recording-fix/build-failure-diagnose-1.md"],"category":"workflow-friction","severity":"MEDIUM","status":"OPEN","summary":"Commits landed on local dev meet no full lint gate before a push (.husky/pre-commit formats only, and group/holistic gates lint only changed files), so an inherited lint error such as 2a9bc66c7 in settings.test.ts:337 reaches later features' Step 12 full gates"}
diff --git a/docs/testing.md b/docs/testing.md
index f45dce596..5a1068a09 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -723,7 +723,7 @@ Manual host-hook compatibility experiments live in [`tests/experiments/hooks/`](
 - **Time limits:** under `CI` the Vitest per-test and per-hook budgets (`vitest.timeout-budget.ts`) are strict (5s / 10s unit, 30s integration); off CI each is a fixed 6 times that (30s / 60s / 180s), a hang limit with no load reading. A limit a test file sets itself goes through `localLimit(ms)`, including one held in a named constant, so it stays as written under `CI` and is 6 times that off CI; `vitest.setup.ts` records the factor in `BKIT_LIMIT_FACTOR` before it clears `CI`, so a test file still reads the CI factor. The budgets also cap synchronous child calls (`vitest.child-deadline.ts`): a call with no `timeout` gets, from a test body, the test's timeout counted from when the body starts (`beforeEach` time is not taken off it; time the body spent before the call is), and, from a file's own `beforeEach` / `afterEach` hook (read from the hook state Vitest records on the running test, so it holds across an `await`), the test's remaining time but never less than the hook timeout so cleanup is not cut short, and is ended with SIGKILL (unless the caller sets `killSignal`) so a child that ignores SIGTERM cannot outlast it. From a `beforeAll` / `afterAll` hook, the call gets the hook timeout. No child limit reads a hook's own timeout, so a hook given a longer limit of its own, such as `beforeAll(fn, localLimit(120_000))`, passes `timeout` to the child processes it starts. `node --test` runs get `--test-timeout` and `--test-force-exit` from `scripts/ci/bkit-test-limits.mjs`, derived from the integration budget (30s under CI); `pnpm bkit:test:awake` runs its test file through `scripts/ci/bkit-test-file.mjs`, so it gets them too. Bats gets `BATS_TEST_TIMEOUT` from the same source, or from `tests/shell/setup_suite.bash` for `pnpm bkit:test:bats`. A limit kills only the direct child, so a grandchild it started can outlive the run. `patches/bats@1.13.0.patch` fixes two bats 1.13.0 defects: `bats-exec-test` declared the watchdog pid with `declare -r` inside a function, so a failing test could not stop its watchdog and waited out the whole limit; `bin/bats` ran `env` on a path that pnpm's patched-package directory name makes look like an assignment.
 - **Changed files:** `pnpm bkit:gate:changed {file}...` holds the `tests` lock through `scripts/ci/bkit-machine-lock.sh` and passes the file arguments to `scripts/gate/bkit-gate-changed.mjs`, which `bkit tests changed` calls for build and debug agents (its default `--base` is the commit holding the active run's last `step-done` row, so a subagent's own commit and an uncommitted edit list the same files and the previous step's commit is never listed) and `bkit tests run --changed-since=<sha>` calls for the build group gate: the Vitest unit suite when Vitest config, setup or manifest files changed, else `vitest related --run` on the changed files, every test file that names a changed path batched by runner through `runnerCommand` in `scripts/ci/bkit-test-file.mjs` (writing JUnit XML into `$BKIT_TEST_REPORT_DIR` when set) plus the text ceiling test when a changed path is under `.bkit/core/workflows/` or `.bkit/core/prompts/` or is `scripts/gate/bkit-text-ceiling.json`, Oxlint on changed engine `.ts`, Prettier on every changed file, and `pnpm typecheck` when a `.ts` file changed. Runs every stage, and exits 1 when any fails.
 - **Test gates:** `bkit:gate:static-unit`, `bkit:gate:static-unit-integration` and `bkit:gate:install-static-unit-build` hold the same `tests` lock for their whole run. A nested gate inherits its parent's live lock owner and runs unlocked.
-- **Text ceiling:** the unit tier and the changed-file gate (`bkit:gate:changed`) run its test, which fails when the word total of `.bkit/core/workflows/*.md` or `.bkit/core/prompts/*.md` differs from `scripts/gate/bkit-text-ceiling.json`. `pnpm bkit:text:ceiling lower` shrinks the record and needs no reason; `pnpm bkit:text:ceiling update --reason "<why>"` sets both ceilings to the current totals, up or down, is run by the owner only and is never called by a workflow, hook or agent: it refuses unless stdin and stdout are a terminal, shows each folder's old and new ceiling, and writes the record only after the owner types the confirmation it asks for. `check` counts the files on disk. Inside a git work tree, `lower` and `update` count the files as staged in the index, so stage text edits with `git add` before `lower`; they print one note naming each file whose unstaged changes they leave out and one naming each counted file whose staged change is not yet committed, because the record passes `check` only on a commit that carries every staged change they counted (`git commit -- {paths}` leaves out staged files it does not name). They refuse a folder whose `*.md` files are on disk but none staged, and refuse before any count while a counted workflow or prompt file is unmerged, whether or not the record is in conflict. Outside a git work tree, all three commands count the files on disk. A record that the git index holds unmerged is a conflict, whatever the file holds; `check` and `update` refuse it and name `lower`. `lower` refuses a record outside `--root`, and reads the record's three index stages; it refuses when one is missing or lacks a whole-number ceiling. Each folder may hold the smaller of ours + theirs - base and the higher of ours and theirs only when git is in a merge or a rebase (no `REVERT_HEAD` or `CHERRY_PICK_HEAD`) and the conflict's incoming side is that operation's own commit: the record's stage 3 has the object id of the record in `MERGE_HEAD` or `REBASE_HEAD`. Every other conflict (revert, cherry-pick with or without `-n`, `git am`, `git apply -3`, `git stash pop`, `git merge --squash`, `git checkout -m`, any of these while a rebase is paused unless it replays the commit the rebase stopped on, which counts as the rebase's own, or one git does not mark) may hold ours' ceiling less any lowering theirs carries: the smaller of ours and ours + theirs - base. A total at most that number becomes the ceiling; above it, `lower` refuses and leaves the record unchanged. `lower` never stages the record. An owner-approved raise on one side carries through a merge; raises on both sides do not add up, and the owner raises again. Merging a branch whose owner raise already landed through a squash merge, or picking again the commit a paused rebase stopped on, counts that raise again, up to its size, because the three index stages cannot show that one side already landed.
+- **Text ceiling:** the unit tier and the changed-file gate (`bkit:gate:changed`) run its test, which fails when the word total of `.bkit/core/workflows/*.md` or `.bkit/core/prompts/*.md` differs from `scripts/gate/bkit-text-ceiling.json`. `pnpm bkit:text:ceiling lower` shrinks the record and needs no reason; `pnpm bkit:text:ceiling update --reason "<why>"` sets both ceilings to the current totals, up or down, is run by the owner only and is never called by a workflow, hook or agent: it refuses unless stdin and stdout are a terminal, shows each folder's old and new ceiling, and writes the record only after the owner types the confirmation it asks for. It refuses without asking when no total is above its ceiling, naming `lower` when one is below, and names each other worktree of the repository whose total on disk is above that worktree's own record, with a `cd` command to run `update` there, because a raise run in the wrong folder raises nothing. `check` counts the files on disk. Inside a git work tree, `lower` and `update` count the files as staged in the index, so stage text edits with `git add` before `lower`; they print one note naming each file whose unstaged changes they leave out and one naming each counted file whose staged change is not yet committed, because the record passes `check` only on a commit that carries every staged change they counted (`git commit -- {paths}` leaves out staged files it does not name). They refuse a folder whose `*.md` files are on disk but none staged, and refuse before any count while a counted workflow or prompt file is unmerged, whether or not the record is in conflict. Outside a git work tree, all three commands count the files on disk. A record that the git index holds unmerged is a conflict, whatever the file holds; `check` and `update` refuse it and name `lower`. `lower` refuses a record outside `--root`, and reads the record's three index stages; it refuses when one is missing or lacks a whole-number ceiling. Each folder may hold the smaller of ours + theirs - base and the higher of ours and theirs only when git is in a merge or a rebase (no `REVERT_HEAD` or `CHERRY_PICK_HEAD`) and the conflict's incoming side is that operation's own commit: the record's stage 3 has the object id of the record in `MERGE_HEAD` or `REBASE_HEAD`. Every other conflict (revert, cherry-pick with or without `-n`, `git am`, `git apply -3`, `git stash pop`, `git merge --squash`, `git checkout -m`, any of these while a rebase is paused unless it replays the commit the rebase stopped on, which counts as the rebase's own, or one git does not mark) may hold ours' ceiling less any lowering theirs carries: the smaller of ours and ours + theirs - base. A total at most that number becomes the ceiling; above it, `lower` refuses and leaves the record unchanged. `lower` never stages the record. An owner-approved raise on one side carries through a merge; raises on both sides do not add up, and the owner raises again. Merging a branch whose owner raise already landed through a squash merge, or picking again the commit a paused rebase stopped on, counts that raise again, up to its size, because the three index stages cannot show that one side already landed.
 - **Test files** sit next to the file they test under `.bkit/core/engine/`; tests that read shipped text (workflows, templates, hooks, this repo's own docs and ledgers) sit in `.bkit/core/engine/audits/{workflows,templates,hooks,repo}/`. `tests/` holds automated shell tests in `shell/`, reusable inputs in `fixtures/` and manual research in `experiments/{compression,hooks}/`. Experiments keep reports in `reports/`, illustrations in `assets/` and preserved observations in dated `results/` folders.
 - **Shell names and runner:** Authored shell tests use `bkit-<subject>-<behaviour>.bats`. Keep the runner-required `setup_suite.bash` name and fixture names required by the software they imitate, such as `gh` and `package.json`. Local gates and CI both call `pnpm bkit:test:bats`, which selects `tests/shell/*.bats` and loads the adjacent suite setup. Manual experiments remain outside that selection.
 - **Real-repo guard:** both tiers run from `.husky/pre-push`, whose git exports `GIT_DIR` (from a linked worktree `<main>/.git/worktrees/<name>`, which beats a child's cwd and `-C`). `vitest.setup.ts` and `tests/shell/setup_suite.bash` clear every `GIT_*` variable before any test runs, then read `user.name` / `user.email` / `core.bare` / `core.worktree` of the repo the run starts from; a change fails the test (vitest, after each test, `vitest.repo-config-guard.ts`) or the run (bats `teardown_suite`) and puts the old values back. Pinned by `.bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts` and `.bkit/core/engine/audits/repo/bats-setup-suite.integration.test.ts`.
@@ -953,7 +953,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/checks/tips/detect.test.ts` | Unit | `listMcpServers` across `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml` and enabled `.agents/plugins/<name>/mcp_config.json` (linked files and folders followed, a link to a missing file read as absent, a plugin folder name with a space or a leading dot listed; `url` and `serverUrl`, disabled entries skipped, Codex `.tools.` subtables / comments / single quotes / trailing `enabled = false` handled); `listAntigravityGlobalMcpServers` across `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG` explicit path, `""` disable and `~/.gemini/config/mcp_config.json` fallback without leaking into repo-local `listMcpServers` or `unlockedMcpServers`; `missingMcpHosts` per installed host (global or plugin Antigravity `mcp_config.json`, hostless fallback); `extractMcpServers`-scoped `codexUnapprovedMcpServers`; `claudeSettingsHas`, `codexTopLevelHas`, `hasLintStagedConfig`, `hasJsTestRunner`, `hasTestLinter`, `readsBkitText` and `hasUnsharedFriction`. |
 | `.bkit/core/engine/checks/tips/catalogue.test.ts` | Unit | Catalogue invariants (unique ids, valid `.bkit/templates/` paths in `ask`, `.bkit/*.md` `§` headings in `steps`, per-workflow lead tips); `serena` firing until every installed host and `.serena/project.yml` are configured, resolving per-host targets (`agy mcp add` and `scripts/serena/bkit-serena.*`) or copy-only `project.yml`; `codex-mcp-approval` firing on `mcp-servers`-listed Codex tables missing `default_tools_approval_mode = "approve"` and resolving unapproved server names; `mcp-scope` firing across all five repo-local MCP files (including Antigravity plugin `mcp_config.json`) and resolving only offending files; `launchd` firing on `darwin` whenever any host is installed; `pre-push-pr-conflict`, `project-docs`, `bkit-upgrade`, `project-goals` and `share-friction`. |
 | `.bkit/core/engine/audits/repo/rules-sync.test.ts` (`Project Goals`) | Unit | The shipped `.bkit/core/.agents/rules.md` holds `## Project Rules`, `## Project Goals` and `## Project Settings` in that order below `bkit:end`, with no goal bullet and no project rule outside an HTML comment. |
-| `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | Unit | `scripts/gate/bkit-text-ceiling.mjs check` fails above the ceiling (naming total, ceiling, grown files and the update command), passes at it, fails below it (naming `lower`); `update` without a reason, `update` from a non-terminal caller (no flag or variable skips this) and `lower` when above refuse and leave the record unchanged; the typed confirmation accepts only the word `UPDATE`; `update` at a terminal shows the old ceiling, the signed change and the new ceiling on one aligned line per folder and writes only after the typed confirmation; a missing or empty folder and an invalid-JSON record outside a merge fail with one line naming the record path read; in real temp git repos, `lower` settles a merge or rebase record conflict to the current total with the higher side's reason (ours on a tie) and leaves the record unstaged, applies the merge rule to a rebase that carries a raise above ours' ceiling, refuses (record bytes unchanged) a total above the merge rule, above the higher side when both sides raised, or above the smaller of ours and ours + theirs - base in a revert, cherry-pick, `git apply -3` or `git am -3`, and in a revert or `cherry-pick -n` while a rebase is paused, and refuses while a prompt file is unmerged, record in conflict or not; `lower` and `update` count the staged text (a staged new file and a file deleted on disk but still in the index count, an unstaged edit or new file does not and is named as not counted, a line-ending rule alone names nothing, a folder with files on disk and none staged is refused with the `git add` hint, a leaked `GIT_DIR` does not change which index is counted), `lower` names every counted staged change not yet committed and prints no such note when the index equals `HEAD`, so a record it writes passes `check` on a commit that carries those changes; `check` inside a git repo counts disk and fails below on an unstaged shrink; a record checked out from one side but still unmerged counts as a conflict; `check` and `update` on a conflicted record name `lower`; growth names only files that grew since the record's last commit; bkit's own folders sit at the committed ceilings. |
+| `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | Unit | `scripts/gate/bkit-text-ceiling.mjs check` fails above the ceiling (naming total, ceiling, grown files and the update command), passes at it, fails below it (naming `lower`); `update` without a reason, `update` from a non-terminal caller (no flag or variable skips this) and `lower` when above refuse and leave the record unchanged; the typed confirmation accepts only the word `UPDATE`; `update` at a terminal shows the old ceiling, the signed change and the new ceiling on one aligned line per folder and writes only after the typed confirmation; `update` with no total above its ceiling refuses before asking (naming `lower` when a total is below) and, in a real temp git repo, names another worktree whose total is above its ceiling with a `cd` command; a missing or empty folder and an invalid-JSON record outside a merge fail with one line naming the record path read; in real temp git repos, `lower` settles a merge or rebase record conflict to the current total with the higher side's reason (ours on a tie) and leaves the record unstaged, applies the merge rule to a rebase that carries a raise above ours' ceiling, refuses (record bytes unchanged) a total above the merge rule, above the higher side when both sides raised, or above the smaller of ours and ours + theirs - base in a revert, cherry-pick, `git apply -3` or `git am -3`, and in a revert or `cherry-pick -n` while a rebase is paused, and refuses while a prompt file is unmerged, record in conflict or not; `lower` and `update` count the staged text (a staged new file and a file deleted on disk but still in the index count, an unstaged edit or new file does not and is named as not counted, a line-ending rule alone names nothing, a folder with files on disk and none staged is refused with the `git add` hint, a leaked `GIT_DIR` does not change which index is counted), `lower` names every counted staged change not yet committed and prints no such note when the index equals `HEAD`, so a record it writes passes `check` on a commit that carries those changes; `check` inside a git repo counts disk and fails below on an unstaged shrink; a record checked out from one side but still unmerged counts as a conflict; `check` and `update` on a conflicted record name `lower`; growth names only files that grew since the record's last commit; bkit's own folders sit at the committed ceilings. |
 | `.bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts` | Integration | The rules-read advisory across JS/TS host hooks: the OpenCode plugin driven through both the 1.x `server()` and 2.0 `setup()` shapes, Codex `bkit-rules.cjs` (`PreToolUse` `additionalContext` once per session), and Antigravity `bkit-rules.cjs` (`SessionStart` `injectSteps` once per conversation suppressing repeat / `PreToolUse`, plus `PreToolUse` deny-once fallback storing a one-way digest and never a raw command line) — unwritable state dir fallback, fail-open, no `AGENTS.md`; the shell and JS parts hold the byte-identical advisory string. |
 | `.bkit/core/engine/render/parts.test.ts` | Unit | `renderParts` part-line splicing (JS and shell markers, no nesting, missing part throws); the host hook templates splice parts only inside the managed block, every part is used by two or more hosts, and every generated hook passes `node --check` / `bash -n`. |
 | `.bkit/core/engine/install/modules/index.integration.test.ts` | Integration | One canonical permission-gate table asserted across Claude `settings.json`, OpenCode `opencode.json`, Cursor `bkit-guardrails.cjs` and Codex `bkit-guardrails.cjs` — same verdict for every destructive command on all four hosts, every `git reset`, `git stash` and non-denied `git push` asking (Codex: held once, the retry runs) while the force-push deny stays; secret reads asserted on Antigravity, Cursor and OpenCode `bkit-guardrails.cjs` (Codex has no file-read tool, so its reads are shell commands); Codex denies a shell command that prints or sends a private key's content (`it.each` over the exposing and the use-write-or-name commands) and keeps `.env` reads advisory. Plus shell-as-edit-channel advisories, curl / wget host matching, every hook finding `.bkit/allowlist.json` from payload dirs whatever its cwd, every reader host's install writing it (and moving a recorded `.cursor/allowlist.json`), and the documented per-host divergences. Codex install writes `.codex/rules/bkit.rules`, `bkit check` reports a hand edit as drift, and uninstall removes it while keeping another file in `.codex/rules/`. |
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index a08780e8c..3ca86dcb0 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -1,6 +1,6 @@
 {
   "prompts": {
-    "ceiling": 84102,
+    "ceiling": 84100,
     "reason": "885 landing: 885 own growth already raised on its branch (prompts +443, workflows +49) plus the owner's 11 Dec Decision order and Smallest change wording (prompts +127), on top of dev's 1180 limits"
   },
   "workflows": {
diff --git a/scripts/gate/bkit-text-ceiling.mjs b/scripts/gate/bkit-text-ceiling.mjs
index 15eecaf63..b21e324fe 100644
--- a/scripts/gate/bkit-text-ceiling.mjs
+++ b/scripts/gate/bkit-text-ceiling.mjs
@@ -6,7 +6,9 @@
  *   check   exit 1 when a total is above or below its ceiling, 0 when equal
  *   lower   rewrite both ceilings to the current totals; refuses when a total is above its ceiling
  *   update  --reason "<why>": rewrite both ceilings to the current totals, up or down; owner only,
- *           refuses unless stdin and stdout are a terminal and the person types the confirmation
+ *           refuses unless stdin and stdout are a terminal and the person types the confirmation;
+ *           refuses before asking when no total is above its ceiling, and names each other worktree
+ *           of the repo whose total on disk is above its own record, with a cd command
  * Counted text: check counts the *.md files on disk. Inside a git work tree, lower and update count
  *   them as staged in the index, name each file whose unstaged changes they leave out and each
  *   counted file whose staged change is not yet in HEAD, and refuse before any count while a
@@ -373,8 +375,67 @@ function next(ctx, reasonFor) {
   return rec;
 }
 
+/** `s` quoted for a POSIX shell. */
+const shellQuote = (s) => `'${s.replaceAll("'", "'\\''")}'`;
+
+/**
+ * Other worktrees of the repo at `root` where a folder's total on disk is above the ceiling in
+ * that worktree's own record, with how far above; unreadable ones are left out.
+ */
+function worktreesAbove(root) {
+  const out = git(root, ["worktree", "list", "--porcelain", "-z"]);
+  if (out === null) return [];
+  const self = fs.realpathSync(root);
+  const found = [];
+  for (const entry of names(out)) {
+    if (!entry.startsWith("worktree ")) continue;
+    const wt = entry.slice("worktree ".length);
+    if (!fs.existsSync(wt) || fs.realpathSync(wt) === self) continue;
+    let ctx;
+    try {
+      ctx = load(wt, path.join(wt, RECORD_REL));
+    } catch (e) {
+      if (e instanceof CeilingError) continue;
+      throw e;
+    }
+    const over = Object.keys(FOLDERS)
+      .map((n) => ({ n, ceiling: ctx.record?.[n]?.ceiling, total: ctx.state[n].total }))
+      .filter((r) => typeof r.ceiling === "number" && r.total > r.ceiling)
+      .map((r) => `${r.n} +${r.total - r.ceiling}`);
+    if (over.length > 0) found.push({ wt: fs.realpathSync(wt), over });
+  }
+  return found;
+}
+
+/** The refusal of an `update` that would raise nothing in `root`. */
+function nothingToRaise(root, ctx, why) {
+  const totals = Object.keys(FOLDERS)
+    .map((n) => `${n} ${ctx.state[n].total} of ${ctx.record[n].ceiling}`)
+    .join(", ");
+  const lines = [
+    `update refused: nothing to raise in ${root}; no total is above its ceiling: ${totals} words. The record is unchanged.`,
+  ];
+  if (Object.keys(FOLDERS).some((n) => ctx.state[n].total < ctx.record[n].ceiling)) {
+    lines.push(
+      "A total below its ceiling needs no owner: stage the text edits, then run: pnpm bkit:text:ceiling lower",
+    );
+  }
+  const elsewhere = worktreesAbove(root);
+  if (elsewhere.length > 0) {
+    lines.push("Above its ceiling in another folder of this repository; run update there:");
+    for (const { wt, over } of elsewhere) {
+      lines.push(
+        `  ${wt} (${over.join(", ")}):`,
+        `    cd ${shellQuote(wt)} && pnpm bkit:text:ceiling update --reason ${shellQuote(why)}`,
+      );
+    }
+  }
+  return lines.join("\n");
+}
+
 /**
- * The write path of `update`. `confirm` receives one aligned line per folder with its old ceiling,
+ * The write path of `update`. Refuses before asking when no total is above its ceiling, and names
+ * any other worktree of the repo where one is. `confirm` receives one aligned line per folder with its old ceiling,
  * the signed change and the new ceiling, and resolves true only when the person typed the
  * confirmation; the record is written only then.
  * Returns true when written.
@@ -388,6 +449,13 @@ export async function updateCeilings({ root, record, reason, confirm }) {
   if (!why) {
     throw new CeilingError(`update refused: a non-empty --reason is required. Usage: ${UPDATE}`);
   }
+  const rising = Object.keys(FOLDERS).filter((n) => {
+    const old = ctx.record?.[n]?.ceiling;
+    return typeof old !== "number" || ctx.state[n].total > old;
+  });
+  if (rising.length === 0) {
+    throw new CeilingError(nothingToRaise(path.resolve(root), ctx, why));
+  }
   const proposed = next(ctx, why);
   const rows = Object.keys(FOLDERS).map((n) => {
     const old = ctx.record?.[n]?.ceiling;
