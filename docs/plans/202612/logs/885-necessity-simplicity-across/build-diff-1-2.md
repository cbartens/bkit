diff --git a/.agents/plugins/bkit/agents/bkit-build-challenge-1.md b/.agents/plugins/bkit/agents/bkit-build-challenge-1.md
index fe7310563..0cdef312b 100644
--- a/.agents/plugins/bkit/agents/bkit-build-challenge-1.md
+++ b/.agents/plugins/bkit/agents/bkit-build-challenge-1.md
@@ -79,6 +79,7 @@ tools:
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
+   - Rate a finding `LOW` when no real path produces its input today; an accidental or attacker-triggered path keeps its `severity`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
diff --git a/.agents/plugins/bkit/agents/bkit-build-challenge-2.md b/.agents/plugins/bkit/agents/bkit-build-challenge-2.md
index 9bd2f325e..98f525aa6 100644
--- a/.agents/plugins/bkit/agents/bkit-build-challenge-2.md
+++ b/.agents/plugins/bkit/agents/bkit-build-challenge-2.md
@@ -83,6 +83,7 @@ tools:
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
+   - Rate a finding `LOW` when no real path produces its input today; an accidental or attacker-triggered path keeps its `severity`.
    - Mark `goal: unnamed-attacker` when the plan does not name the finding's attacker: built from `HIGH`, deferred at `MEDIUM`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-convert.md b/.agents/plugins/bkit/agents/bkit-build-plan-convert.md
index 5ab619459..71fae6ee5 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-convert.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-convert.md
@@ -67,7 +67,8 @@ tools:
 2. Read `docs/templates/bkit-plan.md` § `Agent Execution Runbook` for the shape of a group and of a task block, and fill them by the clauses above.
 3. Set up the plan file:
    - **If** the plan file exists → keep every section except `Agent Execution Runbook` as written (add or refresh `Documentation Consultation` from step 1), and rewrite the runbook.
-   - **Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Narrative`, `## Success Criteria` and `## Out of Scope` (word for word from the inputs when they carry them), `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
+   - **Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Narrative`, `## Success Criteria` and `## Out of Scope` (word for word from the inputs when they carry them), `## Alternative Approaches & Recommendations`, `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
+   - **If** an input carries `Smallest fix`, `How it was found` or an earlier owner choice that the first `Alternative Approaches & Recommendations` entry lacks → add it there word for word, with whether the plan takes it.
    - In both cases, carry over every end state and test that the inputs name, in their order. You may tighten them, but never weaken them.
 4. Split the work into tasks, each one a testable change, and group the tasks in build order:
    - Keep each group within the per-group plan caps that your Context names (`bkit.workflows.tasks`: tasks, and `TEST FIRST` tests in all).
diff --git a/.agents/plugins/bkit/agents/bkit-design-review-1.md b/.agents/plugins/bkit/agents/bkit-design-review-1.md
index 56c97c7fd..4f199420b 100644
--- a/.agents/plugins/bkit/agents/bkit-design-review-1.md
+++ b/.agents/plugins/bkit/agents/bkit-design-review-1.md
@@ -37,6 +37,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Smallest change:** Ask "What is the smallest change that gives the Outcome, what does it leave out, and what does it give up?" Judge by the finished system's moving parts; the owner decides.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
@@ -71,13 +72,14 @@ tools:
 6. Assess stack feasibility: whether the design is buildable with the approved stack, and under which constraints.
 7. Evaluate each library and API: maturity, footprint (e.g. bundle, binary or image size where relevant), types where the language has them, and license.
 8. Assess the integration risk: the systems touched and the blast radius, plus monorepo fit where the repo is one.
+   - **If** a design part serves no `Success Criteria` row or guards a case nobody has seen → record a necessity caveat under `CRITICAL`.
 9. Describe the PoC approach in at most 200 words.
    - **If** it cannot be described that briefly → record a size caveat under `CRITICAL`.
 10. List the unknowns and blockers that need experimentation.
 11. Set `Spike` in **Create** with `Edit` = `true` when at least one `Unknowns & Blockers` item can be settled only by running code, and `false` otherwise.
 12. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = feasible as designed, and `CRITICAL` is `None`.
-    - `CONCERNS` = `CRITICAL` lists at least one addressable caveat (a reuse caveat or a size caveat counts), and no `FAIL` condition holds.
+    - `CONCERNS` = `CRITICAL` lists at least one addressable caveat (a reuse, size or necessity caveat counts), and no `FAIL` condition holds.
     - `FAIL` = not feasible in the current stack or scope.
 
 **Output format:**
diff --git a/.agents/plugins/bkit/agents/bkit-plan-generate.md b/.agents/plugins/bkit/agents/bkit-plan-generate.md
index 928fb646a..0ba00a157 100644
--- a/.agents/plugins/bkit/agents/bkit-plan-generate.md
+++ b/.agents/plugins/bkit/agents/bkit-plan-generate.md
@@ -45,6 +45,7 @@ tools:
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
+- **Smallest alternative:** Cite the design or earlier owner choice that settles the first `Alternative Approaches & Recommendations` entry. **If** none does **and** the plan takes a larger approach → ask in `Open Questions & Assumptions`.
 - **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Pre-Flight:** Every Core item applies; a Conditional item applies when its trigger does. Record any missing required item in `Prerequisite Plans` or as an open question (default: stops at Gate 1 until you answer). Run the repo's `bkit:deps:outdated` script and check toolchain and stack CLI versions, flagging outdated ones that may block the build (a CLI and backend version mismatch often shows as an infra error). Confirm access to the files the plan needs, and record missing user information as an open question, per **Open questions** above. List the plans that must be fully built and verified first. New credentials → check the project's secret store and service-account roles; database reads or writes → confirm the schema against `docs/data-schema.md` when it is present; new logs, audit tables or traces → `docs/observability.md` when it is present; alerts or toasts → the notifications doc via `.agents/docs.md`.
@@ -64,6 +65,7 @@ tools:
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Smallest change:** Ask "What is the smallest change that gives the Outcome, what does it leave out, and what does it give up?" Judge by the finished system's moving parts; the owner decides.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
diff --git a/.agents/plugins/bkit/agents/bkit-plan-review-1.md b/.agents/plugins/bkit/agents/bkit-plan-review-1.md
index 7fdf33ef5..fb7b15d68 100644
--- a/.agents/plugins/bkit/agents/bkit-plan-review-1.md
+++ b/.agents/plugins/bkit/agents/bkit-plan-review-1.md
@@ -43,6 +43,7 @@ tools:
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Smallest change:** Ask "What is the smallest change that gives the Outcome, what does it leave out, and what does it give up?" Judge by the finished system's moving parts; the owner decides.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **No speculative scope:** Build only for the requirements at hand (YAGNI). Add no config, flags, abstraction layers or items "for the future" that nobody requested.
@@ -71,6 +72,7 @@ tools:
 6. Cross-check the plan against the architecture docs, the knowledge rows and `docs/decisions.jsonl`:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine has done the fold and you have no shell, so read its query output in `related-knowledge.md`, never the ledger file.
 7. Generate alternatives, and identify risks, edge cases and missing considerations.
+   - A smaller alternative meeting every `Success Criteria` row, which no design or owner decision rejected → `CRITICAL`: ask it in `Open Questions & Assumptions`.
 8. Build the task dependency graph from `Agent Execution Runbook`: for each task, record the artefacts it produces and consumes (file, schema migration, exported function, prior task output). Runbook order = build order.
 9. Check each consumed artefact:
    - An artefact produced by an earlier task, or already in the repo, is in order.
diff --git a/.agents/plugins/bkit/skills/bkit-design/SKILL.md b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
index 7ad503bad..fbadbba7d 100644
--- a/.agents/plugins/bkit/skills/bkit-design/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
@@ -234,6 +234,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
      - Ask only what they leave open, or what the issue text has changed since.
    - Map the open decisions as a tree: each decision branches into the decisions that depend on it. The frontier is every unsettled decision whose prerequisites are settled.
    - Ask the whole frontier as one turn, in one message. A question that depends on another in the same turn waits for a later turn.
+   - **If** a smaller change than the issue as written would give the Outcome → ask it as `Q1` of the first turn, each option naming what it leaves out and gives up.
    - For each question:
      - Write `**Q{n} — {title}:** {question}`, then one option per line, lettered `A)`, `B)`, `C)` (`A) {option} — {what happens if you pick it}`), then `Recommended: A) {answer} — {why}` and `Default if unanswered: the design assumes A`, each on its own line.
      - Number the questions from `Q1` across turns, and word each so "yes" accepts the recommendation.
diff --git a/.agents/rules.md b/.agents/rules.md
index 14501e62c..0ac6c42e3 100644
--- a/.agents/rules.md
+++ b/.agents/rules.md
@@ -23,6 +23,7 @@
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Smallest change:** Ask "What is the smallest change that gives the Outcome, what does it leave out, and what does it give up?" Judge by the finished system's moving parts; the owner decides.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
diff --git a/.agents/skills/bkit-design/SKILL.md b/.agents/skills/bkit-design/SKILL.md
index 3a34ed1c3..0f3dfb037 100644
--- a/.agents/skills/bkit-design/SKILL.md
+++ b/.agents/skills/bkit-design/SKILL.md
@@ -235,6 +235,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
      - Ask only what they leave open, or what the issue text has changed since.
    - Map the open decisions as a tree: each decision branches into the decisions that depend on it. The frontier is every unsettled decision whose prerequisites are settled.
    - Ask the whole frontier as one turn, in one message. A question that depends on another in the same turn waits for a later turn.
+   - **If** a smaller change than the issue as written would give the Outcome → ask it as `Q1` of the first turn, each option naming what it leaves out and gives up.
    - For each question:
      - Write `**Q{n} — {title}:** {question}`, then one option per line, lettered `A)`, `B)`, `C)` (`A) {option} — {what happens if you pick it}`), then `Recommended: A) {answer} — {why}` and `Default if unanswered: the design assumes A`, each on its own line.
      - Number the questions from `Q1` across turns, and word each so "yes" accepts the recommendation.
diff --git a/.bkit/core/.agents/rules.md b/.bkit/core/.agents/rules.md
index e4da61deb..31ddc18b0 100644
--- a/.bkit/core/.agents/rules.md
+++ b/.bkit/core/.agents/rules.md
@@ -23,6 +23,7 @@
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Smallest change:** Ask "What is the smallest change that gives the Outcome, what does it leave out, and what does it give up?" Judge by the finished system's moving parts; the owner decides.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
diff --git a/.bkit/core/.bkit/templates.md b/.bkit/core/.bkit/templates.md
index 4c4e8ab20..8c2db2672 100644
--- a/.bkit/core/.bkit/templates.md
+++ b/.bkit/core/.bkit/templates.md
@@ -659,9 +659,9 @@ Issues are the first input every workflow reads. Three shipped starters expose *
 <!-- prettier-ignore -->
 | Form | Chooser, `type` & `labels` | Use when | Next step | Asks for |
 | --- | --- | --- | --- | --- |
-| `bkit-feature.yml` | **Feature** · `type: Feature` · `["feature"]` | Framing an observable user outcome; a settled or plan-ready Feature can also use the change headings from `bkit-task.yml` while keeping `type: Feature` and `feature` | `/bkit-design #N` when open-ended exploration or a multi-PR split needing `Suggested Plans` remains; `/bkit-build #N` (default for settled single-PR work of `<= 10` tasks) after settling 1-3 bounded questions upfront; `/bkit-plan #N` when a planning trigger applies | problem, outcome, success criteria, constraints and non-goals, decisions already made, open questions |
-| `bkit-task.yml` | **Task** · `type: Task` · `["task"]` | What to build and "done" are known (after settling any 1-3 bounded questions or obvious defaults upfront) | `/bkit-build #N` (default for settled single-PR work, including the `<= 10`-task tie-breaker), or `/bkit-plan #N` when reserved planning triggers apply: multi-step workflow handoff changes, schema or API breaks needing a migration or compatibility plan, `> 10` tasks, or explicit pre-build human review (`.bkit/workflows.md` § When to Run) | the plan in short: narrative, success criteria, edge cases, test matrix, tasks packed into the fewest groups within `bkit.workflows.tasks` caps (`maxPerGroup` default 5, `maxTestsPerGroup` default 25, `maxTestsPerTask` default 10, `maxTestFilesPerTask` default 3) without splitting off a 0-test docs or rebuild tail group when the preceding group has room (`CREATE` / `READ` / `UPDATE` / `DELETE`, `DEPENDS ON`, `DONE WHEN`, `TEST FIRST`, `TEST EXCEPTION`), breaking changes and names, out of scope |
-| `bkit-bug.yml` | **Bug** · `type: Bug` · `["bug"]` | Something does not work | a test or CI run already fails → `/bkit-debug #N`; nothing fails yet → `/bkit-debug #N [repro]` (`[soak]` if intermittent) | failing test or CI run (`none yet` if needed), what happened, what should happen, repro steps, how often, affected area, where and when, evidence |
+| `bkit-feature.yml` | **Feature** · `type: Feature` · `["feature"]` | Framing an observable user outcome; a settled or plan-ready Feature can also use the change headings from `bkit-task.yml` while keeping `type: Feature` and `feature` | `/bkit-design #N` when open-ended exploration or a multi-PR split needing `Suggested Plans` remains; `/bkit-build #N` (default for settled single-PR work of `<= 10` tasks) after settling 1-3 bounded questions upfront; `/bkit-plan #N` when a planning trigger applies | problem, outcome, success criteria, constraints and non-goals, decisions already made, open questions, smallest fix, how it was found |
+| `bkit-task.yml` | **Task** · `type: Task` · `["task"]` | What to build and "done" are known (after settling any 1-3 bounded questions or obvious defaults upfront) | `/bkit-build #N` (default for settled single-PR work, including the `<= 10`-task tie-breaker), or `/bkit-plan #N` when reserved planning triggers apply: multi-step workflow handoff changes, schema or API breaks needing a migration or compatibility plan, `> 10` tasks, or explicit pre-build human review (`.bkit/workflows.md` § When to Run) | the plan in short: narrative, success criteria, edge cases, test matrix, tasks packed into the fewest groups within `bkit.workflows.tasks` caps (`maxPerGroup` default 5, `maxTestsPerGroup` default 25, `maxTestsPerTask` default 10, `maxTestFilesPerTask` default 3) without splitting off a 0-test docs or rebuild tail group when the preceding group has room (`CREATE` / `READ` / `UPDATE` / `DELETE`, `DEPENDS ON`, `DONE WHEN`, `TEST FIRST`, `TEST EXCEPTION`), breaking changes and names, out of scope, smallest fix, how it was found |
+| `bkit-bug.yml` | **Bug** · `type: Bug` · `["bug"]` | Something does not work | a test or CI run already fails → `/bkit-debug #N`; nothing fails yet → `/bkit-debug #N [repro]` (`[soak]` if intermittent) | failing test or CI run (`none yet` if needed), what happened, what should happen, repro steps, how often, affected area, where and when, evidence, smallest fix, how it was found |
 
 - Every form opens with `Filing guide: [How to organise work in the tracker](<guide URL>).` before the first input. Replace `<guide URL>` (and add the issue key) once the project adopts its local tracker guide, or delete the line if the project does not adopt one.
 - Every form ends with References. `bkit-task.yml` shows the lines workflows read: `**Parent design:**` and `**Audit reports:**` (plan), and the blocked-by block (build). Other references are not fetched. Write exact paths, ledger `key`s and `#N — title`.
diff --git a/.bkit/core/.bkit/trackers.md b/.bkit/core/.bkit/trackers.md
index d1ad3cff3..a1145df51 100644
--- a/.bkit/core/.bkit/trackers.md
+++ b/.bkit/core/.bkit/trackers.md
@@ -156,14 +156,15 @@ Workflows read an issue's body and comments (`bkit issues text`), never its titl
 - Reserve `/bkit-plan` (`next:plan`) for concrete triggers: multi-step workflow handoff changes (artifacts, verdicts or resume contracts passed between steps or subagents, not a single step calling a CLI verb or config key), schema or API breaks needing a migration or compatibility plan (not a settled behaviour change), `> 10` tasks, or explicit pre-build human review (`.bkit/workflows.md` § When to Run).
 - Choose `/bkit-design` (`idea` shape, `next:design`) from the work alone (open-ended exploration where options need deep research, or multi-PR splits needing `Suggested Plans`), never from whether a human is live (attended or unattended mode).
 - When 1-3 bounded questions remain before a workflow starts, propose any obvious default, ask the human upfront, wait for the answers if needed, record the decisions in the issue, write `### Tasks` and go straight to `/bkit-build` (or `/bkit-plan` only when a trigger above applies). Never defer 1-3 minor or obvious defaults to `/bkit-plan`.
+- Every shape asks for `Smallest fix` (the smallest change that gives the outcome, what it leaves out and what it gives up) and `How it was found` (seen on a real run, or found only by reading code). Both are optional; workflows carry an answer forward and never ask again for one already given.
 - Add no unscheduled mid-workflow pauses, while keeping scheduled decision points (such as `/bkit-design` Step 3 — Grill) as defined.
 
 <!-- prettier-ignore -->
 | Shape | When | Next command | Sections (**required**) |
 | --- | --- | --- | --- |
