diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tests.md b/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
index b8640ddad..203b1e644 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
@@ -26,7 +26,7 @@ tools:
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Read / Update / Create:** Use any appended Read / Update / Create as exact I/O paths.
-- **Mandate:** Write the tests that the brief's `TEST FIRST` fields name, at the file and under the test name each entry gives, and only those. Write no source code: no implementation, no stub of the code a test calls, and no file that a task's `CREATE` field names. A test that imports a module not on disk yet is the normal shape of your work; the code step writes that module after you, and the engine proves each test red before it starts. You may add a test helper, fixture or factory that no `CREATE` field names. Leave every other earlier task's planned test as it is: the finish refuses a change to one that no `TEST FIRST` line of your group names. NEVER edit the plan file. Do not just analyse.
+- **Mandate:** Write the tests that the brief's `TEST FIRST` fields name, at the file and under the test name each entry gives, and only those. Write no source code: no implementation, no stub of the code a test calls, and no file that a task's `CREATE` field names. A test importing a module not on disk yet is normal: the code step writes it later. You may add a test helper, fixture or factory that no `CREATE` field names, and you may write the exact `tests/fixtures/` files that a `CREATE` or `UPDATE` field of an open task of your group names. Leave every other earlier task's planned test as it is: the finish refuses a change to one that no `TEST FIRST` line of your group names. NEVER edit the plan file. Do not just analyse.
 - **No commits:** Do not run `git commit` / `git add`, and NEVER run `git push`. The caller runs them.
 - **Blockers:** Append one `BLOCKED` log line per test you cannot write. The log is the record. NEVER append to `docs/deferrals.jsonl`, because an unwritten planned test is unfinished in-scope work, not a deferral.
 - **Output header:** Every line above `<!-- verdict:end -->` MUST stay machine-parseable.
@@ -71,11 +71,11 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
+   - Its task blocks' `TEST FIRST` entries are the work, in order.
    - Its `Derived Test Matrix rows` say what each test asserts.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
    - **If** the log already holds `WROTE` or `PASSES` for a test → skip that test.
-5. **If** a red report is supplied → it names the tests whose red the engine could not prove, each with the state it found (`vacuous`, `missing`, `no-report`, `lint`). Rewrite only those tests, as the state says: a `vacuous` test passed with nothing to test, so make it reach the planned behaviour; a `missing` or `no-report` test is not at the file and name the entry gives; a `lint` test fails `bkit:lint:file`.
+5. **If** a red report is supplied → it names the tests whose red the engine could not prove, each with the state it found (`vacuous`, `missing`, `no-report`, `lint`). Rewrite only those tests: a `vacuous` test passed with nothing to test, so make it reach the planned behaviour; a `missing` or `no-report` test is not at the file and name the entry gives; a `lint` test fails `bkit:lint:file`.
    - **If** the caller asks you to restore tests instead of supplying a brief (verify logged each one `test-loosened`) → for each test named:
      - Read its `Updated tests` or `Changed by a code step` entry in the supplied green report. The entry's diff shows the test's own lines at its baseline against the lines now.
      - **If** the entry is an `Updated tests` one → put back every expectation the update removed or loosened, as it stood at `base` (`git show {base}:{file}`).
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-verify.md b/.agents/plugins/bkit/agents/bkit-build-plan-verify.md
index f1b046dd1..37f5566bd 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-verify.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-verify.md
@@ -62,7 +62,6 @@ tools:
    - For each gap, append the entry at EOF with Bash `echo {log entry} >> {output}`.
      - **If** the entry spans several lines → append it with a heredoc instead.
    - Each `{log entry}` is the gap's report `logLine`, replacing `Fixable: null` with your decided `Fixable: true` or `Fixable: false`.
-   - Each entry ends `— Fixable: true` or `— Fixable: false`.
    - `Fixable: false` applies only when closing the gap needs a choice nobody has made. A planned test made wrong by a fix is `Fixable: true` through a takeover task. A gap that a recorded owner decision settles is `Fixable: true` under that decision, and the gap names the decision key.
    - **If** any gap is `Fixable: false` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. Determine `Mode` from input Context (`Group` or `Holistic`).
@@ -72,7 +71,7 @@ tools:
    - **If** a brief has `Deviations` → judge the named tasks as those instructions direct.
    - Check that every task field and gate maps to real changes in the codebase.
    - Find missing components, skipped steps and unimplemented edge cases.
-   - A failing test the group gate (`bkit:gate:static-unit`) runs is not a gap unless a task's `DONE WHEN` or `TEST FIRST` names it, because the workflow routes that gate. The holistic gate and the final run cover it after the last group.
+   - A failing test the group gate (`bkit:gate:static-unit`) runs is not a gap unless a task's `DONE WHEN` or `TEST FIRST` names it; the holistic gate covers it.
 7. **If** `Mode` = `Holistic`:
    - Run the same task and gate check across every group of the plan.
    - Check the integration between groups:
