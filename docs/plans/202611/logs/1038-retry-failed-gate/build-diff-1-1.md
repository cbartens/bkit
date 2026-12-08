diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index c7faf667b..1844461a0 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -57,9 +57,9 @@ description: "Build Feature — Autonomous implementation"
     - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`), then sub-step 2, then sub-step 5.
     - **Else** → Step `number`.
-  - **Open decision:** `openDecision` is a decision file whose pause reads `OPEN`, or a `DECIDED` / `ASSUMED` one that no `build-decision` row names (the run stopped after **Decision Pause** step 6 wrote the answers). An uncounted pause other than `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` is skipped as unwritten: Step `number` follows. Resume from it:
+  - **Open decision:** `openDecision` names an `OPEN` pause, or a `DECIDED` / `ASSUMED` pause without a `build-decision` row. An uncounted pause other than `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` is unwritten: follow Step `number`. Otherwise:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `testAttempt` as `TEST_ATTEMPT` and `sourceChanged` as `SOURCE_CHANGED` (null stays unset).
-    2. Set `PAUSE_POINT` = `build.{from}`.
+    2. Set `PAUSE_POINT` = `build.{from}`; hold `rerunFrom` as `RERUN_FROM`.
     3. **If** `from` = `challenge` → restore the round's tasks:
        - Run Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`).
        - Run Step 11 sub-steps 2 and 5: the merge writes nothing, printing the round's open tasks.
@@ -188,12 +188,14 @@ description: "Build Feature — Autonomous implementation"
    - **If** `PAUSE_QUESTION` = `CHANGED_TESTS` → write one item per entry of `CHANGED_TESTS`, titled with its task number and test name. Each item is a planned test a code step had to change, with the step's reason and the entry's `diff` (the test's own-line diff since its baseline, shown in a diff fence). Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept the change?`
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
-   For every pause the engine records its counts as a `decision-counts` row in `{STATUS}` and prints the lines to show. `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
+   Record each pause's counts in `{STATUS}` and its display lines. `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
    ```
 
+   Hold `rerunFrom` as `RERUN_FROM` (null unless only a red gate remains).
+
    ```bash
    "{BKIT}" decisions check --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
    ```
@@ -215,7 +217,7 @@ description: "Build Feature — Autonomous implementation"
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
-   - One message = the `show` lines `decisions counts` printed, word for word (loop pauses only), then each question with no answer yet, each with its option lines, its `Recommended:` line and its `Default if unanswered:` line, then the reply line (below); plain text, not through a host question tool.
+   - Show one plain-text message, word for word: `decisions counts`'s `show` lines (loop pauses), each unanswered question with its option, `Recommended:` and `Default if unanswered:` lines, then the reply line below; plain text, not through a host question tool.
    - Offer only the file's options for each question; NEVER add one.
    - Look up facts in the repo, docs and tools, and never ask the owner for them.
    - Decide nothing on the owner's behalf. Reply with a letter per question, or "yes" to take every recommendation. "yes" never answers a `Recommended: none — {why}` question. Show the `Or say "one by one" and I'll ask them one at a time.` line only when the message asks 3 or more questions. **If** the owner replies "one by one" → ask each unanswered question in its own message, per § Human questions. Narrate `Decision pause {DECISION}: {count} question(s)` → record the wait → end turn → wait for answers:
@@ -354,6 +356,7 @@ description: "Build Feature — Autonomous implementation"
 
 7. Route — first match wins:
    - **If** `DECISION_ROUTE` = `fix` → Step 7.
+   - **If** `DECISION_ROUTE` = `retry` **and** `RERUN_FROM` = `verify` or `holistic` → run § Pending takeovers, then use `RERUN_FROM` as `rerunFrom` in **Gate rerun** step 5.
    - **If** `DECISION_ROUTE` = `retry` **and** `From: verify` → Step 9.
    - **If** `DECISION_ROUTE` = `retry` **and** `From: holistic` → Step 10 sub-step 9.
    - **If** `DECISION_ROUTE` = `retry` → Step 13.
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index fa528e2f5..5bf492f97 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -57,9 +57,9 @@ description: "Build Feature — Autonomous implementation"
     - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`), then sub-step 2, then sub-step 5.
     - **Else** → Step `number`.
-  - **Open decision:** `openDecision` is a decision file whose pause reads `OPEN`, or a `DECIDED` / `ASSUMED` one that no `build-decision` row names (the run stopped after **Decision Pause** step 6 wrote the answers). An uncounted pause other than `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` is skipped as unwritten: Step `number` follows. Resume from it:
+  - **Open decision:** `openDecision` names an `OPEN` pause, or a `DECIDED` / `ASSUMED` pause without a `build-decision` row. An uncounted pause other than `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` is unwritten: follow Step `number`. Otherwise:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `testAttempt` as `TEST_ATTEMPT` and `sourceChanged` as `SOURCE_CHANGED` (null stays unset).
-    2. Set `PAUSE_POINT` = `build.{from}`.
+    2. Set `PAUSE_POINT` = `build.{from}`; hold `rerunFrom` as `RERUN_FROM`.
     3. **If** `from` = `challenge` → restore the round's tasks:
        - Run Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`).
        - Run Step 11 sub-steps 2 and 5: the merge writes nothing, printing the round's open tasks.