-| idea | open-ended exploration needing deep option research, or multi-PR split needing `Suggested Plans`, chosen by the work alone rather than live attendance | `/bkit-design #N` (`next:design`) | **Problem**, **Outcome**, Success criteria, Constraints and non-goals, Decisions already made, Open questions, References |
-| change | what to build + how to tell done both known, after settling any 1-3 bounded questions or obvious defaults upfront | `/bkit-build #N` (`next:build`, default for settled single-PR work, including tie-breaker at `<= 10` tasks); `/bkit-plan #N` (`next:plan`) only on multi-step workflow handoff changes, schema or API breaks needing a migration or compatibility plan, `> 10` tasks, or explicit pre-build human review | **Narrative**, **Success Criteria**, Edge Cases, **Derived Test Matrix**, **Tasks**, Open Questions & Assumptions, Breaking Changes & Naming, Out of Scope, References |
-| bug | worked / should work, does not | test or CI run already fails → `/bkit-debug #N` on branch fix lands on (`[soak]` if intermittent); nothing fails → `/bkit-debug #N [repro]` (failing test first; `[soak]` too if intermittent) | **Failing test or CI run** (`none yet` allowed), **What happened**, **What should happen**, **Steps to reproduce**, How often, Affected area, Where and when, Evidence, References |
+| idea | open-ended exploration needing deep option research, or multi-PR split needing `Suggested Plans`, chosen by the work alone rather than live attendance | `/bkit-design #N` (`next:design`) | **Problem**, **Outcome**, Success criteria, Constraints and non-goals, Decisions already made, Open questions, Smallest fix, How it was found, References |
+| change | what to build + how to tell done both known, after settling any 1-3 bounded questions or obvious defaults upfront | `/bkit-build #N` (`next:build`, default for settled single-PR work, including tie-breaker at `<= 10` tasks); `/bkit-plan #N` (`next:plan`) only on multi-step workflow handoff changes, schema or API breaks needing a migration or compatibility plan, `> 10` tasks, or explicit pre-build human review | **Narrative**, **Success Criteria**, Edge Cases, **Derived Test Matrix**, **Tasks**, Open Questions & Assumptions, Breaking Changes & Naming, Out of Scope, Smallest fix, How it was found, References |
+| bug | worked / should work, does not | test or CI run already fails → `/bkit-debug #N` on branch fix lands on (`[soak]` if intermittent); nothing fails → `/bkit-debug #N [repro]` (failing test first; `[soak]` too if intermittent) | **Failing test or CI run** (`none yet` allowed), **What happened**, **What should happen**, **Steps to reproduce**, How often, Affected area, Where and when, Evidence, Smallest fix, How it was found, References |
 
 **Change shape syntax** (the plan keeps it word for word):
 
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index ab7fc09b4..e39f89af2 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -937,7 +937,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | --- | --- | --- | --- | --- |
 | 1 — Start Workflow | — | tracker issue | `.lock`, tracker comment | Fetch `origin/dev`. Resolve `{ISSUE_ID}` with `bkit fids parse --prompt-file` (an explicit form — `issue #N` / `issue KEY`, a tracker tag, a tracker URL into this repo / team / site, `<id>` — beats a bare `#N` / key mention; a URL elsewhere counts as neither; two distinct candidates → exit 8 → a `Q1 — Issue` question (one option per candidate, no recommendation), re-run on the owner's pick; no match → `bkit fids parse --branch` on a named `FID` / `feat/{FID}` branch, else issue-less: warning, issue-tied tracker calls skipped; never create; non-slug branch suffix → an `Action needed` line), set label `bkit:design`, state `In Progress` (skipped issue-less). no commits on `dev` — `status.jsonl` init + `start-workflow` step entry deferred to Step 2 inside the worktree. |
 | 2 — Worktree Setup | — | repo | `.worktrees/{FID}`, `bkit.workflows.worktree.copy` files, `design-input-{RUN}.md` | `bkit worktrees setup`: create `feat/{FID}` off a freshly fetched `origin/dev` (local `dev` when it is ahead), resume it, or adopt the current branch in place; dependencies installed (install failure → **Failure Path**). `baseSha` → `runtime-resolved` row (§ Anchor Block). |
-| 3 — Grill | — | `design-input-{RUN}.md`, newest earlier-run `design-grill-*.md` | `design-grill-{RUN}.md`, `Grill decisions` section appended to `design-input-{RUN}.md`, tracker comment (`--comment-body`) | Orchestrator interviews the human before any design work. Method adapted from Matt Pocock's `grilling` skill (MIT, https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling). Open decisions mapped as a tree; each turn asks the whole frontier (every decision whose prerequisites are settled), numbered, each with a recommended answer worded so "yes" accepts it; plain text, no host question tool. Orchestrator looks up facts; only decisions go to the human. Decision turns stop on an empty frontier, a human stop, or `design.grill.maxTurns` - 1 turns (default 6). The last turn asked is always the draft scenario turn, counted in `maxTurns`: the orchestrator drafts the acceptance scenario (`Narrative`, `Success Criteria`, `Key Edge Cases`, `Process Sketch` — the four parts of the design's `Acceptance Scenario`) from the whole context — session prompt, issue description and comments, answers, looked-up facts — shows it in full, and asks one question per part it inferred plus a final accept question; an answer that opens new decisions returns to the decision turns while turns remain. Agreed answers → `Settled`; unanswered at stop → `Assumed, not confirmed`; "don't know" → `Open`. The draft lands under `### Draft Acceptance Scenario` behind a `DRAFT only` first line saying whether a human reviewed it; a human stop skips the draft turn and records the draft unreviewed. `bkit-design-generate` starts its `Acceptance Scenario` from the draft and records each change as a `Decisions` row, with no further confirmation item: the human reviews the scenario again at the plan's `Acceptance Scenario confirmed` box. The plan reads the design, never the draft. An earlier run's `Settled` entries stay settled and its draft is the starting draft. `grill=false` in the session prompt skips the interview; the artifact then reads `Skipped (grill=false).` `grill=true` runs it and asks the human even with `design.grill.ask` false. `ask` false, or `runtimeHeadless` = true (`bkit counters max --point=design.grill` prints `ask` false) → no question asked, no turn ended: the tree is walked taking each recommended answer as given, every new answer lands in `Assumed, not confirmed`, the draft scenario is written unreviewed, and the artifact carries a `No human interviewed this run` line. Grill assumptions are recorded as `decision-answer` rows and listed in the design and ship summaries, never asked. The ideate triplet, generate and both reviewers read the section through `design-input-{RUN}.md`. A `bkit-cloud.yml` `workflow_dispatch` run is headless. |
+| 3 — Grill | — | `design-input-{RUN}.md`, newest earlier-run `design-grill-*.md` | `design-grill-{RUN}.md`, `Grill decisions` section appended to `design-input-{RUN}.md`, tracker comment (`--comment-body`) | Orchestrator interviews the human before any design work. Method adapted from Matt Pocock's `grilling` skill (MIT, https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling). Open decisions mapped as a tree; each turn asks the whole frontier (every decision whose prerequisites are settled), numbered, each with a recommended answer worded so "yes" accepts it; plain text, no host question tool. Orchestrator looks up facts; only decisions go to the human. An undecided smaller change than the issue as written is `Q1` of the first turn. Decision turns stop on an empty frontier, a human stop, or `design.grill.maxTurns` - 1 turns (default 6). The last turn asked is always the draft scenario turn, counted in `maxTurns`: the orchestrator drafts the acceptance scenario (`Narrative`, `Success Criteria`, `Key Edge Cases`, `Process Sketch` — the four parts of the design's `Acceptance Scenario`) from the whole context — session prompt, issue description and comments, answers, looked-up facts — shows it in full, and asks one question per part it inferred plus a final accept question; an answer that opens new decisions returns to the decision turns while turns remain. Agreed answers → `Settled`; unanswered at stop → `Assumed, not confirmed`; "don't know" → `Open`. The draft lands under `### Draft Acceptance Scenario` behind a `DRAFT only` first line saying whether a human reviewed it; a human stop skips the draft turn and records the draft unreviewed. `bkit-design-generate` starts its `Acceptance Scenario` from the draft and records each change as a `Decisions` row, with no further confirmation item: the human reviews the scenario again at the plan's `Acceptance Scenario confirmed` box. The plan reads the design, never the draft. An earlier run's `Settled` entries stay settled and its draft is the starting draft. `grill=false` in the session prompt skips the interview; the artifact then reads `Skipped (grill=false).` `grill=true` runs it and asks the human even with `design.grill.ask` false. `ask` false, or `runtimeHeadless` = true (`bkit counters max --point=design.grill` prints `ask` false) → no question asked, no turn ended: the tree is walked taking each recommended answer as given, every new answer lands in `Assumed, not confirmed`, the draft scenario is written unreviewed, and the artifact carries a `No human interviewed this run` line. Grill assumptions are recorded as `decision-answer` rows and listed in the design and ship summaries, never asked. The ideate triplet, generate and both reviewers read the section through `design-input-{RUN}.md`. A `bkit-cloud.yml` `workflow_dispatch` run is headless. |
 | 4 — Brainstorm & Ideate | `@bkit-design-brainstorm-ideate-1`, `-2`, `-3` (parallel triplet) | `design-input-{RUN}.md` | `design-brainstorm-ideate-1.md`, `-2.md`, `-3.md` | Pragmatic / optimal-tradeoff / risk-premortem lenses; effort-tier diversity (`high`/`medium`/`high`); sibling-blind. |
 | 5 — Generate Design | `@bkit-design-generate` | `design-input-{RUN}.md` (carries the `Grill decisions` section), all three brainstorms, `related-issues.md`, superseded `{YYYYMM}/{FID}-design.md` (if any) | `design-v1-draft.md` (versioned draft) | First write of deliverable design doc. Superseded design = context only, never a constraint; supplied here only — not to the sibling-blind ideate triplet. |
 | 6 — Design Review | `@bkit-design-review-1`, `@bkit-design-review-2` (parallel) | `design-v1-draft.md`, `design-input-{RUN}.md` | `design-review-1.md`, `design-review-2.md` (opinion-only logs) | Effort-tier diversity (high vs medium); sibling-blind. `REVIEW_VERDICT` = worst of two. FAIL → Failure Path. `REVIEW_SPIKE` = `Spike` header from `design-review-1.md` only. |
diff --git a/.bkit/core/docs/templates/bkit-audit-issues.md b/.bkit/core/docs/templates/bkit-audit-issues.md
index fa2568bcd..d29aba7ea 100644
--- a/.bkit/core/docs/templates/bkit-audit-issues.md
+++ b/.bkit/core/docs/templates/bkit-audit-issues.md
@@ -161,7 +161,7 @@ Judge a Feature's phase on feature-wide evidence: its open and closed children,
 
 - [ ] **Step 1 — Previous Run:** **Done when:** `Previous Run` holds the closure rate, or the run is marked baseline.
 - [ ] **Step 2 — Board:** Read every item. Check that the read was not truncated: the count is below the limit. **If** the count is at the limit → raise the limit and read again. Record the lane names, and the size and priority field ids and option ids, from the live field list. An unused numeric estimate field stays unused, and the size field is the estimate. For membership, diff the open-issue list against the board. An open issue not on the board is off-board. A closed issue outside the done lane is a stale card. List each one by number. Off-board issues stay in scope: Steps 3-10 treat each one as an item with no lane, size or priority. **Done when:** the item count, lanes, field ids, off-board issues and stale cards are in `Board`, or `N/A` is recorded → **STOP**.
-- [ ] **Step 3 — Triage:** Read every open issue, not only its title. A short prefix of the body is enough when the summary comes first. Read umbrella and milestone issues in full. While reading, mark these. Stale: no activity for 90 days, and the body is no longer true of the code or plan. A standing issue is never stale for age. Duplicate: the same change filed twice, or one change wholly inside another. Won't-do candidate: `Low` on 3 or more passes and still true, standing issues excluded. Not ready: a ready-lane item missing acceptance criteria, a defect reproduction or a test to write. A not-ready item still gets a size and a priority. Note each Rule 1 override, with its label correction, for Step 6. List each stale or duplicate issue with its merge target or stale reason. Closing is the owner's decision, and this run does not close. **If** this is a monthly clock pass → check stale issues only. **Done when:** `Triage` lists the stale, duplicate, won't-do and not-ready issues, and the overrides to rank.
+- [ ] **Step 3 — Triage:** Read every open issue, not only its title. A short prefix of the body is enough when the summary comes first. Read umbrella and milestone issues in full. While reading, mark these. Stale: no activity for 90 days, and the body is no longer true of the code or plan. A standing issue is never stale for age. Duplicate: the same change filed twice, or one change wholly inside another. Won't-do candidate: `Low` on 3 or more passes and still true, standing issues excluded. Not ready: a ready-lane item missing acceptance criteria, a defect reproduction or a test to write. Also list, as a readiness note only, each open issue with no `Smallest fix` line or no line saying whether it was seen on a real run or found by reading code; this changes no ranking and writes nothing to the tracker. A not-ready item still gets a size and a priority. Note each Rule 1 override, with its label correction, for Step 6. List each stale or duplicate issue with its merge target or stale reason. Closing is the owner's decision, and this run does not close. **If** this is a monthly clock pass → check stale issues only. **Done when:** `Triage` lists the stale, duplicate, won't-do and not-ready issues, and the overrides to rank.
 - [ ] **Step 4 — Links:** For each open issue, record its parent, milestone and blocked-by links.
   - For blocked-by, read all three sources: structured links (`Link API`), the body block the build gates on (e.g., GitHub `###### bkit:blocked-by start` / `end`), and body prose ("blocked by #N", "after #N").
   - Flag these:
diff --git a/.bkit/core/docs/templates/bkit-plan.md b/.bkit/core/docs/templates/bkit-plan.md
index 2e2991ce9..404e7cbbd 100644
--- a/.bkit/core/docs/templates/bkit-plan.md
+++ b/.bkit/core/docs/templates/bkit-plan.md
@@ -118,7 +118,7 @@ _e.g.,_ **WHEN** a user submits the form with a valid file **→ THEN** it is qu
 
 ## Alternative Approaches & Recommendations
 
-[The paths rejected and why, and recommendations for a future phase. Initially set to `PENDING`.]
+[The paths rejected and why, and recommendations for a future phase. The first entry names the smallest approach, what it leaves out, what it gives up and whether the plan takes it. Initially set to `PENDING`.]
 
 ## Out of Scope
 
diff --git a/.bkit/core/engine/audits/templates/templates-content.test.ts b/.bkit/core/engine/audits/templates/templates-content.test.ts
index c996b98ff..da7e9c103 100644
--- a/.bkit/core/engine/audits/templates/templates-content.test.ts
+++ b/.bkit/core/engine/audits/templates/templates-content.test.ts
@@ -1389,6 +1389,31 @@ function findStyledMermaidDocsOutsideGuide(): string[] {
   );
 }
 
+function issueFormDiscoveryGaps(dir: string, file: string): string[] {
+  const where = `${dir}/${file}`;
+  const filePath = path.resolve(dir, file);
+  if (!fs.existsSync(filePath)) return [`${where}: file missing`];
+  const form = parseYamlText(fs.readFileSync(filePath, "utf-8")) as ParsedIssueForm;
+  const inputs = (form.body ?? []).filter((item) => item.type !== "markdown");
+  const gaps: string[] = [];
+  if (!inputs.some((item) => /^smallest fix$/i.test((item.attributes?.label ?? "").trim()))) {
+    gaps.push(`${where}: no "Smallest fix" field`);
+  }
+  const discovery = inputs.filter((item) => {
+    const label = item.attributes?.label ?? "";
+    const text = `${label} ${item.attributes?.description ?? ""}`;
+    return (
+      label.trim().toLowerCase() !== "evidence" &&
+      /\b(?:real|actual) run\b|\bobserved\b|\bseen\b/i.test(text) &&
+      /\b(?:reading|read)\b[^.]{0,40}\bcode\b|\bcode[- ]reading\b/i.test(text)
+    );
+  });
+  if (discovery.length === 0) {
+    gaps.push(`${where}: no field separating a real-run observation from a code-reading finding`);
+  }
+  return gaps;
+}
+
 function formIntroMarkdown(form: ParsedIssueForm): string {
   return form.body?.[0]?.attributes?.value ?? "";
 }
@@ -1691,6 +1716,8 @@ describe("shipped GitHub issue form starters (#1079)", () => {
       "Constraints and non-goals",
       "Decisions already made",
       "Open questions",
+      "Smallest fix",
+      "How it was found",
       "References",
     ]);
     expect(formRequiredLabels(feature)).toEqual(["Problem", "Outcome"]);