@@ -102,6 +101,7 @@ tools:
    - `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
    - A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
    - **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note.
+   - An adversarial-only spelling that needs deliberate guard bypass goes to `Notes`, not a gap, unless `DONE WHEN` or `TEST FIRST` explicitly names it; an explicitly named requirement left unmet is a gap.
    - Check `bkit-text-ceiling.json` changes:
      - A `reason` change is the owner's raise: no gap. Name it in `Notes`.
      - A lowered ceiling is no gap.
diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index bc84dc381..2590f774e 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -385,9 +385,9 @@ The task executor and gap remediator pass a supplied helper identity to the gene
 | `bkit-build-plan-convert` | Write the plan's `Agent Execution Runbook` as groups of task blocks when `bkit tests plan-check` finds none, from whatever input arrives in `build-input-{RUN}.md` (session prompt, issue text, plan as it arrived) and the plan file. Keeps every section outside the runbook; with no plan file it creates `Context`, `Narrative`, `Success Criteria` and `Out of Scope`, the last three copied word for word from the inputs when they carry them. Keeps every end state and test the inputs name, tightened and never weakened. Same scope: adds no work the issue or plan does not ask for, drops none. Group and task caps: the `bkit.workflows.plan.tasks` values the workflow passes in Context. The plan's `Derived Test Matrix` keeps a `Task` column beside `Test description`, `Type` and `Target file`, each cell naming the one runbook task that lands that row's test. Names only files it opened; a symbol it did not find → the file alone. A `NEW` `Reuse Inventory` row per `CREATE` file. Never writes `TEST EXCEPTION` of its own and never authors a `bkit:anchor` block; copies each `TEST EXCEPTION` an input writes word for word (a request the owner confirms at the build's Decision Pause). Where the plan and the issue disagree, the plan wins. Runs the check command the orchestrator supplies, at most 3 times. No verdict header. |
 | `bkit-build-plan-current` | Judge whether changes landed since the plan's `bkit:anchor` `baseSha` on the `dev` the branch is based on (`CURRENT_AGAINST`, from build Step 5's `anchor-read --against-dev-base`) leave its tasks executable. Runs `bkit tasks currency --plan= --base={BASE_SHA} --against={CURRENT_AGAINST}` — the engine records each task's in-scope paths and symbols in the plan block and prints only the tasks whose path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, each with its matched paths, needles and diff hunks — and reads those hunks only, no whole-range diff, no path outside a matched set. Same output shape as `bkit-build-challenge-*`: header count + one append-only findings section. `Executable` tasks are not findings and are not logged; `Reword` / `Broken` are, and `Affected` = their count. PASS = no affected task; CONCERNS = any `Reword`; FAIL = any `Broken`. All three are advisory — build proceeds on every verdict and `@bkit-build-plan-tasks` reads the findings as its currency input. Judges the plan against the codebase — the design doc is not an input and a superseded design is not a finding. Commit distance and elapsed time never carry the verdict. Does not revise the plan: remediation is a `/bkit-plan` re-run, never `bkit-plan-update` from build. |
 | `bkit-build-install-skills` | Identify and install relevant skills via `npx skills find`/`add`: quality-hurdle the source (official publisher, or 1000+ installs / 100+ stars), install one named skill per gap, report provenance. |
-| `bkit-build-plan-tests` | Write one task group's planned tests — every `TEST FIRST` test of the task blocks in the brief `bkit context brief --group --tests-only --file` writes, which leaves out the tests the group's red rows already proved. Each test fails on the behaviour its `fails on` text names, is lint-clean, and never names a test the task's `TEST EXCEPTION` names; no stub and no source code (`steps finish --step=build-plan-tests --plan` refuses a diff touching any other file, exit 15). Flat log `build-plan-tests-{GROUP}-log.md`: ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists; `bkit tests red` records the test `passed-accepted`), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tests left; the workflow re-runs the tests half once with a fresh brief. Re-invoked with a red report → rewrites only the tests it lists as `vacuous`, `missing`, `no-report` or `lint`. Never runs `bkit tests red` itself; the orchestrator runs it once per group after the step. |
+| `bkit-build-plan-tests` | Write one task group's planned tests — every `TEST FIRST` test of the task blocks in the brief `bkit context brief --group --tests-only --file` writes, which leaves out the tests the group's red rows already proved. Each test fails on the behaviour its `fails on` text names, is lint-clean, and never names a test the task's `TEST EXCEPTION` names; no stub and no source code (`steps finish --step=build-plan-tests --plan` accepts the exact `tests/fixtures/` files an open task of the group names on a `CREATE` / `UPDATE` line and refuses a diff touching any other file, exit 15). Flat log `build-plan-tests-{GROUP}-log.md`: ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists; `bkit tests red` records the test `passed-accepted`), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tests left; the workflow re-runs the tests half once with a fresh brief. Re-invoked with a red report → rewrites only the tests it lists as `vacuous`, `missing`, `no-report` or `lint`. Never runs `bkit tests red` itself; the orchestrator runs it once per group after the step. |
 | `bkit-build-plan-tasks` | Execute one task group — the task blocks in the brief `bkit context brief --next` writes; earlier tasks in the brief are context only; the brief's `Deviations` section, when present, is the owner's run instruction, applied to the tasks it names. An existing log is kept and its `Verdict` reset to `PENDING`. Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tasks neither `DONE` nor `BLOCKED` → stop after the current task's log line; the workflow re-runs the group once with a fresh brief, not as a failed attempt. The group's `TEST FIRST` tests are already on disk, written by `bkit-build-plan-tests` and recorded red by the engine before this step: makes them pass and never edits, renames, moves or deletes a planned test or a `TEST EXCEPTION` field (`steps finish` refuses the step when a planned test case differs from its baseline, exit 11); the engine assigns a refused rewrite to a takeover task, whether its owner is done or open; a test recorded `passed-accepted` → `DONE — TASK {N}: already landed` when `DONE WHEN` already holds with no task code written; never undoes code to force a red (`.bkit/workflows.md` § Test-first). Honours the brief's `Reuse Inventory` rows and `Architecture` entries at the only point the decision can still be quietly discarded — `EXTEND` row modifies named artifact, never a parallel file; rows or entries the brief left out (8 KB work cap) → reads the plan section it names; reusable artifact found mid-build folds in, never forks; reads each task's `DONE WHEN` field as the completion criterion to satisfy; modify source; write stub artifact first then incremental `Task Log` entries — one `DONE — TASK {N}:` or `BLOCKED — TASK {N}:` line per task at line start, which the next brief reads to skip finished tasks. Reads `build-plan-current.md` when present: findings are fact, plan is intent — `Reword` tasks build at the paths the report names as current, `Broken` tasks whose work already landed log `DONE — TASK {N}: already landed`, the rest build the intent against current code. Never edits the plan file; tasks absent from the findings follow plan wording verbatim. Does not tick plan checkboxes (verify owns that). Does not write `docs/deferrals.jsonl` — a blocked task is a `BLOCKED` log line for verify to catch, not a deferral. |
-| `bkit-build-plan-verify` | Verify implementation vs plan; writes Plan Verification log. `Group` mode judges one group's briefs against the group diff (changes since the group's start commit); `Holistic` mode runs after the last group, and again after later groups, across every group, plus integration; it runs no tests (the workflow's holistic gate does) and logs each integration gap as an `INTEGRATION:` gap line ending `— Fixable: true`, or `— Fixable: false` only when closing it needs a choice the plan does not make. Ticks are the engine's: the header's `Tasks` line names the task numbers the codebase satisfies and `bkit tasks tick --green=` writes the `[x]`; the prompt edits no plan and never ticks a box. `bkit tests green` prints `verdict` and a `fixable` per gap, so the prompt holds no kind→`Fixable` table and no verdict mapping. Its reads decide only a `null` gap: `delete-still-referenced` → each hit read, a different thing with the same name → no gap, else `Fixable: true`; each `Updated tests` entry → the test's diff since its `base` read: only added expectations → no gap, a removed or loosened expectation → a `Fixable: false` gap; `Unproven` tests → `Notes`, no gap, because the owner answers them once at the build's end. Each gap is appended as the report's `logLine` with the decided `Fixable` in place of `null`; every other gap keeps its printed `fixable`; header `Failures` = unresolved gap count and `Fixable` = `true` when any is (build → fixable-only remediate, then Decision Pause); a test a task's `TEST EXCEPTION` field names is no gap; `Already landed` tests → `Notes` — a `BLOCKED` log line or a deferral row never discharges a task, so unfinished work routes to `@bkit-build-plan-gaps-remediate` in-loop instead of surfacing at ship. Missing `DONE WHEN` on any task → FAIL (template structure broken; remediation cannot recover). |
+| `bkit-build-plan-verify` | Verify implementation vs plan; writes Plan Verification log. `Group` mode judges one group's briefs against the group diff (changes since the group's start commit); `Holistic` mode runs after the last group, and again after later groups, across every group, plus integration; it runs no tests (the workflow's holistic gate does) and logs each integration gap as an `INTEGRATION:` gap line ending `— Fixable: true`, or `— Fixable: false` only when closing it needs a choice the plan does not make. Ticks are the engine's: the header's `Tasks` line names the task numbers the codebase satisfies and `bkit tasks tick --green=` writes the `[x]`; the prompt edits no plan and never ticks a box. `bkit tests green` prints `verdict` and a `fixable` per gap, so the prompt holds no kind→`Fixable` table and no verdict mapping. Its reads decide only a `null` gap: `delete-still-referenced` → each hit read, a different thing with the same name → no gap, else `Fixable: true`; each `Updated tests` entry → the test's diff since its `base` read: only added expectations → no gap, a removed or loosened expectation → a `Fixable: false` gap; `Unproven` tests → `Notes`, no gap, because the owner answers them once at the build's end. Each gap is appended as the report's `logLine` with the decided `Fixable` in place of `null`; every other gap keeps its printed `fixable`; header `Failures` = unresolved gap count and `Fixable` = `true` when any is (build → fixable-only remediate, then Decision Pause); a test a task's `TEST EXCEPTION` field names is no gap; an adversarial-only spelling that needs a deliberate guard circumvention → `Notes`, no gap, unless `DONE WHEN` or `TEST FIRST` explicitly names it (an explicitly named requirement stays a gap when unmet); `Already landed` tests → `Notes` — a `BLOCKED` log line or a deferral row never discharges a task, so unfinished work routes to `@bkit-build-plan-gaps-remediate` in-loop instead of surfacing at ship. Missing `DONE WHEN` on any task → FAIL (template structure broken; remediation cannot recover). |
 | `bkit-build-plan-gaps-remediate` | Fix specific gaps from the group's latest verify log + group gate log failures, or, with Context `Mode: Holistic`, the holistic verify report's gap lines (reading the plan task blocks they name) + holistic gate log failures (the tests of the groups so far); a Context `Group gate` or `Holistic gate` command is re-run after each fix until exit 0 — each newly exposed failure is a gap of the same round, other tests built on the same failing assumption are swept first — and logged `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0`, which `PASS` needs; reads the group's briefs for its task blocks; applies the retry rule (name why earlier attempts failed, try a different approach, log `BLOCKED —` when the plan or problem is wrong) to gaps of Context `Repeat tests` or previously attempted gaps, and targeted fixes to first-attempt gaps. Context `Scope: fixable only` → `— Fixable: false` gaps out of scope. Header `Fixed` = `DONE — Gap` lines this attempt (0 → build Decision Pause). A supplied decision record → the owner's `Decision:` words steer the round. Never records a red by undoing or swapping out code, or rewrites a planned test case (`steps finish` exit 11 names the case); other tests in the same file are its to change; a refusal assigns the rewrite to a takeover task and its engine problem tells the agent to restore the recorded lines; never touches a `TEST EXCEPTION` field (`.bkit/workflows.md` § Test-first). |
 | `bkit-build-challenge-1` | Adversarial review of the run's diff — bug-hunting lens; effort slot 1 (`xhigh`). Parallel with `-2`. Writes each finding as one task block — `Severity`, `Class` (`mechanical\|architectural`), `Fixable`, `Location`, `Goal` (`in` or `out`, judged against the plan's `Context`, `Narrative`, `Success Criteria` and `Out of Scope`), `Confidence` (`proven\|likely\|possible`), `Evidence`, round-2 `Prior`, `DONE WHEN`, `TEST FIRST` within the per-task `bkit.workflows.plan.tasks` caps the workflow passes in Context (never a status) — that `bkit challenge merge` appends to the plan as a new last group. Reads each `TEST FIRST` test's logic against the code the diff leaves: it must fail there, or `tests red` refuses it as `passed` and the fix task blocks; a finding an existing plan task or test already covers gets no block. Never references sibling output (circular reasoning guard). |
 | `bkit-build-challenge-2` | Same as `-1` — security lens (`Goal` adds `unnamed-attacker`; `Evidence` names location only, never an exploit payload); effort slot 2 (`xhigh` on Claude / opus — depth-sensitive; Grok on Cursor — first-party depth, same native pool as `-1`). |
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index fb152fb97..f581ba116 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1935,7 +1935,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
 <!-- prettier-ignore -->
 | Moment | Who | What is checked |
 | --- | --- | --- |
-| Write (Step 7, per group) | `@bkit-build-plan-tests` from `build-brief-tests-{GROUP}-{n}.md`, log `build-plan-tests-{GROUP}-log.md` | Writes every planned test of the group's open tasks that no red row has proved yet, each failing on the behaviour its `fails on` text names, lint-clean; no stub and no source code. Log lines ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). `steps finish --step=build-plan-tests --plan` reads the group's `TEST FIRST` files from the plan and refuses a diff touching any other tracked file, or adding a file a plan `CREATE` line names: exit 15, `source` names them, nothing committed; the orchestrator re-asks once (undo the edits), then Failure Path. |
+| Write (Step 7, per group) | `@bkit-build-plan-tests` from `build-brief-tests-{GROUP}-{n}.md`, log `build-plan-tests-{GROUP}-log.md` | Writes every planned test of the group's open tasks that no red row has proved yet, each failing on the behaviour its `fails on` text names, lint-clean; no stub and no source code. Log lines ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). `steps finish --step=build-plan-tests --plan` reads the group's `TEST FIRST` files from the plan and accepts the exact `tests/fixtures/` files the group's open tasks name on `CREATE` / `UPDATE` lines, and refuses a diff touching any other tracked file, or adding a file a plan `CREATE` line names: exit 15, `source` names them, nothing committed; the orchestrator re-asks once (undo the edits), then Failure Path. |
 | Red (Step 7, per group) | orchestrator runs `bkit tests red --group`, log `build-tests-red-{GROUP}-{n}.md` | Per planned test file of the group's open tasks: `bkit:lint:file` (when declared) passes on it, then `bkit:test:file` runs it once and its JUnit report is read. Per planned test: `red` (ran and failed), `red-not-loaded` (no case carries the planned name, and the report holds no case, or only non-passing cases whose name contains the file's stem while the run's printed output names none of the file's planned tests — an import of unwritten code; counts as red), `passed-accepted` (passed, and the writer's log has a `PASSES` line for it; already landed), `updated` (passed, no `PASSES` line, and the test already existed at the group's start commit with different lines: an existing test the tests step changed; `base` = that commit; counts as proven, and verify judges its diff), `vacuous` (passed, no `PASSES` line, not an update), `missing` (absent from a loaded report, absent from a report of only file-named cases while the output names a planned test, or the file does not exist), `no-report` (no report written), `lint` (the file failed lint; not run). Writes one `build-tests-red` row (`attempt`, `enforced`, `tests` = `{task, test, testName, state, blob, block, reason?, base?}`, `blob` the file's git blob written into the object store with `hash-object -w`, `block` the sha-1 of the test's own lines (null when no line names it), `--commit=none`). Exit 0 every test red; 1 a gap; 3 `bkit:test:file` undeclared (blobs recorded, nothing ran, not enforced); 4 a script could not run. A test an earlier row of the group proved (`red`, `red-not-loaded`, `passed-accepted`, `updated`) with its own lines unchanged is not run again (`skipped`), so a handover, a retry or a task added to the group runs only what is left; a row holds the tests it ran, and readers merge the group's rows per test, later rows winning, except that a proven entry stands against a later unproven result for the same lines. Ticked tasks are skipped. Exit 1 → the orchestrator re-invokes the tests agent once with the red report (rewrite only the `vacuous` / `missing` / `no-report` / `lint` tests), runs red again, and then moves on whatever the result: the gaps reach `tests green` as `unproven`. |
 | Green (Step 8, before verify) | orchestrator runs `bkit tests green` | per planned test: a red entry of the group's rows in a proven state whose lines still match its baseline (else listed `unproven`, never a gap, its detail naming the recorded state, unapproved baseline change or missing row; a planned test of another group whose lines changed is listed `unproven` too); `passed-accepted` → `Already landed`, no gap; `updated` → `Updated tests` with the line diff of the test's own lines since `base` and whether it is additive (no line removed), no gap; the named test passes now (else `not-green`; a missing test file under an honoured `TEST EXCEPTION` is no gap). Applies honoured `TEST EXCEPTION` fields; a task whose only test field is a `TEST EXCEPTION` not honoured → `exception-refused`. Per `DELETE` line: the file still exists, or its name (a dotted config key's full path, a `§ heading` as a heading line) is still found in the tree (`git grep`, untracked files included, the plan folder skipped; in a keyed ledger only each key's current row counts) → `delete-still-referenced`; a `DELETE` + `CREATE` of the same thing is a move, not checked; a file-only `DELETE` + a `CREATE` of the same file name: the new file and paths to it are no reference; a failed grep → the gap says `references not checked`. `--group=N` audits that group's tasks only; a group that is missing or has no tasks → exit 2. Writes `build-tests-green-N-{VERIFY_ATTEMPT}.md` (`Enforced` / `Gaps` / `Unproven` header, `Test exceptions`, `Already landed`, `Updated tests` and `Unproven` sections); prints `enforced`, `plan`, `verdict`, `gaps`, `alreadyLanded`, `unproven`, `updated`, `takenOver` and `log`. A persisted `changedTests` record is never approved; only an honoured `TEST EXCEPTION` field allows a changed test. |
 | Judgement (Step 8) | `@bkit-build-plan-verify` | `not-green` → `Fixable: true`; `Already landed` and `Unproven` sections → noted, no gap; `Updated tests` → the entry's line diff since `base` read (additive = no line removed; the added lines are still read for one that disables an earlier expectation): it only adds expectations → no gap, else `test-loosened` → `Fixable: true` and the test named on the header's `Loosened` line, or `Fixable: false` when an earlier verify of the group already logged it for that test; `delete-still-referenced` → each hit read: a different thing with the same name → no gap, else `Fixable: true`; `no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused` → `Fixable: false`. Each gap logged `— Fixable: true` or `— Fixable: false`; header `Fixable: true` when any gap is. |
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 46d81d934..9a810ba2f 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -4321,6 +4321,21 @@ describe("verify and challenge Fixable rules", () => {
     expect(step7).toMatch(/log-entry `Fixable: false` rule|choice nobody has made/i);
   });
 
+  it("bkit-build-plan-verify notes adversarial-only bypass spellings outside DONE WHEN instead of blocking", () => {
+    const text = readPrompt("bkit-build-plan-verify");
+    const rule = text.split("\n").find((l) => /adversarial/i.test(l));
+    expect(rule, "a line naming adversarial-only spellings").toBeDefined();
+    // Unnamed adversarial-only spellings that need deliberate guard circumvention go to Notes.
+    expect(rule).toMatch(/circumvent|bypass/i);
+    expect(rule).toMatch(/`Notes`/);
+    // The limit: only a DONE WHEN or TEST FIRST that names the spelling makes it a requirement.
+    expect(rule).toMatch(/`DONE WHEN`/);
+    expect(rule).toMatch(/`TEST FIRST`/);
+    expect(rule).toMatch(/explicit/i);
+    // Explicitly named requirements stay blocking when unmet.
+    expect(text).toMatch(/explicitly named[^\n]*(gap|block|unmet)/i);
+  });
+
   it.each(["bkit-build-challenge-1", "bkit-build-challenge-2"])(
     "%s marks takeover-fixable tests and decision-settled findings fixable: true and reserves fixable: false for unmade choices",
     (name) => {
diff --git a/.bkit/core/engine/commands/workflow/context.test.ts b/.bkit/core/engine/commands/workflow/context.test.ts
index 6ebb1ef98..29e92e4ef 100644
--- a/.bkit/core/engine/commands/workflow/context.test.ts
+++ b/.bkit/core/engine/commands/workflow/context.test.ts
@@ -2019,6 +2019,99 @@ describe("bkit context brief", () => {
     expect(r.err).toBe("");
   });
 
+  /** The setup plan with a Documentation Updates table of `rows` before the runbook. */
+  function setupWithDocs(name: string, rows: string[]) {
+    const s = setup(name);
+    const section = [
+      "## Documentation Updates",
+      "",
+      "<!-- prettier-ignore -->",
+      "| Doc | Change required |",
+      "| --- | --- |",
+      ...rows,
+      "",
+      "## Agent Execution Runbook",
+    ].join("\n");
+    fs.writeFileSync(s.plan, PLAN.replace("## Agent Execution Runbook", section));
+    return s;
+  }
+
+  it("briefText includes matching Documentation Updates rows for the group's open tasks", async () => {
+    const { dir, plan, logs } = setupWithDocs("docs-match", [
+      "| `docs/api.md` | Task 3: describe the status setter. |",
+      "| `docs/log.md` | Task 5: describe the change log. |",
+      "| `src/t5.ts` | Keep the log wording aligned. |",
+    ]);
+    const r = await run(["brief", `--plan=${plan}`, "--group=2", `--dir=${logs}`], dir);
+    expect(r.code).toBe(0);
+    const work = read(r.json.artifact).split("## The work")[1]!;
+    const docs = work.split("### Documentation Updates")[1]!.split("\n###")[0]!;
+    expect(docs).toContain("| Doc | Change required |");
+    expect(docs).toContain("| `docs/api.md` | Task 3: describe the status setter. |");
+    expect(docs).toContain("| `docs/log.md` | Task 5: describe the change log. |");
+    // A row whose Doc is a file an open task names is a referenced doc.
+    expect(docs).toContain("| `src/t5.ts` | Keep the log wording aligned. |");
+    expect(r.err).toBe("");
+  });
+
+  it("briefText omits missing or unmatched Documentation Updates", async () => {
+    const none = setup("docs-none");
+    const a = await run(
+      ["brief", `--plan=${none.plan}`, "--group=2", `--dir=${none.logs}`],
+      none.dir,
+    );
+    expect(a.code).toBe(0);
+    expect(read(a.json.artifact)).not.toContain("Documentation Updates");
+
+    const unmatched = setupWithDocs("docs-unmatched", [
+      "| `docs/other.md` | Task 9: nothing in this plan. |",
+    ]);
+    const b = await run(
+      ["brief", `--plan=${unmatched.plan}`, "--group=2", `--dir=${unmatched.logs}`],
+      unmatched.dir,
+    );
+    expect(b.code).toBe(0);
+    const body = read(b.json.artifact);
+    expect(body).not.toContain("### Documentation Updates");
+    expect(body).not.toContain("docs/other.md");
+  });
+
+  it("briefText excludes documentation belonging only to closed tasks or other groups", async () => {
+    const { dir, plan, logs } = setupWithDocs("docs-scope", [
+      "| `docs/api.md` | Task 3: describe the status setter. |",
+      "| `docs/closed.md` | Task 4: validation already done. |",
+      "| `docs/schema.md` | Task 1: the column. |",
+      "| `docs/ui.md` | Task 6: the badge. |",
+      "| `src/t6.ts` | Show the badge. |",
+    ]);
+    const r = await run(["brief", `--plan=${plan}`, "--group=2", `--dir=${logs}`], dir);
+    expect(r.code).toBe(0);
+    const work = read(r.json.artifact).split("## The work")[1]!;
+    const docs = work.split("### Documentation Updates")[1]!.split("\n###")[0]!;
+    expect(docs).toContain("docs/api.md");
+    expect(docs).not.toContain("docs/closed.md");
+    expect(docs).not.toContain("docs/schema.md");
+    expect(docs).not.toContain("docs/ui.md");
+    expect(docs).not.toContain("src/t6.ts");
+  });
+
+  it("briefText reads task ranges and keeps task-numbered rows off the file match", async () => {
+    const { dir, plan, logs } = setupWithDocs("docs-range", [
+      "| `docs/range.md` | Tasks 1–6: a range covering open tasks. |",
+      "| `docs/dash.md` | Tasks 3-4: an ASCII range. |",
+      "| `docs/later.md` | Tasks 7–8: a range past every open task. |",
+      "| `src/t5.ts` | Task 4: a closed-task row whose Doc an open task lists. |",
+    ]);
+    const r = await run(["brief", `--plan=${plan}`, "--group=2", `--dir=${logs}`], dir);
+    expect(r.code).toBe(0);
+    const work = read(r.json.artifact).split("## The work")[1]!;
+    const docs = work.split("### Documentation Updates")[1]!.split("\n###")[0]!;
+    expect(docs).toContain("docs/range.md");
+    expect(docs).toContain("docs/dash.md");
+    expect(docs).not.toContain("docs/later.md");
+    expect(docs).not.toContain("src/t5.ts");
+  });
+
   /** The sections plan with TEST FIRST tests on tasks 3 and 5 and a Derived Test Matrix. */
   function setupWithTests(name: string) {
     const s = setupWithSections(name, smallArch);
diff --git a/.bkit/core/engine/commands/workflow/context.ts b/.bkit/core/engine/commands/workflow/context.ts
index 2c464cdd5..0d0d74a70 100644
--- a/.bkit/core/engine/commands/workflow/context.ts
+++ b/.bkit/core/engine/commands/workflow/context.ts
@@ -60,6 +60,7 @@ import { buildComment } from "./issues.js";
 import {
   codeSpan,
   derivedTestMatrix,
+  documentationUpdates,
   parsePlanBlocks,
   rawSpans,
   reuseInventory,
@@ -1342,7 +1343,10 @@ export function briefText(o: BriefInput): { text: string; workBytes: number } {
         );
       work.push("");
     }
-  } else work.push(...planEntries(lines, open, work, o.planFile));
+  } else {
+    work.push(...documentationRows(o.plan, open));
+    work.push(...planEntries(lines, open, work, o.planFile));
+  }
   out.push(...work);
 
   if (o.note !== undefined) out.push("## Deviations", "", o.note.trim(), "");
@@ -1365,6 +1369,38 @@ function matrixRows(plan: string, open: PlanTaskBlock[]): string[] {
     : ["### Derived Test Matrix rows", "", ...matrix.head, ...rows.map((r) => r.line), ""];
 }
 
+/**
+ * The Documentation Updates rows that name an open task (`Task 3`, `Tasks 3, 5`, `Tasks 1–6`),
+ * or, for rows naming no task, whose cells name a file an open task lists, under the table's
+ * header. No table or no match → none.
+ */
+function documentationRows(plan: string, open: PlanTaskBlock[]): string[] {
+  const table = documentationUpdates(plan);
+  if (table === null) return [];
+  const numbers = new Set(open.map((t) => t.task));
+  const files = new Set(
+    open.flatMap((t) =>
+      [...t.create, ...t.read, ...t.update, ...t.delete].map((r) => path.posix.normalize(r.file)),
+    ),
+  );
+  const names = (line: string) =>
+    [...line.matchAll(/\bTasks?\s+(\d+(?:\s*(?:,|and|&|[–-])\s*\d+)*)/gi)].flatMap((m) =>
+      [...m[1]!.matchAll(/(\d+)(?:\s*[–-]\s*(\d+))?/g)].flatMap((n) => {
+        const from = Number(n[1]);
+        const to = n[2] === undefined ? from : Number(n[2]);
+        return Array.from({ length: Math.max(0, Math.min(to - from, 99)) + 1 }, (_, i) => from + i);
+      }),
+    );
+  const rows = table.rows.filter((r) => {
+    const named = names(r.line);
+    if (named.length > 0) return named.some((n) => numbers.has(n));
+    return r.cells.some((c) => rawSpans(c).some((f) => files.has(path.posix.normalize(f))));
+  });
+  return rows.length === 0
+    ? []
+    : ["### Documentation Updates", "", ...table.head, ...rows.map((r) => r.line), ""];
+}
+
 /**
  * The Reuse Inventory rows, then the Architecture entries, for the files on the open
  * tasks' CREATE / UPDATE / DELETE lines, each in plan order while the work section stays
diff --git a/.bkit/core/engine/commands/workflow/plan-blocks.ts b/.bkit/core/engine/commands/workflow/plan-blocks.ts
index c7c6b8be8..ca4ac11ba 100644
--- a/.bkit/core/engine/commands/workflow/plan-blocks.ts
+++ b/.bkit/core/engine/commands/workflow/plan-blocks.ts
@@ -267,6 +267,25 @@ export function supersessionInventory(text: string): SupersessionRow[] | null {
   return rows;
 }
 
+/** One `Documentation Updates` row: the line as written and its cells. */
+export interface DocumentationRow {
+  line: string;
+  cells: string[];
+}
+
+/** The plan's `Documentation Updates` header lines and rows over `tableCells`; null when the plan has no such table. */
+export function documentationUpdates(
+  text: string,
+): { head: string[]; rows: DocumentationRow[] } | null {
+  const lines = text.split(/\r?\n/);
+  const table = firstTable(lines, /^#{2,4} .*Documentation Updates/i);
+  if (table === null) return null;
+  const rows: DocumentationRow[] = [];
+  for (let i = table.head + 2; i < lines.length && /^\s*\|/.test(lines[i]!); i++)
+    rows.push({ line: lines[i]!, cells: tableCells(lines[i]!) });
+  return { head: lines.slice(table.head, table.head + 2), rows };
+}
+
 /** One `Out of Scope` row: the line as written, its 1-based line, and its cells. */
 export interface OutOfScopeRow {
   /** The row as written. */
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index 232c197c2..676a111ef 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -3673,6 +3673,96 @@ describe("bkit steps finish — the tests step touches only tests, the code step
     expect(r.json.source).toEqual(["src/a.ts"]);
   });
 
+  it("steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits", async () => {
+    const FIXTURE_PLAN = [
+      "# Plan",
+      "",
+      "<!-- bkit:group 1 start -->",
+      "### GROUP 1: Rows",
+      "<!-- bkit:task 1 start -->",
+      "- [ ] **TASK 1:** Add a row",
+      "  - **CREATE:** `src/a.ts`: the row",
+      "  - **CREATE:** `tests/fixtures/new.json`: the new fixture",
+      "  - **UPDATE:** `tests/fixtures/existing.json`: the existing fixture",
+      "  - **DONE WHEN:** passes",
+      "  - **TEST FIRST:**",
+      `    - \`${TEST.file}\` \`${TEST.name}\` fails on the stub`,
+      "<!-- bkit:task 1 end -->",
+      "<!-- bkit:task 2 start -->",
+      "- [x] **TASK 2:** Closed work",
+      "  - **CREATE:** `tests/fixtures/closed.json`: a closed task's fixture",
+      "  - **DONE WHEN:** passes",
+      "  - **TEST FIRST:** n/a — fixtures only",
+      "<!-- bkit:task 2 end -->",
+      "<!-- bkit:group 1 end -->",
+      "<!-- bkit:group 2 start -->",
+      "### GROUP 2: Others",
+      "<!-- bkit:task 3 start -->",
+      "- [ ] **TASK 3:** Add other",
+      "  - **CREATE:** `tests/fixtures/later.json`: another group's fixture",
+      "  - **UPDATE:** `tests/fixtures/other-existing.json`: another group's fixture",
+      "  - **DONE WHEN:** passes",
+      "  - **TEST FIRST:**",
+      "    - `src/c.test.ts` `does other` fails on the stub",
+      "<!-- bkit:task 3 end -->",
+      "<!-- bkit:group 2 end -->",
+      "",
+    ].join("\n");
+    const fixtureRepo = () => {
+      const cwd = planned();
+      fs.mkdirSync(path.join(cwd, "tests/fixtures"), { recursive: true });
+      write(cwd, "plan.md", FIXTURE_PLAN);
+      for (const f of ["existing", "stale", "other-existing"])
+        write(cwd, `tests/fixtures/${f}.json`, "{}\n");
+      git(cwd, "add", "-A");
+      git(cwd, "commit", "-q", "-m", "fixtures");
+      write(cwd, TEST.file, "it('adds a row', () => expect(addRow()).toBe(2));\n");
+      return cwd;
+    };
+
+    // The group's open task names one created and one updated fixture: both are accepted.
+    const ok = fixtureRepo();
+    write(ok, "tests/fixtures/new.json", '{"rows":1}\n');
+    write(ok, "tests/fixtures/existing.json", '{"rows":2}\n');
+    const accepted = await run(ok, TESTS);
+    expect(accepted.code, accepted.err).toBe(0);
+    const committedFiles = git(ok, "show", "--name-only", "--format=", "HEAD");
+    expect(committedFiles).toContain("tests/fixtures/new.json");
+    expect(committedFiles).toContain("tests/fixtures/existing.json");
+
+    // An existing fixture no open task of the group names is still refused.
+    const stale = fixtureRepo();
+    write(stale, "tests/fixtures/stale.json", '{"edited":true}\n');
+    const staleRun = await run(stale, TESTS);
+    expect(staleRun.code).toBe(15);
+    expect(staleRun.json.source).toEqual(["tests/fixtures/stale.json"]);
+
+    // A fixture only a closed task, or only another group's task, names is refused.
+    const closed = fixtureRepo();
+    write(closed, "tests/fixtures/closed.json", "{}\n");
+    const closedRun = await run(closed, TESTS);
+    expect(closedRun.code).toBe(15);
+    expect(closedRun.json.source).toEqual(["tests/fixtures/closed.json"]);
+
+    const other = fixtureRepo();
+    write(other, "tests/fixtures/later.json", "{}\n");
+    write(other, "tests/fixtures/other-existing.json", '{"edited":true}\n');
+    const otherRun = await run(other, TESTS);
+    expect(otherRun.code).toBe(15);
+    expect(otherRun.json.source).toEqual([
+      "tests/fixtures/later.json",
+      "tests/fixtures/other-existing.json",
+    ]);
+
+    // A planned fixture does not open the door to source files.
+    const source = fixtureRepo();
+    write(source, "tests/fixtures/new.json", "{}\n");
+    write(source, "src/a.ts", "export const addRow = () => 1;\n");
+    const sourceRun = await run(source, TESTS);
+    expect(sourceRun.code).toBe(15);
+    expect(sourceRun.json.source).toEqual(["src/a.ts"]);
+  });
+
   /** The plan with group 1's task ticked (as Step 8's `tasks tick` leaves it) and a group 2 task after it. */
   const TWO_GROUP_PLAN = [
     PLAN.replace("- [ ] **TASK 1:**", "- [x] **TASK 1:**").trimEnd(),
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index b4292c62f..1d0f80463 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -1192,7 +1192,8 @@ const DOCS_ONLY =
 
 /**
  * Staged paths the tests step's commit may not carry: a modified or deleted file that is
- * not a TEST FIRST file of the group's open tasks, one of `allowed` (the step's artifacts
+ * not a TEST FIRST file of the group's open tasks, a `tests/fixtures/` file on a CREATE or
+ * UPDATE line of those tasks, one of `allowed` (the step's artifacts
  * and the run's logs folder, as given) or a docs ledger; or an added file a CREATE line of
  * the plan names. Stages everything first, as the commit would.
  */
@@ -1209,9 +1210,15 @@ function sourceTouched(
   for (const s of readTestFirst(planText, o.group))
     if (s.kind === "test" && !done.has(s.task)) for (const t of s.tests) tests.add(t.test);
   const created = new Set(parsed.tasks.flatMap((t) => t.create.map((c) => c.file)));
+  const fixtures = new Set(
+    parsed.tasks
+      .filter((t) => t.group === o.group && !t.done)
+      .flatMap((t) => [...t.create, ...t.update].map((r) => path.posix.normalize(r.file)))
+      .filter((f) => f.startsWith("tests/fixtures/")),
+  );
   const allowed = o.allowed.map(rel);
   const under = (p: string) => allowed.some((a) => p === a || p.startsWith(`${a}/`));
-  const own = (p: string) => tests.has(p) || under(p) || DOCS_ONLY.test(p);
+  const own = (p: string) => tests.has(p) || fixtures.has(p) || under(p) || DOCS_ONLY.test(p);
   addAllButCopied(cwd);
   const out = runGit(cwd, ["diff", "--cached", "--name-status", "-z"]).stdout.split("\0");
   const source: string[] = [];
@@ -1224,7 +1231,7 @@ function sourceTouched(
     const changed = status.startsWith("A") || status.startsWith("C") ? [] : [a];
     const added = status.startsWith("A") ? [a] : two ? [b] : [];
     for (const p of changed) if (!own(p)) source.push(p);
-    for (const p of added) if (created.has(p) && !tests.has(p)) source.push(p);
+    for (const p of added) if (created.has(p) && !tests.has(p) && !fixtures.has(p)) source.push(p);
   }
   return [...new Set(source)].sort();
 }
diff --git a/.bkit/core/prompts/bkit-build-plan-tests.md b/.bkit/core/prompts/bkit-build-plan-tests.md
index 31eee8a4d..8893e0e8c 100644
--- a/.bkit/core/prompts/bkit-build-plan-tests.md
+++ b/.bkit/core/prompts/bkit-build-plan-tests.md
@@ -27,7 +27,7 @@ maxTurns: 100
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Read / Update / Create:** Use any appended Read / Update / Create as exact I/O paths.
-- **Mandate:** Write the tests that the brief's `TEST FIRST` fields name, at the file and under the test name each entry gives, and only those. Write no source code: no implementation, no stub of the code a test calls, and no file that a task's `CREATE` field names. A test that imports a module not on disk yet is the normal shape of your work; the code step writes that module after you, and the engine proves each test red before it starts. You may add a test helper, fixture or factory that no `CREATE` field names. Leave every other earlier task's planned test as it is: the finish refuses a change to one that no `TEST FIRST` line of your group names. NEVER edit the plan file. Do not just analyse.
+- **Mandate:** Write the tests that the brief's `TEST FIRST` fields name, at the file and under the test name each entry gives, and only those. Write no source code: no implementation, no stub of the code a test calls, and no file that a task's `CREATE` field names. A test importing a module not on disk yet is normal: the code step writes it later. You may add a test helper, fixture or factory that no `CREATE` field names, and you may write the exact `tests/fixtures/` files that a `CREATE` or `UPDATE` field of an open task of your group names. Leave every other earlier task's planned test as it is: the finish refuses a change to one that no `TEST FIRST` line of your group names. NEVER edit the plan file. Do not just analyse.
 - **No commits:** Do not run `git commit` / `git add`, and NEVER run `git push`. The caller runs them.
 - **Blockers:** Append one `BLOCKED` log line per test you cannot write. The log is the record. NEVER append to `docs/deferrals.jsonl`, because an unwritten planned test is unfinished in-scope work, not a deferral.
 - **Output header:** Every line above `<!-- verdict:end -->` MUST stay machine-parseable.
@@ -72,11 +72,11 @@ maxTurns: 100
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
+   - Its task blocks' `TEST FIRST` entries are the work, in order.
    - Its `Derived Test Matrix rows` say what each test asserts.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
    - **If** the log already holds `WROTE` or `PASSES` for a test → skip that test.
-5. **If** a red report is supplied → it names the tests whose red the engine could not prove, each with the state it found (`vacuous`, `missing`, `no-report`, `lint`). Rewrite only those tests, as the state says: a `vacuous` test passed with nothing to test, so make it reach the planned behaviour; a `missing` or `no-report` test is not at the file and name the entry gives; a `lint` test fails `bkit:lint:file`.
+5. **If** a red report is supplied → it names the tests whose red the engine could not prove, each with the state it found (`vacuous`, `missing`, `no-report`, `lint`). Rewrite only those tests: a `vacuous` test passed with nothing to test, so make it reach the planned behaviour; a `missing` or `no-report` test is not at the file and name the entry gives; a `lint` test fails `bkit:lint:file`.
    - **If** the caller asks you to restore tests instead of supplying a brief (verify logged each one `test-loosened`) → for each test named:
      - Read its `Updated tests` or `Changed by a code step` entry in the supplied green report. The entry's diff shows the test's own lines at its baseline against the lines now.
      - **If** the entry is an `Updated tests` one → put back every expectation the update removed or loosened, as it stood at `base` (`git show {base}:{file}`).
diff --git a/.bkit/core/prompts/bkit-build-plan-verify.md b/.bkit/core/prompts/bkit-build-plan-verify.md
index 70aeb7247..5240f6dee 100644
--- a/.bkit/core/prompts/bkit-build-plan-verify.md
+++ b/.bkit/core/prompts/bkit-build-plan-verify.md
@@ -63,7 +63,6 @@ maxTurns: 100
    - For each gap, append the entry at EOF with Bash `echo {log entry} >> {output}`.
      - **If** the entry spans several lines → append it with a heredoc instead.
    - Each `{log entry}` is the gap's report `logLine`, replacing `Fixable: null` with your decided `Fixable: true` or `Fixable: false`.
-   - Each entry ends `— Fixable: true` or `— Fixable: false`.
    - `Fixable: false` applies only when closing the gap needs a choice nobody has made. A planned test made wrong by a fix is `Fixable: true` through a takeover task. A gap that a recorded owner decision settles is `Fixable: true` under that decision, and the gap names the decision key.
    - **If** any gap is `Fixable: false` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. Determine `Mode` from input Context (`Group` or `Holistic`).
@@ -73,7 +72,7 @@ maxTurns: 100
    - **If** a brief has `Deviations` → judge the named tasks as those instructions direct.
    - Check that every task field and gate maps to real changes in the codebase.
    - Find missing components, skipped steps and unimplemented edge cases.
-   - A failing test the group gate (`bkit:gate:static-unit`) runs is not a gap unless a task's `DONE WHEN` or `TEST FIRST` names it, because the workflow routes that gate. The holistic gate and the final run cover it after the last group.
+   - A failing test the group gate (`bkit:gate:static-unit`) runs is not a gap unless a task's `DONE WHEN` or `TEST FIRST` names it; the holistic gate covers it.
 7. **If** `Mode` = `Holistic`:
    - Run the same task and gate check across every group of the plan.
    - Check the integration between groups:
@@ -103,6 +102,7 @@ maxTurns: 100
    - `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
    - A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
    - **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note.
+   - An adversarial-only spelling that needs deliberate guard bypass goes to `Notes`, not a gap, unless `DONE WHEN` or `TEST FIRST` explicitly names it; an explicitly named requirement left unmet is a gap.
    - Check `bkit-text-ceiling.json` changes:
      - A `reason` change is the owner's raise: no gap. Name it in `Notes`.
      - A lowered ceiling is no gap.
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index aba9ed787..410c8623b 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -408,3 +408,4 @@
 {"schema":3,"ts":1797982426483,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":31,"lastConfirmed":1797982426483}
 {"schema":3,"ts":1798001154717,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":32,"lastConfirmed":1798001154717}
 {"schema":3,"ts":1798168144521,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":28,"lastConfirmed":1798168144521}
+{"schema":3,"ts":1798197419792,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":17,"lastConfirmed":1798197419792}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 96d5bac03..c31a93dd9 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -12242,10 +12242,10 @@ Never end on `PASS` from targeted test runs alone.
 **A test that passes:** A planned test that already passes against the code on the branch is not wrong by itself: the work may have landed before the plan ran. Leave it as written, and log it `PASSES` with the reason you found. Do not weaken, invert or pad a test to make it fail.
 [test-only-files] **Test-only files:** Keep mocks and test configs out of the production build.
 Prepare **Create**:
-Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
+Its task blocks' `TEST FIRST` entries are the work, in order.
 Its `Derived Test Matrix rows` say what each test asserts.
 **If** the log already holds `WROTE` or `PASSES` for a test → skip that test.
-**If** a red report is supplied → it names the tests whose red the engine could not prove, each with the state it found (`vacuous`, `missing`, `no-report`, `lint`). Rewrite only those tests, as the state says: a `vacuous` test passed with nothing to test, so make it reach the planned behaviour; a `missing` or `no-report` test is not at the file and name the entry gives; a `lint` test fails `bkit:lint:file`.
+**If** a red report is supplied → it names the tests whose red the engine could not prove, each with the state it found (`vacuous`, `missing`, `no-report`, `lint`). Rewrite only those tests: a `vacuous` test passed with nothing to test, so make it reach the planned behaviour; a `missing` or `no-report` test is not at the file and name the entry gives; a `lint` test fails `bkit:lint:file`.
 **If** the caller asks you to restore tests instead of supplying a brief (verify logged each one `test-loosened`) → for each test named:
 Read its `Updated tests` or `Changed by a code step` entry in the supplied green report. The entry's diff shows the test's own lines at its baseline against the lines now.
 **If** the entry is an `Updated tests` one → put back every expectation the update removed or loosened, as it stood at `base` (`git show {base}:{file}`).
@@ -12281,7 +12281,6 @@ Give it that name as one literal string, not a name built when the tests run (a
 ```text
 **Role:** Senior verifier checking that plan deliverables actually exist in the codebase.
 Each `{log entry}` is the gap's report `logLine`, replacing `Fixable: null` with your decided `Fixable: true` or `Fixable: false`.
-Each entry ends `— Fixable: true` or `— Fixable: false`.
 Determine `Mode` from input Context (`Group` or `Holistic`).
 **If** `Mode` = `Group`:
 The supplied briefs' task blocks are the work.
@@ -12289,7 +12288,7 @@ Judge them against the supplied group diff, not the whole branch.
 **If** a brief has `Deviations` → judge the named tasks as those instructions direct.
 Check that every task field and gate maps to real changes in the codebase.
 Find missing components, skipped steps and unimplemented edge cases.
-A failing test the group gate (`bkit:gate:static-unit`) runs is not a gap unless a task's `DONE WHEN` or `TEST FIRST` names it, because the workflow routes that gate. The holistic gate and the final run cover it after the last group.
+A failing test the group gate (`bkit:gate:static-unit`) runs is not a gap unless a task's `DONE WHEN` or `TEST FIRST` names it; the holistic gate covers it.
 **If** `Mode` = `Holistic`:
 Run the same task and gate check across every group of the plan.
 Check the integration between groups:
@@ -12318,6 +12317,7 @@ For each task, check that the codebase satisfies its `DONE WHEN` and that the ta
 `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
 A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
 **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note.
+An adversarial-only spelling that needs deliberate guard bypass goes to `Notes`, not a gap, unless `DONE WHEN` or `TEST FIRST` explicitly names it; an explicitly named requirement left unmet is a gap.
 Check `bkit-text-ceiling.json` changes:
 A `reason` change is the owner's raise: no gap. Name it in `Notes`.
 A lowered ceiling is no gap.
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index 1dc6c6c82..30e280663 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -385,9 +385,9 @@ The task executor and gap remediator pass a supplied helper identity to the gene
 | `bkit-build-plan-convert` | Write the plan's `Agent Execution Runbook` as groups of task blocks when `bkit tests plan-check` finds none, from whatever input arrives in `build-input-{RUN}.md` (session prompt, issue text, plan as it arrived) and the plan file. Keeps every section outside the runbook; with no plan file it creates `Context`, `Narrative`, `Success Criteria` and `Out of Scope`, the last three copied word for word from the inputs when they carry them. Keeps every end state and test the inputs name, tightened and never weakened. Same scope: adds no work the issue or plan does not ask for, drops none. Group and task caps: the `bkit.workflows.plan.tasks` values the workflow passes in Context. The plan's `Derived Test Matrix` keeps a `Task` column beside `Test description`, `Type` and `Target file`, each cell naming the one runbook task that lands that row's test. Names only files it opened; a symbol it did not find → the file alone. A `NEW` `Reuse Inventory` row per `CREATE` file. Never writes `TEST EXCEPTION` of its own and never authors a `bkit:anchor` block; copies each `TEST EXCEPTION` an input writes word for word (a request the owner confirms at the build's Decision Pause). Where the plan and the issue disagree, the plan wins. Runs the check command the orchestrator supplies, at most 3 times. No verdict header. |
 | `bkit-build-plan-current` | Judge whether changes landed since the plan's `bkit:anchor` `baseSha` on the `dev` the branch is based on (`CURRENT_AGAINST`, from build Step 5's `anchor-read --against-dev-base`) leave its tasks executable. Runs `bkit tasks currency --plan= --base={BASE_SHA} --against={CURRENT_AGAINST}` — the engine records each task's in-scope paths and symbols in the plan block and prints only the tasks whose path or symbol moved in `{BASE_SHA}...{CURRENT_AGAINST}`, each with its matched paths, needles and diff hunks — and reads those hunks only, no whole-range diff, no path outside a matched set. Same output shape as `bkit-build-challenge-*`: header count + one append-only findings section. `Executable` tasks are not findings and are not logged; `Reword` / `Broken` are, and `Affected` = their count. PASS = no affected task; CONCERNS = any `Reword`; FAIL = any `Broken`. All three are advisory — build proceeds on every verdict and `@bkit-build-plan-tasks` reads the findings as its currency input. Judges the plan against the codebase — the design doc is not an input and a superseded design is not a finding. Commit distance and elapsed time never carry the verdict. Does not revise the plan: remediation is a `/bkit-plan` re-run, never `bkit-plan-update` from build. |
 | `bkit-build-install-skills` | Identify and install relevant skills via `npx skills find`/`add`: quality-hurdle the source (official publisher, or 1000+ installs / 100+ stars), install one named skill per gap, report provenance. |
-| `bkit-build-plan-tests` | Write one task group's planned tests — every `TEST FIRST` test of the task blocks in the brief `bkit context brief --group --tests-only --file` writes, which leaves out the tests the group's red rows already proved. Each test fails on the behaviour its `fails on` text names, is lint-clean, and never names a test the task's `TEST EXCEPTION` names; no stub and no source code (`steps finish --step=build-plan-tests --plan` refuses a diff touching any other file, exit 15). Flat log `build-plan-tests-{GROUP}-log.md`: ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists; `bkit tests red` records the test `passed-accepted`), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tests left; the workflow re-runs the tests half once with a fresh brief. Re-invoked with a red report → rewrites only the tests it lists as `vacuous`, `missing`, `no-report` or `lint`. Never runs `bkit tests red` itself; the orchestrator runs it once per group after the step. |
+| `bkit-build-plan-tests` | Write one task group's planned tests — every `TEST FIRST` test of the task blocks in the brief `bkit context brief --group --tests-only --file` writes, which leaves out the tests the group's red rows already proved. Each test fails on the behaviour its `fails on` text names, is lint-clean, and never names a test the task's `TEST EXCEPTION` names; no stub and no source code (`steps finish --step=build-plan-tests --plan` accepts the exact `tests/fixtures/` files an open task of the group names on a `CREATE` / `UPDATE` line and refuses a diff touching any other file, exit 15). Flat log `build-plan-tests-{GROUP}-log.md`: ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists; `bkit tests red` records the test `passed-accepted`), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tests left; the workflow re-runs the tests half once with a fresh brief. Re-invoked with a red report → rewrites only the tests it lists as `vacuous`, `missing`, `no-report` or `lint`. Never runs `bkit tests red` itself; the orchestrator runs it once per group after the step. |
 | `bkit-build-plan-tasks` | Execute one task group — the task blocks in the brief `bkit context brief --next` writes; earlier tasks in the brief are context only; the brief's `Deviations` section, when present, is the owner's run instruction, applied to the tasks it names. An existing log is kept and its `Verdict` reset to `PENDING`. Verdict PASS / HANDOVER / FAIL: `HANDOVER` = turn cap near with tasks neither `DONE` nor `BLOCKED` → stop after the current task's log line; the workflow re-runs the group once with a fresh brief, not as a failed attempt. The group's `TEST FIRST` tests are already on disk, written by `bkit-build-plan-tests` and recorded red by the engine before this step: makes them pass and never edits, renames, moves or deletes a planned test or a `TEST EXCEPTION` field (`steps finish` refuses the step when a planned test case differs from its baseline, exit 11); the engine assigns a refused rewrite to a takeover task, whether its owner is done or open; a test recorded `passed-accepted` → `DONE — TASK {N}: already landed` when `DONE WHEN` already holds with no task code written; never undoes code to force a red (`.bkit/workflows.md` § Test-first). Honours the brief's `Reuse Inventory` rows and `Architecture` entries at the only point the decision can still be quietly discarded — `EXTEND` row modifies named artifact, never a parallel file; rows or entries the brief left out (8 KB work cap) → reads the plan section it names; reusable artifact found mid-build folds in, never forks; reads each task's `DONE WHEN` field as the completion criterion to satisfy; modify source; write stub artifact first then incremental `Task Log` entries — one `DONE — TASK {N}:` or `BLOCKED — TASK {N}:` line per task at line start, which the next brief reads to skip finished tasks. Reads `build-plan-current.md` when present: findings are fact, plan is intent — `Reword` tasks build at the paths the report names as current, `Broken` tasks whose work already landed log `DONE — TASK {N}: already landed`, the rest build the intent against current code. Never edits the plan file; tasks absent from the findings follow plan wording verbatim. Does not tick plan checkboxes (verify owns that). Does not write `docs/deferrals.jsonl` — a blocked task is a `BLOCKED` log line for verify to catch, not a deferral. |
-| `bkit-build-plan-verify` | Verify implementation vs plan; writes Plan Verification log. `Group` mode judges one group's briefs against the group diff (changes since the group's start commit); `Holistic` mode runs after the last group, and again after later groups, across every group, plus integration; it runs no tests (the workflow's holistic gate does) and logs each integration gap as an `INTEGRATION:` gap line ending `— Fixable: true`, or `— Fixable: false` only when closing it needs a choice the plan does not make. Ticks are the engine's: the header's `Tasks` line names the task numbers the codebase satisfies and `bkit tasks tick --green=` writes the `[x]`; the prompt edits no plan and never ticks a box. `bkit tests green` prints `verdict` and a `fixable` per gap, so the prompt holds no kind→`Fixable` table and no verdict mapping. Its reads decide only a `null` gap: `delete-still-referenced` → each hit read, a different thing with the same name → no gap, else `Fixable: true`; each `Updated tests` entry → the test's diff since its `base` read: only added expectations → no gap, a removed or loosened expectation → a `Fixable: false` gap; `Unproven` tests → `Notes`, no gap, because the owner answers them once at the build's end. Each gap is appended as the report's `logLine` with the decided `Fixable` in place of `null`; every other gap keeps its printed `fixable`; header `Failures` = unresolved gap count and `Fixable` = `true` when any is (build → fixable-only remediate, then Decision Pause); a test a task's `TEST EXCEPTION` field names is no gap; `Already landed` tests → `Notes` — a `BLOCKED` log line or a deferral row never discharges a task, so unfinished work routes to `@bkit-build-plan-gaps-remediate` in-loop instead of surfacing at ship. Missing `DONE WHEN` on any task → FAIL (template structure broken; remediation cannot recover). |
+| `bkit-build-plan-verify` | Verify implementation vs plan; writes Plan Verification log. `Group` mode judges one group's briefs against the group diff (changes since the group's start commit); `Holistic` mode runs after the last group, and again after later groups, across every group, plus integration; it runs no tests (the workflow's holistic gate does) and logs each integration gap as an `INTEGRATION:` gap line ending `— Fixable: true`, or `— Fixable: false` only when closing it needs a choice the plan does not make. Ticks are the engine's: the header's `Tasks` line names the task numbers the codebase satisfies and `bkit tasks tick --green=` writes the `[x]`; the prompt edits no plan and never ticks a box. `bkit tests green` prints `verdict` and a `fixable` per gap, so the prompt holds no kind→`Fixable` table and no verdict mapping. Its reads decide only a `null` gap: `delete-still-referenced` → each hit read, a different thing with the same name → no gap, else `Fixable: true`; each `Updated tests` entry → the test's diff since its `base` read: only added expectations → no gap, a removed or loosened expectation → a `Fixable: false` gap; `Unproven` tests → `Notes`, no gap, because the owner answers them once at the build's end. Each gap is appended as the report's `logLine` with the decided `Fixable` in place of `null`; every other gap keeps its printed `fixable`; header `Failures` = unresolved gap count and `Fixable` = `true` when any is (build → fixable-only remediate, then Decision Pause); a test a task's `TEST EXCEPTION` field names is no gap; an adversarial-only spelling that needs a deliberate guard circumvention → `Notes`, no gap, unless `DONE WHEN` or `TEST FIRST` explicitly names it (an explicitly named requirement stays a gap when unmet); `Already landed` tests → `Notes` — a `BLOCKED` log line or a deferral row never discharges a task, so unfinished work routes to `@bkit-build-plan-gaps-remediate` in-loop instead of surfacing at ship. Missing `DONE WHEN` on any task → FAIL (template structure broken; remediation cannot recover). |
 | `bkit-build-plan-gaps-remediate` | Fix specific gaps from the group's latest verify log + group gate log failures, or, with Context `Mode: Holistic`, the holistic verify report's gap lines (reading the plan task blocks they name) + holistic gate log failures (the tests of the groups so far); a Context `Group gate` or `Holistic gate` command is re-run after each fix until exit 0 — each newly exposed failure is a gap of the same round, other tests built on the same failing assumption are swept first — and logged `DONE — Group gate: exit 0` or `DONE — Holistic gate: exit 0`, which `PASS` needs; reads the group's briefs for its task blocks; applies the retry rule (name why earlier attempts failed, try a different approach, log `BLOCKED —` when the plan or problem is wrong) to gaps of Context `Repeat tests` or previously attempted gaps, and targeted fixes to first-attempt gaps. Context `Scope: fixable only` → `— Fixable: false` gaps out of scope. Header `Fixed` = `DONE — Gap` lines this attempt (0 → build Decision Pause). A supplied decision record → the owner's `Decision:` words steer the round. Never records a red by undoing or swapping out code, or rewrites a planned test case (`steps finish` exit 11 names the case); other tests in the same file are its to change; a refusal assigns the rewrite to a takeover task and its engine problem tells the agent to restore the recorded lines; never touches a `TEST EXCEPTION` field (`.bkit/workflows.md` § Test-first). |
 | `bkit-build-challenge-1` | Adversarial review of the run's diff — bug-hunting lens; effort slot 1 (`xhigh`). Parallel with `-2`. Writes each finding as one task block — `Severity`, `Class` (`mechanical\|architectural`), `Fixable`, `Location`, `Goal` (`in` or `out`, judged against the plan's `Context`, `Narrative`, `Success Criteria` and `Out of Scope`), `Confidence` (`proven\|likely\|possible`), `Evidence`, round-2 `Prior`, `DONE WHEN`, `TEST FIRST` within the per-task `bkit.workflows.plan.tasks` caps the workflow passes in Context (never a status) — that `bkit challenge merge` appends to the plan as a new last group. Reads each `TEST FIRST` test's logic against the code the diff leaves: it must fail there, or `tests red` refuses it as `passed` and the fix task blocks; a finding an existing plan task or test already covers gets no block. Never references sibling output (circular reasoning guard). |
 | `bkit-build-challenge-2` | Same as `-1` — security lens (`Goal` adds `unnamed-attacker`; `Evidence` names location only, never an exploit payload); effort slot 2 (`xhigh` on Claude / opus — depth-sensitive; Grok on Cursor — first-party depth, same native pool as `-1`). |
diff --git a/.bkit/version b/.bkit/version
index 9d4c3be37..f27568898 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -21,7 +21,7 @@
     ".claude/agents/bkit-build-challenge-2.md": "a8d222569261804b4bb4046f1d39100057bfdb07bf63f9f7648fd81de7079429",
     ".claude/agents/bkit-build-install-skills.md": "1b4bc90708421508e3cc36958534bf6b26cd59a7d6cae55625fbd4ad063e0d39",
     ".claude/agents/bkit-build-plan-gaps-remediate.md": "1dbe74ef1b53c6fd0a22c0c41c84d46628701991b22a819c39c32d93383f1b82",
-    ".claude/agents/bkit-build-plan-verify.md": "0e3d0906711a6eb3cfa2475fc7cbe739449611408d60500601abe2827e93393a",
+    ".claude/agents/bkit-build-plan-verify.md": "47dffbd60ddaea11bd8b25a2856af371caeb6ea44da7b2d1a6a37185d94c7d85",
     ".claude/agents/bkit-debug-abort-handover.md": "acd6dfbeb0b15f4bf5ebf8d78a0436d49776e2436df332d95dfe774815c69ca2",
     ".claude/agents/bkit-debug-failure-diagnose.md": "8c94b8cbf82187a76e130af6774437e4406a479a266f818205282eef0572af71",
     ".claude/agents/bkit-debug-failure-remediate.md": "7028349b2436d7f4170aa82b6dbf5808b239d44c6383ebe9a8c93af8fd9bb3b0",
@@ -53,7 +53,7 @@
     ".cursor/agents/bkit-build-challenge-2.md": "ef296b1160da8c4f0d29b27117e89cbec628c16be06c5fe68f79e21bb0dc6184",
     ".cursor/agents/bkit-build-install-skills.md": "ddcda6288687b0559cddebd0a01753feb411778b4e3262194dbb627f5123c9b8",
     ".cursor/agents/bkit-build-plan-gaps-remediate.md": "7354d42340884c65ee7b1d6af1cf91fb6798cfeb70d8ecac1bf98db5135876e1",
-    ".cursor/agents/bkit-build-plan-verify.md": "86c262a5b1b01b5864d2fe8c1bdc2eafe5923cc877a785de3a98fcb92dc48b74",
+    ".cursor/agents/bkit-build-plan-verify.md": "627752dbd87f6c7bb57ac7361ffc1476ce4ec667eb4f171212731abbb837fa08",
     ".cursor/agents/bkit-debug-abort-handover.md": "8a5e599de09bbe005870303a7eff2f47500305510d7510ba1899ce45af97f01f",
     ".cursor/agents/bkit-debug-failure-diagnose.md": "2afee6e1a908db216bc7fae0120598d085f3465c2f6ff4a6ef015d4a9f91b31c",
     ".cursor/agents/bkit-debug-failure-remediate.md": "e8be452b16f1e9943fd0eb1ffa261054a5bcb6d8578112b489ee72464c6e2c47",
@@ -79,7 +79,7 @@
     ".opencode/agents/bkit-build-challenge-2.md": "66036fe71c703ceec2844ab07de7a131157c4b55a68f5a9bf50a891153a0a5c2",
     ".opencode/agents/bkit-build-install-skills.md": "da54dec59b160d2cb325ea8a83fb5d12a86c3e8e83a4b4991af761ed9f703de0",
     ".opencode/agents/bkit-build-plan-gaps-remediate.md": "bd22683e939b85c5ec60d09f1fe538a63cc3cc06d0415a7150fabb0414201483",
-    ".opencode/agents/bkit-build-plan-verify.md": "cdd829c8acedfe4026ff5a6002b81e46e2875cd583520a66e2631cc990df54b3",
+    ".opencode/agents/bkit-build-plan-verify.md": "5324472dee2a103d7acdf5edddccaba13647405a7a0eb3fae769a028c2ce324a",
     ".opencode/agents/bkit-debug-abort-handover.md": "6a6bfbb08d734d396b75722ae2abed086d76428cff28f0577ab7cdc4cde30458",
     ".opencode/agents/bkit-debug-failure-diagnose.md": "94d2939a6938b7fc629dff23c193ee75e89e7d8dc60e9f19aae1fb266dc61c79",
     ".opencode/agents/bkit-debug-failure-remediate.md": "6722b46e6de518771e5fbe1bd7f0b2210e6f63c4cb268b8d0a3703c74ba2fcd6",
@@ -119,7 +119,7 @@
     ".codex/agents/bkit-build-install-skills.toml": "7aad07d8ec7cc38c5079e15f28d8cbc50035f5363340770235429fcb3f1b0a35",
     ".codex/agents/bkit-build-plan-current.toml": "596dc56476d451b16555c6c5d67818f9dd3c0829f9bc0dbdd98b7304bc5c195b",
     ".codex/agents/bkit-build-plan-gaps-remediate.toml": "94118cc129d1a2748d4462e983f59d0c3996380a2556a998ba2259d064fb765d",
-    ".codex/agents/bkit-build-plan-verify.toml": "4874f8895edc602b64520d90fd33daa98be86d3cee6c8e398f37ae0ec9dccaaa",
+    ".codex/agents/bkit-build-plan-verify.toml": "1480fafafd9ada0a1dd4970222af94354b1751cb47261ca3e086976f687601ac",
     ".codex/agents/bkit-debug-abort-handover.toml": "1c4bbc6f00cd01ec0153a90f5dad34b812b092029672ecff006e60ad83672d7f",
     ".codex/agents/bkit-debug-failure-diagnose.toml": "1e1566647ccde9ff3db8092a660359daea8320a77181b8049701409abdc8c893",
     ".codex/agents/bkit-debug-failure-remediate.toml": "e960b18592b2f53c313e201852d4b0e33f6cacb9463927db2bcac4d7664ece0c",
@@ -209,9 +209,9 @@
     ".bkit/install.md": "71be82f92d07ad3c6a4ab37185be19f2a44590191cbb9acce5f22a813ec8165f",
     ".bkit/jsonl.md": "08b002e29ee74d94dc07b8c295196c08ea14a43b4eae1bbed6d3bba49292b1fa",
     ".bkit/providers.md": "6252ed907caa8627b746251438e291d0721d8cc94d862e10d38d05b7ec3b1145",
-    ".bkit/prompts.md": "0fe0a373641e265ac5ce676f7832b3863a8b19675c236a6a5e1199227ffcc4f0",
+    ".bkit/prompts.md": "3c3f0d7102d68b8086b0d6a54673e778e52f44ad7fc4b253db03987e16d4b03f",
     ".bkit/trackers.md": "2ed2d6a5a93e9be022b93b86120cfb85f2103c06a179ec184b323aad8e8cd76e",
-    ".bkit/workflows.md": "a5c5988048351b00480cc720f7de8171d277508cbe412f86179c37369beaaa04",
+    ".bkit/workflows.md": "a29296137e4f77b383d38a87922d008a3a243114e52fd4fd30d9845b1f0bbf14",
     ".bkit/README.md": "ed4f2c5a0c7b1db701fd6184b2b3ee0571323287f73909a7e812de72a894c411",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "a1200dc2f9c6ae8db56a9a1aa4517d59a41a0574bf8be6b89985b3aa252fe0ad",
@@ -252,10 +252,10 @@
     ".opencode/plugin/bkit-rules.js": "0499da1347b8c3600e58f35e39ffaa45823f8ed3e280650860d20f2c189dd237",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
     ".bkit/cli.md": "3002195df79e5346f8072480f382a20d09e831558e20b7cac36dd745d573d3e0",
-    ".claude/agents/bkit-build-plan-tests.md": "2e16cd4ef44b3aafc53ac4dd2cf4ab77ea8318343ee8239dc196da1c930e0254",
-    ".cursor/agents/bkit-build-plan-tests.md": "3794d3adb751f8b0a6629be5f4eef317980abc2ae8f51f8a81d54abaa9f6d2a2",
-    ".opencode/agents/bkit-build-plan-tests.md": "d422864b27b85d938438aea5c25407391f62a017469f08fbaad6c843d5720034",
-    ".codex/agents/bkit-build-plan-tests.toml": "9227c45bd00c377efe83165d88fcecd3fbae473001923a2c4851c553d8ce5644",
+    ".claude/agents/bkit-build-plan-tests.md": "1c545fe8a09321db18e464adddd46bd216dfa1cb93b2e69c47345f104c450056",
+    ".cursor/agents/bkit-build-plan-tests.md": "9f353518c62756d9a6e29aaba24355c801434ef35c7015cf8a71b7b155eb1e0f",
+    ".opencode/agents/bkit-build-plan-tests.md": "5182ef2883d60ae287ddd1628174e1d1ad6a4224a2a7c102fa5c8316c0f1d1e8",
+    ".codex/agents/bkit-build-plan-tests.toml": "455c9a63b74befe982b085814ac73d01b23c4cf971b5e5054503e19eedfb1881",
     ".claude/agents/bkit-build-plan-tasks.md": "0bfabe466609e81d2ab9378daf03cf37ae7017bcec39b94accd4a22aff779c52",
     ".cursor/agents/bkit-build-plan-tasks.md": "d9d9765f0ad6483ea77ea667fd49a7c280a168222deba5baf712847645fd6654",
     ".opencode/agents/bkit-build-plan-tasks.md": "a7640304bbf10826d8b80ab50b32ad3b7926f6a57939cdaf22da8d074b49d2ed",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 7968e4feb..28605e825 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1935,7 +1935,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
 <!-- prettier-ignore -->
 | Moment | Who | What is checked |
 | --- | --- | --- |
-| Write (Step 7, per group) | `@bkit-build-plan-tests` from `build-brief-tests-{GROUP}-{n}.md`, log `build-plan-tests-{GROUP}-log.md` | Writes every planned test of the group's open tasks that no red row has proved yet, each failing on the behaviour its `fails on` text names, lint-clean; no stub and no source code. Log lines ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). `steps finish --step=build-plan-tests --plan` reads the group's `TEST FIRST` files from the plan and refuses a diff touching any other tracked file, or adding a file a plan `CREATE` line names: exit 15, `source` names them, nothing committed; the orchestrator re-asks once (undo the edits), then Failure Path. |
+| Write (Step 7, per group) | `@bkit-build-plan-tests` from `build-brief-tests-{GROUP}-{n}.md`, log `build-plan-tests-{GROUP}-log.md` | Writes every planned test of the group's open tasks that no red row has proved yet, each failing on the behaviour its `fails on` text names, lint-clean; no stub and no source code. Log lines ``WROTE — TASK {N}: `{file}` `{name}` ``, ``PASSES — TASK {N}: `{file}` `{name}`: {reason}`` (the behaviour already exists), ``BLOCKED — TASK {N}: `{file}` `{name}` — {reason}``, `SOURCE — TASK {N}: {value} from {file}:{line}` (where a value the test checks or fakes comes from). `steps finish --step=build-plan-tests --plan` reads the group's `TEST FIRST` files from the plan and accepts the exact `tests/fixtures/` files the group's open tasks name on `CREATE` / `UPDATE` lines, and refuses a diff touching any other tracked file, or adding a file a plan `CREATE` line names: exit 15, `source` names them, nothing committed; the orchestrator re-asks once (undo the edits), then Failure Path. |
 | Red (Step 7, per group) | orchestrator runs `bkit tests red --group`, log `build-tests-red-{GROUP}-{n}.md` | Per planned test file of the group's open tasks: `bkit:lint:file` (when declared) passes on it, then `bkit:test:file` runs it once and its JUnit report is read. Per planned test: `red` (ran and failed), `red-not-loaded` (no case carries the planned name, and the report holds no case, or only non-passing cases whose name contains the file's stem while the run's printed output names none of the file's planned tests — an import of unwritten code; counts as red), `passed-accepted` (passed, and the writer's log has a `PASSES` line for it; already landed), `updated` (passed, no `PASSES` line, and the test already existed at the group's start commit with different lines: an existing test the tests step changed; `base` = that commit; counts as proven, and verify judges its diff), `vacuous` (passed, no `PASSES` line, not an update), `missing` (absent from a loaded report, absent from a report of only file-named cases while the output names a planned test, or the file does not exist), `no-report` (no report written), `lint` (the file failed lint; not run). Writes one `build-tests-red` row (`attempt`, `enforced`, `tests` = `{task, test, testName, state, blob, block, reason?, base?}`, `blob` the file's git blob written into the object store with `hash-object -w`, `block` the sha-1 of the test's own lines (null when no line names it), `--commit=none`). Exit 0 every test red; 1 a gap; 3 `bkit:test:file` undeclared (blobs recorded, nothing ran, not enforced); 4 a script could not run. A test an earlier row of the group proved (`red`, `red-not-loaded`, `passed-accepted`, `updated`) with its own lines unchanged is not run again (`skipped`), so a handover, a retry or a task added to the group runs only what is left; a row holds the tests it ran, and readers merge the group's rows per test, later rows winning, except that a proven entry stands against a later unproven result for the same lines. Ticked tasks are skipped. Exit 1 → the orchestrator re-invokes the tests agent once with the red report (rewrite only the `vacuous` / `missing` / `no-report` / `lint` tests), runs red again, and then moves on whatever the result: the gaps reach `tests green` as `unproven`. |
 | Green (Step 8, before verify) | orchestrator runs `bkit tests green` | per planned test: a red entry of the group's rows in a proven state whose lines still match its baseline (else listed `unproven`, never a gap, its detail naming the recorded state, unapproved baseline change or missing row; a planned test of another group whose lines changed is listed `unproven` too); `passed-accepted` → `Already landed`, no gap; `updated` → `Updated tests` with the line diff of the test's own lines since `base` and whether it is additive (no line removed), no gap; the named test passes now (else `not-green`; a missing test file under an honoured `TEST EXCEPTION` is no gap). Applies honoured `TEST EXCEPTION` fields; a task whose only test field is a `TEST EXCEPTION` not honoured → `exception-refused`. Per `DELETE` line: the file still exists, or its name (a dotted config key's full path, a `§ heading` as a heading line) is still found in the tree (`git grep`, untracked files included, the plan folder skipped; in a keyed ledger only each key's current row counts) → `delete-still-referenced`; a `DELETE` + `CREATE` of the same thing is a move, not checked; a file-only `DELETE` + a `CREATE` of the same file name: the new file and paths to it are no reference; a failed grep → the gap says `references not checked`. `--group=N` audits that group's tasks only; a group that is missing or has no tasks → exit 2. Writes `build-tests-green-N-{VERIFY_ATTEMPT}.md` (`Enforced` / `Gaps` / `Unproven` header, `Test exceptions`, `Already landed`, `Updated tests` and `Unproven` sections); prints `enforced`, `plan`, `verdict`, `gaps`, `alreadyLanded`, `unproven`, `updated`, `takenOver` and `log`. A persisted `changedTests` record is never approved; only an honoured `TEST EXCEPTION` field allows a changed test. |
 | Judgement (Step 8) | `@bkit-build-plan-verify` | `not-green` → `Fixable: true`; `Already landed` and `Unproven` sections → noted, no gap; `Updated tests` → the entry's line diff since `base` read (additive = no line removed; the added lines are still read for one that disables an earlier expectation): it only adds expectations → no gap, else `test-loosened` → `Fixable: true` and the test named on the header's `Loosened` line, or `Fixable: false` when an earlier verify of the group already logged it for that test; `delete-still-referenced` → each hit read: a different thing with the same name → no gap, else `Fixable: true`; `no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused` → `Fixable: false`. Each gap logged `— Fixable: true` or `— Fixable: false`; header `Fixable: true` when any gap is. |
diff --git a/.claude/agents/bkit-build-plan-tests.md b/.claude/agents/bkit-build-plan-tests.md
index 20585760f..8f7efd7f2 100644
--- a/.claude/agents/bkit-build-plan-tests.md
+++ b/.claude/agents/bkit-build-plan-tests.md
@@ -29,7 +29,7 @@ autoCompactWindow: 400000
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Read / Update / Create:** Use any appended Read / Update / Create as exact I/O paths.
-- **Mandate:** Write the tests that the brief's `TEST FIRST` fields name, at the file and under the test name each entry gives, and only those. Write no source code: no implementation, no stub of the code a test calls, and no file that a task's `CREATE` field names. A test that imports a module not on disk yet is the normal shape of your work; the code step writes that module after you, and the engine proves each test red before it starts. You may add a test helper, fixture or factory that no `CREATE` field names. Leave every other earlier task's planned test as it is: the finish refuses a change to one that no `TEST FIRST` line of your group names. NEVER edit the plan file. Do not just analyse.
+- **Mandate:** Write the tests that the brief's `TEST FIRST` fields name, at the file and under the test name each entry gives, and only those. Write no source code: no implementation, no stub of the code a test calls, and no file that a task's `CREATE` field names. A test importing a module not on disk yet is normal: the code step writes it later. You may add a test helper, fixture or factory that no `CREATE` field names, and you may write the exact `tests/fixtures/` files that a `CREATE` or `UPDATE` field of an open task of your group names. Leave every other earlier task's planned test as it is: the finish refuses a change to one that no `TEST FIRST` line of your group names. NEVER edit the plan file. Do not just analyse.
 - **No commits:** Do not run `git commit` / `git add`, and NEVER run `git push`. The caller runs them.
 - **Blockers:** Append one `BLOCKED` log line per test you cannot write. The log is the record. NEVER append to `docs/deferrals.jsonl`, because an unwritten planned test is unfinished in-scope work, not a deferral.
 - **Output header:** Every line above `<!-- verdict:end -->` MUST stay machine-parseable.
@@ -74,11 +74,11 @@ autoCompactWindow: 400000
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
+   - Its task blocks' `TEST FIRST` entries are the work, in order.
    - Its `Derived Test Matrix rows` say what each test asserts.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
    - **If** the log already holds `WROTE` or `PASSES` for a test → skip that test.
-5. **If** a red report is supplied → it names the tests whose red the engine could not prove, each with the state it found (`vacuous`, `missing`, `no-report`, `lint`). Rewrite only those tests, as the state says: a `vacuous` test passed with nothing to test, so make it reach the planned behaviour; a `missing` or `no-report` test is not at the file and name the entry gives; a `lint` test fails `bkit:lint:file`.
+5. **If** a red report is supplied → it names the tests whose red the engine could not prove, each with the state it found (`vacuous`, `missing`, `no-report`, `lint`). Rewrite only those tests: a `vacuous` test passed with nothing to test, so make it reach the planned behaviour; a `missing` or `no-report` test is not at the file and name the entry gives; a `lint` test fails `bkit:lint:file`.
    - **If** the caller asks you to restore tests instead of supplying a brief (verify logged each one `test-loosened`) → for each test named:
      - Read its `Updated tests` or `Changed by a code step` entry in the supplied green report. The entry's diff shows the test's own lines at its baseline against the lines now.
      - **If** the entry is an `Updated tests` one → put back every expectation the update removed or loosened, as it stood at `base` (`git show {base}:{file}`).
diff --git a/.claude/agents/bkit-build-plan-verify.md b/.claude/agents/bkit-build-plan-verify.md
index 9e63612c2..597608c84 100644
--- a/.claude/agents/bkit-build-plan-verify.md
+++ b/.claude/agents/bkit-build-plan-verify.md
@@ -65,7 +65,6 @@ autoCompactWindow: 400000
    - For each gap, append the entry at EOF with Bash `echo {log entry} >> {output}`.
      - **If** the entry spans several lines → append it with a heredoc instead.
    - Each `{log entry}` is the gap's report `logLine`, replacing `Fixable: null` with your decided `Fixable: true` or `Fixable: false`.
-   - Each entry ends `— Fixable: true` or `— Fixable: false`.
    - `Fixable: false` applies only when closing the gap needs a choice nobody has made. A planned test made wrong by a fix is `Fixable: true` through a takeover task. A gap that a recorded owner decision settles is `Fixable: true` under that decision, and the gap names the decision key.
    - **If** any gap is `Fixable: false` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. Determine `Mode` from input Context (`Group` or `Holistic`).
@@ -75,7 +74,7 @@ autoCompactWindow: 400000
    - **If** a brief has `Deviations` → judge the named tasks as those instructions direct.
    - Check that every task field and gate maps to real changes in the codebase.
    - Find missing components, skipped steps and unimplemented edge cases.
-   - A failing test the group gate (`bkit:gate:static-unit`) runs is not a gap unless a task's `DONE WHEN` or `TEST FIRST` names it, because the workflow routes that gate. The holistic gate and the final run cover it after the last group.
+   - A failing test the group gate (`bkit:gate:static-unit`) runs is not a gap unless a task's `DONE WHEN` or `TEST FIRST` names it; the holistic gate covers it.
 7. **If** `Mode` = `Holistic`:
    - Run the same task and gate check across every group of the plan.
    - Check the integration between groups:
@@ -105,6 +104,7 @@ autoCompactWindow: 400000
    - `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
    - A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
    - **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note.
+   - An adversarial-only spelling that needs deliberate guard bypass goes to `Notes`, not a gap, unless `DONE WHEN` or `TEST FIRST` explicitly names it; an explicitly named requirement left unmet is a gap.
    - Check `bkit-text-ceiling.json` changes:
      - A `reason` change is the owner's raise: no gap. Name it in `Notes`.
      - A lowered ceiling is no gap.
diff --git a/.codex/agents/bkit-build-plan-tests.toml b/.codex/agents/bkit-build-plan-tests.toml
index fa03fbe6b..c262e2e15 100644
--- a/.codex/agents/bkit-build-plan-tests.toml
+++ b/.codex/agents/bkit-build-plan-tests.toml
@@ -16,7 +16,7 @@ developer_instructions = """
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Read / Update / Create:** Use any appended Read / Update / Create as exact I/O paths.
-- **Mandate:** Write the tests that the brief's `TEST FIRST` fields name, at the file and under the test name each entry gives, and only those. Write no source code: no implementation, no stub of the code a test calls, and no file that a task's `CREATE` field names. A test that imports a module not on disk yet is the normal shape of your work; the code step writes that module after you, and the engine proves each test red before it starts. You may add a test helper, fixture or factory that no `CREATE` field names. Leave every other earlier task's planned test as it is: the finish refuses a change to one that no `TEST FIRST` line of your group names. NEVER edit the plan file. Do not just analyse.
+- **Mandate:** Write the tests that the brief's `TEST FIRST` fields name, at the file and under the test name each entry gives, and only those. Write no source code: no implementation, no stub of the code a test calls, and no file that a task's `CREATE` field names. A test importing a module not on disk yet is normal: the code step writes it later. You may add a test helper, fixture or factory that no `CREATE` field names, and you may write the exact `tests/fixtures/` files that a `CREATE` or `UPDATE` field of an open task of your group names. Leave every other earlier task's planned test as it is: the finish refuses a change to one that no `TEST FIRST` line of your group names. NEVER edit the plan file. Do not just analyse.
 - **No commits:** Do not run `git commit` / `git add`, and NEVER run `git push`. The caller runs them.
 - **Blockers:** Append one `BLOCKED` log line per test you cannot write. The log is the record. NEVER append to `docs/deferrals.jsonl`, because an unwritten planned test is unfinished in-scope work, not a deferral.
 - **Output header:** Every line above `<!-- verdict:end -->` MUST stay machine-parseable.
@@ -61,11 +61,11 @@ developer_instructions = """
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
+   - Its task blocks' `TEST FIRST` entries are the work, in order.
    - Its `Derived Test Matrix rows` say what each test asserts.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
    - **If** the log already holds `WROTE` or `PASSES` for a test → skip that test.
-5. **If** a red report is supplied → it names the tests whose red the engine could not prove, each with the state it found (`vacuous`, `missing`, `no-report`, `lint`). Rewrite only those tests, as the state says: a `vacuous` test passed with nothing to test, so make it reach the planned behaviour; a `missing` or `no-report` test is not at the file and name the entry gives; a `lint` test fails `bkit:lint:file`.
+5. **If** a red report is supplied → it names the tests whose red the engine could not prove, each with the state it found (`vacuous`, `missing`, `no-report`, `lint`). Rewrite only those tests: a `vacuous` test passed with nothing to test, so make it reach the planned behaviour; a `missing` or `no-report` test is not at the file and name the entry gives; a `lint` test fails `bkit:lint:file`.
    - **If** the caller asks you to restore tests instead of supplying a brief (verify logged each one `test-loosened`) → for each test named:
      - Read its `Updated tests` or `Changed by a code step` entry in the supplied green report. The entry's diff shows the test's own lines at its baseline against the lines now.
      - **If** the entry is an `Updated tests` one → put back every expectation the update removed or loosened, as it stood at `base` (`git show {base}:{file}`).
diff --git a/.codex/agents/bkit-build-plan-verify.toml b/.codex/agents/bkit-build-plan-verify.toml
index 1cd6ec21b..988dc9c07 100644
--- a/.codex/agents/bkit-build-plan-verify.toml
+++ b/.codex/agents/bkit-build-plan-verify.toml
@@ -52,7 +52,6 @@ developer_instructions = """
    - For each gap, append the entry at EOF with Bash `echo {log entry} >> {output}`.
      - **If** the entry spans several lines → append it with a heredoc instead.
    - Each `{log entry}` is the gap's report `logLine`, replacing `Fixable: null` with your decided `Fixable: true` or `Fixable: false`.
-   - Each entry ends `— Fixable: true` or `— Fixable: false`.
    - `Fixable: false` applies only when closing the gap needs a choice nobody has made. A planned test made wrong by a fix is `Fixable: true` through a takeover task. A gap that a recorded owner decision settles is `Fixable: true` under that decision, and the gap names the decision key.
    - **If** any gap is `Fixable: false` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. Determine `Mode` from input Context (`Group` or `Holistic`).
@@ -62,7 +61,7 @@ developer_instructions = """
    - **If** a brief has `Deviations` → judge the named tasks as those instructions direct.
    - Check that every task field and gate maps to real changes in the codebase.
    - Find missing components, skipped steps and unimplemented edge cases.
-   - A failing test the group gate (`bkit:gate:static-unit`) runs is not a gap unless a task's `DONE WHEN` or `TEST FIRST` names it, because the workflow routes that gate. The holistic gate and the final run cover it after the last group.
+   - A failing test the group gate (`bkit:gate:static-unit`) runs is not a gap unless a task's `DONE WHEN` or `TEST FIRST` names it; the holistic gate covers it.
 7. **If** `Mode` = `Holistic`:
    - Run the same task and gate check across every group of the plan.
    - Check the integration between groups:
@@ -92,6 +91,7 @@ developer_instructions = """
    - `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
    - A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
    - **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note.
+   - An adversarial-only spelling that needs deliberate guard bypass goes to `Notes`, not a gap, unless `DONE WHEN` or `TEST FIRST` explicitly names it; an explicitly named requirement left unmet is a gap.
    - Check `bkit-text-ceiling.json` changes:
      - A `reason` change is the owner's raise: no gap. Name it in `Notes`.
      - A lowered ceiling is no gap.
diff --git a/.cursor/agents/bkit-build-plan-tests.md b/.cursor/agents/bkit-build-plan-tests.md
index 4ead507fc..a2f7e9afc 100644
--- a/.cursor/agents/bkit-build-plan-tests.md
+++ b/.cursor/agents/bkit-build-plan-tests.md
@@ -26,7 +26,7 @@ tools:
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Read / Update / Create:** Use any appended Read / Update / Create as exact I/O paths.
-- **Mandate:** Write the tests that the brief's `TEST FIRST` fields name, at the file and under the test name each entry gives, and only those. Write no source code: no implementation, no stub of the code a test calls, and no file that a task's `CREATE` field names. A test that imports a module not on disk yet is the normal shape of your work; the code step writes that module after you, and the engine proves each test red before it starts. You may add a test helper, fixture or factory that no `CREATE` field names. Leave every other earlier task's planned test as it is: the finish refuses a change to one that no `TEST FIRST` line of your group names. NEVER edit the plan file. Do not just analyse.
+- **Mandate:** Write the tests that the brief's `TEST FIRST` fields name, at the file and under the test name each entry gives, and only those. Write no source code: no implementation, no stub of the code a test calls, and no file that a task's `CREATE` field names. A test importing a module not on disk yet is normal: the code step writes it later. You may add a test helper, fixture or factory that no `CREATE` field names, and you may write the exact `tests/fixtures/` files that a `CREATE` or `UPDATE` field of an open task of your group names. Leave every other earlier task's planned test as it is: the finish refuses a change to one that no `TEST FIRST` line of your group names. NEVER edit the plan file. Do not just analyse.
 - **No commits:** Do not run `git commit` / `git add`, and NEVER run `git push`. The caller runs them.
 - **Blockers:** Append one `BLOCKED` log line per test you cannot write. The log is the record. NEVER append to `docs/deferrals.jsonl`, because an unwritten planned test is unfinished in-scope work, not a deferral.
 - **Output header:** Every line above `<!-- verdict:end -->` MUST stay machine-parseable.
@@ -71,11 +71,11 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
+   - Its task blocks' `TEST FIRST` entries are the work, in order.
    - Its `Derived Test Matrix rows` say what each test asserts.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
    - **If** the log already holds `WROTE` or `PASSES` for a test → skip that test.
-5. **If** a red report is supplied → it names the tests whose red the engine could not prove, each with the state it found (`vacuous`, `missing`, `no-report`, `lint`). Rewrite only those tests, as the state says: a `vacuous` test passed with nothing to test, so make it reach the planned behaviour; a `missing` or `no-report` test is not at the file and name the entry gives; a `lint` test fails `bkit:lint:file`.
+5. **If** a red report is supplied → it names the tests whose red the engine could not prove, each with the state it found (`vacuous`, `missing`, `no-report`, `lint`). Rewrite only those tests: a `vacuous` test passed with nothing to test, so make it reach the planned behaviour; a `missing` or `no-report` test is not at the file and name the entry gives; a `lint` test fails `bkit:lint:file`.
    - **If** the caller asks you to restore tests instead of supplying a brief (verify logged each one `test-loosened`) → for each test named:
      - Read its `Updated tests` or `Changed by a code step` entry in the supplied green report. The entry's diff shows the test's own lines at its baseline against the lines now.
      - **If** the entry is an `Updated tests` one → put back every expectation the update removed or loosened, as it stood at `base` (`git show {base}:{file}`).
diff --git a/.cursor/agents/bkit-build-plan-verify.md b/.cursor/agents/bkit-build-plan-verify.md
index dc89acb94..333c75e86 100644
--- a/.cursor/agents/bkit-build-plan-verify.md
+++ b/.cursor/agents/bkit-build-plan-verify.md
@@ -62,7 +62,6 @@ tools:
    - For each gap, append the entry at EOF with Bash `echo {log entry} >> {output}`.
      - **If** the entry spans several lines → append it with a heredoc instead.
    - Each `{log entry}` is the gap's report `logLine`, replacing `Fixable: null` with your decided `Fixable: true` or `Fixable: false`.
-   - Each entry ends `— Fixable: true` or `— Fixable: false`.
    - `Fixable: false` applies only when closing the gap needs a choice nobody has made. A planned test made wrong by a fix is `Fixable: true` through a takeover task. A gap that a recorded owner decision settles is `Fixable: true` under that decision, and the gap names the decision key.
    - **If** any gap is `Fixable: false` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. Determine `Mode` from input Context (`Group` or `Holistic`).
@@ -72,7 +71,7 @@ tools:
    - **If** a brief has `Deviations` → judge the named tasks as those instructions direct.
    - Check that every task field and gate maps to real changes in the codebase.
    - Find missing components, skipped steps and unimplemented edge cases.
-   - A failing test the group gate (`bkit:gate:static-unit`) runs is not a gap unless a task's `DONE WHEN` or `TEST FIRST` names it, because the workflow routes that gate. The holistic gate and the final run cover it after the last group.
+   - A failing test the group gate (`bkit:gate:static-unit`) runs is not a gap unless a task's `DONE WHEN` or `TEST FIRST` names it; the holistic gate covers it.
 7. **If** `Mode` = `Holistic`:
    - Run the same task and gate check across every group of the plan.
    - Check the integration between groups:
@@ -102,6 +101,7 @@ tools:
    - `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
    - A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
    - **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note.
+   - An adversarial-only spelling that needs deliberate guard bypass goes to `Notes`, not a gap, unless `DONE WHEN` or `TEST FIRST` explicitly names it; an explicitly named requirement left unmet is a gap.
    - Check `bkit-text-ceiling.json` changes:
      - A `reason` change is the owner's raise: no gap. Name it in `Notes`.
      - A lowered ceiling is no gap.
diff --git a/.opencode/agents/bkit-build-plan-tests.md b/.opencode/agents/bkit-build-plan-tests.md
index dda624122..f9d9e13bc 100644
--- a/.opencode/agents/bkit-build-plan-tests.md
+++ b/.opencode/agents/bkit-build-plan-tests.md
@@ -27,7 +27,7 @@ tools:
 **Contract:** The terms between this agent and whoever runs it.
 
 - **Read / Update / Create:** Use any appended Read / Update / Create as exact I/O paths.
-- **Mandate:** Write the tests that the brief's `TEST FIRST` fields name, at the file and under the test name each entry gives, and only those. Write no source code: no implementation, no stub of the code a test calls, and no file that a task's `CREATE` field names. A test that imports a module not on disk yet is the normal shape of your work; the code step writes that module after you, and the engine proves each test red before it starts. You may add a test helper, fixture or factory that no `CREATE` field names. Leave every other earlier task's planned test as it is: the finish refuses a change to one that no `TEST FIRST` line of your group names. NEVER edit the plan file. Do not just analyse.
+- **Mandate:** Write the tests that the brief's `TEST FIRST` fields name, at the file and under the test name each entry gives, and only those. Write no source code: no implementation, no stub of the code a test calls, and no file that a task's `CREATE` field names. A test importing a module not on disk yet is normal: the code step writes it later. You may add a test helper, fixture or factory that no `CREATE` field names, and you may write the exact `tests/fixtures/` files that a `CREATE` or `UPDATE` field of an open task of your group names. Leave every other earlier task's planned test as it is: the finish refuses a change to one that no `TEST FIRST` line of your group names. NEVER edit the plan file. Do not just analyse.
 - **No commits:** Do not run `git commit` / `git add`, and NEVER run `git push`. The caller runs them.
 - **Blockers:** Append one `BLOCKED` log line per test you cannot write. The log is the record. NEVER append to `docs/deferrals.jsonl`, because an unwritten planned test is unfinished in-scope work, not a deferral.
 - **Output header:** Every line above `<!-- verdict:end -->` MUST stay machine-parseable.
@@ -72,11 +72,11 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
-   - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
+   - Its task blocks' `TEST FIRST` entries are the work, in order.
    - Its `Derived Test Matrix rows` say what each test asserts.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
    - **If** the log already holds `WROTE` or `PASSES` for a test → skip that test.
-5. **If** a red report is supplied → it names the tests whose red the engine could not prove, each with the state it found (`vacuous`, `missing`, `no-report`, `lint`). Rewrite only those tests, as the state says: a `vacuous` test passed with nothing to test, so make it reach the planned behaviour; a `missing` or `no-report` test is not at the file and name the entry gives; a `lint` test fails `bkit:lint:file`.
+5. **If** a red report is supplied → it names the tests whose red the engine could not prove, each with the state it found (`vacuous`, `missing`, `no-report`, `lint`). Rewrite only those tests: a `vacuous` test passed with nothing to test, so make it reach the planned behaviour; a `missing` or `no-report` test is not at the file and name the entry gives; a `lint` test fails `bkit:lint:file`.
    - **If** the caller asks you to restore tests instead of supplying a brief (verify logged each one `test-loosened`) → for each test named:
      - Read its `Updated tests` or `Changed by a code step` entry in the supplied green report. The entry's diff shows the test's own lines at its baseline against the lines now.
      - **If** the entry is an `Updated tests` one → put back every expectation the update removed or loosened, as it stood at `base` (`git show {base}:{file}`).
diff --git a/.opencode/agents/bkit-build-plan-verify.md b/.opencode/agents/bkit-build-plan-verify.md
index b30b0ae54..dd278073a 100644
--- a/.opencode/agents/bkit-build-plan-verify.md
+++ b/.opencode/agents/bkit-build-plan-verify.md
@@ -63,7 +63,6 @@ tools:
    - For each gap, append the entry at EOF with Bash `echo {log entry} >> {output}`.
      - **If** the entry spans several lines → append it with a heredoc instead.
    - Each `{log entry}` is the gap's report `logLine`, replacing `Fixable: null` with your decided `Fixable: true` or `Fixable: false`.
-   - Each entry ends `— Fixable: true` or `— Fixable: false`.
    - `Fixable: false` applies only when closing the gap needs a choice nobody has made. A planned test made wrong by a fix is `Fixable: true` through a takeover task. A gap that a recorded owner decision settles is `Fixable: true` under that decision, and the gap names the decision key.
    - **If** any gap is `Fixable: false` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. Determine `Mode` from input Context (`Group` or `Holistic`).
@@ -73,7 +72,7 @@ tools:
    - **If** a brief has `Deviations` → judge the named tasks as those instructions direct.
    - Check that every task field and gate maps to real changes in the codebase.
    - Find missing components, skipped steps and unimplemented edge cases.
-   - A failing test the group gate (`bkit:gate:static-unit`) runs is not a gap unless a task's `DONE WHEN` or `TEST FIRST` names it, because the workflow routes that gate. The holistic gate and the final run cover it after the last group.
+   - A failing test the group gate (`bkit:gate:static-unit`) runs is not a gap unless a task's `DONE WHEN` or `TEST FIRST` names it; the holistic gate covers it.
 7. **If** `Mode` = `Holistic`:
    - Run the same task and gate check across every group of the plan.
    - Check the integration between groups:
@@ -103,6 +102,7 @@ tools:
    - `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
    - A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
    - **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note.
+   - An adversarial-only spelling that needs deliberate guard bypass goes to `Notes`, not a gap, unless `DONE WHEN` or `TEST FIRST` explicitly names it; an explicitly named requirement left unmet is a gap.
    - Check `bkit-text-ceiling.json` changes:
      - A `reason` change is the owner's raise: no gap. Name it in `Notes`.
      - A lowered ceiling is no gap.
diff --git a/DETAILS.md b/DETAILS.md
index 07095cf77..a1766d90d 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>370 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2772 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2776 symbols · 65 files"]
     n_bkit_core_engine_install["install<br/>579 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/dist/commands/workflow/context.js b/dist/commands/workflow/context.js
index 307058107..fb3c3a855 100644
--- a/dist/commands/workflow/context.js
+++ b/dist/commands/workflow/context.js
@@ -38,7 +38,7 @@ import { checkedTable } from "../../shared/text.js";
 import { defaultRange } from "./feature-base.js";
 export { defaultRange, featureBase } from "./feature-base.js";
 import { buildComment } from "./issues.js";
-import { codeSpan, derivedTestMatrix, parsePlanBlocks, rawSpans, reuseInventory, } from "./plan-blocks.js";
+import { codeSpan, derivedTestMatrix, documentationUpdates, parsePlanBlocks, rawSpans, reuseInventory, } from "./plan-blocks.js";
 import { COMMENT_FILE_OUTPUT, commentFileOf } from "./tracker.js";
 import { EXIT_NO_STATUS, FILE_FLAG, positiveInt, readRuns, str } from "./status.js";
 import { EXIT_COMMIT, writeStepRow } from "./steps.js";
@@ -1097,8 +1097,10 @@ export function briefText(o) {
             work.push("");
         }
     }
-    else
+    else {
+        work.push(...documentationRows(o.plan, open));
         work.push(...planEntries(lines, open, work, o.planFile));
+    }
     out.push(...work);
     if (o.note !== undefined)
         out.push("## Deviations", "", o.note.trim(), "");
@@ -1118,6 +1120,32 @@ function matrixRows(plan, open) {
         ? []
         : ["### Derived Test Matrix rows", "", ...matrix.head, ...rows.map((r) => r.line), ""];
 }
+/**
+ * The Documentation Updates rows that name an open task (`Task 3`, `Tasks 3, 5`, `Tasks 1–6`),
+ * or, for rows naming no task, whose cells name a file an open task lists, under the table's
+ * header. No table or no match → none.
+ */
+function documentationRows(plan, open) {
+    const table = documentationUpdates(plan);
+    if (table === null)
+        return [];
+    const numbers = new Set(open.map((t) => t.task));
+    const files = new Set(open.flatMap((t) => [...t.create, ...t.read, ...t.update, ...t.delete].map((r) => path.posix.normalize(r.file))));
+    const names = (line) => [...line.matchAll(/\bTasks?\s+(\d+(?:\s*(?:,|and|&|[–-])\s*\d+)*)/gi)].flatMap((m) => [...m[1].matchAll(/(\d+)(?:\s*[–-]\s*(\d+))?/g)].flatMap((n) => {
+        const from = Number(n[1]);
+        const to = n[2] === undefined ? from : Number(n[2]);
+        return Array.from({ length: Math.max(0, Math.min(to - from, 99)) + 1 }, (_, i) => from + i);
+    }));
+    const rows = table.rows.filter((r) => {
+        const named = names(r.line);
+        if (named.length > 0)
+            return named.some((n) => numbers.has(n));
+        return r.cells.some((c) => rawSpans(c).some((f) => files.has(path.posix.normalize(f))));
+    });
+    return rows.length === 0
+        ? []
+        : ["### Documentation Updates", "", ...table.head, ...rows.map((r) => r.line), ""];
+}
 /**
  * The Reuse Inventory rows, then the Architecture entries, for the files on the open
  * tasks' CREATE / UPDATE / DELETE lines, each in plan order while the work section stays
diff --git a/dist/commands/workflow/plan-blocks.js b/dist/commands/workflow/plan-blocks.js
index e243638a2..d1ade38da 100644
--- a/dist/commands/workflow/plan-blocks.js
+++ b/dist/commands/workflow/plan-blocks.js
@@ -132,6 +132,17 @@ export function supersessionInventory(text) {
     }
     return rows;
 }
+/** The plan's `Documentation Updates` header lines and rows over `tableCells`; null when the plan has no such table. */
+export function documentationUpdates(text) {
+    const lines = text.split(/\r?\n/);
+    const table = firstTable(lines, /^#{2,4} .*Documentation Updates/i);
+    if (table === null)
+        return null;
+    const rows = [];
+    for (let i = table.head + 2; i < lines.length && /^\s*\|/.test(lines[i]); i++)
+        rows.push({ line: lines[i], cells: tableCells(lines[i]) });
+    return { head: lines.slice(table.head, table.head + 2), rows };
+}
 /** The plan's `Out of Scope` rows over `tableCells`; null when the plan has no such table. */
 export function outOfScope(text) {
     const lines = text.split(/\r?\n/);
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index 043f0228c..bb90cab27 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -924,7 +924,8 @@ export function doneDescription(file) {
 const DOCS_ONLY = /^docs\/plans\/|^docs\/(deferrals|decisions|failures)\.jsonl$|^\.bkit\/(friction|stats)\.jsonl$/;
 /**
  * Staged paths the tests step's commit may not carry: a modified or deleted file that is
- * not a TEST FIRST file of the group's open tasks, one of `allowed` (the step's artifacts
+ * not a TEST FIRST file of the group's open tasks, a `tests/fixtures/` file on a CREATE or
+ * UPDATE line of those tasks, one of `allowed` (the step's artifacts
  * and the run's logs folder, as given) or a docs ledger; or an added file a CREATE line of
  * the plan names. Stages everything first, as the commit would.
  */
@@ -940,9 +941,13 @@ function sourceTouched(cwd, o) {
             for (const t of s.tests)
                 tests.add(t.test);
     const created = new Set(parsed.tasks.flatMap((t) => t.create.map((c) => c.file)));
+    const fixtures = new Set(parsed.tasks
+        .filter((t) => t.group === o.group && !t.done)
+        .flatMap((t) => [...t.create, ...t.update].map((r) => path.posix.normalize(r.file)))
+        .filter((f) => f.startsWith("tests/fixtures/")));
     const allowed = o.allowed.map(rel);
     const under = (p) => allowed.some((a) => p === a || p.startsWith(`${a}/`));
-    const own = (p) => tests.has(p) || under(p) || DOCS_ONLY.test(p);
+    const own = (p) => tests.has(p) || fixtures.has(p) || under(p) || DOCS_ONLY.test(p);
     addAllButCopied(cwd);
     const out = runGit(cwd, ["diff", "--cached", "--name-status", "-z"]).stdout.split("\0");
     const source = [];
@@ -959,7 +964,7 @@ function sourceTouched(cwd, o) {
             if (!own(p))
                 source.push(p);
         for (const p of added)
-            if (created.has(p) && !tests.has(p))
+            if (created.has(p) && !tests.has(p) && !fixtures.has(p))
                 source.push(p);
     }
     return [...new Set(source)].sort();
diff --git a/docs/capabilities.md b/docs/capabilities.md
index d0f24b9fe..b62d74172 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>370 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2772 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2776 symbols · 65 files"]
     n_bkit_core_engine_install["install<br/>579 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -284,7 +284,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_challenge["challenge<br/>31 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_compaction_advice["compaction-advice<br/>14 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_context["context<br/>102 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_context["context<br/>104 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_counters["counters<br/>53 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_decisions["decisions<br/>47 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
@@ -295,7 +295,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_ledgers["ledgers<br/>148 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_locks["locks<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>83 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>53 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>55 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plans["plans<br/>29 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>12 symbols · 1 files"]
@@ -402,6 +402,7 @@ flowchart LR
   n_bkit_core_engine_checks_before_index -->|23| n_bkit_core_engine_checks_before_repo
   n_bkit_core_engine_install_modules_opencode -->|23| n_bkit_core_engine_install_write
   n_bkit_core_engine_checks_before_repo -->|22| n_bkit_core_engine_shared_settings
+  n_bkit_core_engine_commands_workflow_context -->|22| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_junit -->|22| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_locks -->|22| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|22| n_bkit_core_engine_ledgers_telemetry
@@ -418,7 +419,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|19| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_analysis -->|19| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_lib -->|19| n_bkit_core_engine_ledgers_journal
-  n_bkit_core_engine_commands_workflow_context -->|19| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_run_facts -->|19| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|19| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_steps -->|19| n_bkit_core_engine_commands_workflow_tests
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index c9bb47a23..f5e50b82b 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -4,7 +4,7 @@
     "reason": "add Manager Rules and move the worker rules (1304)"
   },
   "prompts": {
-    "ceiling": 86042,
+    "ceiling": 86039,
     "reason": "#1238 plan and design reviews on shared findings engine"
   },
   "workflows": {