@@ -188,12 +188,14 @@ description: "Build Feature — Autonomous implementation"
    - **If** `PAUSE_QUESTION` = `CHANGED_TESTS` → write one item per entry of `CHANGED_TESTS`, titled with its task number and test name. Each item is a planned test a code step had to change, with the step's reason and the entry's `diff` (the test's own-line diff since its baseline, shown in a diff fence). Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept the change?`
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
-   For every pause the engine records its counts as a `decision-counts` row in `{STATUS}` and prints the lines to show. `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
+   Record each pause's counts in `{STATUS}` and its display lines. `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
    ```
 
+   Hold `rerunFrom` as `RERUN_FROM` (null unless only a red gate remains).
+
    ```bash
    "{BKIT}" decisions check --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
    ```
@@ -215,7 +217,7 @@ description: "Build Feature — Autonomous implementation"
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
-   - One message = the `show` lines `decisions counts` printed, word for word (loop pauses only), then each question with no answer yet, each with its option lines, its `Recommended:` line and its `Default if unanswered:` line, then the reply line (below); plain text, not through a host question tool.
+   - Show one plain-text message, word for word: `decisions counts`'s `show` lines (loop pauses), each unanswered question with its option, `Recommended:` and `Default if unanswered:` lines, then the reply line below; plain text, not through a host question tool.
    - Offer only the file's options for each question; NEVER add one.
    - Look up facts in the repo, docs and tools, and never ask the owner for them.
    - Decide nothing on the owner's behalf. Reply with a letter per question, or "yes" to take every recommendation. "yes" never answers a `Recommended: none — {why}` question. Show the `Or say "one by one" and I'll ask them one at a time.` line only when the message asks 3 or more questions. **If** the owner replies "one by one" → ask each unanswered question in its own message, per § Human questions. Narrate `Decision pause {DECISION}: {count} question(s)` → record the wait → end turn → wait for answers:
@@ -354,6 +356,7 @@ description: "Build Feature — Autonomous implementation"
 
 7. Route — first match wins:
    - **If** `DECISION_ROUTE` = `fix` → Step 7.
+   - **If** `DECISION_ROUTE` = `retry` **and** `RERUN_FROM` = `verify` or `holistic` → run § Pending takeovers, then use `RERUN_FROM` as `rerunFrom` in **Gate rerun** step 5.
    - **If** `DECISION_ROUTE` = `retry` **and** `From: verify` → Step 9.
    - **If** `DECISION_ROUTE` = `retry` **and** `From: holistic` → Step 10 sub-step 9.
    - **If** `DECISION_ROUTE` = `retry` → Step 13.
diff --git a/.bkit/cli.md b/.bkit/cli.md
index 7e2356114..7fb7dbf64 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -173,7 +173,7 @@ Build decision files: check the orchestrator's questions, write the engine's cou

<!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
 | `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question. |
-| `counts` | workflow | **`--decision`** `--source-changed` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed, Gate, with --loop the loop question Q1; with no count flag a bare row) and print the lines the owner is shown. |
+| `counts` | workflow | **`--decision`** `--source-changed` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule. |
 | `apply` | workflow | **`--file`** **`--by`** `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item, answers questions, or adds the fix task to a recorded Fix now; --by=rerun answers the loop question Try again. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 67ccbeecc..b145fdef6 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -173,7 +173,7 @@ Build decision files: check the orchestrator's questions, write the engine's cou

<!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
 | `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question. |
-| `counts` | workflow | **`--decision`** `--source-changed` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed, Gate, with --loop the loop question Q1; with no count flag a bare row) and print the lines the owner is shown. |
+| `counts` | workflow | **`--decision`** `--source-changed` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule. |
 | `apply` | workflow | **`--file`** **`--by`** `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item, answers questions, or adds the fix task to a recorded Fix now; --by=rerun answers the loop question Try again. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 96b1c8576..a07b62cc8 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1011,9 +1011,9 @@ One mechanism for every build question: verify gaps logged `Fixable: false`, a n
 - **Accept** by the owner: written ONLY after explicit human approval of that item. Agents NEVER write one on their own judgement. An `exception-refused` gap or an `UNPROVEN` item → a `**TEST EXCEPTION:**` field in the task's block, committed alone (`git commit -- {plan}`) so `tests green` honours them; each entry ends `— {reason} (owner, {YYYY-MM-DD})`, and the field replaces the task's existing one, never a second, so the plan-alone commit always changes its lines and blame points at it; other → `docs/decisions.jsonl` row (`by.step` `build-decision`, `rationale` `accepted by owner: …`). Verify and `bkit challenge merge` read the decision files' answers and drop accepted items. An accepted challenge task is also ticked `[x]` and its title ends ` — accepted by owner`, so the summary does not count it as unfinished. Group-gate failures are never items.
 - **Accept (assumed):** taken without the owner — a `decision-answer` row with `assumed: true` (`by` `headless`, with the runtime and reason). Settled for this build (verify, `acceptedLocations()`, gaps-remediate treat it as accepted), but it is not an acceptance: no `docs/decisions.jsonl` row, no `TEST EXCEPTION`. The build summary lists each one and keeps the verdict at CONCERNS; `/bkit-ship` asks the owner to confirm it (§ `/bkit-ship`, Confirm Assumed Items).
 - **Fix now:** a new task block with `DONE WHEN` + `TEST FIRST` and one `Derived Test Matrix` row per test in it, numbered above the plan's highest task. From verify: inside the paused group when it stays within `bkit.workflows.tasks.maxPerGroup` tasks and `bkit.workflows.tasks.maxTestsPerGroup` tests, else a new group straight after it, every later group renumbered. From holistic, tests or challenge: a new last group. The pause writes no test or fix code: Step 7 writes each test with `@bkit-build-plan-tests`, records its red with `tests red`, and only then writes the fix with `@bkit-build-plan-tasks`. Then `tests plan-check` (non-zero → Failure Path) → Step 7, whose brief picks the group holding the open task → Step 8 → onward. Fix now on a challenge task rewrites that task in place to the owner's direction (its `DONE WHEN`, `TEST FIRST` and `Derived Test Matrix` rows, keeping its number, title, group and meta line), and a challenge-originated fix reaches the challenge reviewers again through Steps 10-11. Each `Fix now` item then gets its task recorded with `decisions apply --fix-task`, passed alone when the answer is already recorded, so the row keeps who answered; an item whose row already has a `fixTask` reuses that task. Step 5 records it right after the task block, before `tests plan-check`, so a run stopped between the two finds it on resume. Taken without asking → a `Fix now` row with `by` `headless`.
-- **Try again** (loop questions only): one more fix round on the same problems; the items wait undecided. `From: verify` → Step 9, `From: holistic` → Step 10's fix round, `From: tests` → Step 13. The round counts against the same limit. A verify or holistic pause at its used-up limit asks the loop question too (`--loop=verify`, `--loop=holistic`), in a session only.
+- **Try again** (loop questions only): when `decisions counts` prints `gateRerun` = true for a verify or holistic pause, re-run that gate first through **Gate rerun** step 5. A gate that remains red takes the fix round. Otherwise, run one more fix round on the same problems, leaving the items undecided. `From: verify` → Step 9, `From: holistic` → Step 10's fix round, `From: tests` → Step 13. The round counts against the same limit. A verify or holistic pause at its used-up limit asks the loop question too (`--loop=verify`, `--loop=holistic`), in a session only.
 - **Allowance:** every route but Stop from a verify, holistic or tests pause runs `counters grant` for that loop (holistic counts the run's fix rounds against `build.holistic`); it writes a row only when the limit is used up and `ask` is true.
-- **Then:** `steps finish --step=build-decision --field=route={fix|retry|verify|holistic|tests|summary|continue} --comment-body` (decision posted to the tracker) → Step 7 (`fix`), the `tasks tick --decision` tick of the accepted gaps' tasks, made before the decision is recorded, then Step 11 (`continue` from a holistic pause, each task ticked in its own group) or Step 7 (`continue` from a verify pause), only when `bkit decisions skip` exits 0 on the decision file, Step 9 (`retry` after a verify or group-gate loop), Step 10's fix round (`retry` after a holistic loop) or Step 13 (`retry` after a tests loop), re-run Step 8 (`verify`), re-run Step 10 (`holistic`), Step 12 (`tests`), or Step 15 (`summary`). The row's `route` is what `bkit status resume` reads to resume after a decision: `retry` resumes at Step 9 (`build-plan-gaps-remediate`) when the paused step was `build-plan-verify` or `build-group-gate`, at Step 10's fix round (`build-plan-gaps-remediate-holistic`) when it was `build-plan-verify-holistic` or `build-plan-gaps-remediate-holistic`, at Step 13 (`build-failure-diagnose`) when it was `build-run-tests`. A challenge decision with a fix to run → `fix`; one already in the last round also sets `CHALLENGE_DONE`, so Step 11 goes on to Step 12.
+- **Then:** `steps finish --step=build-decision --field=route={fix|retry|verify|holistic|tests|summary|continue} --comment-body` (decision posted to the tracker) → Step 7 (`fix`), the `tasks tick --decision` tick of the accepted gaps' tasks, made before the decision is recorded, then Step 11 (`continue` from a holistic pause, each task ticked in its own group) or Step 7 (`continue` from a verify pause), only when `bkit decisions skip` exits 0 on the decision file. A `retry` with `rerunFrom` = `verify` or `holistic` runs Pending takeovers and follows **Gate rerun** step 5 first; a gate that remains red enters its fix round. Other retries take Step 9 (verify or group-gate loop), Step 10's fix round (holistic loop) or Step 13 (tests loop). Other routes re-run Step 8 (`verify`), re-run Step 10 (`holistic`), take Step 12 (`tests`) or Step 15 (`summary`). The row's `route` is what `bkit status resume` reads to resume after a decision: `retry` resumes at Step 9 (`build-plan-gaps-remediate`) when the paused step was `build-plan-verify` or `build-group-gate`, at Step 10's fix round (`build-plan-gaps-remediate-holistic`) when it was `build-plan-verify-holistic` or `build-plan-gaps-remediate-holistic`, at Step 13 (`build-failure-diagnose`) when it was `build-run-tests`. A challenge decision with a fix to run → `fix`; one already in the last round also sets `CHALLENGE_DONE`, so Step 11 goes on to Step 12.
 - **Fixer reads the answer:** Step 9 and Step 10's fix round (`@bkit-build-plan-gaps-remediate`) and Step 13 (`@bkit-debug-failure-diagnose`) read the newest `build-decision-{RUN}-*.md`: each runs `bkit decisions answers --file=<the decision file>` and follows its output plus the file's `Owner:` lines, so the owner's words reach the next round (an answer whose `by` is not `owner` is not the owner's). Step 7's agents read a `Fix now` direction from the task block in their brief, and Steps 8-10 run `decisions answers` the same way. No subagent learns an owner's answer from a paraphrase in its `Context` (the build's **Owner decisions** contract line). The `STANDARD → PIVOT → FINAL` ladder reads every run and is not reset by a decision: each further round moves up a rung, `FINAL` stays `FINAL`.
 - **Stop:** the owner says stop → the question message and the decision file → `build-handover.md` → `workflows handover --push` (comment posted) → lock released → STOP with the run still `IN_PROGRESS`; no `workflows fail`, no `bkit:failed`. Next `/bkit-build` resumes at the open decision file and asks. The handover writes `owner-pause` too, so the wait until the resume counts as one owner stop; the resume's own `owner-pause` joins that open stop.
 
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 96b6fc934..2bef9f7ef 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -492,6 +492,48 @@ describe("resume facts", () => {
     expect(resume).toContain("counters grant");
   });
 
+  it("the Decision Pause holds rerunFrom from decisions counts", () => {
+    const pause = section(workflow("build"), /Decision Pause/);
+    const step2 = pause.slice(pause.indexOf("\n2. "), pause.indexOf("\n3. "));
+    const counts = step2.indexOf('"{BKIT}" decisions counts');
+    const hold = step2.indexOf("`rerunFrom` as `RERUN_FROM`");
+    expect(counts).toBeGreaterThanOrEqual(0);
+    expect(hold).toBeGreaterThan(counts);
+  });
+
+  it("a Try again on a gate-only verify or holistic pause takes the Gate rerun route before the fix-round routes", () => {
+    const pause = section(workflow("build"), /Decision Pause/);
+    const routes = pause.slice(pause.indexOf("\n7. Route"), pause.indexOf("\n8. "));
+    const lines = routes.split("\n");
+    const gate = lines.findIndex((line) => /`retry`.*`RERUN_FROM`/.test(line));
+    const fix = lines.findIndex((line) => line.includes("`DECISION_ROUTE` = `fix`"));
+    const verify = lines.findIndex((line) => /`retry`.*`From: verify`/.test(line));
+    const holistic = lines.findIndex((line) => /`retry`.*`From: holistic`/.test(line));
+    expect(gate).toBeGreaterThan(fix);
+    expect(verify).toBeGreaterThan(gate);
+    expect(holistic).toBeGreaterThan(gate);
+    expect(lines[gate]).toContain("`verify`");
+    expect(lines[gate]).toContain("`holistic`");
+    expect(lines[gate]).toContain("Pending takeovers");
+    expect(lines[gate]).toMatch(/Gate rerun\*\* step 5/);
+    expect(lines[verify]).toContain("Step 9");
+    expect(lines[holistic]).toContain("Step 10 sub-step 9");
+    expect(routes).toMatch(/`DECISION_ROUTE` = `retry` → Step 13/);
+    const resume = bulletBlock(workflow("build"), "Resume");
+    expect(resume).toMatch(/`rerunFrom` = `verify` → [^\n]*Step 8 sub-step 8/);
+    expect(resume).toMatch(/`rerunFrom` = `holistic` → [^\n]*Step 10 sub-step 5/);
+  });
+
+  it("a resumed counted pause restores RERUN_FROM before owner-answer routing", () => {
+    const resume = bulletBlock(workflow("build"), "Resume");
+    const open = resume.slice(0, resume.indexOf("**Gate rerun:**"));
+    const hold = open.indexOf("`rerunFrom` as `RERUN_FROM`");
+    const answer = open.lastIndexOf("Decision Pause** step 3");
+    expect(hold).toBeGreaterThanOrEqual(0);
+    expect(answer).toBeGreaterThan(hold);
+    expect(open.slice(0, hold)).not.toMatch(/`counted` = false/);
+  });
+
   it("Resume asks every other open pause at Decision Pause step 3", () => {
     const text = workflow("build");
     const resume = bulletBlock(text, "Resume");
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 65f94df84..25d451a4d 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -1469,6 +1469,156 @@ describe("bkit decisions counts", () => {
   /** The lines `decisions counts` prints for the owner, as one string. */
   const shownOf = (json: { show?: unknown }) => JSON.stringify(json.show);
 
+  it("counts keeps the fix-round effect for a tests-loop retry", async () => {
+    const { root, logs } = checkout();
+    const out = orchestratorPause(logs, [], 2, false);
+    fs.writeFileSync(out, fs.readFileSync(out, "utf-8").replace("From: verify", "From: tests"));
+    const r = await run(
+      [
+        "decisions",
+        "counts",
+        `--decision=${out}`,
+        `--file=${statusOf(logs, [0])}`,
+        "--loop=tests",
+        "--attempt=1",
+        "--max=2",
+        `--base-check=${baseFile(root, { verdict: "none", baseRed: 0, branch: 3 })}`,
+      ],
+      root,
+    );
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({ gateRerun: true, rerunFrom: "tests" });
+    expect(r.json.show).toContain("A) Try again — one more fix round runs");
+    expect(shownOf(r.json)).not.toContain("the gate runs again first");
+  });
+
+  it("counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate", async () => {
+    for (const from of ["verify", "holistic", "tests"]) {
+      const { root, logs } = checkout();
+      const out = orchestratorPause(logs, [], 2, false);
+      fs.writeFileSync(out, fs.readFileSync(out, "utf-8").replace("From: verify", `From: ${from}`));
+      const status = statusOf(logs, [0]);
+      const r = await run(
+        [
+          "decisions",
+          "counts",
+          `--decision=${out}`,
+          `--file=${status}`,
+          `--loop=${from}`,
+          "--group=1",
+          "--attempt=1",
+          "--max=2",
+          `--base-check=${baseFile(root, { verdict: "none", baseRed: 0, branch: 3 })}`,
+        ],
+        root,
+      );
+      expect(r.code, from).toBe(0);
+      expect.soft(r.json, from).toMatchObject({ gateRerun: true, rerunFrom: from });
+      const resumed = await run(["status", "resume", "--workflow=build", `--file=${status}`], root);
+      expect(resumed.code, from).toBe(0);
+      expect(resumed.json, from).toMatchObject({ gateRerun: true, rerunFrom: from });
+    }
+  });
+
+  it("counts prints gateRerun false when an item stands beside the loop question", async () => {
+    const { root, logs } = checkout();
+    const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 2, false);
+    const status = statusOf(logs, [1]);
+    const r = await countsAt(
+      root,
+      out,
+      status,
+      `--base-check=${baseFile(root, { verdict: "none", baseRed: 0, branch: 3 })}`,
+    );
+    expect(r.code).toBe(0);
+    expect.soft(r.json).toMatchObject({ gateRerun: false, rerunFrom: null });
+    const resumed = await run(["status", "resume", "--workflow=build", `--file=${status}`], root);
+    expect(resumed.code).toBe(0);
+    expect(resumed.json).toMatchObject({ gateRerun: false, rerunFrom: null });
+
+    for (const gate of ["", "Gate: PASS\n"]) {
+      const fixture = checkout();
+      const decision = orchestratorPause(fixture.logs, [], 2, false);
+      fs.appendFileSync(decision, gate);
+      const result = await countsAt(fixture.root, decision, statusOf(fixture.logs, [0]));
+      expect(result.code, String(gate)).toBe(0);
+      expect.soft(result.json, String(gate)).toMatchObject({ gateRerun: false, rerunFrom: null });
+    }
+
+    const closed = checkout();
+    const decision = orchestratorPause(closed.logs, [], 2, false);
+    const closedStatus = statusOf(closed.logs, [0]);
+    const base = baseFile(closed.root, { verdict: "none", baseRed: 0, branch: 3 });
+    expect((await countsAt(closed.root, decision, closedStatus, `--base-check=${base}`)).code).toBe(
+      0,
+    );
+    expect(
+      (
+        await run(
+          ["decisions", "apply", "--by=owner", `--file=${decision}`, "--answer=Q1=A"],
+          closed.root,
+        )
+      ).code,
+    ).toBe(0);
+    const recounted = await countsAt(closed.root, decision, closedStatus, `--base-check=${base}`);
+    expect(recounted.code).toBe(0);
+    expect(recounted.json).toMatchObject({ gateRerun: false, rerunFrom: null });
+  });
+
+  it("counts words Try again as a gate re-run on a gate-only pause", async () => {
+    const { root, logs } = checkout();
+    const out = orchestratorPause(logs, [], 2, false);
+    const r = await countsAt(
+      root,
+      out,
+      statusOf(logs, [0]),
+      `--base-check=${baseFile(root, { verdict: "none", baseRed: 0, branch: 3 })}`,
+    );
+    expect(r.code).toBe(0);
+    expect
+      .soft(r.json.show)
+      .toContain(
+        "A) Try again — the gate runs again first; a fix round runs only if it is still red",
+      );
+    const items = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 2, false);
+    const withItem = await countsAt(
+      root,
+      items,
+      statusOf(logs, [1]),
+      `--base-check=${baseFile(root, { verdict: "none", baseRed: 0, branch: 3 })}`,
+    );
+    expect(withItem.code).toBe(0);
+    expect(withItem.json.show).toContain("A) Try again — one more fix round runs");
+  });
+
+  it("counts does not promise a fix when no failing test fails on the base", async () => {
+    const { root, logs } = checkout();
+    const out = orchestratorPause(logs, [], 2, false);
+    const r = await countsAt(
+      root,
+      out,
+      statusOf(logs, [3, 3]),
+      `--base-check=${baseFile(root, { verdict: "none", baseRed: 0, branch: 3 })}`,
+    );
+    expect(r.code).toBe(0);
+    const reason = countsRows(logs).at(-1)?.loop as { reason: string };
+    expect(reason.reason).not.toContain("so a round can fix them");
+    expect(reason.reason).toMatch(/none of the 3 failing tests fail on `dev`/);
+    expect(reason.reason).toMatch(/branch/);
+    expect(reason.reason).toMatch(/(?:this run|timeout)/);
+  });
+
+  it("counts does not claim progress on a first round", async () => {
+    const { root, logs } = checkout();
+    const out = orchestratorPause(logs, [], 2, false);
+    const r = await countsAt(root, out, statusOf(logs, [3]));
+    expect(r.code).toBe(0);
+    const loop = countsRows(logs).at(-1)?.loop as { reason: string; progress: { trend: string } };
+    expect(loop.progress.trend).toBe("first-round");
+    expect(loop.reason).not.toContain("the last round made progress");
+    expect(loop.reason).toMatch(/no earlier round to compare/);
+  });
+
   it("writes the attempt line, progress, base check and loop question into the engine file only", async () => {
     const { root, logs } = checkout();
     const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]", "Task 4 [src/b.ts:2]"], 2);
@@ -1899,7 +2049,8 @@ describe("bkit decisions counts", () => {
       ITEM_TITLES,
     );
     expect(r.code).toBe(0);
-    expect(engine).toMatch(/Recommended: B\) Decide — the failures come from this branch/);
+    expect(engine).toMatch(/Recommended: B\) Decide — none of the 3 failing tests fail on `dev`/);
+    expect(engine).toContain("the failures come from this branch or this run");
   });
 
   it("base check unknown keeps the trend and says why", async () => {
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index ce38d4b89..fb5c2aa7f 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -31,7 +31,12 @@
 import * as fs from "node:fs";
 import * as path from "node:path";
 
-import { appendLine, statusTimestamp, type DecisionAnswerRow } from "../../ledgers/status.js";
+import {
+  appendLine,
+  statusTimestamp,
+  type DecisionAnswerRow,
+  type DecisionCountsRow,
+} from "../../ledgers/status.js";
 import { readJsonFile, readTextFile } from "../../shared/json.js";
 import { CommandError, EXIT, git, type CommandSpec } from "../lib.js";
 import { loopProgress } from "./counters.js";
@@ -43,6 +48,7 @@ import {
   decisionItems,
   decisionRows,
   EXIT_NO_STATUS,
+  gateRerun,
   letterAt,
   loopItemOf,
   pauseProblem,
@@ -162,11 +168,15 @@ function loopQuestionLines(o: {
   options: string[];
   recommended: string;
   reason: string;
+  gateFirst: boolean;
 }): string[] {
   const letter = letterAt(o.options.indexOf(o.recommended));
   return [
     `**Q1 — ${o.title}:** ${o.question}`,
-    ...o.options.map((name, i) => `${letterAt(i)}) ${name} — ${FIXED_EFFECTS[name]}`),
+    ...o.options.map(
+      (name, i) =>
+        `${letterAt(i)}) ${name} — ${name === "Try again" && o.gateFirst ? "the gate runs again first; a fix round runs only if it is still red" : FIXED_EFFECTS[name]}`,
+    ),
     `Recommended: ${letter}) ${o.recommended} — ${o.reason}`,
     `Default if unanswered: the run waits for you; taken as ${letter} when nobody can be asked`,
   ];
@@ -359,7 +369,7 @@ export const decisionsCommand: CommandSpec = {
     },
     counts: {
       summary:
-        "Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed, Gate, with --loop the loop question Q1; with no count flag a bare row) and print the lines the owner is shown.",
+        "Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule.",
       use: "workflow",
       flags: [
         {
@@ -396,6 +406,8 @@ export const decisionsCommand: CommandSpec = {
         file: "the decision file the row names",
         questions: "number of questions in the decision file, the loop question not counted",
         loopRecommended: "Try again | Decide | Stop (with --loop), else null",
+        gateRerun: "whether the open pause only asks to retry a red gate, using the resume rule",
+        rerunFrom: "verify | holistic | tests when gateRerun is true, else null",
         show: "the attempt, progress, base-check and loop question lines the owner is shown",
       },
       exitCodes: {
@@ -413,7 +425,8 @@ export const decisionsCommand: CommandSpec = {
           baseFlag === undefined ? undefined : readBaseCheck(path.resolve(ctx.cwd, baseFlag));
         const loopName = str(ctx.flags.loop);
         const lines: string[] = [];
-        let loopRow: Record<string, unknown> | undefined;
+        let loopRow:
+          (DecisionCountsRow["loop"] & { question: string; recommended: string }) | undefined;
         let loopRecommended: string | null = null;
         if (loopName !== undefined) {
           const loop = LOOPS[loopName];
@@ -450,9 +463,11 @@ export const decisionsCommand: CommandSpec = {
               ? limitUsed
                 ? `the limit is used up and the counts cannot show whether the rounds helped (${p.trendLine})`
                 : `the counts cannot show whether the rounds helped (${p.trendLine})`
-              : loopRecommended === "Try again"
-                ? "the last round made progress"
-                : "another round is unlikely to close the remaining items";
+              : p.trend === "first-round"
+                ? "there is no earlier round to compare with"
+                : p.trend === "closing"
+                  ? "the last round made progress"
+                  : "another round is unlikely to close the remaining items";
           let reason = trendReason;
           let baseLine: string[] = [];
           if (baseCheck !== undefined) {
@@ -473,7 +488,7 @@ export const decisionsCommand: CommandSpec = {
                   : "";
               reason = `a round can fix ${b.branch} of ${b.failing}; the build will still stop on the ${b.baseRed} from \`dev\`.${unchecked} ${trendReason}`;
             } else if (b.verdict === "none") {
-              reason = `the failures come from this branch, so a round can fix them. ${trendReason}`;
+              reason = `none of the ${b.failing} failing tests fail on \`dev\`; the failures come from this branch or this run (a timeout, for example). ${trendReason}`;
             } else {
               reason = `cause unknown: ${b.reason ?? "no reason given"}. ${trendReason}`;
             }
@@ -518,13 +533,6 @@ export const decisionsCommand: CommandSpec = {
             `Trend: ${p.trend}`,
             ...baseLine,
             "",
-            ...loopQuestionLines({
-              title: loop.title,
-              question: loopQuestion,
-              options: loopOptions,
-              recommended: loopPick,
-              reason,
-            }),
           );
           if (own === 0 && loopRecommended === "Decide") loopRecommended = "Stop";
         }
@@ -534,11 +542,29 @@ export const decisionsCommand: CommandSpec = {
           ...(baseCheck === undefined ? {} : { gate: "FAIL", baseCheck }),
           ...(loopRow === undefined ? {} : { loop: loopRow }),
         });
+        const header = decisionFileHeader(readIf, decision);
+        const rerun = gateRerun(
+          {
+            gate: header.Gate ?? null,
+            status: pauseStatus(readIf, decision),
+            from: header.From ?? "",
+          },
+          readIf,
+          decision,
+        );
+        if (loopRow !== undefined)
+          lines.push(
+            ...loopQuestionLines({
+              ...loopRow,
+              gateFirst: rerun.rerunFrom === "verify" || rerun.rerunFrom === "holistic",
+            }),
+          );
         const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
         ctx.emit({
           file: path.relative(top, decision),
           questions: own,
           loopRecommended,
+          ...rerun,
           show: lines,
         });
         return EXIT.OK;
diff --git a/.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts b/.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts
new file mode 100644
index 000000000..5bd113658
--- /dev/null
+++ b/.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts
@@ -0,0 +1,143 @@
+import { spawnSync } from "node:child_process";
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+
+import { afterEach, expect, it } from "vitest";
+
+import { useGateRunner } from "../../../../../vitest.gate-fixture";
+import { tierTimeouts } from "../../../../../vitest.timeout-budget";
+import { requireTsx } from "../../../../../vitest.tsx-bin";
+
+const CLI = path.resolve(".bkit/core/engine/cli.ts");
+const LOG = "docs/plans/202611/logs/1-gate-rerun";
+const STATUS = `${LOG}/status.jsonl`;
+const ARTIFACT = `${LOG}/build-holistic-gate-1-1.md`;
+const GATE = "bkit:gate:static-unit";
+const dirs: string[] = [];
+
+useGateRunner();
+
+afterEach(() => {
+  for (const dir of dirs.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
+});
+
+it("same-attempt holistic gate rerun accepts both rows and updates the gate artifact", () => {
+  const cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-gate-rerun-")));
+  dirs.push(cwd);
+  const env = {
+    ...Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith("GIT_"))),
+    BKIT_ENGINE_JOURNAL: "off",
+  };
+  const git = (...args: string[]) => {
+    const result = spawnSync(
+      "git",
+      ["-c", "user.name=Test", "-c", "user.email=test@example.invalid", ...args],
+      { cwd, env, encoding: "utf-8" },
+    );
+    expect(result.status, result.stderr).toBe(0);
+  };
+  git("init", "-q", "-b", "feat/1-gate-rerun");
+  git("-c", "commit.gpgsign=false", "commit", "-q", "--allow-empty", "-m", "init");
+  fs.mkdirSync(path.join(cwd, LOG), { recursive: true });
+  fs.writeFileSync(
+    path.join(cwd, "package.json"),
+    JSON.stringify({ scripts: { [GATE]: "node gate.mjs" } }),
+  );
+  fs.writeFileSync(
+    path.join(cwd, "gate.mjs"),
+    [
+      'import fs from "node:fs";',
+      'import path from "node:path";',
+      'const red = fs.existsSync("gate-red");',
+      'console.log(red ? "First gate failure" : "Gate recovered");',
+      'fs.writeFileSync(path.join(process.env.BKIT_TEST_REPORT_DIR, "gate.xml"), `<testsuite tests="1" failures="${red ? 1 : 0}"><testcase name="gate assertion" file="src/gate.test.ts">${red ? \'<failure message="gate is red"/>\' : ""}</testcase></testsuite>`);',
+      "process.exit(red ? 1 : 0);",
+    ].join("\n"),
+  );
+  fs.writeFileSync(
+    path.join(cwd, STATUS),
+    [
+      { type: "workflow-started", workflow: "build", at: "2026-11-01T00:00:00Z", run: 1 },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-verify-holistic",
+        at: "2026-11-01T00:01:00Z",
+        status: "DONE",
+        attempt: 1,
+        verdict: "PASS",
+      },
+    ]
+      .map((row) => JSON.stringify(row))
+      .join("\n") + "\n",
+  );
+  const run = (...args: string[]) => {
+    const result = spawnSync(requireTsx(), [CLI, ...args, "--json"], {
+      cwd,
+      env,
+      encoding: "utf-8",
+      timeout: tierTimeouts(true).testTimeout,
+    });
+    expect(result.error, result.stderr).toBeUndefined();
+    expect(result.stdout, `CLI exit ${result.status}: ${result.stderr}`).not.toBe("");
+    return { ...result, json: JSON.parse(result.stdout) };
+  };
+  const gate = () =>
+    run(
+      "tests",
+      "run",
+      `--gate=${GATE}`,
+      "--log=tmp/gate.log",
+      `--artifact=${ARTIFACT}`,
+      "--fid=1-gate-rerun",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--step=build-holistic-gate",
+      "--attempt=1",
+    );
+  const finish = (verdict: string, scope: string) =>
+    run(
+      "steps",
+      "finish",
+      `--file=${STATUS}`,
+      "--workflow=build",
+      "--step=build-holistic-gate",
+      `--verdict=${verdict}`,
+      `--scope=${scope}`,
+      "--attempt-of=build-plan-verify-holistic:current",
+      `--derived-artifact=${LOG}/build-holistic-gate-1-<attempt>.md`,
+      "--commit=none",
+    );
+  fs.writeFileSync(path.join(cwd, "gate-red"), "red");
+  const first = gate();
+  expect(first.status, first.stderr).toBe(1);
+  expect(first.json.verdict).toBe("FAIL");
+  const firstFinish = finish(first.json.verdict, first.json.scope);
+  expect(firstFinish.status, firstFinish.stderr).toBe(0);
+  expect(fs.readFileSync(path.join(cwd, ARTIFACT), "utf-8")).toContain("First gate failure");
+
+  fs.unlinkSync(path.join(cwd, "gate-red"));
+  const second = gate();
+  expect(second.status, second.stderr).toBe(0);
+  expect(second.json.verdict).toBe("PASS");
+  const secondFinish = finish(second.json.verdict, second.json.scope);
+  expect(secondFinish.status, secondFinish.stderr).toBe(0);
+  const rows = fs
+    .readFileSync(path.join(cwd, STATUS), "utf-8")
+    .trim()
+    .split("\n")
+    .map((line) => JSON.parse(line))
+    .filter((row) => row.type === "step-done")
+    .filter((row) => row.step === "build-holistic-gate");
+  expect(rows).toHaveLength(2);
+  expect(rows.map((row) => row.attempt)).toEqual([1, 1]);
+  expect(rows.map((row) => row.verdict)).toEqual(["FAIL", "PASS"]);
+  expect(rows.map((row) => row.artifacts)).toEqual([
+    expect.arrayContaining([ARTIFACT]),
+    expect.arrayContaining([ARTIFACT]),
+  ]);
+  const artifact = fs.readFileSync(path.join(cwd, ARTIFACT), "utf-8");
+  expect(artifact).toContain("Gate recovered");
+  expect(artifact).not.toContain("First gate failure");
+});
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 0a2801daa..02400840e 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -55,9 +55,9 @@ description: "Build Feature — Autonomous implementation"
     - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`), then sub-step 2, then sub-step 5.
     - **Else** → Step `number`.
-  - **Open decision:** `openDecision` is a decision file whose pause reads `OPEN`, or a `DECIDED` / `ASSUMED` one that no `build-decision` row names (the run stopped after **Decision Pause** step 6 wrote the answers). An uncounted pause other than `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` is skipped as unwritten: Step `number` follows. Resume from it:
+  - **Open decision:** `openDecision` names an `OPEN` pause, or a `DECIDED` / `ASSUMED` pause without a `build-decision` row. An uncounted pause other than `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` is unwritten: follow Step `number`. Otherwise:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `testAttempt` as `TEST_ATTEMPT` and `sourceChanged` as `SOURCE_CHANGED` (null stays unset).
-    2. Set `PAUSE_POINT` = `build.{from}`.
+    2. Set `PAUSE_POINT` = `build.{from}`; hold `rerunFrom` as `RERUN_FROM`.
     3. **If** `from` = `challenge` → restore the round's tasks:
        - Run Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`).
        - Run Step 11 sub-steps 2 and 5: the merge writes nothing, printing the round's open tasks.
@@ -179,12 +179,14 @@ _No tracker connected, skip step._
    - **If** `PAUSE_QUESTION` = `CHANGED_TESTS` → write one item per entry of `CHANGED_TESTS`, titled with its task number and test name. Each item is a planned test a code step had to change, with the step's reason and the entry's `diff` (the test's own-line diff since its baseline, shown in a diff fence). Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept the change?`
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
-   For every pause the engine records its counts as a `decision-counts` row in `{STATUS}` and prints the lines to show. `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
+   Record each pause's counts in `{STATUS}` and its display lines. `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
    ```
 
+   Hold `rerunFrom` as `RERUN_FROM` (null unless only a red gate remains).
+
    ```bash
    "{BKIT}" decisions check --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
    ```
@@ -206,7 +208,7 @@ _No tracker connected, skip step._
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
-   - One message = the `show` lines `decisions counts` printed, word for word (loop pauses only), then each question with no answer yet, each with its option lines, its `Recommended:` line and its `Default if unanswered:` line, then the reply line (below); plain text, not through a host question tool.
+   - Show one plain-text message, word for word: `decisions counts`'s `show` lines (loop pauses), each unanswered question with its option, `Recommended:` and `Default if unanswered:` lines, then the reply line below; plain text, not through a host question tool.
    - Offer only the file's options for each question; NEVER add one.
    - Look up facts in the repo, docs and tools, and never ask the owner for them.
    - Decide nothing on the owner's behalf. Reply with a letter per question, or "yes" to take every recommendation. "yes" never answers a `Recommended: none — {why}` question. Show the `Or say "one by one" and I'll ask them one at a time.` line only when the message asks 3 or more questions. **If** the owner replies "one by one" → ask each unanswered question in its own message, per § Human questions. Narrate `Decision pause {DECISION}: {count} question(s)` → record the wait → end turn → wait for answers:
@@ -345,6 +347,7 @@ _No tracker connected, skip step._
 
 7. Route — first match wins:
    - **If** `DECISION_ROUTE` = `fix` → Step 7.
+   - **If** `DECISION_ROUTE` = `retry` **and** `RERUN_FROM` = `verify` or `holistic` → run § Pending takeovers, then use `RERUN_FROM` as `rerunFrom` in **Gate rerun** step 5.
    - **If** `DECISION_ROUTE` = `retry` **and** `From: verify` → Step 9.
    - **If** `DECISION_ROUTE` = `retry` **and** `From: holistic` → Step 10 sub-step 9.
    - **If** `DECISION_ROUTE` = `retry` → Step 13.
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index c0ae244db..d5d4b7486 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -55,9 +55,9 @@ description: "Build Feature — Autonomous implementation"
     - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`), then sub-step 2, then sub-step 5.
     - **Else** → Step `number`.
-  - **Open decision:** `openDecision` is a decision file whose pause reads `OPEN`, or a `DECIDED` / `ASSUMED` one that no `build-decision` row names (the run stopped after **Decision Pause** step 6 wrote the answers). An uncounted pause other than `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` is skipped as unwritten: Step `number` follows. Resume from it:
+  - **Open decision:** `openDecision` names an `OPEN` pause, or a `DECIDED` / `ASSUMED` pause without a `build-decision` row. An uncounted pause other than `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` is unwritten: follow Step `number`. Otherwise:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `testAttempt` as `TEST_ATTEMPT` and `sourceChanged` as `SOURCE_CHANGED` (null stays unset).
-    2. Set `PAUSE_POINT` = `build.{from}`.
+    2. Set `PAUSE_POINT` = `build.{from}`; hold `rerunFrom` as `RERUN_FROM`.
     3. **If** `from` = `challenge` → restore the round's tasks:
        - Run Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`).
        - Run Step 11 sub-steps 2 and 5: the merge writes nothing, printing the round's open tasks.
@@ -206,12 +206,14 @@ description: "Build Feature — Autonomous implementation"
    - **If** `PAUSE_QUESTION` = `CHANGED_TESTS` → write one item per entry of `CHANGED_TESTS`, titled with its task number and test name. Each item is a planned test a code step had to change, with the step's reason and the entry's `diff` (the test's own-line diff since its baseline, shown in a diff fence). Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept the change?`
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
-   For every pause the engine records its counts as a `decision-counts` row in `{STATUS}` and prints the lines to show. `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
+   Record each pause's counts in `{STATUS}` and its display lines. `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
    ```
 
+   Hold `rerunFrom` as `RERUN_FROM` (null unless only a red gate remains).
+
    ```bash
    "{BKIT}" decisions check --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
    ```
@@ -233,7 +235,7 @@ description: "Build Feature — Autonomous implementation"
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
-   - One message = the `show` lines `decisions counts` printed, word for word (loop pauses only), then each question with no answer yet, each with its option lines, its `Recommended:` line and its `Default if unanswered:` line, then the reply line (below); plain text, not through a host question tool.
+   - Show one plain-text message, word for word: `decisions counts`'s `show` lines (loop pauses), each unanswered question with its option, `Recommended:` and `Default if unanswered:` lines, then the reply line below; plain text, not through a host question tool.
    - Offer only the file's options for each question; NEVER add one.
    - Look up facts in the repo, docs and tools, and never ask the owner for them.
    - Decide nothing on the owner's behalf. Reply with a letter per question, or "yes" to take every recommendation. "yes" never answers a `Recommended: none — {why}` question. Show the `Or say "one by one" and I'll ask them one at a time.` line only when the message asks 3 or more questions. **If** the owner replies "one by one" → ask each unanswered question in its own message, per § Human questions. Narrate `Decision pause {DECISION}: {count} question(s)` → record the wait → end turn → wait for answers:
@@ -372,6 +374,7 @@ description: "Build Feature — Autonomous implementation"
 
 7. Route — first match wins:
    - **If** `DECISION_ROUTE` = `fix` → Step 7.
+   - **If** `DECISION_ROUTE` = `retry` **and** `RERUN_FROM` = `verify` or `holistic` → run § Pending takeovers, then use `RERUN_FROM` as `rerunFrom` in **Gate rerun** step 5.
    - **If** `DECISION_ROUTE` = `retry` **and** `From: verify` → Step 9.
    - **If** `DECISION_ROUTE` = `retry` **and** `From: holistic` → Step 10 sub-step 9.
    - **If** `DECISION_ROUTE` = `retry` → Step 13.
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 73d588691..8799e9fb1 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -1,2 +1,5 @@
 {"schema":3,"ts":1795591971468,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"e864dba4c70ce2a0b7dd578b1f8e043ca1e772d3"},"recurrenceCount":1}
 {"schema":3,"ts":1795592077557,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"749698b0436ed6b408f3f53bfa025f779054b253"},"recurrenceCount":1}
+{"schema":3,"ts":1795686794647,"kind":"friction","key":"build-optional-skill-installer-scope","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-install-skills"},"category":"permission-prompt","description":"The build skills helper attempted an optional Node.js skill installation beyond its report-only assignment. Automatic approval declined the installer. The manager confirmed using the installed skills.","severity":"LOW","scope":"bkit-repo","source":"orchestrator","status":"OPEN"}
+{"schema":3,"ts":1795686794648,"kind":"friction","key":"build-local-instructions-reconcile-after-workflow-edit","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","description":"Workflow generation stopped at new and obsolete local instruction entries. The scoped brief required a manager exception before reconciling those entries. Restoring the shared phrase kept its carrier list intact.","severity":"LOW","scope":"bkit-repo","source":"orchestrator","status":"OPEN"}
+{"schema":3,"ts":1795686794649,"kind":"friction","key":"build-helper-fallback-during-active-test-run","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","description":"The 20-minute helper timer expired while the changed-file tests were running. The resumed helper reused the original test process and preserved the five completed tasks.","severity":"LOW","scope":"bkit-repo","source":"orchestrator","status":"OPEN"}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 4219c8af8..841e720b4 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1147,7 +1147,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-adoption`, `bkit-audit-dependencies`, `bkit-audit-usability`
 - drift:
-  - `bkit-build:519`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commits` says ONLY commit files you touched, named explicitly
+  - `bkit-build:522`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commits` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
   - `bkit-design:209`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commits` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
@@ -10215,9 +10215,9 @@ Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DON
 **If** Step 2's `workflows start --session-dir="{SESSION_DIR}"` printed `openDecision` != null → the **Open decision** steps below.
 **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
 **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`), then sub-step 2, then sub-step 5.
-**Open decision:** `openDecision` is a decision file whose pause reads `OPEN`, or a `DECIDED` / `ASSUMED` one that no `build-decision` row names (the run stopped after **Decision Pause** step 6 wrote the answers). An uncounted pause other than `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` is skipped as unwritten: Step `number` follows. Resume from it:
+**Open decision:** `openDecision` names an `OPEN` pause, or a `DECIDED` / `ASSUMED` pause without a `build-decision` row. An uncounted pause other than `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` is unwritten: follow Step `number`. Otherwise:
 Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `testAttempt` as `TEST_ATTEMPT` and `sourceChanged` as `SOURCE_CHANGED` (null stays unset).
-Set `PAUSE_POINT` = `build.{from}`.
+Set `PAUSE_POINT` = `build.{from}`; hold `rerunFrom` as `RERUN_FROM`.
 **If** `from` = `challenge` → restore the round's tasks:
 Run Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`).
 Run Step 11 sub-steps 2 and 5: the merge writes nothing, printing the round's open tasks.
@@ -10329,6 +10329,7 @@ Then check the plan:
 **If** `From: challenge` **and** either an item was answered `Fix now` **or** a task of `CHALLENGE_TASKS` was not an item:
 `DECISION_ROUTE` = `fix`.
 **If** `DECISION_ROUTE` = `retry` **and** `From: holistic` → Step 10 sub-step 9.
+**If** `DECISION_ROUTE` = `retry` **and** `RERUN_FROM` = `verify` or `holistic` → run § Pending takeovers, then use `RERUN_FROM` as `rerunFrom` in **Gate rerun** step 5.
 **If** `DECISION_ROUTE` = `holistic` → Step 7, which runs a takeover group a holistic fix added, else goes to Step 10.
 Used-up verify, holistic or tests loop given its allowance on a go-on answer (`counters grant`)
 Derive the attempt the holistic report is named for:
diff --git a/.bkit/version b/.bkit/version
index d8315c247..d70d11efd 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "6bf0e90fae894711f951811a122424eb8eaec00bcc0c0bfdafcc2750927b4daf",
     ".opencode/opencode.json": "37a299e11dd7e9d28fd3a212fdf3ac990ba656998263d47731285d30192f0397",
     ".claude/commands/bkit-auto.md": "d074784271489ba95a856a166fde72352cd2833513ef4e86afe43d97ef95bc9e",
-    ".claude/commands/bkit-build.md": "db839bafd13f2eb3e20940fb3c22231984e31ed161ab34982d253ea6a98ef25b",
+    ".claude/commands/bkit-build.md": "4d316668f8c5786192de5df78a7f2a85cbe9f202764bf06ad4ae9babcdd41a21",
     ".claude/commands/bkit-debug.md": "42313051007f1a887331a3bf5201914c12dc8a8d493bbdce02bce4d54226104e",
     ".claude/commands/bkit-design.md": "7123099d03beae04633de4a6b6717d32a322b2609b581e131ac17c366ca46255",
     ".claude/commands/bkit-plan.md": "821a9aec1b7a9eec182f38dbb2f1bc9abe4eb5ff6346895627f9204b5f0ecb05",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "5113731129b6a2542782d25175ee464473319ecbd97c57ea911fc34c847b2a60",
     ".claude/agents/bkit-utility-update-documentation.md": "7ccab242f23d766647f853ba4aab0ae0d0ef2abd7e37e939f1548643d7a2b063",
     ".cursor/commands/bkit-auto.md": "706d0fa72905bdff02e30bb30e9fa223b1419a557f0eb0e17204d1dd80a8554d",
-    ".cursor/commands/bkit-build.md": "38bc3fe6fcdaf008d0cd0bd64c71380ad6fa28842830be6d228b1d448e1deeb6",
+    ".cursor/commands/bkit-build.md": "a341f4deb9f2bc70517a9d35164b06bc3c68976d4bc06605d375470ca4481aaf",
     ".cursor/commands/bkit-debug.md": "e69f8ed39618715c8917dcb2434b34d38d41135531ab888e7f64d6fc8c6360b7",
     ".cursor/commands/bkit-design.md": "60e39ec11911ec0ff3e382e18619db650ebb5a0593104c414fbba0afa136e2db",
     ".cursor/commands/bkit-plan.md": "923be6bad86263e9bf16343803c14ad93c13d1550ac920fefc4462339630f11a",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "56c75d6c1175937e00d11772a2c295eca2bf642b8adfdeb5c1d53f38ad96c077",
     ".opencode/agents/bkit-utility-update-documentation.md": "2857fbe6cc3e595b33029a136a52d69f0a78a36d5cdbe096da7ced591dfdb9a0",
     ".opencode/commands/bkit-auto.md": "62f367728a730682a233d0e1334743219e6793abf9b843114d381bc0c4600ec7",
-    ".opencode/commands/bkit-build.md": "a76c14410c7b1972c0aeb835e2e5d102f7174804b9624f291447242baa9ede84",
+    ".opencode/commands/bkit-build.md": "4c260b4b6877304a558d73b47f9c27476a1cf4efdf539d946fe72a55150477b7",
     ".opencode/commands/bkit-debug.md": "64c24394419be06a73dd47c1340262ce3d643f25b22e08ac235a09580dd11a06",
     ".opencode/commands/bkit-design.md": "b0ea3781b8531d7bee351cf673e653449b7c1c575332a41defabc5924caf01f2",
     ".opencode/commands/bkit-plan.md": "f273424c2c95e3a74e66b5f286fa32f3807d8514f5d429cbe2703c8694703bb7",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "beb175bb3d2c95d53a292da7dc1d22b481d19820e5d73bce92d4ea8a99c7fb42",
     ".bkit/prompts.md": "90c04829bd2427b22b1ea180e767cae7b4577088bac7d9ee3042758945ed4f5c",
     ".bkit/trackers.md": "489175623dcfeb76714039dd334024797f1a3a22fd57be1ea2ca7c06f32f9623",
-    ".bkit/workflows.md": "c16d9380d0995d5fb2158166751cfa66010c21700636355aadbebd5f0bf23875",
+    ".bkit/workflows.md": "70e5e24cb9cee6c82bbc54866bc0a74d8bde77dd3f3bd9362d56ed191b87de28",
     ".bkit/README.md": "76da76193945362dbf7908c9ede6ffc456f783218c110e6ad98d0e737475d98a",
     ".cursor/rules/bkit-rules.mdc": "36782c0c77a3eabb5a89b82804465d9960ecc7bc4962531fdef9f5c5be07e84d",
     ".claude/hooks/bkit-gateguard.cjs": "ae6358523d8033cf3ccdb6bb306e91f3feaa702effd8b73ecd838c1ace04fa87",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "65d998bd5f0299d1eaf33cd18110894f3c4cb95998698c9ccbfc63baec796df8",
     ".opencode/plugin/bkit-rules.js": "02bc8a76a4d1ec4f3fd23f299047270914c72662570964fa22894a7e0e0b04e8",
     ".bkit/router.md": "77538e88a48383850f5ebe0835bc4b80d3b33117c7fa72e49b98faba079d2ef5",
-    ".bkit/cli.md": "3bd823e53a028a29115a00ebe4fb070acfdaaab6bb8a914617e6ea251a797ce9",
+    ".bkit/cli.md": "e805bc1b74a8f1093b36f3291dde3b24e44be6d685d95582a80282060277a1c1",
     ".claude/agents/bkit-build-plan-tests.md": "b3c3bb00dd77943ad5a0a4581308550a787ad53c98fd2b8e0dd8ff3ce9b9335e",
     ".cursor/agents/bkit-build-plan-tests.md": "f7e5256d9ce9a80787617345599710feb3980e9b3f9bb114a0a395c51bddf093",
     ".opencode/agents/bkit-build-plan-tests.md": "1c820a90a3b7b3b37d8a5b1fcd88228860b4c660fdbe225412a730baa2ef0bcb",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 4d7ca51d8..cb59670b2 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1011,9 +1011,9 @@ One mechanism for every build question: verify gaps logged `Fixable: false`, a n
 - **Accept** by the owner: written ONLY after explicit human approval of that item. Agents NEVER write one on their own judgement. An `exception-refused` gap or an `UNPROVEN` item → a `**TEST EXCEPTION:**` field in the task's block, committed alone (`git commit -- {plan}`) so `tests green` honours them; each entry ends `— {reason} (owner, {YYYY-MM-DD})`, and the field replaces the task's existing one, never a second, so the plan-alone commit always changes its lines and blame points at it; other → `docs/decisions.jsonl` row (`by.step` `build-decision`, `rationale` `accepted by owner: …`). Verify and `bkit challenge merge` read the decision files' answers and drop accepted items. An accepted challenge task is also ticked `[x]` and its title ends ` — accepted by owner`, so the summary does not count it as unfinished. Group-gate failures are never items.
 - **Accept (assumed):** taken without the owner — a `decision-answer` row with `assumed: true` (`by` `headless`, with the runtime and reason). Settled for this build (verify, `acceptedLocations()`, gaps-remediate treat it as accepted), but it is not an acceptance: no `docs/decisions.jsonl` row, no `TEST EXCEPTION`. The build summary lists each one and keeps the verdict at CONCERNS; `/bkit-ship` asks the owner to confirm it (§ `/bkit-ship`, Confirm Assumed Items).
 - **Fix now:** a new task block with `DONE WHEN` + `TEST FIRST` and one `Derived Test Matrix` row per test in it, numbered above the plan's highest task. From verify: inside the paused group when it stays within `bkit.workflows.tasks.maxPerGroup` tasks and `bkit.workflows.tasks.maxTestsPerGroup` tests, else a new group straight after it, every later group renumbered. From holistic, tests or challenge: a new last group. The pause writes no test or fix code: Step 7 writes each test with `@bkit-build-plan-tests`, records its red with `tests red`, and only then writes the fix with `@bkit-build-plan-tasks`. Then `tests plan-check` (non-zero → Failure Path) → Step 7, whose brief picks the group holding the open task → Step 8 → onward. Fix now on a challenge task rewrites that task in place to the owner's direction (its `DONE WHEN`, `TEST FIRST` and `Derived Test Matrix` rows, keeping its number, title, group and meta line), and a challenge-originated fix reaches the challenge reviewers again through Steps 10-11. Each `Fix now` item then gets its task recorded with `decisions apply --fix-task`, passed alone when the answer is already recorded, so the row keeps who answered; an item whose row already has a `fixTask` reuses that task. Step 5 records it right after the task block, before `tests plan-check`, so a run stopped between the two finds it on resume. Taken without asking → a `Fix now` row with `by` `headless`.
-- **Try again** (loop questions only): one more fix round on the same problems; the items wait undecided. `From: verify` → Step 9, `From: holistic` → Step 10's fix round, `From: tests` → Step 13. The round counts against the same limit. A verify or holistic pause at its used-up limit asks the loop question too (`--loop=verify`, `--loop=holistic`), in a session only.
+- **Try again** (loop questions only): when `decisions counts` prints `gateRerun` = true for a verify or holistic pause, re-run that gate first through **Gate rerun** step 5. A gate that remains red takes the fix round. Otherwise, run one more fix round on the same problems, leaving the items undecided. `From: verify` → Step 9, `From: holistic` → Step 10's fix round, `From: tests` → Step 13. The round counts against the same limit. A verify or holistic pause at its used-up limit asks the loop question too (`--loop=verify`, `--loop=holistic`), in a session only.
 - **Allowance:** every route but Stop from a verify, holistic or tests pause runs `counters grant` for that loop (holistic counts the run's fix rounds against `build.holistic`); it writes a row only when the limit is used up and `ask` is true.
-- **Then:** `steps finish --step=build-decision --field=route={fix|retry|verify|holistic|tests|summary|continue} --comment-body` (decision posted to the tracker) → Step 7 (`fix`), the `tasks tick --decision` tick of the accepted gaps' tasks, made before the decision is recorded, then Step 11 (`continue` from a holistic pause, each task ticked in its own group) or Step 7 (`continue` from a verify pause), only when `bkit decisions skip` exits 0 on the decision file, Step 9 (`retry` after a verify or group-gate loop), Step 10's fix round (`retry` after a holistic loop) or Step 13 (`retry` after a tests loop), re-run Step 8 (`verify`), re-run Step 10 (`holistic`), Step 12 (`tests`), or Step 15 (`summary`). The row's `route` is what `bkit status resume` reads to resume after a decision: `retry` resumes at Step 9 (`build-plan-gaps-remediate`) when the paused step was `build-plan-verify` or `build-group-gate`, at Step 10's fix round (`build-plan-gaps-remediate-holistic`) when it was `build-plan-verify-holistic` or `build-plan-gaps-remediate-holistic`, at Step 13 (`build-failure-diagnose`) when it was `build-run-tests`. A challenge decision with a fix to run → `fix`; one already in the last round also sets `CHALLENGE_DONE`, so Step 11 goes on to Step 12.
+- **Then:** `steps finish --step=build-decision --field=route={fix|retry|verify|holistic|tests|summary|continue} --comment-body` (decision posted to the tracker) → Step 7 (`fix`), the `tasks tick --decision` tick of the accepted gaps' tasks, made before the decision is recorded, then Step 11 (`continue` from a holistic pause, each task ticked in its own group) or Step 7 (`continue` from a verify pause), only when `bkit decisions skip` exits 0 on the decision file. A `retry` with `rerunFrom` = `verify` or `holistic` runs Pending takeovers and follows **Gate rerun** step 5 first; a gate that remains red enters its fix round. Other retries take Step 9 (verify or group-gate loop), Step 10's fix round (holistic loop) or Step 13 (tests loop). Other routes re-run Step 8 (`verify`), re-run Step 10 (`holistic`), take Step 12 (`tests`) or Step 15 (`summary`). The row's `route` is what `bkit status resume` reads to resume after a decision: `retry` resumes at Step 9 (`build-plan-gaps-remediate`) when the paused step was `build-plan-verify` or `build-group-gate`, at Step 10's fix round (`build-plan-gaps-remediate-holistic`) when it was `build-plan-verify-holistic` or `build-plan-gaps-remediate-holistic`, at Step 13 (`build-failure-diagnose`) when it was `build-run-tests`. A challenge decision with a fix to run → `fix`; one already in the last round also sets `CHALLENGE_DONE`, so Step 11 goes on to Step 12.
 - **Fixer reads the answer:** Step 9 and Step 10's fix round (`@bkit-build-plan-gaps-remediate`) and Step 13 (`@bkit-debug-failure-diagnose`) read the newest `build-decision-{RUN}-*.md`: each runs `bkit decisions answers --file=<the decision file>` and follows its output plus the file's `Owner:` lines, so the owner's words reach the next round (an answer whose `by` is not `owner` is not the owner's). Step 7's agents read a `Fix now` direction from the task block in their brief, and Steps 8-10 run `decisions answers` the same way. No subagent learns an owner's answer from a paraphrase in its `Context` (the build's **Owner decisions** contract line). The `STANDARD → PIVOT → FINAL` ladder reads every run and is not reset by a decision: each further round moves up a rung, `FINAL` stays `FINAL`.
 - **Stop:** the owner says stop → the question message and the decision file → `build-handover.md` → `workflows handover --push` (comment posted) → lock released → STOP with the run still `IN_PROGRESS`; no `workflows fail`, no `bkit:failed`. Next `/bkit-build` resumes at the open decision file and asks. The handover writes `owner-pause` too, so the wait until the resume counts as one owner stop; the resume's own `owner-pause` joins that open stop.
 
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 863b47bb7..7b6b0cf91 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -56,9 +56,9 @@ description: "Build Feature — Autonomous implementation"
     - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`), then sub-step 2, then sub-step 5.
     - **Else** → Step `number`.
-  - **Open decision:** `openDecision` is a decision file whose pause reads `OPEN`, or a `DECIDED` / `ASSUMED` one that no `build-decision` row names (the run stopped after **Decision Pause** step 6 wrote the answers). An uncounted pause other than `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` is skipped as unwritten: Step `number` follows. Resume from it:
+  - **Open decision:** `openDecision` names an `OPEN` pause, or a `DECIDED` / `ASSUMED` pause without a `build-decision` row. An uncounted pause other than `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` is unwritten: follow Step `number`. Otherwise:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `testAttempt` as `TEST_ATTEMPT` and `sourceChanged` as `SOURCE_CHANGED` (null stays unset).
-    2. Set `PAUSE_POINT` = `build.{from}`.
+    2. Set `PAUSE_POINT` = `build.{from}`; hold `rerunFrom` as `RERUN_FROM`.
     3. **If** `from` = `challenge` → restore the round's tasks:
        - Run Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`).
        - Run Step 11 sub-steps 2 and 5: the merge writes nothing, printing the round's open tasks.
@@ -187,12 +187,14 @@ description: "Build Feature — Autonomous implementation"
    - **If** `PAUSE_QUESTION` = `CHANGED_TESTS` → write one item per entry of `CHANGED_TESTS`, titled with its task number and test name. Each item is a planned test a code step had to change, with the step's reason and the entry's `diff` (the test's own-line diff since its baseline, shown in a diff fence). Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept the change?`
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
-   For every pause the engine records its counts as a `decision-counts` row in `{STATUS}` and prints the lines to show. `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
+   Record each pause's counts in `{STATUS}` and its display lines. `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
    ```
 
+   Hold `rerunFrom` as `RERUN_FROM` (null unless only a red gate remains).
+
    ```bash
    "{BKIT}" decisions check --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
    ```
@@ -214,7 +216,7 @@ description: "Build Feature — Autonomous implementation"
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
-   - One message = the `show` lines `decisions counts` printed, word for word (loop pauses only), then each question with no answer yet, each with its option lines, its `Recommended:` line and its `Default if unanswered:` line, then the reply line (below); plain text, not through a host question tool.
+   - Show one plain-text message, word for word: `decisions counts`'s `show` lines (loop pauses), each unanswered question with its option, `Recommended:` and `Default if unanswered:` lines, then the reply line below; plain text, not through a host question tool.
    - Offer only the file's options for each question; NEVER add one.
    - Look up facts in the repo, docs and tools, and never ask the owner for them.
    - Decide nothing on the owner's behalf. Reply with a letter per question, or "yes" to take every recommendation. "yes" never answers a `Recommended: none — {why}` question. Show the `Or say "one by one" and I'll ask them one at a time.` line only when the message asks 3 or more questions. **If** the owner replies "one by one" → ask each unanswered question in its own message, per § Human questions. Narrate `Decision pause {DECISION}: {count} question(s)` → record the wait → end turn → wait for answers:
@@ -353,6 +355,7 @@ description: "Build Feature — Autonomous implementation"
 
 7. Route — first match wins:
    - **If** `DECISION_ROUTE` = `fix` → Step 7.
+   - **If** `DECISION_ROUTE` = `retry` **and** `RERUN_FROM` = `verify` or `holistic` → run § Pending takeovers, then use `RERUN_FROM` as `rerunFrom` in **Gate rerun** step 5.
    - **If** `DECISION_ROUTE` = `retry` **and** `From: verify` → Step 9.
    - **If** `DECISION_ROUTE` = `retry` **and** `From: holistic` → Step 10 sub-step 9.
    - **If** `DECISION_ROUTE` = `retry` → Step 13.
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index b9e19deb8..ebca5196d 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -55,9 +55,9 @@ Build Feature — Autonomous implementation
     - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`), then sub-step 2, then sub-step 5.
     - **Else** → Step `number`.
-  - **Open decision:** `openDecision` is a decision file whose pause reads `OPEN`, or a `DECIDED` / `ASSUMED` one that no `build-decision` row names (the run stopped after **Decision Pause** step 6 wrote the answers). An uncounted pause other than `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` is skipped as unwritten: Step `number` follows. Resume from it:
+  - **Open decision:** `openDecision` names an `OPEN` pause, or a `DECIDED` / `ASSUMED` pause without a `build-decision` row. An uncounted pause other than `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` is unwritten: follow Step `number`. Otherwise:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `testAttempt` as `TEST_ATTEMPT` and `sourceChanged` as `SOURCE_CHANGED` (null stays unset).
-    2. Set `PAUSE_POINT` = `build.{from}`.
+    2. Set `PAUSE_POINT` = `build.{from}`; hold `rerunFrom` as `RERUN_FROM`.
     3. **If** `from` = `challenge` → restore the round's tasks:
        - Run Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`).
        - Run Step 11 sub-steps 2 and 5: the merge writes nothing, printing the round's open tasks.
@@ -186,12 +186,14 @@ Build Feature — Autonomous implementation
    - **If** `PAUSE_QUESTION` = `CHANGED_TESTS` → write one item per entry of `CHANGED_TESTS`, titled with its task number and test name. Each item is a planned test a code step had to change, with the step's reason and the entry's `diff` (the test's own-line diff since its baseline, shown in a diff fence). Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept the change?`
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
-   For every pause the engine records its counts as a `decision-counts` row in `{STATUS}` and prints the lines to show. `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
+   Record each pause's counts in `{STATUS}` and its display lines. `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
    ```
 
+   Hold `rerunFrom` as `RERUN_FROM` (null unless only a red gate remains).
+
    ```bash
    "{BKIT}" decisions check --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
    ```
@@ -213,7 +215,7 @@ Build Feature — Autonomous implementation
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
-   - One message = the `show` lines `decisions counts` printed, word for word (loop pauses only), then each question with no answer yet, each with its option lines, its `Recommended:` line and its `Default if unanswered:` line, then the reply line (below); plain text, not through a host question tool.
+   - Show one plain-text message, word for word: `decisions counts`'s `show` lines (loop pauses), each unanswered question with its option, `Recommended:` and `Default if unanswered:` lines, then the reply line below; plain text, not through a host question tool.
    - Offer only the file's options for each question; NEVER add one.
    - Look up facts in the repo, docs and tools, and never ask the owner for them.
    - Decide nothing on the owner's behalf. Reply with a letter per question, or "yes" to take every recommendation. "yes" never answers a `Recommended: none — {why}` question. Show the `Or say "one by one" and I'll ask them one at a time.` line only when the message asks 3 or more questions. **If** the owner replies "one by one" → ask each unanswered question in its own message, per § Human questions. Narrate `Decision pause {DECISION}: {count} question(s)` → record the wait → end turn → wait for answers:
@@ -352,6 +354,7 @@ Build Feature — Autonomous implementation
 
 7. Route — first match wins:
    - **If** `DECISION_ROUTE` = `fix` → Step 7.
+   - **If** `DECISION_ROUTE` = `retry` **and** `RERUN_FROM` = `verify` or `holistic` → run § Pending takeovers, then use `RERUN_FROM` as `rerunFrom` in **Gate rerun** step 5.
    - **If** `DECISION_ROUTE` = `retry` **and** `From: verify` → Step 9.
    - **If** `DECISION_ROUTE` = `retry` **and** `From: holistic` → Step 10 sub-step 9.
    - **If** `DECISION_ROUTE` = `retry` → Step 13.
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index d942b2504..c2862ac79 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -59,9 +59,9 @@ $ARGUMENTS
     - **If** `step` = `build-plan-gaps-remediate-holistic` → Step 10 sub-step 9.
     - **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`), then sub-step 2, then sub-step 5.
     - **Else** → Step `number`.
-  - **Open decision:** `openDecision` is a decision file whose pause reads `OPEN`, or a `DECIDED` / `ASSUMED` one that no `build-decision` row names (the run stopped after **Decision Pause** step 6 wrote the answers). An uncounted pause other than `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` is skipped as unwritten: Step `number` follows. Resume from it:
+  - **Open decision:** `openDecision` names an `OPEN` pause, or a `DECIDED` / `ASSUMED` pause without a `build-decision` row. An uncounted pause other than `CHALLENGE`, `CHANGED_TESTS` or `UNPROVEN` is unwritten: follow Step `number`. Otherwise:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT`, `testAttempt` as `TEST_ATTEMPT` and `sourceChanged` as `SOURCE_CHANGED` (null stays unset).
-    2. Set `PAUSE_POINT` = `build.{from}`.
+    2. Set `PAUSE_POINT` = `build.{from}`; hold `rerunFrom` as `RERUN_FROM`.
     3. **If** `from` = `challenge` → restore the round's tasks:
        - Run Step 11 sub-step 1's `counters max --point=build.challenge` block (hold `value` as `CHALLENGE_MAX`).
        - Run Step 11 sub-steps 2 and 5: the merge writes nothing, printing the round's open tasks.
@@ -190,12 +190,14 @@ $ARGUMENTS
    - **If** `PAUSE_QUESTION` = `CHANGED_TESTS` → write one item per entry of `CHANGED_TESTS`, titled with its task number and test name. Each item is a planned test a code step had to change, with the step's reason and the entry's `diff` (the test's own-line diff since its baseline, shown in a diff fence). Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept the change?`
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 
-   For every pause the engine records its counts as a `decision-counts` row in `{STATUS}` and prints the lines to show. `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
+   Record each pause's counts in `{STATUS}` and its display lines. `{COUNT_FLAGS}` = `--source-changed={SOURCE_CHANGED}` (verify or holistic), `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
    ```bash
    "{BKIT}" decisions counts --decision="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" {COUNT_FLAGS}
    ```
 
+   Hold `rerunFrom` as `RERUN_FROM` (null unless only a red gate remains).
+
    ```bash
    "{BKIT}" decisions check --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
    ```
@@ -217,7 +219,7 @@ $ARGUMENTS
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
-   - One message = the `show` lines `decisions counts` printed, word for word (loop pauses only), then each question with no answer yet, each with its option lines, its `Recommended:` line and its `Default if unanswered:` line, then the reply line (below); plain text, not through a host question tool.
+   - Show one plain-text message, word for word: `decisions counts`'s `show` lines (loop pauses), each unanswered question with its option, `Recommended:` and `Default if unanswered:` lines, then the reply line below; plain text, not through a host question tool.
    - Offer only the file's options for each question; NEVER add one.
    - Look up facts in the repo, docs and tools, and never ask the owner for them.
    - Decide nothing on the owner's behalf. Reply with a letter per question, or "yes" to take every recommendation. "yes" never answers a `Recommended: none — {why}` question. Show the `Or say "one by one" and I'll ask them one at a time.` line only when the message asks 3 or more questions. **If** the owner replies "one by one" → ask each unanswered question in its own message, per § Human questions. Narrate `Decision pause {DECISION}: {count} question(s)` → record the wait → end turn → wait for answers:
@@ -356,6 +358,7 @@ $ARGUMENTS
 
 7. Route — first match wins:
    - **If** `DECISION_ROUTE` = `fix` → Step 7.
+   - **If** `DECISION_ROUTE` = `retry` **and** `RERUN_FROM` = `verify` or `holistic` → run § Pending takeovers, then use `RERUN_FROM` as `rerunFrom` in **Gate rerun** step 5.
    - **If** `DECISION_ROUTE` = `retry` **and** `From: verify` → Step 9.
    - **If** `DECISION_ROUTE` = `retry` **and** `From: holistic` → Step 10 sub-step 9.
    - **If** `DECISION_ROUTE` = `retry` → Step 13.
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index ae638154a..b83c8b4a8 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -29,13 +29,13 @@
 // deferral per item nobody confirmed.
 import * as fs from "node:fs";
 import * as path from "node:path";
-import { appendLine, statusTimestamp } from "../../ledgers/status.js";
+import { appendLine, statusTimestamp, } from "../../ledgers/status.js";
 import { readJsonFile, readTextFile } from "../../shared/json.js";
 import { CommandError, EXIT, git } from "../lib.js";
 import { loopProgress } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { LOOPS, loopGateStep } from "./loops.js";
-import { checkProblem, decisionFileHeader, decisionItems, decisionRows, EXIT_NO_STATUS, letterAt, loopItemOf, pauseProblem, pauseStatus, parseDecisionItems, skipProblem, undecidedBesidesLoop, } from "./open-decision.js";
+import { checkProblem, decisionFileHeader, decisionItems, decisionRows, EXIT_NO_STATUS, gateRerun, letterAt, loopItemOf, pauseProblem, pauseStatus, parseDecisionItems, skipProblem, undecidedBesidesLoop, } from "./open-decision.js";
 import { classifyAt } from "./runtime.js";
 import { positiveInt, str } from "./status.js";
 /** Exit code: `apply --by=headless` left hard blockers (no recommendation) for the owner. */
@@ -121,7 +121,7 @@ function loopQuestionLines(o) {
     const letter = letterAt(o.options.indexOf(o.recommended));
     return [
         `**Q1 — ${o.title}:** ${o.question}`,
-        ...o.options.map((name, i) => `${letterAt(i)}) ${name} — ${FIXED_EFFECTS[name]}`),
+        ...o.options.map((name, i) => `${letterAt(i)}) ${name} — ${name === "Try again" && o.gateFirst ? "the gate runs again first; a fix round runs only if it is still red" : FIXED_EFFECTS[name]}`),
         `Recommended: ${letter}) ${o.recommended} — ${o.reason}`,
         `Default if unanswered: the run waits for you; taken as ${letter} when nobody can be asked`,
     ];
@@ -265,7 +265,7 @@ export const decisionsCommand = {
             },
         },
         counts: {
-            summary: "Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed, Gate, with --loop the loop question Q1; with no count flag a bare row) and print the lines the owner is shown.",
+            summary: "Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule.",
             use: "workflow",
             flags: [
                 {
@@ -302,6 +302,8 @@ export const decisionsCommand = {
                 file: "the decision file the row names",
                 questions: "number of questions in the decision file, the loop question not counted",
                 loopRecommended: "Try again | Decide | Stop (with --loop), else null",
+                gateRerun: "whether the open pause only asks to retry a red gate, using the resume rule",
+                rerunFrom: "verify | holistic | tests when gateRerun is true, else null",
                 show: "the attempt, progress, base-check and loop question lines the owner is shown",
             },
             exitCodes: {
@@ -343,9 +345,11 @@ export const decisionsCommand = {
                         ? limitUsed
                             ? `the limit is used up and the counts cannot show whether the rounds helped (${p.trendLine})`
                             : `the counts cannot show whether the rounds helped (${p.trendLine})`
-                        : loopRecommended === "Try again"
-                            ? "the last round made progress"
-                            : "another round is unlikely to close the remaining items";
+                        : p.trend === "first-round"
+                            ? "there is no earlier round to compare with"
+                            : p.trend === "closing"
+                                ? "the last round made progress"
+                                : "another round is unlikely to close the remaining items";
                     let reason = trendReason;
                     let baseLine = [];
                     if (baseCheck !== undefined) {
@@ -367,7 +371,7 @@ export const decisionsCommand = {
                             reason = `a round can fix ${b.branch} of ${b.failing}; the build will still stop on the ${b.baseRed} from \`dev\`.${unchecked} ${trendReason}`;
                         }
                         else if (b.verdict === "none") {
-                            reason = `the failures come from this branch, so a round can fix them. ${trendReason}`;
+                            reason = `none of the ${b.failing} failing tests fail on \`dev\`; the failures come from this branch or this run (a timeout, for example). ${trendReason}`;
                         }
                         else {
                             reason = `cause unknown: ${b.reason ?? "no reason given"}. ${trendReason}`;
@@ -399,13 +403,7 @@ export const decisionsCommand = {
                     };
                     lines.push(`build ${loop.point}: attempt ${attempt} of ${max}`, "", "## Progress", "", `Problems after each round: ${p.counts || "none recorded"}`, ...(p.gateCounts === undefined
                         ? []
-                        : [`${loop.gateTitle ?? "Gate"} failures after each round: ${p.gateCounts}`]), `Code changed: ${changed}`, `Strategy: ${p.lastStrategy ?? "none"} → next ${p.nextStrategy}${p.finalSpent ? " (FINAL already used)" : ""}`, `Minutes per round: ${p.minutesPerRound ?? "unknown"}`, `Trend: ${p.trend}`, ...baseLine, "", ...loopQuestionLines({
-                        title: loop.title,
-                        question: loopQuestion,
-                        options: loopOptions,
-                        recommended: loopPick,
-                        reason,
-                    }));
+                        : [`${loop.gateTitle ?? "Gate"} failures after each round: ${p.gateCounts}`]), `Code changed: ${changed}`, `Strategy: ${p.lastStrategy ?? "none"} → next ${p.nextStrategy}${p.finalSpent ? " (FINAL already used)" : ""}`, `Minutes per round: ${p.minutesPerRound ?? "unknown"}`, `Trend: ${p.trend}`, ...baseLine, "");
                     if (own === 0 && loopRecommended === "Decide")
                         loopRecommended = "Stop";
                 }
@@ -415,11 +413,23 @@ export const decisionsCommand = {
                     ...(baseCheck === undefined ? {} : { gate: "FAIL", baseCheck }),
                     ...(loopRow === undefined ? {} : { loop: loopRow }),
                 });
+                const header = decisionFileHeader(readIf, decision);
+                const rerun = gateRerun({
+                    gate: header.Gate ?? null,
+                    status: pauseStatus(readIf, decision),
+                    from: header.From ?? "",
+                }, readIf, decision);
+                if (loopRow !== undefined)
+                    lines.push(...loopQuestionLines({
+                        ...loopRow,
+                        gateFirst: rerun.rerunFrom === "verify" || rerun.rerunFrom === "holistic",
+                    }));
                 const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
                 ctx.emit({
                     file: path.relative(top, decision),
                     questions: own,
                     loopRecommended,
+                    ...rerun,
                     show: lines,
                 });
                 return EXIT.OK;