@@ -1704,6 +1731,8 @@ describe("shipped GitHub issue form starters (#1079)", () => {
       "Open Questions & Assumptions",
       "Breaking Changes & Naming",
       "Out of Scope",
+      "Smallest fix",
+      "How it was found",
       "References",
     ]);
     expect(formRequiredLabels(task)).toEqual([
@@ -1722,6 +1751,8 @@ describe("shipped GitHub issue form starters (#1079)", () => {
       "Affected area",
       "Where and when",
       "Evidence",
+      "Smallest fix",
+      "How it was found",
       "References",
     ]);
     expect(formRequiredLabels(bug)).toEqual([
@@ -1732,6 +1763,19 @@ describe("shipped GitHub issue form starters (#1079)", () => {
     ]);
     expect(formFieldDescription(bug, "Failing test or CI run")).toContain("none yet");
 
+    const adoptedPairs: [string, ParsedIssueForm][] = [
+      ["bkit-idea.yml", feature],
+      ["bkit-change.yml", task],
+      ["bkit-bug.yml", bug],
+    ];
+    for (const [filename, shipped] of adoptedPairs) {
+      const adoptedPath = path.resolve(".github/ISSUE_TEMPLATE", filename);
+      expect(fs.existsSync(adoptedPath), `${filename} missing`).toBe(true);
+      const adopted = parseYamlText(fs.readFileSync(adoptedPath, "utf-8")) as ParsedIssueForm;
+      expect(formInputLabels(adopted), filename).toEqual(formInputLabels(shipped));
+      expect(formRequiredLabels(adopted), filename).toEqual(formRequiredLabels(shipped));
+    }
+
     const taskIntro = formIntroMarkdown(task);
     const buildIdx = taskIntro.indexOf("/bkit-build");
     const planIdx = taskIntro.indexOf("/bkit-plan");
@@ -1768,6 +1812,19 @@ describe("shipped GitHub issue form starters (#1079)", () => {
     expect(formsSection).toContain("bkit.workflows.tasks");
   });
 
+  it("shipped and adopted issue forms capture smallest fix and discovery evidence", () => {
+    const forms: Array<[string, string]> = [
+      [".bkit/templates/.github/ISSUE_TEMPLATE", "bkit-feature.yml"],
+      [".bkit/templates/.github/ISSUE_TEMPLATE", "bkit-task.yml"],
+      [".bkit/templates/.github/ISSUE_TEMPLATE", "bkit-bug.yml"],
+      [".github/ISSUE_TEMPLATE", "bkit-idea.yml"],
+      [".github/ISSUE_TEMPLATE", "bkit-change.yml"],
+      [".github/ISSUE_TEMPLATE", "bkit-bug.yml"],
+    ];
+    const gaps = forms.flatMap(([dir, file]) => issueFormDiscoveryGaps(dir, file));
+    expect(gaps).toEqual([]);
+  });
+
   it("a settled Feature can use change evidence and enter planning", () => {
     const feature = readShippedIssueForm("bkit-feature.yml");
     const featureIntro = formIntroMarkdown(feature);
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index e9a4ebdbd..d357f85ed 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -127,8 +127,9 @@ describe("challenge round 1 workflow findings", () => {
         );
         const lines = close.split("\n");
         const writeAt = lines
-          .map((line, i) => (line.includes("issues labels --write --next=") ? i : -1))
-          .filter((i) => i >= 0);
+          .map((line, i) => ({ line, i }))
+          .filter(({ line }) => line.includes("issues labels --write --next="))
+          .map(({ i }) => i);
         expect(writeAt.length, `${phase}/${tracker}`).toBeGreaterThan(0);
         for (const at of writeAt) {
           const window = lines.slice(Math.max(0, at - 12), at + 1);
@@ -151,15 +152,12 @@ describe("challenge round 1 workflow findings", () => {
       for (const tracker of ["github", "linear", "jira"] as const) {
         const rendered = substituteWorkflow(workflow(name), tracker).output;
         for (const line of rendered.split("\n")) {
-          let from = line.indexOf("`{LABEL_FLAGS}` =");
-          while (from >= 0) {
+          for (const tail of line.split("`{LABEL_FLAGS}` =").slice(1)) {
             seen += 1;
-            const next = line.indexOf("`{LABEL_FLAGS}` =", from + 1);
-            const def = line.slice(from, next >= 0 ? next : undefined);
+            const def = `\`{LABEL_FLAGS}\` =${tail}`;
             expect(def, `${name}/${tracker}`).toContain("--label='<name>'");
             expect(def, `${name}/${tracker}`).toContain("'\\''");
             expect(def, `${name}/${tracker}`).not.toContain("--label=<name>");
-            from = next;
           }
         }
       }
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
index 6679d9a7f..bb8cfa749 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
@@ -196,6 +196,7 @@ _No tracker connected, skip step._
      - Ask only what they leave open, or what the issue text has changed since.
    - Map the open decisions as a tree: each decision branches into the decisions that depend on it. The frontier is every unsettled decision whose prerequisites are settled.
    - Ask the whole frontier as one turn, in one message. A question that depends on another in the same turn waits for a later turn.
+   - **If** a smaller change than the issue as written would give the Outcome → ask it as `Q1` of the first turn, each option naming what it leaves out and gives up.
    - For each question:
      - Write `**Q{n} — {title}:** {question}`, then one option per line, lettered `A)`, `B)`, `C)` (`A) {option} — {what happens if you pick it}`), then `Recommended: A) {answer} — {why}` and `Default if unanswered: the design assumes A`, each on its own line.
      - Number the questions from `Q1` across turns, and word each so "yes" accepts the recommendation.
diff --git a/.bkit/core/prompts/bkit-build-challenge-1.md b/.bkit/core/prompts/bkit-build-challenge-1.md
index 2f04c09c6..0cb25b6e4 100644
--- a/.bkit/core/prompts/bkit-build-challenge-1.md
+++ b/.bkit/core/prompts/bkit-build-challenge-1.md
@@ -81,6 +81,7 @@ autoCompactWindow: 300000
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
+   - Rate a finding `LOW` when no real path produces its input today; an accidental or attacker-triggered path keeps its `severity`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
diff --git a/.bkit/core/prompts/bkit-build-challenge-2.md b/.bkit/core/prompts/bkit-build-challenge-2.md
index 030ce57bb..a6967f2f0 100644
--- a/.bkit/core/prompts/bkit-build-challenge-2.md
+++ b/.bkit/core/prompts/bkit-build-challenge-2.md
@@ -85,6 +85,7 @@ autoCompactWindow: 300000
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
+   - Rate a finding `LOW` when no real path produces its input today; an accidental or attacker-triggered path keeps its `severity`.
    - Mark `goal: unnamed-attacker` when the plan does not name the finding's attacker: built from `HIGH`, deferred at `MEDIUM`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
diff --git a/.bkit/core/prompts/bkit-build-plan-convert.md b/.bkit/core/prompts/bkit-build-plan-convert.md
index e51f1c1d6..0dbe02f02 100644
--- a/.bkit/core/prompts/bkit-build-plan-convert.md
+++ b/.bkit/core/prompts/bkit-build-plan-convert.md
@@ -69,7 +69,8 @@ autoCompactWindow: 300000
 2. Read `docs/templates/bkit-plan.md` § `Agent Execution Runbook` for the shape of a group and of a task block, and fill them by the clauses above.
 3. Set up the plan file:
    - **If** the plan file exists → keep every section except `Agent Execution Runbook` as written (add or refresh `Documentation Consultation` from step 1), and rewrite the runbook.
-   - **Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Narrative`, `## Success Criteria` and `## Out of Scope` (word for word from the inputs when they carry them), `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
+   - **Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Narrative`, `## Success Criteria` and `## Out of Scope` (word for word from the inputs when they carry them), `## Alternative Approaches & Recommendations`, `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
+   - **If** an input carries `Smallest fix`, `How it was found` or an earlier owner choice that the first `Alternative Approaches & Recommendations` entry lacks → add it there word for word, with whether the plan takes it.
    - In both cases, carry over every end state and test that the inputs name, in their order. You may tighten them, but never weaken them.
 4. Split the work into tasks, each one a testable change, and group the tasks in build order:
    - Keep each group within the per-group plan caps that your Context names (`bkit.workflows.tasks`: tasks, and `TEST FIRST` tests in all).
diff --git a/.bkit/core/prompts/bkit-design-review-1.md b/.bkit/core/prompts/bkit-design-review-1.md
index a241f0b01..75c1f210a 100644
--- a/.bkit/core/prompts/bkit-design-review-1.md
+++ b/.bkit/core/prompts/bkit-design-review-1.md
@@ -39,6 +39,7 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Smallest change:** Ask "What is the smallest change that gives the Outcome, what does it leave out, and what does it give up?" Judge by the finished system's moving parts; the owner decides.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
@@ -73,13 +74,14 @@ autoCompactWindow: 300000
 6. Assess stack feasibility: whether the design is buildable with the approved stack, and under which constraints.
 7. Evaluate each library and API: maturity, footprint (e.g. bundle, binary or image size where relevant), types where the language has them, and license.
 8. Assess the integration risk: the systems touched and the blast radius, plus monorepo fit where the repo is one.
+   - **If** a design part serves no `Success Criteria` row or guards a case nobody has seen → record a necessity caveat under `CRITICAL`.
 9. Describe the PoC approach in at most 200 words.
    - **If** it cannot be described that briefly → record a size caveat under `CRITICAL`.
 10. List the unknowns and blockers that need experimentation.
 11. Set `Spike` in **Create** with `Edit` = `true` when at least one `Unknowns & Blockers` item can be settled only by running code, and `false` otherwise.
 12. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = feasible as designed, and `CRITICAL` is `None`.
-    - `CONCERNS` = `CRITICAL` lists at least one addressable caveat (a reuse caveat or a size caveat counts), and no `FAIL` condition holds.
+    - `CONCERNS` = `CRITICAL` lists at least one addressable caveat (a reuse, size or necessity caveat counts), and no `FAIL` condition holds.
     - `FAIL` = not feasible in the current stack or scope.
 
 **Output format:**
diff --git a/.bkit/core/prompts/bkit-plan-generate.md b/.bkit/core/prompts/bkit-plan-generate.md
index 37ba3c366..2439f8fe5 100644
--- a/.bkit/core/prompts/bkit-plan-generate.md
+++ b/.bkit/core/prompts/bkit-plan-generate.md
@@ -47,6 +47,7 @@ autoCompactWindow: 300000
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
+- **Smallest alternative:** Cite the design or earlier owner choice that settles the first `Alternative Approaches & Recommendations` entry. **If** none does **and** the plan takes a larger approach → ask in `Open Questions & Assumptions`.
 - **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Pre-Flight:** Every Core item applies; a Conditional item applies when its trigger does. Record any missing required item in `Prerequisite Plans` or as an open question (default: stops at Gate 1 until you answer). Run the repo's `bkit:deps:outdated` script and check toolchain and stack CLI versions, flagging outdated ones that may block the build (a CLI and backend version mismatch often shows as an infra error). Confirm access to the files the plan needs, and record missing user information as an open question, per **Open questions** above. List the plans that must be fully built and verified first. New credentials → check the project's secret store and service-account roles; database reads or writes → confirm the schema against `docs/data-schema.md` when it is present; new logs, audit tables or traces → `docs/observability.md` when it is present; alerts or toasts → the notifications doc via `.agents/docs.md`.
@@ -66,6 +67,7 @@ autoCompactWindow: 300000
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Smallest change:** Ask "What is the smallest change that gives the Outcome, what does it leave out, and what does it give up?" Judge by the finished system's moving parts; the owner decides.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
diff --git a/.bkit/core/prompts/bkit-plan-review-1.md b/.bkit/core/prompts/bkit-plan-review-1.md
index 21255c9f5..8b5af12f7 100644
--- a/.bkit/core/prompts/bkit-plan-review-1.md
+++ b/.bkit/core/prompts/bkit-plan-review-1.md
@@ -45,6 +45,7 @@ autoCompactWindow: 300000
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Smallest change:** Ask "What is the smallest change that gives the Outcome, what does it leave out, and what does it give up?" Judge by the finished system's moving parts; the owner decides.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **No speculative scope:** Build only for the requirements at hand (YAGNI). Add no config, flags, abstraction layers or items "for the future" that nobody requested.
@@ -73,6 +74,7 @@ autoCompactWindow: 300000
 6. Cross-check the plan against the architecture docs, the knowledge rows and `docs/decisions.jsonl`:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine has done the fold and you have no shell, so read its query output in `related-knowledge.md`, never the ledger file.
 7. Generate alternatives, and identify risks, edge cases and missing considerations.
+   - A smaller alternative meeting every `Success Criteria` row, which no design or owner decision rejected → `CRITICAL`: ask it in `Open Questions & Assumptions`.
 8. Build the task dependency graph from `Agent Execution Runbook`: for each task, record the artefacts it produces and consumes (file, schema migration, exported function, prior task output). Runbook order = build order.
 9. Check each consumed artefact:
    - An artefact produced by an earlier task, or already in the repo, is in order.
diff --git a/.bkit/core/workflows/bkit-design.md b/.bkit/core/workflows/bkit-design.md
index 12bbf13da..e25dad019 100644
--- a/.bkit/core/workflows/bkit-design.md
+++ b/.bkit/core/workflows/bkit-design.md
@@ -274,6 +274,7 @@ description: "Design Feature — Autonomous design phase"
      - Ask only what they leave open, or what the issue text has changed since.
    - Map the open decisions as a tree: each decision branches into the decisions that depend on it. The frontier is every unsettled decision whose prerequisites are settled.
    - Ask the whole frontier as one turn, in one message. A question that depends on another in the same turn waits for a later turn.
+   - **If** a smaller change than the issue as written would give the Outcome → ask it as `Q1` of the first turn, each option naming what it leaves out and gives up.
    - For each question:
      - Write `**Q{n} — {title}:** {question}`, then one option per line, lettered `A)`, `B)`, `C)` (`A) {option} — {what happens if you pick it}`), then `Recommended: A) {answer} — {why}` and `Default if unanswered: the design assumes A`, each on its own line.
      - Number the questions from `Q1` across turns, and word each so "yes" accepts the recommendation.
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 18a6be9b4..7e2ccf0d5 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -149,6 +149,22 @@ Clause section lines:
 **End-state over diff-size:** AI makes changes cheap. NEVER pick solutions based on lower cost-of-change; ALWAYS pick the solution with best quality-of-end-state.
 ```
 
+### smallest-change
+
+- rule: Universal Rules › Basic Principles
+- carry: `bkit-design-review-1`, `bkit-plan-generate`, `bkit-plan-review-1`
+- refs:
+  - `docs/templates/bkit-plan.md` § Alternative Approaches & Recommendations
+- prompt:
+  - verbatim: `bkit-design-review-1`, `bkit-plan-generate`, `bkit-plan-review-1`
+  - applies: `bkit-design-review-1`, `bkit-plan-generate`, `bkit-plan-review-1`
+- workflow:
+  - applies: `bkit-design`
+
+```text
+**Smallest change:** Ask "What is the smallest change that gives the Outcome, what does it leave out, and what does it give up?" Judge by the finished system's moving parts; the owner decides.
+```
+
 ### improve-over-duplicate
 
 - rule: Universal Rules › Basic Principles
@@ -3959,6 +3975,15 @@ The title: the failure in one line, as an exploit scenario.
 A crash or data loss that can happen by accident is always `in`.
 ```
 
+### challenge-low-no-real-path
+
+- prompt: where-used
+- carriers: prompt `bkit-build-challenge-*`
+
+```text
+Rate a finding `LOW` when no real path produces its input today; an accidental or attacker-triggered path keeps its `severity`.
+```
+
 ### challenge-every-finding
 
 - prompt: where-used
@@ -10601,6 +10626,7 @@ The plan template holds headings, tables, placeholders, checkbox labels, owner c
 | `Test tiers` | `bkit-plan-generate`, `bkit-plan-review-2`, `bkit-plan-update` |
 | `Open questions` | `bkit-plan-generate`, `bkit-plan-review-1`, `bkit-plan-scope-check`, `bkit-plan-update` |
 | `Out of Scope` | `bkit-plan-generate`, `bkit-plan-review-1`, `bkit-plan-scope-check`, `bkit-plan-update` |
+| `Smallest alternative` | `bkit-plan-generate` |
 | `Suggested Scope Expansion` | `bkit-plan-generate`, `bkit-plan-review-1`, `bkit-plan-update` |
 | `Pre-Flight` | `bkit-plan-generate` |
 | `Reuse Inventory` | `bkit-build-plan-convert`, `bkit-build-plan-tasks`, `bkit-build-plan-gaps-remediate`, `bkit-plan-generate`, `bkit-plan-scope-check`, `bkit-plan-update` |
@@ -11275,6 +11301,7 @@ Its `Draft Acceptance Scenario` is the starting draft for step 4.
 Ask only what they leave open, or what the issue text has changed since.
 Map the open decisions as a tree: each decision branches into the decisions that depend on it. The frontier is every unsettled decision whose prerequisites are settled.
 Ask the whole frontier as one turn, in one message. A question that depends on another in the same turn waits for a later turn.
+[smallest-change] **If** a smaller change than the issue as written would give the Outcome → ask it as `Q1` of the first turn, each option naming what it leaves out and gives up.
 For each question:
 Write `**Q{n} — {title}:** {question}`, then one option per line, lettered `A)`, `B)`, `C)` (`A) {option} — {what happens if you pick it}`), then `Recommended: A) {answer} — {why}` and `Default if unanswered: the design assumes A`, each on its own line.
 Narrate `design grill: turn {k} of {GRILL_TURNS}` → record the wait → end turn → wait for answers:
@@ -11753,7 +11780,8 @@ For each `CREATE` file, add one `NEW` row to `Reuse Inventory` that records the
 **If** it exits non-zero → fix each problem its report lists, and run it again.
 Put each `READ` / `UPDATE` line for these documents in the task that needs it.
 **If** the plan file exists → keep every section except `Agent Execution Runbook` as written (add or refresh `Documentation Consultation` from step 1), and rewrite the runbook.
-**Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Narrative`, `## Success Criteria` and `## Out of Scope` (word for word from the inputs when they carry them), `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
+**Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Narrative`, `## Success Criteria` and `## Out of Scope` (word for word from the inputs when they carry them), `## Alternative Approaches & Recommendations`, `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
+**If** an input carries `Smallest fix`, `How it was found` or an earlier owner choice that the first `Alternative Approaches & Recommendations` entry lacks → add it there word for word, with whether the plan takes it.
 ```
 
 #### bkit-build-plan-current
@@ -12221,7 +12249,8 @@ Describe the PoC approach in at most 200 words.
 **If** it cannot be described that briefly → record a size caveat under `CRITICAL`.
 List the unknowns and blockers that need experimentation.
 Set `Spike` in **Create** with `Edit` = `true` when at least one `Unknowns & Blockers` item can be settled only by running code, and `false` otherwise.
-`CONCERNS` = `CRITICAL` lists at least one addressable caveat (a reuse caveat or a size caveat counts), and no `FAIL` condition holds.
+[smallest-change] **If** a design part serves no `Success Criteria` row or guards a case nobody has seen → record a necessity caveat under `CRITICAL`.
+`CONCERNS` = `CRITICAL` lists at least one addressable caveat (a reuse, size or necessity caveat counts), and no `FAIL` condition holds.
 `FAIL` = not feasible in the current stack or scope.
 ```
 
@@ -12312,6 +12341,7 @@ List the workstream dependencies the plan needs at the top of the plan.
 [scope-discipline] **Audits:** **If** the input includes audit findings:
 The plan covers only the findings the input names.
 Treat the rest of the audit report as context only, not as backlog.
+[smallest-change] **Smallest alternative:** Cite the design or earlier owner choice that settles the first `Alternative Approaches & Recommendations` entry. **If** none does **and** the plan takes a larger approach → ask in `Open Questions & Assumptions`.
 **Related Issues:** List each tracker reference from the plan input as `#N — title (state) — URL`, without its content. The references help find duplicates and add no scope. **If** there are none → `None`.
 **Pre-Flight:** Every Core item applies; a Conditional item applies when its trigger does. Record any missing required item in `Prerequisite Plans` or as an open question (default: stops at Gate 1 until you answer). Run the repo's `bkit:deps:outdated` script and check toolchain and stack CLI versions, flagging outdated ones that may block the build (a CLI and backend version mismatch often shows as an infra error). Confirm access to the files the plan needs, and record missing user information as an open question, per **Open questions** above. List the plans that must be fully built and verified first. New credentials → check the project's secret store and service-account roles; database reads or writes → confirm the schema against `docs/data-schema.md` when it is present; new logs, audit tables or traces → `docs/observability.md` when it is present; alerts or toasts → the notifications doc via `.agents/docs.md`.
 **Cron Jobs:** Each scheduled task in `Cron Jobs & Scheduled Tasks` has a `Documentation Updates` row recording it in the project's cron / scheduled-jobs doc when it has one (resolve via `.agents/docs.md`).
@@ -12364,6 +12394,7 @@ Each design section maps to a plan task or an out-of-scope note, its `Out of Sco
 Drift: a plan task that contradicts its source design → `CRITICAL`.
 [check-gotchas-first] Cross-check the plan against the architecture docs, the knowledge rows and `docs/decisions.jsonl`:
 Generate alternatives, and identify risks, edge cases and missing considerations.
+[smallest-change] A smaller alternative meeting every `Success Criteria` row, which no design or owner decision rejected → `CRITICAL`: ask it in `Open Questions & Assumptions`.
 Build the task dependency graph from `Agent Execution Runbook`: for each task, record the artefacts it produces and consumes (file, schema migration, exported function, prior task output). Runbook order = build order.
 Check each consumed artefact:
 An artefact produced by an earlier task, or already in the repo, is in order.
@@ -14834,7 +14865,7 @@ A `CRITICAL`-`LOW` finding in another audit does not set priority; the two rules
 [honest-reporting] **Ship Ledger:** **If** ship outcomes are recorded → Step 9 — the outcomes (e.g., `.bkit/stats.jsonl` `outcome` rows). Fallback: say that the size table was not checked against what shipped.
 **Link API:** **If** the tracker exposes structured blocked-by or parent links → Step 4 — those links (e.g., GitHub MCP `issue_read` sub-issues / parent, Linear `relations` / `parent`, Jira issue links / `parent`). Fallback: read the body text only, and say so.
 [empty-is-inconclusive] **Step 2 — Board:** Read every item. Check that the read was not truncated: the count is below the limit. **If** the count is at the limit → raise the limit and read again. Record the lane names, and the size and priority field ids and option ids, from the live field list. An unused numeric estimate field stays unused, and the size field is the estimate. For membership, diff the open-issue list against the board. An open issue not on the board is off-board. A closed issue outside the done lane is a stale card. List each one by number. Off-board issues stay in scope: Steps 3-10 treat each one as an item with no lane, size or priority. **Done when:** the item count, lanes, field ids, off-board issues and stale cards are in `Board`, or `N/A` is recorded → **STOP**.
-**Step 3 — Triage:** Read every open issue, not only its title. A short prefix of the body is enough when the summary comes first. Read umbrella and milestone issues in full. While reading, mark these. Stale: no activity for 90 days, and the body is no longer true of the code or plan. A standing issue is never stale for age. Duplicate: the same change filed twice, or one change wholly inside another. Won't-do candidate: `Low` on 3 or more passes and still true, standing issues excluded. Not ready: a ready-lane item missing acceptance criteria, a defect reproduction or a test to write. A not-ready item still gets a size and a priority. Note each Rule 1 override, with its label correction, for Step 6. List each stale or duplicate issue with its merge target or stale reason. Closing is the owner's decision, and this run does not close. **If** this is a monthly clock pass → check stale issues only. **Done when:** `Triage` lists the stale, duplicate, won't-do and not-ready issues, and the overrides to rank.
+**Step 3 — Triage:** Read every open issue, not only its title. A short prefix of the body is enough when the summary comes first. Read umbrella and milestone issues in full. While reading, mark these. Stale: no activity for 90 days, and the body is no longer true of the code or plan. A standing issue is never stale for age. Duplicate: the same change filed twice, or one change wholly inside another. Won't-do candidate: `Low` on 3 or more passes and still true, standing issues excluded. Not ready: a ready-lane item missing acceptance criteria, a defect reproduction or a test to write. Also list, as a readiness note only, each open issue with no `Smallest fix` line or no line saying whether it was seen on a real run or found by reading code; this changes no ranking and writes nothing to the tracker. A not-ready item still gets a size and a priority. Note each Rule 1 override, with its label correction, for Step 6. List each stale or duplicate issue with its merge target or stale reason. Closing is the owner's decision, and this run does not close. **If** this is a monthly clock pass → check stale issues only. **Done when:** `Triage` lists the stale, duplicate, won't-do and not-ready issues, and the overrides to rank.
 **Step 4 — Links:** For each open issue, record its parent, milestone and blocked-by links.
 For blocked-by, read all three sources: structured links (`Link API`), the body block the build gates on (e.g., GitHub `###### bkit:blocked-by start` / `end`), and body prose ("blocked by #N", "after #N").
 Flag these:
diff --git a/.bkit/templates.md b/.bkit/templates.md
index ce8748652..b91268b49 100644
--- a/.bkit/templates.md
+++ b/.bkit/templates.md
@@ -659,9 +659,9 @@ Issues are the first input every workflow reads. Three shipped starters expose *
 <!-- prettier-ignore -->
 | Form | Chooser, `type` & `labels` | Use when | Next step | Asks for |
 | --- | --- | --- | --- | --- |
-| `bkit-feature.yml` | **Feature** · `type: Feature` · `["feature"]` | Framing an observable user outcome; a settled or plan-ready Feature can also use the change headings from `bkit-task.yml` while keeping `type: Feature` and `feature` | `/bkit-design #N` when open-ended exploration or a multi-PR split needing `Suggested Plans` remains; `/bkit-build #N` (default for settled single-PR work of `<= 10` tasks) after settling 1-3 bounded questions upfront; `/bkit-plan #N` when a planning trigger applies | problem, outcome, success criteria, constraints and non-goals, decisions already made, open questions |
-| `bkit-task.yml` | **Task** · `type: Task` · `["task"]` | What to build and "done" are known (after settling any 1-3 bounded questions or obvious defaults upfront) | `/bkit-build #N` (default for settled single-PR work, including the `<= 10`-task tie-breaker), or `/bkit-plan #N` when reserved planning triggers apply: multi-step workflow handoff changes, schema or API breaks needing a migration or compatibility plan, `> 10` tasks, or explicit pre-build human review (`.bkit/workflows.md` § When to Run) | the plan in short: narrative, success criteria, edge cases, test matrix, tasks packed into the fewest groups within `bkit.workflows.tasks` caps (`maxPerGroup` default 5, `maxTestsPerGroup` default 25, `maxTestsPerTask` default 10, `maxTestFilesPerTask` default 3) without splitting off a 0-test docs or rebuild tail group when the preceding group has room (`CREATE` / `READ` / `UPDATE` / `DELETE`, `DEPENDS ON`, `DONE WHEN`, `TEST FIRST`, `TEST EXCEPTION`), breaking changes and names, out of scope |
-| `bkit-bug.yml` | **Bug** · `type: Bug` · `["bug"]` | Something does not work | a test or CI run already fails → `/bkit-debug #N`; nothing fails yet → `/bkit-debug #N [repro]` (`[soak]` if intermittent) | failing test or CI run (`none yet` if needed), what happened, what should happen, repro steps, how often, affected area, where and when, evidence |
+| `bkit-feature.yml` | **Feature** · `type: Feature` · `["feature"]` | Framing an observable user outcome; a settled or plan-ready Feature can also use the change headings from `bkit-task.yml` while keeping `type: Feature` and `feature` | `/bkit-design #N` when open-ended exploration or a multi-PR split needing `Suggested Plans` remains; `/bkit-build #N` (default for settled single-PR work of `<= 10` tasks) after settling 1-3 bounded questions upfront; `/bkit-plan #N` when a planning trigger applies | problem, outcome, success criteria, constraints and non-goals, decisions already made, open questions, smallest fix, how it was found |
+| `bkit-task.yml` | **Task** · `type: Task` · `["task"]` | What to build and "done" are known (after settling any 1-3 bounded questions or obvious defaults upfront) | `/bkit-build #N` (default for settled single-PR work, including the `<= 10`-task tie-breaker), or `/bkit-plan #N` when reserved planning triggers apply: multi-step workflow handoff changes, schema or API breaks needing a migration or compatibility plan, `> 10` tasks, or explicit pre-build human review (`.bkit/workflows.md` § When to Run) | the plan in short: narrative, success criteria, edge cases, test matrix, tasks packed into the fewest groups within `bkit.workflows.tasks` caps (`maxPerGroup` default 5, `maxTestsPerGroup` default 25, `maxTestsPerTask` default 10, `maxTestFilesPerTask` default 3) without splitting off a 0-test docs or rebuild tail group when the preceding group has room (`CREATE` / `READ` / `UPDATE` / `DELETE`, `DEPENDS ON`, `DONE WHEN`, `TEST FIRST`, `TEST EXCEPTION`), breaking changes and names, out of scope, smallest fix, how it was found |
+| `bkit-bug.yml` | **Bug** · `type: Bug` · `["bug"]` | Something does not work | a test or CI run already fails → `/bkit-debug #N`; nothing fails yet → `/bkit-debug #N [repro]` (`[soak]` if intermittent) | failing test or CI run (`none yet` if needed), what happened, what should happen, repro steps, how often, affected area, where and when, evidence, smallest fix, how it was found |
 
 - Every form opens with `Filing guide: [How to organise work in the tracker](<guide URL>).` before the first input. Replace `<guide URL>` (and add the issue key) once the project adopts its local tracker guide, or delete the line if the project does not adopt one.
 - Every form ends with References. `bkit-task.yml` shows the lines workflows read: `**Parent design:**` and `**Audit reports:**` (plan), and the blocked-by block (build). Other references are not fetched. Write exact paths, ledger `key`s and `#N — title`.
diff --git a/.bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml b/.bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
index 4b9b2e77f..8f4f2fcd8 100644
--- a/.bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
+++ b/.bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
@@ -74,6 +74,16 @@ body:
     attributes:
       label: Evidence
       description: Logs, error-tracker IDs or links, and screenshots.
+  - type: textarea
+    id: smallest-fix
+    attributes:
+      label: Smallest fix
+      description: The smallest change that gives the outcome, what it leaves out, and what it gives up. Say if the issue as written is larger and why.
+  - type: textarea
+    id: discovery
+    attributes:
+      label: How it was found
+      description: Say whether this was seen on a real run (name the run, log or session) or found only by reading code, and which.
   - type: textarea
     id: references
     attributes:
diff --git a/.bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml b/.bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml
index 994773467..25068d432 100644
--- a/.bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml
+++ b/.bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml
@@ -55,6 +55,16 @@ body:
     attributes:
       label: Open questions
       description: What you already know is undecided.
+  - type: textarea
+    id: smallest-fix
+    attributes:
+      label: Smallest fix
+      description: The smallest change that gives the outcome, what it leaves out, and what it gives up. Say if the issue as written is larger and why.
+  - type: textarea
+    id: discovery
+    attributes:
+      label: How it was found
+      description: Say whether this was seen on a real run (name the run, log or session) or found only by reading code, and which.
   - type: textarea
     id: references
     attributes:
diff --git a/.bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml b/.bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml
index 9bcdf9774..ec297a97a 100644
--- a/.bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml
+++ b/.bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml
@@ -114,6 +114,16 @@ body:
     attributes:
       label: Out of Scope
       description: Nearby work this change must not do, and where it belongs instead.
+  - type: textarea
+    id: smallest-fix
+    attributes:
+      label: Smallest fix
+      description: The smallest change that gives the outcome, what it leaves out, and what it gives up. Say if the issue as written is larger and why.
+  - type: textarea
+    id: discovery
+    attributes:
+      label: How it was found
+      description: Say whether this was seen on a real run (name the run, log or session) or found only by reading code, and which.
   - type: textarea
     id: references
     attributes:
diff --git a/.bkit/trackers.md b/.bkit/trackers.md
index 2679a42c4..667cb176f 100644
--- a/.bkit/trackers.md
+++ b/.bkit/trackers.md
@@ -156,14 +156,15 @@ Workflows read an issue's body and comments (`bkit issues text`), never its titl
 - Reserve `/bkit-plan` (`next:plan`) for concrete triggers: multi-step workflow handoff changes (artifacts, verdicts or resume contracts passed between steps or subagents, not a single step calling a CLI verb or config key), schema or API breaks needing a migration or compatibility plan (not a settled behaviour change), `> 10` tasks, or explicit pre-build human review (`.bkit/workflows.md` § When to Run).
 - Choose `/bkit-design` (`idea` shape, `next:design`) from the work alone (open-ended exploration where options need deep research, or multi-PR splits needing `Suggested Plans`), never from whether a human is live (attended or unattended mode).
 - When 1-3 bounded questions remain before a workflow starts, propose any obvious default, ask the human upfront, wait for the answers if needed, record the decisions in the issue, write `### Tasks` and go straight to `/bkit-build` (or `/bkit-plan` only when a trigger above applies). Never defer 1-3 minor or obvious defaults to `/bkit-plan`.
+- Every shape asks for `Smallest fix` (the smallest change that gives the outcome, what it leaves out and what it gives up) and `How it was found` (seen on a real run, or found only by reading code). Both are optional; workflows carry an answer forward and never ask again for one already given.
 - Add no unscheduled mid-workflow pauses, while keeping scheduled decision points (such as `/bkit-design` Step 3 — Grill) as defined.
 
 <!-- prettier-ignore -->
 | Shape | When | Next command | Sections (**required**) |
 | --- | --- | --- | --- |
-| idea | open-ended exploration needing deep option research, or multi-PR split needing `Suggested Plans`, chosen by the work alone rather than live attendance | `/bkit-design #N` (`next:design`) | **Problem**, **Outcome**, Success criteria, Constraints and non-goals, Decisions already made, Open questions, References |
-| change | what to build + how to tell done both known, after settling any 1-3 bounded questions or obvious defaults upfront | `/bkit-build #N` (`next:build`, default for settled single-PR work, including tie-breaker at `<= 10` tasks); `/bkit-plan #N` (`next:plan`) only on multi-step workflow handoff changes, schema or API breaks needing a migration or compatibility plan, `> 10` tasks, or explicit pre-build human review | **Narrative**, **Success Criteria**, Edge Cases, **Derived Test Matrix**, **Tasks**, Open Questions & Assumptions, Breaking Changes & Naming, Out of Scope, References |
-| bug | worked / should work, does not | test or CI run already fails → `/bkit-debug #N` on branch fix lands on (`[soak]` if intermittent); nothing fails → `/bkit-debug #N [repro]` (failing test first; `[soak]` too if intermittent) | **Failing test or CI run** (`none yet` allowed), **What happened**, **What should happen**, **Steps to reproduce**, How often, Affected area, Where and when, Evidence, References |
+| idea | open-ended exploration needing deep option research, or multi-PR split needing `Suggested Plans`, chosen by the work alone rather than live attendance | `/bkit-design #N` (`next:design`) | **Problem**, **Outcome**, Success criteria, Constraints and non-goals, Decisions already made, Open questions, Smallest fix, How it was found, References |
+| change | what to build + how to tell done both known, after settling any 1-3 bounded questions or obvious defaults upfront | `/bkit-build #N` (`next:build`, default for settled single-PR work, including tie-breaker at `<= 10` tasks); `/bkit-plan #N` (`next:plan`) only on multi-step workflow handoff changes, schema or API breaks needing a migration or compatibility plan, `> 10` tasks, or explicit pre-build human review | **Narrative**, **Success Criteria**, Edge Cases, **Derived Test Matrix**, **Tasks**, Open Questions & Assumptions, Breaking Changes & Naming, Out of Scope, Smallest fix, How it was found, References |
+| bug | worked / should work, does not | test or CI run already fails → `/bkit-debug #N` on branch fix lands on (`[soak]` if intermittent); nothing fails → `/bkit-debug #N [repro]` (failing test first; `[soak]` too if intermittent) | **Failing test or CI run** (`none yet` allowed), **What happened**, **What should happen**, **Steps to reproduce**, How often, Affected area, Where and when, Evidence, Smallest fix, How it was found, References |
 
 **Change shape syntax** (the plan keeps it word for word):
 
diff --git a/.bkit/version b/.bkit/version
index 75ce15376..fe61c39fd 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -14,11 +14,11 @@
     ".claude/commands/bkit-auto.md": "2c300fbc7535e789c855bf65f0732c98362257f19052137b5dfd6311f1af7127",
     ".claude/commands/bkit-build.md": "d7227bf41d17c5bacb4949a8cc77495e5b4497ea12a978d90eaec1b96c17160e",
     ".claude/commands/bkit-debug.md": "d80a842f3e31414a917d958f50b565e5e3a2868fe576417ecd86072f63c48e26",
-    ".claude/commands/bkit-design.md": "52f990c938114fe3564def92a4c989b0ddef3138cbcf30e6c5b2dcfb14b34532",
+    ".claude/commands/bkit-design.md": "cd8de21d079fc953f9d82dc7c696b9764941fd75c5c8f29c134efc6c8d4e6708",
     ".claude/commands/bkit-plan.md": "01e3682214590f2b3a11ffd6848fc23fe168d294ea69308fddf53aa747d71c77",
     ".claude/commands/bkit-ship.md": "136bf14567d7625191169eed8326fb7a668db1fabd438e5781870e605bd081c5",
-    ".claude/agents/bkit-build-challenge-1.md": "db35931f0d332cb8e689323c9a64aea379b5cbd817ee0212bdac97f96b1a1b34",
-    ".claude/agents/bkit-build-challenge-2.md": "0fa9e691f6be4428bc72c6e37ec2ca2918b2cb2071da39e09be89b6a612de2e9",
+    ".claude/agents/bkit-build-challenge-1.md": "0beafebb5844bc18651b482d4daaf0d9c059067e57ec62ffd86112adc836d35b",
+    ".claude/agents/bkit-build-challenge-2.md": "c5370ed0bc173c4b696e7c832fefc072ef8ba22fee406502153f8ab43ee4f882",
     ".claude/agents/bkit-build-install-skills.md": "0bcdaca32c88e4ec2c86b7e7a1060909ad1d7ba63b19dbf8d4b60abf4f95f30a",
     ".claude/agents/bkit-build-plan-gaps-remediate.md": "83b31d84391f14184c26dc050688773106313622b2d3b1a002a40dedf2018108",
     ".claude/agents/bkit-build-plan-verify.md": "36b688ea32e304beeffc80ac6b7ebc0e711249c58568eb87447f1e222cbd26b3",
@@ -31,11 +31,11 @@
     ".claude/agents/bkit-design-brainstorm-ideate-3.md": "2eb91c750db9c2e3953b0d49173bd9c04aff5eeea2ab6c4ad7ce819f330e582c",
     ".claude/agents/bkit-design-generate.md": "dd61a433ef0025bc116e00d6a79f5985c8b509a647d732e64a7b8ec919d730f2",
     ".claude/agents/bkit-design-organise.md": "a7099d5dd6970140911c2ce88ecc902dfcfa3ceeca50e14061018be89ed21e8a",
-    ".claude/agents/bkit-design-review-1.md": "f1cfd273e4b5746f32f755a99aafca0ce831f3fb78a0355be5e8a8054a90693f",
+    ".claude/agents/bkit-design-review-1.md": "bc3171657df40a260ef0d3c43b58b1123de7da0c0cd514399e225f328c1d02ec",
     ".claude/agents/bkit-design-review-2.md": "18de53e00c21e33e451d341cbaa0fa61b416206f53b8e0f2a1013b143e4f930a",
     ".claude/agents/bkit-design-update.md": "0ef38de240d991a12e56c427ede59b6876e56b520940c6e281e1dd40c4e21b34",
-    ".claude/agents/bkit-plan-generate.md": "636b77198333878fb6e478deb2a7561ff17a9af7ba848794c5a26482079a6ca7",
-    ".claude/agents/bkit-plan-review-1.md": "1e0b93a82b1d86affe5b38265308dca7da50c42b2efd1b66f310c00f2f9c6f5c",
+    ".claude/agents/bkit-plan-generate.md": "47feeb2f8f0dbdcfdb9a42a63d100182cd3048de797d4a93fef7277775a6c2d1",
+    ".claude/agents/bkit-plan-review-1.md": "2dd0e092952f0604ab0a456a516a24519c9406d7e26503d5acfd3735f47c8025",
     ".claude/agents/bkit-plan-review-2.md": "299374e28440fc9c8ed2c0577f3011a75f68fb26c468ad0b77d6e7b9a4b0d32f",
     ".claude/agents/bkit-plan-update.md": "4805b8816ad2ff0419a9afa1595045e5af4d9378a935c7430ce9a20b6a6b736d",
     ".claude/agents/bkit-ship-conflict-resolve.md": "4dfd5576960d2f7d729d9caa8520807e4d4d421f2e4fff4c9dd592fa7a5e4e4f",
@@ -46,11 +46,11 @@
     ".cursor/commands/bkit-auto.md": "3f060dd5776b5bb7ba87cd6dd070a454baad42d8b75726aed456d4206272106b",
     ".cursor/commands/bkit-build.md": "0fbc1192cbc4722581cb53003f7bd87badb7855837e48b01db1c5a6adac32c9c",
     ".cursor/commands/bkit-debug.md": "993223c81d825280427cd0623c30745474ff32072d09d4ef4c53cdd942b880d3",
-    ".cursor/commands/bkit-design.md": "bdf395fc072b94de3ee9147d57afb1e0fc4b6794b59174871cb243413a38e453",
+    ".cursor/commands/bkit-design.md": "ac25bafd726fafbf0973b3926be55e26eac8c9f59763f2ec83b363c66f9b319e",
     ".cursor/commands/bkit-plan.md": "845067ed3da87d6885f58e1d1669516dd855cda2bb558728ae6dfbbeb57eab26",
     ".cursor/commands/bkit-ship.md": "915bcbe510d4c9b925f3da98d52821eb0e91e78c3fc1514f2569d534f62b2117",
-    ".cursor/agents/bkit-build-challenge-1.md": "30e47ab6fa637bcb66fe7b5815df4b2bef29541b39b6eae9fe883e5fcd2c0369",
-    ".cursor/agents/bkit-build-challenge-2.md": "4b64590a5bbd385abbc2c8a6d22b4ef2459dd0ae333bdb0cdccb244cbbf8ae8e",
+    ".cursor/agents/bkit-build-challenge-1.md": "f3e222d3839c26e0d61ab5c39503ae26648dd11face0030c0ccf55cd6c4841fc",
+    ".cursor/agents/bkit-build-challenge-2.md": "74ae84a3e639bfb5ccb99cf34f6971bea3c46ba51c7ba9fd5d812a3d54fbce80",
     ".cursor/agents/bkit-build-install-skills.md": "46e7baaa75b53f22a3332a025657f62494234db13c577b147ba031533be8072d",
     ".cursor/agents/bkit-build-plan-gaps-remediate.md": "ff0e5c2e390b6cbb79ebbd7d932d88c97f892dd30439dcd2fbda156b21d89738",
     ".cursor/agents/bkit-build-plan-verify.md": "4f76e18f390d650c1ea625c576ae11b1bb596b6e303edd09d587caaa3c3c1b7a",
@@ -63,11 +63,11 @@
     ".cursor/agents/bkit-design-brainstorm-ideate-3.md": "dea5c6ba27eecd0305a408ea5a410a9456abb3623d54ca87a0384e717ac49d12",
     ".cursor/agents/bkit-design-generate.md": "024e714db4368d45a8adc8b9602c4d3a476c18aed9d4ce3b75bc70e5f21fbb2d",
     ".cursor/agents/bkit-design-organise.md": "c6870a40c264d5490e4cd7679fa57ffb34ef09c2de5f0900ad51c75c3b3f1a4e",
-    ".cursor/agents/bkit-design-review-1.md": "e2f5e969ee94b80e90c051cf986f6345c09b31f3ef170c3c6a3ddb6e913e617a",
+    ".cursor/agents/bkit-design-review-1.md": "9d4889dcb9b0d0253ea8f5f11777e138653bfa10bfdeab1ea3e0b3935354c49b",
     ".cursor/agents/bkit-design-review-2.md": "04aababdd63710049c4a9a8d294fb68131d30df8dbc42950be776af6986d4e56",
     ".cursor/agents/bkit-design-update.md": "367f2a85d776cbd121d01cbcc2148812c4aa74f9befc5e640e658e0891f49502",
-    ".cursor/agents/bkit-plan-generate.md": "8d3e48357c9441b0487450cd7d1dd9d3fff2e2b2640d9a40bde414376be96bc1",
-    ".cursor/agents/bkit-plan-review-1.md": "01425f33235a76af40a8f2eb12c5f1e595ce21dfcefbfd7e2fbd778c44b934f6",
+    ".cursor/agents/bkit-plan-generate.md": "a63c99797dfb36153b03790e914eb12f05f51fd2d0db037ae2889bdcb8b37294",
+    ".cursor/agents/bkit-plan-review-1.md": "92f0d14dec292a0e7dd7c16ae1d2f2658da37395861e48eb574fa651058b121f",
     ".cursor/agents/bkit-plan-review-2.md": "fe0385c810727caccfec3882f5eaa9c226cfb533ce2c6f79d145bbd37298053b",
     ".cursor/agents/bkit-plan-update.md": "a0927e960f8e07cb000eeaa591b13f097403d1ee098f80e9c45bc6af96df288f",
     ".cursor/agents/bkit-ship-conflict-resolve.md": "3342eda5fcc49dfb866c5a46b1c4877811b1bbd9afe213b321bd1ca32f7ed41e",
@@ -75,8 +75,8 @@
     ".cursor/agents/bkit-ship-update-docs.md": "6c4ba1f79d015a14f1579689e0761b96905d2df76138ce4bc3dd153143713981",
     ".cursor/agents/bkit-utility-compress-markdown.md": "7f2196d027f5bfe596645e008d19ae635129e3aad81ec5557e1afd020096dc20",
     ".cursor/agents/bkit-utility-update-documentation.md": "ede412b023a12be57583f3db4654b7ef220aaf3a818e1dc233b685feabe38ba9",
-    ".opencode/agents/bkit-build-challenge-1.md": "b24c2b890ebe2b428778f1d50bf43e89db7ed252f28361bc11ba71ec1e5fac8a",
-    ".opencode/agents/bkit-build-challenge-2.md": "4e8938da2a7fb6b818df55fb893d205bbbc04a98680f0ee0ad24f500ebf65439",
+    ".opencode/agents/bkit-build-challenge-1.md": "7e99350b5a7ac98b3a67292422ccfddddc65511eed4b94a1eb907b064999a358",
+    ".opencode/agents/bkit-build-challenge-2.md": "9fda76820cdb1440f0413200b3f8de1cde843a74250bf5fd70fed5a3bd353d72",
     ".opencode/agents/bkit-build-install-skills.md": "fa981cebbfa1f6ccb0b7621a627a92632a4afa3a0c0e1e716746b41f8017d8cc",
     ".opencode/agents/bkit-build-plan-gaps-remediate.md": "1e6e8f6d1b45faf9265597cf0d25c7a59c758d0a43872923adcf43964ea1e691",
     ".opencode/agents/bkit-build-plan-verify.md": "acdd1e9a6ddc7f81a153caeca7e0ba4cb5cf497d127aa7fdb7d2eb767aced441",
@@ -89,11 +89,11 @@
     ".opencode/agents/bkit-design-brainstorm-ideate-3.md": "3546fd01e697387d3597067dee38dc7ea6acc95c7a4415b60f7defea7ed2243e",
     ".opencode/agents/bkit-design-generate.md": "858f46f265a23fcb2c20b4d443a2e467ed06af5b206b9c3f7344eea58146ea85",
     ".opencode/agents/bkit-design-organise.md": "89bdf52036824d186d90787ac122d933e02619b52bd5f8ed22cefc5c221c3420",
-    ".opencode/agents/bkit-design-review-1.md": "bf1ad2464f4899276fd0bf290dccd1cdcd509063ef7f809acded2ce3d867c391",
+    ".opencode/agents/bkit-design-review-1.md": "aed316a29e428db6ebdf6d044dfcc5e5dd457e24740c5b04e442fe264dbf0df8",
     ".opencode/agents/bkit-design-review-2.md": "d88e45a75ef53ca34e63d13cc323e05f13f9d65f54eaa4e8ec33dfd48d1c6fdb",
     ".opencode/agents/bkit-design-update.md": "6eeee56cfd3806c5da2d0efa35d0f92cfee41e0d6894c5f0973c12aba38ab7ff",
-    ".opencode/agents/bkit-plan-generate.md": "21ea62326af9d9d6314e7bf080f1fe984b46e6e6009475369517e47ac1c2f7a3",
-    ".opencode/agents/bkit-plan-review-1.md": "b8cb712d2aa876e6096518075d103728e9438926c4485de070ab5fb1657668e3",
+    ".opencode/agents/bkit-plan-generate.md": "b764e4ba3060040f8b497d985bbb32437564e8da423a3dd8ca6aad54f24e1c2f",
+    ".opencode/agents/bkit-plan-review-1.md": "615eca04d97dafc8f38c7eedc2b73f70f0604cafec7f53382716ccfeca63db8c",
     ".opencode/agents/bkit-plan-review-2.md": "ea471fced63f3e2a46d43886bef3f0b1ab923896e069ced9c3c547811c02b553",
     ".opencode/agents/bkit-plan-update.md": "167a511cd9b6ec110495fec376a5e5d17fe949c805d6d33ae3c35fff0bcbc16d",
     ".opencode/agents/bkit-ship-conflict-resolve.md": "3028240455880f78f5a0bc6eeff910eb4f953577cd5724465d9fda39e2892b6b",
@@ -104,7 +104,7 @@
     ".opencode/commands/bkit-auto.md": "77965a2b31df89e1a9fbd1b49dfbe3586dc2c1d4f1cf6fa5391172f78372cebf",
     ".opencode/commands/bkit-build.md": "9037875d88e1d920326409f89fbe20f29f3d2d1da1e5145977f7bad91c7737a5",
     ".opencode/commands/bkit-debug.md": "32de055a7d2a1cf756b54ec03ee0597e5c99918b184545e0bb18dd30a1dcb220",
-    ".opencode/commands/bkit-design.md": "37462bf35aa3f8e83c5972d004114a2cd1b5dcd0290861db69253414dd2d6531",
+    ".opencode/commands/bkit-design.md": "7ef1e0104647d6d00f6dd873e6315c77ce5fa6df4c0ce7764e21012a114c9d80",
     ".opencode/commands/bkit-plan.md": "38ca1bf352463ab73a12ceead7f17f55667868859eaeae55404ca0539f272e05",
     ".opencode/commands/bkit-ship.md": "728ad8be173bffc37f1c2377d365d8d0b0d7adbd392c074637721e297b9fc3e2",
     ".claude/agents/bkit-design-spike.md": "896cf09edb0e966a0996bff7b5d009a76fd74003aa81a1416e9a0077506d72ff",
@@ -114,8 +114,8 @@
     ".cursor/agents/bkit-build-plan-current.md": "8c7519f52766e9554dca41d13086da8d35df84adeffe1895fb12cc54d35d65c7",
     ".opencode/agents/bkit-build-plan-current.md": "7f6bb8a0bb9d96a3fc277371764a13e4f44fd6e9440a0e6b152b65e654d8e86a",
     "package.json": "a0cebac668584ed5f2f314a6de9c1304a20e0b4a505bd9119ab2489272a1dd2c",
-    ".codex/agents/bkit-build-challenge-1.toml": "cc664c8c8e488d1ebef7d8b70d9cfb8e04f6f03307ee0fc9b4af3a5d31fb309b",
-    ".codex/agents/bkit-build-challenge-2.toml": "8e4eddc1b43d328f7b5f23299cff87b29c88044c9db14a08e46b47313751cd55",
+    ".codex/agents/bkit-build-challenge-1.toml": "4170fd123dba6a86a31ead281f04a82ff71a027a7a83f26c572286f0abd95bc4",
+    ".codex/agents/bkit-build-challenge-2.toml": "e06b2a24ba92daca4287edfa18e979d6f503cc0a5145da61830c77975b28fbdc",
     ".codex/agents/bkit-build-install-skills.toml": "1f03083fb7ad535146abe9fa831f527ece3c318ee44906760eb9c6fbfff83505",
     ".codex/agents/bkit-build-plan-current.toml": "c15f5339b2ae4ea067a0f65b906b22aadf6877b339ab158ff9f934f17600e7b3",
     ".codex/agents/bkit-build-plan-gaps-remediate.toml": "e9966aaf12a581948a7d16e4d105bb512cde88a177e4c94a76b4a3f81320266d",
@@ -129,12 +129,12 @@
     ".codex/agents/bkit-design-brainstorm-ideate-3.toml": "93e75f6c7237f31a93cbf5bb9ab65e102a6ca928178e761275acad995f0f4081",
     ".codex/agents/bkit-design-generate.toml": "db48eb81e6349f668ca57bf9aae2dc051c4074949b24580e3f155e4f8d60628a",
     ".codex/agents/bkit-design-organise.toml": "4a25e7fbecb3e36f998e2499e62e40d2a6e90f89cbf0a24b141346a3fe7d415f",
-    ".codex/agents/bkit-design-review-1.toml": "301475e34b04b30eb181b3cf374afed76f993521dcde995b5b733372d8c2ae6c",
+    ".codex/agents/bkit-design-review-1.toml": "0cd2c71b0f3c09736c1bdf87d3cf2c7233a1ab027b96b8d5915f133945e08030",
     ".codex/agents/bkit-design-review-2.toml": "ca57c38d3bef6eaa6a7aef113a2bc8978de7c38ab1d40528e94502fa34bf99a2",
     ".codex/agents/bkit-design-spike.toml": "9b66b786be2ffaadf15040a11ab4476e4af90cc9f14c436e3216c05baf8f92c9",
     ".codex/agents/bkit-design-update.toml": "de792ce0ae1b3e396a766d3fc0f5085fb8182917c0b63b3a95ee2a9a3b2248ad",
-    ".codex/agents/bkit-plan-generate.toml": "f373e32b9a5889b7f22c13cca924618f60c710563a9165a779ea926356acacee",
-    ".codex/agents/bkit-plan-review-1.toml": "8e84aeb7952f87ac7f92c435f54269098446c7e10197bf5c5b6747ce04f7148a",
+    ".codex/agents/bkit-plan-generate.toml": "06d09ef826bc32a97956d688d66de12f77ad784aca73ef1ebd4a5edbc746b704",
+    ".codex/agents/bkit-plan-review-1.toml": "b018e5be4b31fd745c00c8b2db19344baf6e4f7bf544eb8bf1b70ea9a5eccbf4",
     ".codex/agents/bkit-plan-review-2.toml": "9a658f9756c594747de6bd37c33b630727197e1369662f0a17e45acb704e16e6",
     ".codex/agents/bkit-plan-update.toml": "8ae65e638b115dbf81918ee99a6019a8f5be9b1ef5608a45341df8fb734103dd",
     ".codex/agents/bkit-ship-conflict-resolve.toml": "4732035a9dc1af3b7199060bd4ba6e5fbd7f56ab30cb1daee96853ca12415cbd",
@@ -161,7 +161,7 @@
     ".cursor/agents/bkit-utility-update-knowledge.md": "fd37401570e145bb9b7501b25c07c0ded62318d8f642793f4afe1008172789bb",
     ".opencode/agents/bkit-audit-generate.md": "852a1b87d7c224e1addb1c26f6e5cd2b61ce350be1f530afe759fa4810c5f70d",
     ".codex/agents/bkit-audit-generate.toml": "cf96a9529a068ca9a3a584bc468ca5e3bcdf764ad33769248a432319e78837de",
-    "docs/templates/bkit-plan.md": "c251812e9113d67a3a7cfd21c5271d376d37aec010f1070ccd9e25548fc7ce33",
+    "docs/templates/bkit-plan.md": "8e7eda54bd048096d9358a6426d86af39e8f726b9b46c381b4981443161edb75",
     ".claude/agents/bkit-audit-generate.md": "ea9e3c308c67a0e7b2b425ecf8c4add6ae1cf53b8449ecf45e8052fa72e69842",
     ".cursor/agents/bkit-audit-generate.md": "bc26a273367af233324da8437dcea02ec8a743db62b5b6e7a8e44b59cd25c2d8",
     "docs/templates/bkit-audit-accessibility.md": "82c2f95b7bf19066a47bf6b36a5f84056176e60b067c3bf05d7ebab1796dc998",
@@ -194,7 +194,7 @@
     "docs/templates/bkit-audit-failures.md": "84b6d0af124e117f7c575cddd8d524fb0591f49ea307b0a8e9e03686a4a9f48c",
     "docs/templates/bkit-audit-flakes.md": "28d0ec183ca8b215eec6ede8c42ca70fca62251cf316282dbae568a7ae22b7dd",
     "docs/templates/bkit-audit-gates.md": "5c1f80fc67d96fe03da90b555a4c374362922c963d2a18674921dea1261d05fd",
-    "docs/templates/bkit-audit-issues.md": "8ddb61842a3be3150872ba2ce26b72035271bc3128eb4b8f56ed646bed89af4c",
+    "docs/templates/bkit-audit-issues.md": "2f8db575adc5b870db20fc1a89ab69bc239e3283a149f0a7353b396dd8ffba11",
     "docs/templates/bkit-audit-logs.md": "4c9a5292b25513bb11fbf9ba8166d7696748b3866f1e0bca6ea17671f4e9b301",
     "docs/templates/bkit-audit-models.md": "5a98ed4c28a432ab72b2c92aee14a9219d288b2ac3dcd14721951278b102810a",
     "docs/templates/bkit-audit-reliability.md": "dbee6a6ca4730f659c3dc58dab6011a303b682d63b0aef0847338dfa70202adb",
@@ -202,7 +202,7 @@
     ".cursor/agents/bkit-utility-update-roadmap.md": "cf60f656e53acc2a26f69b40f95b277d1f5dccb7edf32fabb391fd8978213ec9",
     "docs/templates/bkit-audit-agents.md": "041a887ecba769063d36c19281b4614203ed48aa0b8a5f34dc62803b6bd70f9b",
     "docs/templates/bkit-audit-prompts.md": "6a4e3ca69508aac3324c09613a833581100ea362ff41d6b110331ca15830d2b6",
-    ".bkit/templates.md": "6cb35b33951bcc46bc6f80b5a49f93941b397802304a6dcfcd08d08949515665",
+    ".bkit/templates.md": "855e5d9e487f023c551476991f83824e131910bd8c7b5a28ab9fdd023f352efa",
     "docs/templates/bkit-audit-adoption.md": "bf5f6e52c54caadec42097931f4bfa636561ea0dc1ed4882b55deafdfe0f8db5",
     ".bkit/cloud.md": "a30f3cba0fb2a73a4122063aef515b5e6a3fecb550abcb047ed8f8fecc6b162a",
     ".bkit/comparison.md": "149345a19264864aa9b214f72591bfefba730d3d1ef2745a70354032a16e43ac",
@@ -210,8 +210,8 @@
     ".bkit/jsonl.md": "ddd54fb5039ead3690f3c55b5d3967804ca22c5fe96a4f44ed720c27dc36002c",
     ".bkit/providers.md": "509f2fceb2b37a58a169aba788f2304f635f6b81cb30ff1d1e5044a762631339",
     ".bkit/prompts.md": "e2e4b3d3ac9253d461d484a9edaef72a13de1424a0d4434834683ce0dab37d2e",
-    ".bkit/trackers.md": "f33aa4d855d3da042c401ed0c4dc014c249e53b93de46a09e80a33280332f89a",
-    ".bkit/workflows.md": "c64d2d01e96b2f9c3260db05e214ef34bcec834433a41cc01a4167f653faebd1",
+    ".bkit/trackers.md": "fc5e4dfd2328c855ee14f9608c7f09110accd4308fbf4ed8139ccab8f5922ee4",
+    ".bkit/workflows.md": "e66b8e89877e93410d2afab84d33a74ff95a2c9fe1419b6a0ab2b51120a24050",
     ".bkit/README.md": "d732f3260d56de07e9feb8c485003725a763c561c760d89dc02e10b684fc950b",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "e07add463d6b376a8bf10d293dee8fb5a06b09f9c1436173348f38f543fdb427",
@@ -243,10 +243,10 @@
     ".cursor/agents/bkit-plan-scope-check.md": "7189223391924425cb73f1243ebd628491b707230e712899c9b615701f3517af",
     ".opencode/agents/bkit-plan-scope-check.md": "2e680441262d3ae480046b902ed1c90c0bf4f933aa4607956bfb7115a8c735e5",
     ".codex/agents/bkit-plan-scope-check.toml": "eacb10de7a2becc2790f52bc823cd19a783357cb69eb4afdbc1727070d11280d",
-    ".claude/agents/bkit-build-plan-convert.md": "a5f9ee6e8ec09f2dfb6b8db994be3a0542d9aec1a149bff82b3d5bd0ea3c6feb",
-    ".cursor/agents/bkit-build-plan-convert.md": "4be22c3df906e9ab983653ba33cdff0d41ffbbb5a174777cecd8ccbb71099fac",
-    ".opencode/agents/bkit-build-plan-convert.md": "142ace0d8863be606f6fcb2443c61d7fa3e9463f7fa97536127b41c8ca3a0bce",
-    ".codex/agents/bkit-build-plan-convert.toml": "9facb3e033af28763ce890349428903889d6a857a9440f5112bf9919bad044de",
+    ".claude/agents/bkit-build-plan-convert.md": "747635f18468b7f0729ea3dec9b8db07fa3f0f004bd655c01e93108ffddd61c0",
+    ".cursor/agents/bkit-build-plan-convert.md": "3ae26665942bd29ca92801288b835b92e1152c3c885981c1555ff69fe495f75b",
+    ".opencode/agents/bkit-build-plan-convert.md": "eb43b1e90002c7d1ab9960a5ae8b80f3ee71064e3c3429fbee29ed8027e5cb8a",
+    ".codex/agents/bkit-build-plan-convert.toml": "08b906401ff94e3993cdb6a166e6a9a3d13d45081cce5c22672276760e7a6623",
     ".bkit/authoring.md": "50afa60874081f5f3aa208c01b34620cf21e88352acc24f3a66ec0f35b305c09",
     ".codex/hooks/bkit-rules.cjs": "a4dc7defdd6fe2666715fae5e806b709c2e650e700d3b7c42c4a55e9107ad540",
     ".opencode/plugin/bkit-rules.js": "b76a64a03ab6cfccfdde988bf8460d60e68dc83e77faf036506b5dc2c8f47b67",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index d1f70b5de..ae1896af9 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -937,7 +937,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | --- | --- | --- | --- | --- |
 | 1 — Start Workflow | — | tracker issue | `.lock`, tracker comment | Fetch `origin/dev`. Resolve `{ISSUE_ID}` with `bkit fids parse --prompt-file` (an explicit form — `issue #N` / `issue KEY`, a tracker tag, a tracker URL into this repo / team / site, `<id>` — beats a bare `#N` / key mention; a URL elsewhere counts as neither; two distinct candidates → exit 8 → a `Q1 — Issue` question (one option per candidate, no recommendation), re-run on the owner's pick; no match → `bkit fids parse --branch` on a named `FID` / `feat/{FID}` branch, else issue-less: warning, issue-tied tracker calls skipped; never create; non-slug branch suffix → an `Action needed` line), set label `bkit:design`, state `In Progress` (skipped issue-less). no commits on `dev` — `status.jsonl` init + `start-workflow` step entry deferred to Step 2 inside the worktree. |
 | 2 — Worktree Setup | — | repo | `.worktrees/{FID}`, `bkit.workflows.worktree.copy` files, `design-input-{RUN}.md` | `bkit worktrees setup`: create `feat/{FID}` off a freshly fetched `origin/dev` (local `dev` when it is ahead), resume it, or adopt the current branch in place; dependencies installed (install failure → **Failure Path**). `baseSha` → `runtime-resolved` row (§ Anchor Block). |
-| 3 — Grill | — | `design-input-{RUN}.md`, newest earlier-run `design-grill-*.md` | `design-grill-{RUN}.md`, `Grill decisions` section appended to `design-input-{RUN}.md`, tracker comment (`--comment-body`) | Orchestrator interviews the human before any design work. Method adapted from Matt Pocock's `grilling` skill (MIT, https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling). Open decisions mapped as a tree; each turn asks the whole frontier (every decision whose prerequisites are settled), numbered, each with a recommended answer worded so "yes" accepts it; plain text, no host question tool. Orchestrator looks up facts; only decisions go to the human. Decision turns stop on an empty frontier, a human stop, or `design.grill.maxTurns` - 1 turns (default 6). The last turn asked is always the draft scenario turn, counted in `maxTurns`: the orchestrator drafts the acceptance scenario (`Narrative`, `Success Criteria`, `Key Edge Cases`, `Process Sketch` — the four parts of the design's `Acceptance Scenario`) from the whole context — session prompt, issue description and comments, answers, looked-up facts — shows it in full, and asks one question per part it inferred plus a final accept question; an answer that opens new decisions returns to the decision turns while turns remain. Agreed answers → `Settled`; unanswered at stop → `Assumed, not confirmed`; "don't know" → `Open`. The draft lands under `### Draft Acceptance Scenario` behind a `DRAFT only` first line saying whether a human reviewed it; a human stop skips the draft turn and records the draft unreviewed. `bkit-design-generate` starts its `Acceptance Scenario` from the draft and records each change as a `Decisions` row, with no further confirmation item: the human reviews the scenario again at the plan's `Acceptance Scenario confirmed` box. The plan reads the design, never the draft. An earlier run's `Settled` entries stay settled and its draft is the starting draft. `grill=false` in the session prompt skips the interview; the artifact then reads `Skipped (grill=false).` `grill=true` runs it and asks the human even with `design.grill.ask` false. `ask` false, or `runtimeHeadless` = true (`bkit counters max --point=design.grill` prints `ask` false) → no question asked, no turn ended: the tree is walked taking each recommended answer as given, every new answer lands in `Assumed, not confirmed`, the draft scenario is written unreviewed, and the artifact carries a `No human interviewed this run` line. Grill assumptions are recorded as `decision-answer` rows and listed in the design and ship summaries, never asked. The ideate triplet, generate and both reviewers read the section through `design-input-{RUN}.md`. A `bkit-cloud.yml` `workflow_dispatch` run is headless. |
+| 3 — Grill | — | `design-input-{RUN}.md`, newest earlier-run `design-grill-*.md` | `design-grill-{RUN}.md`, `Grill decisions` section appended to `design-input-{RUN}.md`, tracker comment (`--comment-body`) | Orchestrator interviews the human before any design work. Method adapted from Matt Pocock's `grilling` skill (MIT, https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling). Open decisions mapped as a tree; each turn asks the whole frontier (every decision whose prerequisites are settled), numbered, each with a recommended answer worded so "yes" accepts it; plain text, no host question tool. Orchestrator looks up facts; only decisions go to the human. An undecided smaller change than the issue as written is `Q1` of the first turn. Decision turns stop on an empty frontier, a human stop, or `design.grill.maxTurns` - 1 turns (default 6). The last turn asked is always the draft scenario turn, counted in `maxTurns`: the orchestrator drafts the acceptance scenario (`Narrative`, `Success Criteria`, `Key Edge Cases`, `Process Sketch` — the four parts of the design's `Acceptance Scenario`) from the whole context — session prompt, issue description and comments, answers, looked-up facts — shows it in full, and asks one question per part it inferred plus a final accept question; an answer that opens new decisions returns to the decision turns while turns remain. Agreed answers → `Settled`; unanswered at stop → `Assumed, not confirmed`; "don't know" → `Open`. The draft lands under `### Draft Acceptance Scenario` behind a `DRAFT only` first line saying whether a human reviewed it; a human stop skips the draft turn and records the draft unreviewed. `bkit-design-generate` starts its `Acceptance Scenario` from the draft and records each change as a `Decisions` row, with no further confirmation item: the human reviews the scenario again at the plan's `Acceptance Scenario confirmed` box. The plan reads the design, never the draft. An earlier run's `Settled` entries stay settled and its draft is the starting draft. `grill=false` in the session prompt skips the interview; the artifact then reads `Skipped (grill=false).` `grill=true` runs it and asks the human even with `design.grill.ask` false. `ask` false, or `runtimeHeadless` = true (`bkit counters max --point=design.grill` prints `ask` false) → no question asked, no turn ended: the tree is walked taking each recommended answer as given, every new answer lands in `Assumed, not confirmed`, the draft scenario is written unreviewed, and the artifact carries a `No human interviewed this run` line. Grill assumptions are recorded as `decision-answer` rows and listed in the design and ship summaries, never asked. The ideate triplet, generate and both reviewers read the section through `design-input-{RUN}.md`. A `bkit-cloud.yml` `workflow_dispatch` run is headless. |
 | 4 — Brainstorm & Ideate | `@bkit-design-brainstorm-ideate-1`, `-2`, `-3` (parallel triplet) | `design-input-{RUN}.md` | `design-brainstorm-ideate-1.md`, `-2.md`, `-3.md` | Pragmatic / optimal-tradeoff / risk-premortem lenses; effort-tier diversity (`high`/`medium`/`high`); sibling-blind. |
 | 5 — Generate Design | `@bkit-design-generate` | `design-input-{RUN}.md` (carries the `Grill decisions` section), all three brainstorms, `related-issues.md`, superseded `{YYYYMM}/{FID}-design.md` (if any) | `design-v1-draft.md` (versioned draft) | First write of deliverable design doc. Superseded design = context only, never a constraint; supplied here only — not to the sibling-blind ideate triplet. |
 | 6 — Design Review | `@bkit-design-review-1`, `@bkit-design-review-2` (parallel) | `design-v1-draft.md`, `design-input-{RUN}.md` | `design-review-1.md`, `design-review-2.md` (opinion-only logs) | Effort-tier diversity (high vs medium); sibling-blind. `REVIEW_VERDICT` = worst of two. FAIL → Failure Path. `REVIEW_SPIKE` = `Spike` header from `design-review-1.md` only. |
diff --git a/.claude/agents/bkit-build-challenge-1.md b/.claude/agents/bkit-build-challenge-1.md
index 73f76ec73..381f02904 100644
--- a/.claude/agents/bkit-build-challenge-1.md
+++ b/.claude/agents/bkit-build-challenge-1.md
@@ -82,6 +82,7 @@ autoCompactWindow: 300000
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
+   - Rate a finding `LOW` when no real path produces its input today; an accidental or attacker-triggered path keeps its `severity`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
diff --git a/.claude/agents/bkit-build-challenge-2.md b/.claude/agents/bkit-build-challenge-2.md
index cf3772e2c..c1ad53ac6 100644
--- a/.claude/agents/bkit-build-challenge-2.md
+++ b/.claude/agents/bkit-build-challenge-2.md
@@ -86,6 +86,7 @@ autoCompactWindow: 300000
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
+   - Rate a finding `LOW` when no real path produces its input today; an accidental or attacker-triggered path keeps its `severity`.
    - Mark `goal: unnamed-attacker` when the plan does not name the finding's attacker: built from `HIGH`, deferred at `MEDIUM`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
diff --git a/.claude/agents/bkit-build-plan-convert.md b/.claude/agents/bkit-build-plan-convert.md
index 0868065dd..ff591471b 100644
--- a/.claude/agents/bkit-build-plan-convert.md
+++ b/.claude/agents/bkit-build-plan-convert.md
@@ -70,7 +70,8 @@ autoCompactWindow: 300000
 2. Read `docs/templates/bkit-plan.md` § `Agent Execution Runbook` for the shape of a group and of a task block, and fill them by the clauses above.
 3. Set up the plan file:
    - **If** the plan file exists → keep every section except `Agent Execution Runbook` as written (add or refresh `Documentation Consultation` from step 1), and rewrite the runbook.
-   - **Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Narrative`, `## Success Criteria` and `## Out of Scope` (word for word from the inputs when they carry them), `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
+   - **Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Narrative`, `## Success Criteria` and `## Out of Scope` (word for word from the inputs when they carry them), `## Alternative Approaches & Recommendations`, `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
+   - **If** an input carries `Smallest fix`, `How it was found` or an earlier owner choice that the first `Alternative Approaches & Recommendations` entry lacks → add it there word for word, with whether the plan takes it.
    - In both cases, carry over every end state and test that the inputs name, in their order. You may tighten them, but never weaken them.
 4. Split the work into tasks, each one a testable change, and group the tasks in build order:
    - Keep each group within the per-group plan caps that your Context names (`bkit.workflows.tasks`: tasks, and `TEST FIRST` tests in all).
diff --git a/.claude/agents/bkit-design-review-1.md b/.claude/agents/bkit-design-review-1.md
index 3153b72ba..102c0930e 100644
--- a/.claude/agents/bkit-design-review-1.md
+++ b/.claude/agents/bkit-design-review-1.md
@@ -40,6 +40,7 @@ autoCompactWindow: 300000
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Smallest change:** Ask "What is the smallest change that gives the Outcome, what does it leave out, and what does it give up?" Judge by the finished system's moving parts; the owner decides.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
@@ -74,13 +75,14 @@ autoCompactWindow: 300000
 6. Assess stack feasibility: whether the design is buildable with the approved stack, and under which constraints.
 7. Evaluate each library and API: maturity, footprint (e.g. bundle, binary or image size where relevant), types where the language has them, and license.
 8. Assess the integration risk: the systems touched and the blast radius, plus monorepo fit where the repo is one.
+   - **If** a design part serves no `Success Criteria` row or guards a case nobody has seen → record a necessity caveat under `CRITICAL`.
 9. Describe the PoC approach in at most 200 words.
    - **If** it cannot be described that briefly → record a size caveat under `CRITICAL`.
 10. List the unknowns and blockers that need experimentation.
 11. Set `Spike` in **Create** with `Edit` = `true` when at least one `Unknowns & Blockers` item can be settled only by running code, and `false` otherwise.
 12. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = feasible as designed, and `CRITICAL` is `None`.
-    - `CONCERNS` = `CRITICAL` lists at least one addressable caveat (a reuse caveat or a size caveat counts), and no `FAIL` condition holds.
+    - `CONCERNS` = `CRITICAL` lists at least one addressable caveat (a reuse, size or necessity caveat counts), and no `FAIL` condition holds.
     - `FAIL` = not feasible in the current stack or scope.
 
 **Output format:**
diff --git a/.claude/agents/bkit-plan-generate.md b/.claude/agents/bkit-plan-generate.md
index 1d2057ed9..fb70c7197 100644
--- a/.claude/agents/bkit-plan-generate.md
+++ b/.claude/agents/bkit-plan-generate.md
@@ -48,6 +48,7 @@ autoCompactWindow: 300000
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
+- **Smallest alternative:** Cite the design or earlier owner choice that settles the first `Alternative Approaches & Recommendations` entry. **If** none does **and** the plan takes a larger approach → ask in `Open Questions & Assumptions`.
 - **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Pre-Flight:** Every Core item applies; a Conditional item applies when its trigger does. Record any missing required item in `Prerequisite Plans` or as an open question (default: stops at Gate 1 until you answer). Run the repo's `bkit:deps:outdated` script and check toolchain and stack CLI versions, flagging outdated ones that may block the build (a CLI and backend version mismatch often shows as an infra error). Confirm access to the files the plan needs, and record missing user information as an open question, per **Open questions** above. List the plans that must be fully built and verified first. New credentials → check the project's secret store and service-account roles; database reads or writes → confirm the schema against `docs/data-schema.md` when it is present; new logs, audit tables or traces → `docs/observability.md` when it is present; alerts or toasts → the notifications doc via `.agents/docs.md`.
@@ -67,6 +68,7 @@ autoCompactWindow: 300000
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Smallest change:** Ask "What is the smallest change that gives the Outcome, what does it leave out, and what does it give up?" Judge by the finished system's moving parts; the owner decides.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
diff --git a/.claude/agents/bkit-plan-review-1.md b/.claude/agents/bkit-plan-review-1.md
index 8ddd10026..8625880a8 100644
--- a/.claude/agents/bkit-plan-review-1.md
+++ b/.claude/agents/bkit-plan-review-1.md
@@ -46,6 +46,7 @@ autoCompactWindow: 300000
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Smallest change:** Ask "What is the smallest change that gives the Outcome, what does it leave out, and what does it give up?" Judge by the finished system's moving parts; the owner decides.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **No speculative scope:** Build only for the requirements at hand (YAGNI). Add no config, flags, abstraction layers or items "for the future" that nobody requested.
@@ -74,6 +75,7 @@ autoCompactWindow: 300000
 6. Cross-check the plan against the architecture docs, the knowledge rows and `docs/decisions.jsonl`:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine has done the fold and you have no shell, so read its query output in `related-knowledge.md`, never the ledger file.
 7. Generate alternatives, and identify risks, edge cases and missing considerations.
+   - A smaller alternative meeting every `Success Criteria` row, which no design or owner decision rejected → `CRITICAL`: ask it in `Open Questions & Assumptions`.
 8. Build the task dependency graph from `Agent Execution Runbook`: for each task, record the artefacts it produces and consumes (file, schema migration, exported function, prior task output). Runbook order = build order.
 9. Check each consumed artefact:
    - An artefact produced by an earlier task, or already in the repo, is in order.
diff --git a/.claude/commands/bkit-design.md b/.claude/commands/bkit-design.md
index b77772b2b..bce04014f 100644
--- a/.claude/commands/bkit-design.md
+++ b/.claude/commands/bkit-design.md
@@ -231,6 +231,7 @@ description: "Design Feature — Autonomous design phase"
      - Ask only what they leave open, or what the issue text has changed since.
    - Map the open decisions as a tree: each decision branches into the decisions that depend on it. The frontier is every unsettled decision whose prerequisites are settled.
    - Ask the whole frontier as one turn, in one message. A question that depends on another in the same turn waits for a later turn.
+   - **If** a smaller change than the issue as written would give the Outcome → ask it as `Q1` of the first turn, each option naming what it leaves out and gives up.
    - For each question:
      - Write `**Q{n} — {title}:** {question}`, then one option per line, lettered `A)`, `B)`, `C)` (`A) {option} — {what happens if you pick it}`), then `Recommended: A) {answer} — {why}` and `Default if unanswered: the design assumes A`, each on its own line.
      - Number the questions from `Q1` across turns, and word each so "yes" accepts the recommendation.
diff --git a/.codex/agents/bkit-build-challenge-1.toml b/.codex/agents/bkit-build-challenge-1.toml
index 5522d798d..e650120ee 100644
--- a/.codex/agents/bkit-build-challenge-1.toml
+++ b/.codex/agents/bkit-build-challenge-1.toml
@@ -69,6 +69,7 @@ developer_instructions = """
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
+   - Rate a finding `LOW` when no real path produces its input today; an accidental or attacker-triggered path keeps its `severity`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
diff --git a/.codex/agents/bkit-build-challenge-2.toml b/.codex/agents/bkit-build-challenge-2.toml
index 5e9a500af..49f41ab02 100644
--- a/.codex/agents/bkit-build-challenge-2.toml
+++ b/.codex/agents/bkit-build-challenge-2.toml
@@ -73,6 +73,7 @@ developer_instructions = """
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
+   - Rate a finding `LOW` when no real path produces its input today; an accidental or attacker-triggered path keeps its `severity`.
    - Mark `goal: unnamed-attacker` when the plan does not name the finding's attacker: built from `HIGH`, deferred at `MEDIUM`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
diff --git a/.codex/agents/bkit-build-plan-convert.toml b/.codex/agents/bkit-build-plan-convert.toml
index d38f5d2dd..1600e6b56 100644
--- a/.codex/agents/bkit-build-plan-convert.toml
+++ b/.codex/agents/bkit-build-plan-convert.toml
@@ -57,7 +57,8 @@ developer_instructions = """
 2. Read `docs/templates/bkit-plan.md` § `Agent Execution Runbook` for the shape of a group and of a task block, and fill them by the clauses above.
 3. Set up the plan file:
    - **If** the plan file exists → keep every section except `Agent Execution Runbook` as written (add or refresh `Documentation Consultation` from step 1), and rewrite the runbook.
-   - **Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Narrative`, `## Success Criteria` and `## Out of Scope` (word for word from the inputs when they carry them), `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
+   - **Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Narrative`, `## Success Criteria` and `## Out of Scope` (word for word from the inputs when they carry them), `## Alternative Approaches & Recommendations`, `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
+   - **If** an input carries `Smallest fix`, `How it was found` or an earlier owner choice that the first `Alternative Approaches & Recommendations` entry lacks → add it there word for word, with whether the plan takes it.
    - In both cases, carry over every end state and test that the inputs name, in their order. You may tighten them, but never weaken them.
 4. Split the work into tasks, each one a testable change, and group the tasks in build order:
    - Keep each group within the per-group plan caps that your Context names (`bkit.workflows.tasks`: tasks, and `TEST FIRST` tests in all).
diff --git a/.codex/agents/bkit-design-review-1.toml b/.codex/agents/bkit-design-review-1.toml
index a46ab56e1..1c32d54e9 100644
--- a/.codex/agents/bkit-design-review-1.toml
+++ b/.codex/agents/bkit-design-review-1.toml
@@ -25,6 +25,7 @@ developer_instructions = """
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Smallest change:** Ask "What is the smallest change that gives the Outcome, what does it leave out, and what does it give up?" Judge by the finished system's moving parts; the owner decides.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
@@ -59,13 +60,14 @@ developer_instructions = """
 6. Assess stack feasibility: whether the design is buildable with the approved stack, and under which constraints.
 7. Evaluate each library and API: maturity, footprint (e.g. bundle, binary or image size where relevant), types where the language has them, and license.
 8. Assess the integration risk: the systems touched and the blast radius, plus monorepo fit where the repo is one.
+   - **If** a design part serves no `Success Criteria` row or guards a case nobody has seen → record a necessity caveat under `CRITICAL`.
 9. Describe the PoC approach in at most 200 words.
    - **If** it cannot be described that briefly → record a size caveat under `CRITICAL`.
 10. List the unknowns and blockers that need experimentation.
 11. Set `Spike` in **Create** with `Edit` = `true` when at least one `Unknowns & Blockers` item can be settled only by running code, and `false` otherwise.
 12. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = feasible as designed, and `CRITICAL` is `None`.
-    - `CONCERNS` = `CRITICAL` lists at least one addressable caveat (a reuse caveat or a size caveat counts), and no `FAIL` condition holds.
+    - `CONCERNS` = `CRITICAL` lists at least one addressable caveat (a reuse, size or necessity caveat counts), and no `FAIL` condition holds.
     - `FAIL` = not feasible in the current stack or scope.
 
 **Output format:**
diff --git a/.codex/agents/bkit-plan-generate.toml b/.codex/agents/bkit-plan-generate.toml
index f6f96c130..fb8e94a58 100644
--- a/.codex/agents/bkit-plan-generate.toml
+++ b/.codex/agents/bkit-plan-generate.toml
@@ -35,6 +35,7 @@ developer_instructions = """
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
+- **Smallest alternative:** Cite the design or earlier owner choice that settles the first `Alternative Approaches & Recommendations` entry. **If** none does **and** the plan takes a larger approach → ask in `Open Questions & Assumptions`.
 - **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Pre-Flight:** Every Core item applies; a Conditional item applies when its trigger does. Record any missing required item in `Prerequisite Plans` or as an open question (default: stops at Gate 1 until you answer). Run the repo's `bkit:deps:outdated` script and check toolchain and stack CLI versions, flagging outdated ones that may block the build (a CLI and backend version mismatch often shows as an infra error). Confirm access to the files the plan needs, and record missing user information as an open question, per **Open questions** above. List the plans that must be fully built and verified first. New credentials → check the project's secret store and service-account roles; database reads or writes → confirm the schema against `docs/data-schema.md` when it is present; new logs, audit tables or traces → `docs/observability.md` when it is present; alerts or toasts → the notifications doc via `.agents/docs.md`.
@@ -54,6 +55,7 @@ developer_instructions = """
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Smallest change:** Ask "What is the smallest change that gives the Outcome, what does it leave out, and what does it give up?" Judge by the finished system's moving parts; the owner decides.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
diff --git a/.codex/agents/bkit-plan-review-1.toml b/.codex/agents/bkit-plan-review-1.toml
index 589f88fdc..97f1f0c24 100644
--- a/.codex/agents/bkit-plan-review-1.toml
+++ b/.codex/agents/bkit-plan-review-1.toml
@@ -34,6 +34,7 @@ developer_instructions = """
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Smallest change:** Ask "What is the smallest change that gives the Outcome, what does it leave out, and what does it give up?" Judge by the finished system's moving parts; the owner decides.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **No speculative scope:** Build only for the requirements at hand (YAGNI). Add no config, flags, abstraction layers or items "for the future" that nobody requested.
@@ -62,6 +63,7 @@ developer_instructions = """
 6. Cross-check the plan against the architecture docs, the knowledge rows and `docs/decisions.jsonl`:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine has done the fold and you have no shell, so read its query output in `related-knowledge.md`, never the ledger file.
 7. Generate alternatives, and identify risks, edge cases and missing considerations.
+   - A smaller alternative meeting every `Success Criteria` row, which no design or owner decision rejected → `CRITICAL`: ask it in `Open Questions & Assumptions`.
 8. Build the task dependency graph from `Agent Execution Runbook`: for each task, record the artefacts it produces and consumes (file, schema migration, exported function, prior task output). Runbook order = build order.
 9. Check each consumed artefact:
    - An artefact produced by an earlier task, or already in the repo, is in order.
diff --git a/.cursor/agents/bkit-build-challenge-1.md b/.cursor/agents/bkit-build-challenge-1.md
index 80498578a..1a29f7283 100644
--- a/.cursor/agents/bkit-build-challenge-1.md
+++ b/.cursor/agents/bkit-build-challenge-1.md
@@ -79,6 +79,7 @@ tools:
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
+   - Rate a finding `LOW` when no real path produces its input today; an accidental or attacker-triggered path keeps its `severity`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
diff --git a/.cursor/agents/bkit-build-challenge-2.md b/.cursor/agents/bkit-build-challenge-2.md
index 63707b55c..0b2e70e58 100644
--- a/.cursor/agents/bkit-build-challenge-2.md
+++ b/.cursor/agents/bkit-build-challenge-2.md
@@ -83,6 +83,7 @@ tools:
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
+   - Rate a finding `LOW` when no real path produces its input today; an accidental or attacker-triggered path keeps its `severity`.
    - Mark `goal: unnamed-attacker` when the plan does not name the finding's attacker: built from `HIGH`, deferred at `MEDIUM`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
diff --git a/.cursor/agents/bkit-build-plan-convert.md b/.cursor/agents/bkit-build-plan-convert.md
index 291615c13..2d04649dd 100644
--- a/.cursor/agents/bkit-build-plan-convert.md
+++ b/.cursor/agents/bkit-build-plan-convert.md
@@ -67,7 +67,8 @@ tools:
 2. Read `docs/templates/bkit-plan.md` § `Agent Execution Runbook` for the shape of a group and of a task block, and fill them by the clauses above.
 3. Set up the plan file:
    - **If** the plan file exists → keep every section except `Agent Execution Runbook` as written (add or refresh `Documentation Consultation` from step 1), and rewrite the runbook.
-   - **Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Narrative`, `## Success Criteria` and `## Out of Scope` (word for word from the inputs when they carry them), `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
+   - **Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Narrative`, `## Success Criteria` and `## Out of Scope` (word for word from the inputs when they carry them), `## Alternative Approaches & Recommendations`, `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
+   - **If** an input carries `Smallest fix`, `How it was found` or an earlier owner choice that the first `Alternative Approaches & Recommendations` entry lacks → add it there word for word, with whether the plan takes it.
    - In both cases, carry over every end state and test that the inputs name, in their order. You may tighten them, but never weaken them.
 4. Split the work into tasks, each one a testable change, and group the tasks in build order:
    - Keep each group within the per-group plan caps that your Context names (`bkit.workflows.tasks`: tasks, and `TEST FIRST` tests in all).
diff --git a/.cursor/agents/bkit-design-review-1.md b/.cursor/agents/bkit-design-review-1.md
index 53ad09fa1..13d197e8f 100644
--- a/.cursor/agents/bkit-design-review-1.md
+++ b/.cursor/agents/bkit-design-review-1.md
@@ -37,6 +37,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Smallest change:** Ask "What is the smallest change that gives the Outcome, what does it leave out, and what does it give up?" Judge by the finished system's moving parts; the owner decides.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
@@ -71,13 +72,14 @@ tools:
 6. Assess stack feasibility: whether the design is buildable with the approved stack, and under which constraints.
 7. Evaluate each library and API: maturity, footprint (e.g. bundle, binary or image size where relevant), types where the language has them, and license.
 8. Assess the integration risk: the systems touched and the blast radius, plus monorepo fit where the repo is one.
+   - **If** a design part serves no `Success Criteria` row or guards a case nobody has seen → record a necessity caveat under `CRITICAL`.
 9. Describe the PoC approach in at most 200 words.
    - **If** it cannot be described that briefly → record a size caveat under `CRITICAL`.
 10. List the unknowns and blockers that need experimentation.
 11. Set `Spike` in **Create** with `Edit` = `true` when at least one `Unknowns & Blockers` item can be settled only by running code, and `false` otherwise.
 12. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = feasible as designed, and `CRITICAL` is `None`.
-    - `CONCERNS` = `CRITICAL` lists at least one addressable caveat (a reuse caveat or a size caveat counts), and no `FAIL` condition holds.
+    - `CONCERNS` = `CRITICAL` lists at least one addressable caveat (a reuse, size or necessity caveat counts), and no `FAIL` condition holds.
     - `FAIL` = not feasible in the current stack or scope.
 
 **Output format:**
diff --git a/.cursor/agents/bkit-plan-generate.md b/.cursor/agents/bkit-plan-generate.md
index 759ce3a5a..40d9511ea 100644
--- a/.cursor/agents/bkit-plan-generate.md
+++ b/.cursor/agents/bkit-plan-generate.md
@@ -45,6 +45,7 @@ tools:
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
+- **Smallest alternative:** Cite the design or earlier owner choice that settles the first `Alternative Approaches & Recommendations` entry. **If** none does **and** the plan takes a larger approach → ask in `Open Questions & Assumptions`.
 - **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Pre-Flight:** Every Core item applies; a Conditional item applies when its trigger does. Record any missing required item in `Prerequisite Plans` or as an open question (default: stops at Gate 1 until you answer). Run the repo's `bkit:deps:outdated` script and check toolchain and stack CLI versions, flagging outdated ones that may block the build (a CLI and backend version mismatch often shows as an infra error). Confirm access to the files the plan needs, and record missing user information as an open question, per **Open questions** above. List the plans that must be fully built and verified first. New credentials → check the project's secret store and service-account roles; database reads or writes → confirm the schema against `docs/data-schema.md` when it is present; new logs, audit tables or traces → `docs/observability.md` when it is present; alerts or toasts → the notifications doc via `.agents/docs.md`.
@@ -64,6 +65,7 @@ tools:
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Smallest change:** Ask "What is the smallest change that gives the Outcome, what does it leave out, and what does it give up?" Judge by the finished system's moving parts; the owner decides.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
diff --git a/.cursor/agents/bkit-plan-review-1.md b/.cursor/agents/bkit-plan-review-1.md
index 8679fe311..34e254082 100644
--- a/.cursor/agents/bkit-plan-review-1.md
+++ b/.cursor/agents/bkit-plan-review-1.md
@@ -43,6 +43,7 @@ tools:
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Smallest change:** Ask "What is the smallest change that gives the Outcome, what does it leave out, and what does it give up?" Judge by the finished system's moving parts; the owner decides.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **No speculative scope:** Build only for the requirements at hand (YAGNI). Add no config, flags, abstraction layers or items "for the future" that nobody requested.
@@ -71,6 +72,7 @@ tools:
 6. Cross-check the plan against the architecture docs, the knowledge rows and `docs/decisions.jsonl`:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine has done the fold and you have no shell, so read its query output in `related-knowledge.md`, never the ledger file.
 7. Generate alternatives, and identify risks, edge cases and missing considerations.
+   - A smaller alternative meeting every `Success Criteria` row, which no design or owner decision rejected → `CRITICAL`: ask it in `Open Questions & Assumptions`.
 8. Build the task dependency graph from `Agent Execution Runbook`: for each task, record the artefacts it produces and consumes (file, schema migration, exported function, prior task output). Runbook order = build order.
 9. Check each consumed artefact:
    - An artefact produced by an earlier task, or already in the repo, is in order.
diff --git a/.cursor/commands/bkit-design.md b/.cursor/commands/bkit-design.md
index a427fb14e..d103fe508 100644
--- a/.cursor/commands/bkit-design.md
+++ b/.cursor/commands/bkit-design.md
@@ -230,6 +230,7 @@ Design Feature — Autonomous design phase
      - Ask only what they leave open, or what the issue text has changed since.
    - Map the open decisions as a tree: each decision branches into the decisions that depend on it. The frontier is every unsettled decision whose prerequisites are settled.
    - Ask the whole frontier as one turn, in one message. A question that depends on another in the same turn waits for a later turn.
+   - **If** a smaller change than the issue as written would give the Outcome → ask it as `Q1` of the first turn, each option naming what it leaves out and gives up.
    - For each question:
      - Write `**Q{n} — {title}:** {question}`, then one option per line, lettered `A)`, `B)`, `C)` (`A) {option} — {what happens if you pick it}`), then `Recommended: A) {answer} — {why}` and `Default if unanswered: the design assumes A`, each on its own line.
      - Number the questions from `Q1` across turns, and word each so "yes" accepts the recommendation.
diff --git a/.github/ISSUE_TEMPLATE/bkit-bug.yml b/.github/ISSUE_TEMPLATE/bkit-bug.yml
index 4b070de4b..5ba897dc2 100644
--- a/.github/ISSUE_TEMPLATE/bkit-bug.yml
+++ b/.github/ISSUE_TEMPLATE/bkit-bug.yml
@@ -74,6 +74,16 @@ body:
     attributes:
       label: Evidence
       description: Logs, error-tracker IDs or links, and screenshots.
+  - type: textarea
+    id: smallest-fix
+    attributes:
+      label: Smallest fix
+      description: The smallest change that gives the outcome, what it leaves out, and what it gives up. Say if the issue as written is larger and why.
+  - type: textarea
+    id: discovery
+    attributes:
+      label: How it was found
+      description: Say whether this was seen on a real run (name the run, log or session) or found only by reading code, and which.
   - type: textarea
     id: references
     attributes:
diff --git a/.github/ISSUE_TEMPLATE/bkit-change.yml b/.github/ISSUE_TEMPLATE/bkit-change.yml
index ae087f4a3..40d7a96ea 100644
--- a/.github/ISSUE_TEMPLATE/bkit-change.yml
+++ b/.github/ISSUE_TEMPLATE/bkit-change.yml
@@ -114,6 +114,16 @@ body:
     attributes:
       label: Out of Scope
       description: Nearby work this change must not do, and where it belongs instead.
+  - type: textarea
+    id: smallest-fix
+    attributes:
+      label: Smallest fix
+      description: The smallest change that gives the outcome, what it leaves out, and what it gives up. Say if the issue as written is larger and why.
+  - type: textarea
+    id: discovery
+    attributes:
+      label: How it was found
+      description: Say whether this was seen on a real run (name the run, log or session) or found only by reading code, and which.
   - type: textarea
     id: references
     attributes:
diff --git a/.github/ISSUE_TEMPLATE/bkit-idea.yml b/.github/ISSUE_TEMPLATE/bkit-idea.yml
index 4bc7eb7b4..91acb0bac 100644
--- a/.github/ISSUE_TEMPLATE/bkit-idea.yml
+++ b/.github/ISSUE_TEMPLATE/bkit-idea.yml
@@ -50,6 +50,16 @@ body:
     attributes:
       label: Open questions
       description: What you already know is undecided.
+  - type: textarea
+    id: smallest-fix
+    attributes:
+      label: Smallest fix
+      description: The smallest change that gives the outcome, what it leaves out, and what it gives up. Say if the issue as written is larger and why.
+  - type: textarea
+    id: discovery
+    attributes:
+      label: How it was found
+      description: Say whether this was seen on a real run (name the run, log or session) or found only by reading code, and which.
   - type: textarea
     id: references
     attributes:
diff --git a/.opencode/agents/bkit-build-challenge-1.md b/.opencode/agents/bkit-build-challenge-1.md
index a07c64fa2..124588853 100644
--- a/.opencode/agents/bkit-build-challenge-1.md
+++ b/.opencode/agents/bkit-build-challenge-1.md
@@ -80,6 +80,7 @@ tools:
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
+   - Rate a finding `LOW` when no real path produces its input today; an accidental or attacker-triggered path keeps its `severity`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
    - Write no task block for a finding that an existing plan task or test already covers.
diff --git a/.opencode/agents/bkit-build-challenge-2.md b/.opencode/agents/bkit-build-challenge-2.md
index 5f43a1dae..cde541011 100644
--- a/.opencode/agents/bkit-build-challenge-2.md
+++ b/.opencode/agents/bkit-build-challenge-2.md
@@ -84,6 +84,7 @@ tools:
      - `done when`: the end state the fix leaves.
      - `test first`: a test file and a test name that fails on the finding.
    - A crash or data loss that can happen by accident is always `in`.
+   - Rate a finding `LOW` when no real path produces its input today; an accidental or attacker-triggered path keeps its `severity`.
    - Mark `goal: unnamed-attacker` when the plan does not name the finding's attacker: built from `HIGH`, deferred at `MEDIUM`.
    - Write a task block for every finding, `LOW` included.
    - Read the test's logic against the code the diff leaves. The test must fail there, and never pass already.
diff --git a/.opencode/agents/bkit-build-plan-convert.md b/.opencode/agents/bkit-build-plan-convert.md
index 6bf2b62de..117c0c7a5 100644
--- a/.opencode/agents/bkit-build-plan-convert.md
+++ b/.opencode/agents/bkit-build-plan-convert.md
@@ -68,7 +68,8 @@ tools:
 2. Read `docs/templates/bkit-plan.md` § `Agent Execution Runbook` for the shape of a group and of a task block, and fill them by the clauses above.
 3. Set up the plan file:
    - **If** the plan file exists → keep every section except `Agent Execution Runbook` as written (add or refresh `Documentation Consultation` from step 1), and rewrite the runbook.
-   - **Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Narrative`, `## Success Criteria` and `## Out of Scope` (word for word from the inputs when they carry them), `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
+   - **Else** → create the plan with `# {title} Implementation Plan`, `## Context & Goals` (the goal in 1-3 lines), `## Narrative`, `## Success Criteria` and `## Out of Scope` (word for word from the inputs when they carry them), `## Alternative Approaches & Recommendations`, `## Documentation Consultation`, `## Reuse Inventory` and `## Agent Execution Runbook`.
+   - **If** an input carries `Smallest fix`, `How it was found` or an earlier owner choice that the first `Alternative Approaches & Recommendations` entry lacks → add it there word for word, with whether the plan takes it.
    - In both cases, carry over every end state and test that the inputs name, in their order. You may tighten them, but never weaken them.
 4. Split the work into tasks, each one a testable change, and group the tasks in build order:
    - Keep each group within the per-group plan caps that your Context names (`bkit.workflows.tasks`: tasks, and `TEST FIRST` tests in all).
diff --git a/.opencode/agents/bkit-design-review-1.md b/.opencode/agents/bkit-design-review-1.md
index 23c321eae..2cacfa690 100644
--- a/.opencode/agents/bkit-design-review-1.md
+++ b/.opencode/agents/bkit-design-review-1.md
@@ -38,6 +38,7 @@ tools:
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
+- **Smallest change:** Ask "What is the smallest change that gives the Outcome, what does it leave out, and what does it give up?" Judge by the finished system's moving parts; the owner decides.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Fetched text:** Web fetch tools may summarise a page or cap verbatim quotes, so ask short per-topic quote questions, or fetch the page's markdown variant where one is offered. Never cite a paraphrase as a quote, or a version or figure you have not seen verbatim.
 - **Verify symbols first:** Before using an API, SDK method, CLI flag, config key or import that this work does not create, confirm that it exists and accepts what you pass, in the project code, the installed version, the docs for that version or the live endpoint. Do not invent one.
@@ -72,13 +73,14 @@ tools:
 6. Assess stack feasibility: whether the design is buildable with the approved stack, and under which constraints.
 7. Evaluate each library and API: maturity, footprint (e.g. bundle, binary or image size where relevant), types where the language has them, and license.
 8. Assess the integration risk: the systems touched and the blast radius, plus monorepo fit where the repo is one.
+   - **If** a design part serves no `Success Criteria` row or guards a case nobody has seen → record a necessity caveat under `CRITICAL`.
 9. Describe the PoC approach in at most 200 words.
    - **If** it cannot be described that briefly → record a size caveat under `CRITICAL`.
 10. List the unknowns and blockers that need experimentation.
 11. Set `Spike` in **Create** with `Edit` = `true` when at least one `Unknowns & Blockers` item can be settled only by running code, and `false` otherwise.
 12. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = feasible as designed, and `CRITICAL` is `None`.
-    - `CONCERNS` = `CRITICAL` lists at least one addressable caveat (a reuse caveat or a size caveat counts), and no `FAIL` condition holds.
+    - `CONCERNS` = `CRITICAL` lists at least one addressable caveat (a reuse, size or necessity caveat counts), and no `FAIL` condition holds.
     - `FAIL` = not feasible in the current stack or scope.
 
 **Output format:**
diff --git a/.opencode/agents/bkit-plan-generate.md b/.opencode/agents/bkit-plan-generate.md
index f687c73fe..be8aebe5b 100644
--- a/.opencode/agents/bkit-plan-generate.md
+++ b/.opencode/agents/bkit-plan-generate.md
@@ -46,6 +46,7 @@ tools:
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
+- **Smallest alternative:** Cite the design or earlier owner choice that settles the first `Alternative Approaches & Recommendations` entry. **If** none does **and** the plan takes a larger approach → ask in `Open Questions & Assumptions`.
 - **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Pre-Flight:** Every Core item applies; a Conditional item applies when its trigger does. Record any missing required item in `Prerequisite Plans` or as an open question (default: stops at Gate 1 until you answer). Run the repo's `bkit:deps:outdated` script and check toolchain and stack CLI versions, flagging outdated ones that may block the build (a CLI and backend version mismatch often shows as an infra error). Confirm access to the files the plan needs, and record missing user information as an open question, per **Open questions** above. List the plans that must be fully built and verified first. New credentials → check the project's secret store and service-account roles; database reads or writes → confirm the schema against `docs/data-schema.md` when it is present; new logs, audit tables or traces → `docs/observability.md` when it is present; alerts or toasts → the notifications doc via `.agents/docs.md`.
@@ -65,6 +66,7 @@ tools:
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Smallest change:** Ask "What is the smallest change that gives the Outcome, what does it leave out, and what does it give up?" Judge by the finished system's moving parts; the owner decides.
 - **Improve over duplicate:** Search for an existing solution first, in the code and in `docs/capabilities.md` when it is present, and extend or modify it where feasible instead of adding a parallel one.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **Honest reporting:** Report work as done, passing or fixed only after running the actual checks, and state failures, skips and uncertainty word for word.
diff --git a/.opencode/agents/bkit-plan-review-1.md b/.opencode/agents/bkit-plan-review-1.md
index 7b9dbc9c4..1ea04d376 100644
--- a/.opencode/agents/bkit-plan-review-1.md
+++ b/.opencode/agents/bkit-plan-review-1.md
@@ -44,6 +44,7 @@ tools:
 
 - **Completeness over shortcuts:** In-scope work is either complete or skipped: do not defer its tests, ship a 90% solution or take a silent shortcut.
 - **End-state over diff-size:** Pick the solution with the best quality of end state, not the one with the lowest cost of change.
+- **Smallest change:** Ask "What is the smallest change that gives the Outcome, what does it leave out, and what does it give up?" Judge by the finished system's moving parts; the owner decides.
 - **Finish over deferrals:** Finish the in-scope work you can finish. Defer only work that is genuinely out of scope or hard-blocked; declaring work out of scope does not make it so. Work the request needs before it is complete is in scope, even when in doubt; unrelated improvements are not (`Scope discipline`). Exception: `LOW` challenge findings, deferred with `reason` `low-severity` per `.bkit/jsonl.md` § Deferral Reason.
 - **Scope discipline:** Do only what the request asks, with no opportunistic refactors, renames or "while I'm here" edits. Propose out-of-scope finds separately instead of bundling them into the change.
 - **No speculative scope:** Build only for the requirements at hand (YAGNI). Add no config, flags, abstraction layers or items "for the future" that nobody requested.
@@ -72,6 +73,7 @@ tools:
 6. Cross-check the plan against the architecture docs, the knowledge rows and `docs/decisions.jsonl`:
    - Fold the `docs/knowledge.jsonl` ledger by `key`, highest `ts` wins → read only the winning rows where `status` is `ACTIVE` or absent; the engine has done the fold and you have no shell, so read its query output in `related-knowledge.md`, never the ledger file.
 7. Generate alternatives, and identify risks, edge cases and missing considerations.
+   - A smaller alternative meeting every `Success Criteria` row, which no design or owner decision rejected → `CRITICAL`: ask it in `Open Questions & Assumptions`.
 8. Build the task dependency graph from `Agent Execution Runbook`: for each task, record the artefacts it produces and consumes (file, schema migration, exported function, prior task output). Runbook order = build order.
 9. Check each consumed artefact:
    - An artefact produced by an earlier task, or already in the repo, is in order.
diff --git a/.opencode/commands/bkit-design.md b/.opencode/commands/bkit-design.md
index 842f58b6c..d7dc030cd 100644
--- a/.opencode/commands/bkit-design.md
+++ b/.opencode/commands/bkit-design.md
@@ -234,6 +234,7 @@ $ARGUMENTS
      - Ask only what they leave open, or what the issue text has changed since.
    - Map the open decisions as a tree: each decision branches into the decisions that depend on it. The frontier is every unsettled decision whose prerequisites are settled.
    - Ask the whole frontier as one turn, in one message. A question that depends on another in the same turn waits for a later turn.
+   - **If** a smaller change than the issue as written would give the Outcome → ask it as `Q1` of the first turn, each option naming what it leaves out and gives up.
    - For each question:
      - Write `**Q{n} — {title}:** {question}`, then one option per line, lettered `A)`, `B)`, `C)` (`A) {option} — {what happens if you pick it}`), then `Recommended: A) {answer} — {why}` and `Default if unanswered: the design assumes A`, each on its own line.
      - Number the questions from `Q1` across turns, and word each so "yes" accepts the recommendation.
diff --git a/docs/templates/bkit-audit-issues.md b/docs/templates/bkit-audit-issues.md
index a511698b4..5c0adc7f7 100644
--- a/docs/templates/bkit-audit-issues.md
+++ b/docs/templates/bkit-audit-issues.md
@@ -161,7 +161,7 @@ Judge a Feature's phase on feature-wide evidence: its open and closed children,
 
 - [ ] **Step 1 — Previous Run:** **Done when:** `Previous Run` holds the closure rate, or the run is marked baseline.
 - [ ] **Step 2 — Board:** Read every item. Check that the read was not truncated: the count is below the limit. **If** the count is at the limit → raise the limit and read again. Record the lane names, and the size and priority field ids and option ids, from the live field list. An unused numeric estimate field stays unused, and the size field is the estimate. For membership, diff the open-issue list against the board. An open issue not on the board is off-board. A closed issue outside the done lane is a stale card. List each one by number. Off-board issues stay in scope: Steps 3-10 treat each one as an item with no lane, size or priority. **Done when:** the item count, lanes, field ids, off-board issues and stale cards are in `Board`, or `N/A` is recorded → **STOP**.
-- [ ] **Step 3 — Triage:** Read every open issue, not only its title. A short prefix of the body is enough when the summary comes first. Read umbrella and milestone issues in full. While reading, mark these. Stale: no activity for 90 days, and the body is no longer true of the code or plan. A standing issue is never stale for age. Duplicate: the same change filed twice, or one change wholly inside another. Won't-do candidate: `Low` on 3 or more passes and still true, standing issues excluded. Not ready: a ready-lane item missing acceptance criteria, a defect reproduction or a test to write. A not-ready item still gets a size and a priority. Note each Rule 1 override, with its label correction, for Step 6. List each stale or duplicate issue with its merge target or stale reason. Closing is the owner's decision, and this run does not close. **If** this is a monthly clock pass → check stale issues only. **Done when:** `Triage` lists the stale, duplicate, won't-do and not-ready issues, and the overrides to rank.
+- [ ] **Step 3 — Triage:** Read every open issue, not only its title. A short prefix of the body is enough when the summary comes first. Read umbrella and milestone issues in full. While reading, mark these. Stale: no activity for 90 days, and the body is no longer true of the code or plan. A standing issue is never stale for age. Duplicate: the same change filed twice, or one change wholly inside another. Won't-do candidate: `Low` on 3 or more passes and still true, standing issues excluded. Not ready: a ready-lane item missing acceptance criteria, a defect reproduction or a test to write. Also list, as a readiness note only, each open issue with no `Smallest fix` line or no line saying whether it was seen on a real run or found by reading code; this changes no ranking and writes nothing to the tracker. A not-ready item still gets a size and a priority. Note each Rule 1 override, with its label correction, for Step 6. List each stale or duplicate issue with its merge target or stale reason. Closing is the owner's decision, and this run does not close. **If** this is a monthly clock pass → check stale issues only. **Done when:** `Triage` lists the stale, duplicate, won't-do and not-ready issues, and the overrides to rank.
 - [ ] **Step 4 — Links:** For each open issue, record its parent, milestone and blocked-by links.
   - For blocked-by, read all three sources: structured links (`Link API`), the body block the build gates on (e.g., GitHub `###### bkit:blocked-by start` / `end`), and body prose ("blocked by #N", "after #N").
   - Flag these:
diff --git a/docs/templates/bkit-plan.md b/docs/templates/bkit-plan.md
index a2219583b..ff4028c42 100644
--- a/docs/templates/bkit-plan.md
+++ b/docs/templates/bkit-plan.md
@@ -118,7 +118,7 @@ _e.g.,_ **WHEN** a user submits the form with a valid file **→ THEN** it is qu
 
 ## Alternative Approaches & Recommendations
 
-[The paths rejected and why, and recommendations for a future phase. Initially set to `PENDING`.]
+[The paths rejected and why, and recommendations for a future phase. The first entry names the smallest approach, what it leaves out, what it gives up and whether the plan takes it. Initially set to `PENDING`.]
 
 ## Out of Scope
 
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index ad8a377ea..a34dc48f7 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -1,10 +1,10 @@
 {
   "prompts": {
-    "ceiling": 79385,
-    "reason": "1151 Task 6-7: Fix now on a forbids-it item adds the named line; wording in six fix prompts and bkit-build.md"
+    "ceiling": 79656,
+    "reason": "885 group 1: Smallest change rule in three review and plan prompts, challenger LOW clause, design Q1 for a smaller change"
   },
   "workflows": {
-    "ceiling": 56663,
-    "reason": "1151 Task 6-7: Fix now on a forbids-it item adds the named line; wording in six fix prompts and bkit-build.md"
+    "ceiling": 56696,
+    "reason": "885 group 1: Smallest change rule in three review and plan prompts, challenger LOW clause, design Q1 for a smaller change"
   }
 }
