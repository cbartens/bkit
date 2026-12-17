diff --git a/.agents/plugins/bkit/agents/bkit-design-generate.md b/.agents/plugins/bkit/agents/bkit-design-generate.md
index 43250bbf9..8c47fb2a0 100644
--- a/.agents/plugins/bkit/agents/bkit-design-generate.md
+++ b/.agents/plugins/bkit/agents/bkit-design-generate.md
@@ -153,4 +153,6 @@ tools:
 
 Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
 
+Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
+
 > ⛔ **STOP** once the design is written. Do not write plans or code.
diff --git a/.agents/plugins/bkit/agents/bkit-design-update.md b/.agents/plugins/bkit/agents/bkit-design-update.md
index f11523dc1..e97bd8a98 100644
--- a/.agents/plugins/bkit/agents/bkit-design-update.md
+++ b/.agents/plugins/bkit/agents/bkit-design-update.md
@@ -73,14 +73,18 @@ tools:
    - Record its `Unsettled` claims as open questions under `Risks & Open Questions`.
 9. **If** an input carries the `## Owner answers` heading → each answer in it is one `CRITICAL` item:
    - Remove the answered question from `Risks & Open Questions`.
+   - **If** an answer targets a settled assumption → replace it.
    - **If** the answer carries `Decision: {key}` → add a `Decisions` item that states the decision and cites that `key`.
    - Revise every statement the answer overrides to what the answer says.
    - Questions and regions no answer touches stay verbatim.
-10. Shape the open questions:
+10. **If** an input has `## Settled questions` → each entry is one `CRITICAL` item:
+    - Move the question in `Risks & Open Questions` to an assumption bullet with its answer, `Step:`, `Evidence:` and `an owner answer overrides it`.
+11. Shape the open questions:
     - **If** applied findings add or reword open questions under `Risks & Open Questions` → each must carry 2-3 concrete options, one lettered option per line (`A) {option} — {trade-off}`), a `Recommended` naming the chosen letter with a one-line rationale, and a `Default if unanswered`.
     - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
+    - Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
     - Questions in regions no finding touches stay verbatim.
-11. Set `Verdict` in **Create** with `Edit`:
+12. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = every `CRITICAL` item applied, and no `OPTIONAL` item skipped. A `CRITICAL` item that lost a conflict to stricter wording counts as applied.
     - `CONCERNS` = no `FAIL` condition holds, but at least one `OPTIONAL` item was skipped.
     - `FAIL` = a `CRITICAL` item is left unapplied: two `CRITICAL` items contradict and preferring the stricter wording does not settle which one wins, **or** a rule in this file forbids the edit it asks for.
diff --git a/.agents/plugins/bkit/agents/bkit-plan-generate.md b/.agents/plugins/bkit/agents/bkit-plan-generate.md
index 2c1fc354c..741a38776 100644
--- a/.agents/plugins/bkit/agents/bkit-plan-generate.md
+++ b/.agents/plugins/bkit/agents/bkit-plan-generate.md
@@ -45,6 +45,7 @@ tools:
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
+- Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
 - **Smallest alternative:** Cite the source design, else the owner choice that settles it, in the first `Alternative Approaches & Recommendations` entry; **If** no source design or such choice exists **and** the plan goes larger → ask in `Open Questions & Assumptions`, `Default if unanswered: the plan as written`; no alternative may drop a safeguard, test or observability part.
 - **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
diff --git a/.agents/plugins/bkit/agents/bkit-plan-update.md b/.agents/plugins/bkit/agents/bkit-plan-update.md
index 46bd7ff83..ca471ee8a 100644
--- a/.agents/plugins/bkit/agents/bkit-plan-update.md
+++ b/.agents/plugins/bkit/agents/bkit-plan-update.md
@@ -37,6 +37,7 @@ tools:
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
+- Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
 - **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Reuse Inventory:** Each capability the plan introduces has a `Reuse Inventory` row, written before `Architecture & Component Changes`, recording the searches run (in-repo text and symbol search, framework built-ins, current practice) and a decision. The default is `EXTEND`: a `[MODIFY]` of the named file plus a runbook task. `NEW` needs one reason: (a) the searches find no candidate, (b) extending breaks the candidate's contract or callers, both named, or (c) the candidate is a `Supersession Inventory` `DELETE`. A cleaner fresh start or a messy or close-but-different candidate is no reason, and a row with no search is unsearched, not `NEW`. Each `[NEW]` file carries its row's reason. Each row names the file it decides in `File`, and each task `CREATE` file needs a `NEW` row naming it.
@@ -102,10 +103,13 @@ tools:
     - Questions in regions no finding touches stay verbatim.
 16. **If** an input carries the `## Owner answers` heading → each answer in it is one `CRITICAL` item:
     - Remove the answered question from `Open Questions & Assumptions`.
+    - **If** an answer targets a settled assumption → replace it.
     - **If** the answer carries `Decision: {key}` → add that `key` to the plan's `**Ledger rows:**` line.
     - Revise every statement the answer overrides to what the answer says.
     - Questions and regions no answer touches stay verbatim.
-17. Set `Verdict` in **Create** with `Edit`:
+17. **If** an input has `## Settled questions` → each entry is one `CRITICAL` item:
+    - Move the question in `Open Questions & Assumptions` to an assumption bullet with its answer, `Step:`, `Evidence:` and `an owner answer overrides it`.
+18. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = every `CRITICAL` item applied, and no `OPTIONAL` item skipped. A `CRITICAL` item that lost a conflict to stricter wording counts as applied.
     - `CONCERNS` = no `FAIL` condition holds, but at least one `OPTIONAL` item was skipped.
     - `FAIL` = a `CRITICAL` item is left unapplied: two `CRITICAL` items contradict and preferring the stricter wording does not settle which one wins, **or** a rule in this file forbids the edit it asks for.
diff --git a/.bkit/authoring.md b/.bkit/authoring.md
index a26585316..13d6d54d7 100644
--- a/.bkit/authoring.md
+++ b/.bkit/authoring.md
@@ -664,6 +664,7 @@ This section applies to `.bkit/core/workflows/*.md`. § Prompts and Workflows ap
     ```
   - Number questions from `Q1`, and letter options `A)`, `B)`, `C)` in order, one option per line.
   - **Plain English:** Say what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
+  - Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
   - `Default if unanswered:` takes one phrase from this closed set, and joins two with `; `: `the run waits for you`, `taken as A when nobody can be asked`, `the run stops when nobody can be asked`, `the plan assumes A`, `the plan stops at Gate 1 until you answer`, `the design assumes A`, `written as a needs-decision deferral`.
   - A point that never has a recommendation drops the "yes" half of the question and of the reply line.
   - The recommendation names the `Decision order` step that decided (`step 6 (goal: {goal}): {why}` when a goal decided). A question no step decides (a hard blocker) has `Recommended: none — no step decides: {why}` in place of a recommendation, and "yes" never answers it.
diff --git a/.bkit/cli.md b/.bkit/cli.md
index 966b97cbf..d8df58e58 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -175,7 +175,7 @@ Build decision files: check the orchestrator's questions, write the engine's cou
 | --- | --- | --- | --- |
 | `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question. |
 | `counts` | workflow | `--decision` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule. |
-| `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--step` `--goal` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file. |
+| `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--step` `--goal` `--evidence` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file. |
 | `apply` | workflow | **`--file`** `--by` `--point` `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item or answers questions; --by=rerun answers the loop question Try again; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
diff --git a/.bkit/core/.bkit/authoring.md b/.bkit/core/.bkit/authoring.md
index 29c01082f..9298cc431 100644
--- a/.bkit/core/.bkit/authoring.md
+++ b/.bkit/core/.bkit/authoring.md
@@ -664,6 +664,7 @@ This section applies to `.bkit/core/workflows/*.md`. § Prompts and Workflows ap
     ```
   - Number questions from `Q1`, and letter options `A)`, `B)`, `C)` in order, one option per line.
   - **Plain English:** Say what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
+  - Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
   - `Default if unanswered:` takes one phrase from this closed set, and joins two with `; `: `the run waits for you`, `taken as A when nobody can be asked`, `the run stops when nobody can be asked`, `the plan assumes A`, `the plan stops at Gate 1 until you answer`, `the design assumes A`, `written as a needs-decision deferral`.
   - A point that never has a recommendation drops the "yes" half of the question and of the reply line.
   - The recommendation names the `Decision order` step that decided (`step 6 (goal: {goal}): {why}` when a goal decided). A question no step decides (a hard blocker) has `Recommended: none — no step decides: {why}` in place of a recommendation, and "yes" never answers it.
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 731adc618..e24a5e853 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -175,7 +175,7 @@ Build decision files: check the orchestrator's questions, write the engine's cou
 | --- | --- | --- | --- |
 | `check` | workflow | **`--file`** | Check the orchestrator's decision file: a decision-counts row names it, lettered options with effects, a Recommended and a Default if unanswered line per question, no repeated number, no Q1 beside the engine's loop question. |
 | `counts` | workflow | `--decision` `--loop` `--file` `--group` `--attempt` `--max` `--base-check` | Append the engine's pause counts as a decision-counts row to the status.jsonl beside the decision file (Source changed from git, Gate, with --loop the loop question Q1; with no count flag a bare row). Print the owner's display lines and gateRerun / rerunFrom from the resume rule. |
-| `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--step` `--goal` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file. |
+| `record` | workflow | **`--file`** `--workflow` `--point` `--question` `--chose` `--reason` `--artifact` `--from-grill` `--step` `--goal` `--evidence` | Record one choice the workflow took without asking the owner as a decision-answer row in the run's status.jsonl; --from-grill writes one row per assumed answer of a design grill file. |
 | `apply` | workflow | **`--file`** `--by` `--point` `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item or answers questions; --by=rerun answers the loop question Try again; --fix-task alone, with no --by, adds the fix task to a recorded Fix now and keeps who answered it. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index afb784cf8..a9af2e226 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -342,7 +342,7 @@ Cursor Cloud automation uses `composer-2.5` for metadata / API plumbing, and the
 | `bkit-design-review-1` | Feasibility research with `WebFetch`/`WebSearch`; prior-art search per capability — repo sweep first (in-repo candidate outranks an ecosystem one; an ecosystem-only sweep cannot see the repo's own near-miss helpers), then dependency built-ins and ecosystem practice. Repo sweep — worded identically here and in plan template Pre-Flight — adds language-server symbol references and committed capability map `docs/capabilities.md` to text search. Tools named by capability, never product: prompts stay stack-independent and work with none installed. Both only add candidates — empty language-server answer = unresolved query; code map confirms presence, not absence — so absence (`NEW` reason (a)) rests on recorded text search. `EXTEND-EXISTING` heads the recommendation enum; unrebutted `NEW` verdict over live candidate = `CONCERNS` finding; writes review log. Sole emitter of the `Spike` header field (`true` when an `Unknowns & Blockers` item is settleable only by running code) — gates workflow Step 7. |
 | `bkit-design-review-2` | Same as `-1`; runs at `xhigh` on Sonnet in parallel with `-1`, so it stays a second opinion from a different model. Also audits `Risks & Open Questions` format — question missing options, `Recommended` or `Default if unanswered` (one lettered option per line, `A) …`) → OPTIONAL; options sharing one line count as missing. Does not emit `Spike`. |
 | `bkit-design-spike` | Conditional — runs only when `bkit-design-review-1` sets `Spike` = true. Restates each unknown as a falsifiable claim, writes the smallest probe that could disprove it under `docs/plans/{YYYYMM}/logs/{FID}/spike/`, runs it, records captured output verbatim. Settles claims by evidence only — never infers a result from source reading, never simulates an unavailable service. PASS / CONCERNS / FAIL where FAIL = a design assumption is disproven (Step 8 revises against it) and CONCERNS = unsettleable this run (assumption carried forward unproven); per-claim `SETTLED` / `DISPROVEN` / `BLOCKED` stays in the body. Disproof needs evidence that an honest attempt failed — "could not get it working" is `BLOCKED`, never `DISPROVEN`, and no claim may be weakened or stubbed to make a probe pass. Probe code is throwaway and confined to the artifact tree; never touches tracked source or a repo manifest. |
-| `bkit-design-update` | Apply CRITICAL items and OPTIONAL items judged by `Decision order` from both reviews; whole-doc rewrite of design. Each review's `OUT OF SCOPE` items go to `docs/deferrals.jsonl`, citing the review in `references`, and never into the design, which has no out-of-scope list. Open questions a finding adds or rewords carry options, one lettered option per line (`A) …`), `Recommended` and `Default if unanswered`, written in plain English; untouched regions stay verbatim. Given **Update** instead of **Create**, it skips the seed and edits that design in place. An `## Owner answers` input (the design orchestrator after close) is applied as CRITICAL items: the answered question leaves `Risks & Open Questions`, a `Decision: {key}` becomes a `Decisions` item, and overridden statements follow the answer. |
+| `bkit-design-update` | Apply CRITICAL items and OPTIONAL items judged by `Decision order` from both reviews; whole-doc rewrite of design. Each review's `OUT OF SCOPE` items go to `docs/deferrals.jsonl`, citing the review in `references`, and never into the design, which has no out-of-scope list. Open questions a finding adds or rewords carry options, one lettered option per line (`A) …`), `Recommended` and `Default if unanswered`, written in plain English; untouched regions stay verbatim. Given **Update** instead of **Create**, it skips the seed and edits that design in place. An `## Owner answers` input (the design orchestrator after close) is applied as CRITICAL items: the answered question leaves `Risks & Open Questions`, a settled assumption targeted by an answer is overridden, a `Decision: {key}` becomes a `Decisions` item, and overridden statements follow the answer. A `## Settled questions` input is also applied as CRITICAL items: each settled question leaves `Risks & Open Questions` as a plain assumption citing its `Step:`, `Evidence:` and override note. |
 | `bkit-design-organise` | Decompose `design-v2-reviewed.md` into dependency-annotated workstreams (`WS-1`, `WS-2`, …) with inline `Requires`, then group them into plans (`P-1`, …) by the deliverable test: a plan splits off only for an independent deliverable, its own rollout / rollback, its own risk or owner, or independent release; a same-change mandate keeps workstreams together. No task count or task cap. Each plan states `Deliverable`, `Covers` (every workstream in exactly one plan) and `Requires` (plan ids; cross-plan workstream edges lift to plan edges, intra-plan edges drop). FAIL if either graph has a cycle. `Suggested Plans` is the suggestion; a plan is the filed unit. Workflow Step 11 posts the plan list on the parent issue. It never creates tracker issues. |
 
 ## Plan Phase
@@ -354,7 +354,7 @@ Cursor Cloud automation uses `composer-2.5` for metadata / API plumbing, and the
 | `bkit-plan-review-1` | Read-only critique of the plan text — tightness + dependency-order lens; effort slot 1 (`xhigh`). Parallel with `-2` and `bkit-plan-scope-check`. Drift from source, design-coverage gaps and unjustified expansion → CRITICAL. Tasks declare `DEPENDS ON`, which `bkit tests plan-check` checks mechanically (a missing task, the task itself, a task in a later group); review-1 derives the graph regardless: what each task produces and consumes, read against runbook order (build order), because a declared field lists only the edges its author saw. A consumer before its producer, or a prerequisite no task produces and the repo lacks, is CRITICAL. Surfaces `Suggested Scope Expansion` candidates from the `related-*.md` context. A group that leaves a test failing which only a later group's task fixes is CRITICAL, because the build checks each group before the next. FAIL only for a task-order cycle no reorder resolves, or a plan that contradicts its source design — every other gap is CRITICAL → CONCERNS so `bkit-plan-update` repairs it. Marks each CRITICAL `(plan edit)` or `(design change)`; header `Redesign: true` when any is a design change, which sends a `FAIL` review straight to the Failure Path instead of an apply round and its one re-review. |
 | `bkit-plan-review-2` | Same scope — regression-risk lens, reads the code; effort slot 2 (`xhigh`). Traces each task's files, symbols, schemas and endpoints to their consumers. `TEST FIRST` / `DONE WHEN` check current code cannot pass, no task changing it → CRITICAL, cites the ruling `file:line`. A `TEST FIRST` test whose logic already passes on current code or an earlier task's code → CRITICAL, citing the code that satisfies it: new behaviour needs a new test, judged by reading the test, since no test runs at plan time. A planned test whose fake or fixture value differs from what the cited producing code (`file:line`) returns is CRITICAL, and so is a `TEST FIRST` test that only compares against a regenerated baseline (snapshot, coverage list, generated doc), which regenerating makes pass. FAIL only for a regression vector the source design itself requires and no plan edit mitigates — every other gap is CRITICAL → CONCERNS so `bkit-plan-update` repairs it. Marks each CRITICAL `(plan edit)` or `(design change)`; header `Redesign: true` when any is a design change, which sends a `FAIL` review straight to the Failure Path instead of an apply round and its one re-review. |
 | `bkit-plan-scope-check` | Internal-completeness scope audit; one slot, parallel with both reviewers on the draft (`medium` effort, opus model — depth-sensitive lens). Owns the template checks: sections present; `Acceptance Scenario` / `Derived Test Matrix` missing or vague → CRITICAL; `Open Questions & Assumptions` question missing options, `Recommended` or `Default if unanswered` (one lettered option per line, `A) …`) → OPTIONAL (mirrors `bkit-design-review-2` on the design side). Open questions are written in plain English. Per-task `DONE WHEN` / `TEST FIRST`, the matrix rows' task mapping and each `DELETE`'s `Supersession Inventory` row are not this lens: `bkit tests plan-check` refuses each after every plan write. `Blocking` out-of-scope deferral → CRITICAL. Duplication guard is bidirectional: `Supersession Inventory` catches code the plan replaces but never deletes; `Reuse Inventory` catches capability the plan rebuilds instead of extending. Recorded search (exact commands, not a claim) is the evidence — empty `Search performed` = unsearched, not absence; untraced `[NEW]` → CRITICAL. FAIL only for a `Blocking` out-of-scope deferral no plan edit recovers — a broken template and every other gap is CRITICAL → CONCERNS so `bkit-plan-update` repairs it. Marks each CRITICAL `(plan edit)` or `(design change)`; header `Redesign: true` when any is a design change, which sends a `FAIL` review straight to the Failure Path instead of an apply round and its one re-review. |
-| `bkit-plan-update` | Merge review / scope critique notes → in-place plan edits + record log. Invariant: every task's `**DONE WHEN:**` and `**TEST FIRST:**` fields survive critique-merge (may be tightened, `n/a` → named tests included; never removed / weakened). Writes review's `Suggested Scope Expansion` candidates into the plan section (advisory; never tasks). Open questions a finding adds or rewords carry options, one lettered option per line (`A) …`), `Recommended` and `Default if unanswered`, written in plain English; untouched regions stay verbatim. Human-confirmation checkboxes survive the merge as found — an unconditional invariant beside `DONE WHEN`, not a clause of the open-question rule. Adds each review's `OUT OF SCOPE` items to the plan's `Out of Scope` as `Exempt` rows. Mirrors to `docs/deferrals.jsonl` only the `Out of Scope` `Exempt` rows its update adds; `Suggested Scope Expansion` candidates are never appended — most were read from that ledger, so appending duplicates them. Writes a `docs/decisions.jsonl` row per decision its merge adds or changes, same `key` when changed, and keeps the plan's `**Ledger rows:**` line current for the `bkit tests plan-check --ledger-rows` check after each apply round. Given **Update** instead of **Create** (the re-review round, or the plan orchestrator after close), it skips the seed and edits that plan in place. An `## Owner answers` input is applied as CRITICAL items: the answered question leaves `Open Questions & Assumptions`, a `Decision: {key}` joins the `**Ledger rows:**` line, and overridden tasks and statements follow the answer. |
+| `bkit-plan-update` | Merge review / scope critique notes → in-place plan edits + record log. Invariant: every task's `**DONE WHEN:**` and `**TEST FIRST:**` fields survive critique-merge (may be tightened, `n/a` → named tests included; never removed / weakened). Writes review's `Suggested Scope Expansion` candidates into the plan section (advisory; never tasks). Open questions a finding adds or rewords carry options, one lettered option per line (`A) …`), `Recommended` and `Default if unanswered`, written in plain English; untouched regions stay verbatim. Human-confirmation checkboxes survive the merge as found — an unconditional invariant beside `DONE WHEN`, not a clause of the open-question rule. Adds each review's `OUT OF SCOPE` items to the plan's `Out of Scope` as `Exempt` rows. Mirrors to `docs/deferrals.jsonl` only the `Out of Scope` `Exempt` rows its update adds; `Suggested Scope Expansion` candidates are never appended — most were read from that ledger, so appending duplicates them. Writes a `docs/decisions.jsonl` row per decision its merge adds or changes, same `key` when changed, and keeps the plan's `**Ledger rows:**` line current for the `bkit tests plan-check --ledger-rows` check after each apply round. Given **Update** instead of **Create** (the re-review round, or the plan orchestrator after close), it skips the seed and edits that plan in place. An `## Owner answers` input is applied as CRITICAL items: the answered question leaves `Open Questions & Assumptions`, a settled assumption targeted by an answer is overridden, a `Decision: {key}` joins the `**Ledger rows:**` line, and overridden tasks and statements follow the answer. A `## Settled questions` input is also applied as CRITICAL items: each settled question leaves `Open Questions & Assumptions` as a plain assumption citing its `Step:`, `Evidence:` and override note. |
 
 ## Build Phase
 
diff --git a/.bkit/core/engine/audits/workflows/question-option-format.test.ts b/.bkit/core/engine/audits/workflows/question-option-format.test.ts
index efb99069b..6d37eafd9 100644
--- a/.bkit/core/engine/audits/workflows/question-option-format.test.ts
+++ b/.bkit/core/engine/audits/workflows/question-option-format.test.ts
@@ -1390,3 +1390,82 @@ describe("question option format: host question-tool matrix in providers.md", ()
     ]);
   });
 });
+
+describe("question option format: Decision order and settled questions in writer prompts", () => {
+  const WRITER_PROMPTS = [
+    DESIGN_GENERATE,
+    DESIGN_UPDATE,
+    `${PROMPTS}/bkit-plan-generate.md`,
+    `${PROMPTS}/bkit-plan-update.md`,
+  ] as const;
+
+  it("the shared shape runs open questions through Decision order, and the four writer prompts carry the rule", () => {
+    const authoring = read(AUTHORING_DOC);
+    const humanQuestionsMatch = /- \*\*Human questions:\*\*[\s\S]*?(?=\n- \*\*|\n## |$)/.exec(
+      authoring,
+    );
+    expect(humanQuestionsMatch, `${AUTHORING_DOC} missing Human questions bullet`).not.toBeNull();
+    const humanQuestions = humanQuestionsMatch![0];
+    expect(humanQuestions).toContain("Decision order");
+    expect(humanQuestions).toMatch(/fact|step 3/i);
+    expect(humanQuestions).toMatch(/source/i);
+    expect(humanQuestions).toContain("Recommended");
+    expect(humanQuestions).toMatch(/orchestrator/i);
+
+    const instructions = read(".bkit/instructions.md");
+    expect(instructions).toContain("open-questions-decision-order");
+
+    for (const file of WRITER_PROMPTS) {
+      const text = read(file);
+      expect(text, `${file} names Decision order for open questions`).toContain("Decision order");
+      expect(text, `${file} tells writers to answer fact-settled questions with source`).toMatch(
+        /fact[\s\S]{0,120}source|step 3[\s\S]{0,120}source/i,
+      );
+      expect(
+        text,
+        `${file} leaves non-fact questions open with Recommended for the orchestrator`,
+      ).toMatch(/Recommended[\s\S]{0,200}orchestrator/i);
+    }
+  });
+
+  it("the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it", () => {
+    const targets = [
+      { file: DESIGN_UPDATE, name: "bkit-design-update", section: "Risks & Open Questions" },
+      {
+        file: `${PROMPTS}/bkit-plan-update.md`,
+        name: "bkit-plan-update",
+        section: "Open Questions & Assumptions",
+      },
+    ] as const;
+
+    const scopeTableLines = read(PROMPTS_INDEX)
+      .split("\n\n")
+      .filter((block) => block.includes("| Agent | Scope |"))
+      .flatMap((block) => block.split("\n"));
+    for (const { file, name, section: heading } of targets) {
+      const text = read(file);
+      const fileSteps = steps(text);
+      const settledStep = fileSteps
+        .find((s) => s.lines.some((l) => l.includes("## Settled questions")))
+        ?.lines.join("\n");
+      expect(settledStep, `${file} missing Process step for ## Settled questions`).toBeDefined();
+      expect(settledStep).toContain("CRITICAL");
+      expect(settledStep).toContain(heading);
+      expect(settledStep).toMatch(/assumption/i);
+      expect(settledStep).toContain("Step:");
+      expect(settledStep).toContain("Evidence:");
+      expect(settledStep).toMatch(/owner answer overrides it/i);
+
+      const ownerStep = fileSteps
+        .find((s) => s.lines.some((l) => l.includes("## Owner answers")))
+        ?.lines.join("\n");
+      expect(ownerStep, `${file} missing Process step for ## Owner answers`).toBeDefined();
+      expect(ownerStep).toMatch(/settled[\s\S]{0,120}assumption|assumption[\s\S]{0,120}settled/i);
+
+      const scopeRow = scopeTableLines.find((l) => l.startsWith(`| \`${name}\` |`));
+      expect(scopeRow, `${PROMPTS_INDEX} missing Scope row for ${name}`).toBeDefined();
+      expect(scopeRow).toContain("## Settled questions");
+      expect(scopeRow).toMatch(/override/i);
+    }
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 7407e552b..9e1dc35e5 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -3576,6 +3576,186 @@ describe("bkit decisions record", () => {
       expect(fs.readFileSync(status, "utf-8")).toBe(before);
     }
   });
+
+  it("writes a settled row with its evidence for plan.questions and design.questions", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    fs.mkdirSync(path.join(root, "src"), { recursive: true });
+    fs.writeFileSync(path.join(root, "src/a.ts"), "line 1\nline 2\nline 3\n");
+    fs.mkdirSync(path.join(root, "docs"), { recursive: true });
+    fs.writeFileSync(
+      path.join(root, "docs/decisions.jsonl"),
+      `${JSON.stringify({ schema: 2, kind: "decision", key: "use-csv", status: "ACTIVE", summary: "Use CSV" })}\n`,
+    );
+    fs.mkdirSync(path.join(root, ".agents"), { recursive: true });
+    fs.writeFileSync(
+      path.join(root, ".agents/rules.md"),
+      "<!-- bkit:end -->\n\n## Project Goals\n\n- **Fewer tokens:** Keep prompts short.\n",
+    );
+    process.env.BKIT_RUNTIME = "LOCAL";
+
+    const cases = [
+      { workflow: "plan", point: "plan.questions", evidence: "src/a.ts:2" },
+      { workflow: "plan", point: "plan.questions", evidence: "use-csv" },
+      { workflow: "plan", point: "plan.questions", evidence: "https://example.com/docs" },
+      { workflow: "plan", point: "plan.questions", evidence: "ladder:maintainability" },
+      { workflow: "design", point: "design.questions", evidence: "goal:Fewer tokens" },
+    ];
+    for (const c of cases) {
+      const r = await run(
+        [
+          "decisions",
+          "record",
+          `--file=${status}`,
+          `--workflow=${c.workflow}`,
+          `--point=${c.point}`,
+          "--question=Which format?",
+          "--chose=A) CSV",
+          "--reason=matches existing tools",
+          `--evidence=${c.evidence}`,
+        ],
+        root,
+      );
+      expect(r.code, r.err).toBe(0);
+    }
+
+    const rows = answerRows(status);
+    expect(rows).toHaveLength(cases.length);
+    cases.forEach((c, i) => {
+      expect(rows[i]).toMatchObject({
+        workflow: c.workflow,
+        point: c.point,
+        question: "Which format?",
+        chose: "A) CSV",
+        reason: "matches existing tools",
+        why: "settled",
+        assumed: false,
+        evidence: c.evidence,
+        runtime: "LOCAL",
+      });
+    });
+
+    const counters = await run(["counters", "max", "--point=plan.questions"], root);
+    expect(counters.code).toBe(2);
+    expect(`${JSON.stringify(counters.json)}${counters.err}`).toContain("unknown point");
+  });
+
+  it("refuses a settle point with no --evidence, or evidence naming no repo line, decision key, URL, rung or goal, and writes nothing", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    fs.mkdirSync(path.join(root, "src"), { recursive: true });
+    fs.writeFileSync(path.join(root, "src/a.ts"), "line 1\nline 2\n");
+    fs.mkdirSync(path.join(root, "docs"), { recursive: true });
+    fs.writeFileSync(
+      path.join(root, "docs/decisions.jsonl"),
+      `${JSON.stringify({ schema: 2, kind: "decision", key: "use-csv", status: "ACTIVE", summary: "Use CSV" })}\n`,
+    );
+    fs.mkdirSync(path.join(root, ".agents"), { recursive: true });
+    fs.writeFileSync(
+      path.join(root, ".agents/rules.md"),
+      "<!-- bkit:end -->\n\n## Project Goals\n\n- **Fewer tokens:** Keep prompts short.\n",
+    );
+    const before = fs.readFileSync(status, "utf-8");
+    process.env.BKIT_RUNTIME = "LOCAL";
+
+    const settleBase = [
+      "decisions",
+      "record",
+      `--file=${status}`,
+      "--workflow=plan",
+      "--point=plan.questions",
+      "--question=Which format?",
+      "--chose=A) CSV",
+      "--reason=matches existing tools",
+    ];
+    const invalidCalls: string[][] = [
+      settleBase,
+      [...settleBase, "--evidence="],
+      [...settleBase, "--evidence=line1\nline2"],
+      [...settleBase, "--evidence=src/missing.ts:1"],
+      [...settleBase, "--evidence=src/a.ts:99"],
+      [...settleBase, "--evidence=../outside.ts:1"],
+      [...settleBase, "--evidence=no-such-decision-key"],
+      [...settleBase, "--evidence=ftp://example.com/docs"],
+      [...settleBase, "--evidence=ladder:unknown"],
+      [...settleBase, "--evidence=goal:No such goal"],
+      ["decisions", "record", `--file=${status}`, ...RECORD_FLAGS, "--evidence=src/a.ts:1"],
+    ];
+
+    for (const argv of invalidCalls) {
+      const r = await run(argv, root);
+      expect(r.code, `expected exit 2 for ${argv.join(" ")}`).toBe(2);
+      const text = `${JSON.stringify(r.json)}${r.err}`;
+      expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
+      expect(text).not.toContain("unknown point");
+      expect(text).toMatch(/evidence/i);
+      expect(fs.readFileSync(status, "utf-8")).toBe(before);
+    }
+  });
+
+  it("accepts goal: evidence only for a goal under Project Goals", async () => {
+    const { root, logs } = checkout();
+    const status = seedStatus(logs);
+    fs.mkdirSync(path.join(root, ".agents"), { recursive: true });
+    fs.writeFileSync(
+      path.join(root, ".agents/rules.md"),
+      [
+        "## Project Goals",
+        "",
+        "- **Above end:** must be ignored above bkit:end.",
+        "",
+        "<!-- bkit:end -->",
+        "",
+        "## Project Rules",
+        "",
+        "- **Not a goal:** lives under Project Rules.",
+        "",
+        "## Project Goals",
+        "",
+        "<!-- - **Commented goal:** inside an HTML comment. -->",
+        "- **Fewer tokens:** Keep prompts short.",
+        "",
+      ].join("\n"),
+    );
+    const before = fs.readFileSync(status, "utf-8");
+    process.env.BKIT_RUNTIME = "LOCAL";
+
+    const base = [
+      "decisions",
+      "record",
+      `--file=${status}`,
+      "--workflow=design",
+      "--point=design.questions",
+      "--question=Which format?",
+      "--chose=A) CSV",
+      "--reason=shorter prompts",
+    ];
+    for (const bad of [
+      "goal:Above end",
+      "goal:Not a goal",
+      "goal:Commented goal",
+      "goal:Missing",
+    ]) {
+      const r = await run([...base, `--evidence=${bad}`], root);
+      expect(r.code, `expected exit 2 for ${bad}`).toBe(2);
+      const text = `${JSON.stringify(r.json)}${r.err}`;
+      expect(text).not.toMatch(NOT_A_CLI_REFUSAL);
+      expect(text).not.toContain("unknown point");
+      expect(fs.readFileSync(status, "utf-8")).toBe(before);
+    }
+
+    const ok = await run([...base, "--evidence=goal:Fewer tokens"], root);
+    expect(ok.code, ok.err).toBe(0);
+    expect(answerRows(status)).toEqual([
+      expect.objectContaining({
+        workflow: "design",
+        point: "design.questions",
+        why: "settled",
+        assumed: false,
+        evidence: "goal:Fewer tokens",
+      }),
+    ]);
+  });
 });
 
 /** A grill file whose `### Assumed, not confirmed` section holds `lines`. */
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 2fd781371..404aa0718 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -41,7 +41,7 @@ import {
   type DecisionAnswerRow,
   type DecisionCountsRow,
 } from "../../ledgers/status.js";
-import { readJsonFile, readTextFile } from "../../shared/json.js";
+import { parseJson, readJsonFile, readTextFile } from "../../shared/json.js";
 import { CommandError, EXIT, git, type CommandSpec, type RunContext } from "../lib.js";
 import {
   askPoint,
@@ -91,7 +91,12 @@ import {
   WORKFLOW_STEPS,
   recoveryTarget,
 } from "./step-table.js";
-import { readBkitConfig } from "../../shared/settings.js";
+import {
+  readBkitConfig,
+  SETTLE_POINTS,
+  type AskPoint,
+  type SettlePoint,
+} from "../../shared/settings.js";
 
 /** Exit code: `apply --by=headless` left hard blockers (no recommendation) for the owner. */
 export const EXIT_HARD_BLOCKERS = 4;
@@ -538,6 +543,108 @@ function lineFlag(name: string, value: unknown): string {
   return v.trim();
 }
 
+const LADDER_RUNGS = new Set(["usability", "maintainability", "speed", "cost"]);
+
+/** Bold goal names under `## Project Goals` below `<!-- bkit:end -->` in `.agents/rules.md`, comments stripped. */
+function projectGoalNames(top: string): Set<string> {
+  const rulesPath = path.join(top, ".agents", "rules.md");
+  if (!fs.existsSync(rulesPath)) return new Set();
+  const text = fs.readFileSync(rulesPath, "utf-8");
+  const end = text.indexOf("<!-- bkit:end -->");
+  const below = (end === -1 ? text : text.slice(end)).replace(/<!--[\s\S]*?-->/g, "");
+  const names = new Set<string>();
+  for (const m of below.matchAll(/^## Project Goals[^\n]*\n([\s\S]*?)(?=^## |(?![\s\S]))/gm)) {
+    const body = m[1] ?? "";
+    for (const bm of body.matchAll(/^\s*(?:[-*+]|\d+[.)])\s+\*\*([^*]+?)\*\*/gm)) {
+      const raw = (bm[1] ?? "").trim().replace(/:$/, "").trim();
+      if (raw !== "") names.add(raw);
+    }
+  }
+  return names;
+}
+
+/** True when `docs/decisions.jsonl` on disk holds a JSON object row with `key === target`. */
+function hasDecisionKey(top: string, target: string): boolean {
+  const file = path.join(top, "docs", "decisions.jsonl");
+  if (!fs.existsSync(file)) return false;
+  for (const line of fs.readFileSync(file, "utf-8").split("\n")) {
+    const trimmed = line.trim();
+    if (trimmed === "") continue;
+    const parsed = parseJson(trimmed);
+    if (
+      parsed.ok &&
+      typeof parsed.value === "object" &&
+      parsed.value !== null &&
+      (parsed.value as Record<string, unknown>).key === target
+    ) {
+      return true;
+    }
+  }
+  return false;
+}
+
+/** Validate `--evidence` for a settle point: repo `{path}:{line}`, decision key, http(s) URL, `ladder:{rung}` or `goal:{name}`. */
+function validateEvidence(top: string, value: unknown): string {
+  const ev = lineFlag("evidence", value);
+  if (/^https?:\/\//i.test(ev)) {
+    try {
+      const u = new URL(ev);
+      if ((u.protocol === "http:" || u.protocol === "https:") && u.hostname !== "") return ev;
+    } catch {
+      // fall through to refusal
+    }
+    throw new CommandError(EXIT.USAGE, `--evidence ${ev} is not a valid http(s):// URL`);
+  }
+  if (ev.startsWith("ladder:")) {
+    const rung = ev.slice("ladder:".length);
+    if (LADDER_RUNGS.has(rung)) return ev;
+    throw new CommandError(
+      EXIT.USAGE,
+      `--evidence ${ev}: unknown ladder rung "${rung}"; expected one of usability, maintainability, speed, cost`,
+    );
+  }
+  if (ev.startsWith("goal:")) {
+    const name = ev.slice("goal:".length);
+    if (name !== "" && projectGoalNames(top).has(name)) return ev;
+    throw new CommandError(
+      EXIT.USAGE,
+      `--evidence ${ev}: "${name}" is not a goal under ## Project Goals in .agents/rules.md`,
+    );
+  }
+  const lineMatch = /^(.+):(\d+)$/.exec(ev);
+  if (lineMatch) {
+    const filePart = lineMatch[1]!;
+    const lineNum = Number(lineMatch[2]);
+    const resolved = path.resolve(top, filePart);
+    const rel = path.relative(top, resolved);
+    if (path.isAbsolute(filePart) || rel.startsWith("..") || path.isAbsolute(rel))
+      throw new CommandError(
+        EXIT.USAGE,
+        `--evidence ${ev} must name a file inside the repo, relative to its top`,
+      );
+    if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile())
+      throw new CommandError(EXIT.USAGE, `--evidence ${ev}: file ${filePart} does not exist`);
+    const realTop = fs.realpathSync(top);
+    const realFile = fs.realpathSync(resolved);
+    const realRel = path.relative(realTop, realFile);
+    if (realRel.startsWith("..") || path.isAbsolute(realRel))
+      throw new CommandError(EXIT.USAGE, `--evidence ${ev} must name a file inside the repo`);
+    const rawLines = fs.readFileSync(resolved, "utf-8").split("\n");
+    const lineCount = rawLines.at(-1) === "" ? rawLines.length - 1 : rawLines.length;
+    if (lineNum < 1 || lineNum > lineCount)
+      throw new CommandError(
+        EXIT.USAGE,
+        `--evidence ${ev}: ${filePart} has ${lineCount} lines, no line ${lineNum}`,
+      );
+    return ev;
+  }
+  if (hasDecisionKey(top, ev)) return ev;
+  throw new CommandError(
+    EXIT.USAGE,
+    `--evidence ${ev} is not a repo {path}:{line}, a docs/decisions.jsonl key, an http(s):// URL, ladder:{rung} or goal:{name}`,
+  );
+}
+
 /** `--step` and `--goal` as the row fields they set; a usage error for a step outside 1-6 or a step 6 with no goal. */
 function stepFlags(step: unknown, goal: unknown): { step?: number; goal?: string } {
   if (step === undefined) {
@@ -866,7 +973,11 @@ export const decisionsCommand: CommandSpec = {
       flags: [
         { name: "file", type: "string", required: true, help: "the run's status.jsonl" },
         { name: "workflow", type: "string", help: "the workflow that took the choice" },
-        { name: "point", type: "string", help: "the ask point, e.g. design.grill" },
+        {
+          name: "point",
+          type: "string",
+          help: "the ask or settle point, e.g. design.grill, plan.questions",
+        },
         { name: "question", type: "string", help: "the question the choice answers, one line" },
         { name: "chose", type: "string", help: "what was chosen, one line" },
         { name: "reason", type: "string", help: "why it was recommended, one line" },
@@ -890,6 +1001,11 @@ export const decisionsCommand: CommandSpec = {
           type: "string",
           help: "the Project Goals goal that decided, required with --step=6",
         },
+        {
+          name: "evidence",
+          type: "string",
+          help: "required for a settle point (design.questions, plan.questions): repo {path}:{line}, docs/decisions.jsonl key, http(s):// URL, ladder:{rung} or goal:{name}",
+        },
       ],
       output: { recorded: "the number of rows appended" },
       exitCodes: {
@@ -901,7 +1017,15 @@ export const decisionsCommand: CommandSpec = {
         const fromGrill = f.fromGrill as string | undefined;
         if (typeof f.point !== "string" || f.point === "")
           throw new CommandError(EXIT.USAGE, "--point is required");
-        const point = askPoint(f.point);
+        const isSettle = (SETTLE_POINTS as readonly string[]).includes(f.point);
+        const point: AskPoint | SettlePoint = isSettle
+          ? (f.point as SettlePoint)
+          : askPoint(f.point);
+        if (!isSettle && f.evidence !== undefined)
+          throw new CommandError(
+            EXIT.USAGE,
+            `--evidence is only for settle points (${SETTLE_POINTS.join(", ")}), not ${point}`,
+          );
         if (fromGrill !== undefined) {
           if (point !== "design.grill")
             throw new CommandError(
@@ -916,6 +1040,16 @@ export const decisionsCommand: CommandSpec = {
         if (workflow !== point.split(".")[0])
           throw new CommandError(EXIT.USAGE, `--workflow=${workflow} does not own point ${point}`);
         const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+        const evidence = isSettle
+          ? (() => {
+              if (f.evidence === undefined)
+                throw new CommandError(
+                  EXIT.USAGE,
+                  `--evidence is required for settle point ${point}`,
+                );
+              return validateEvidence(top, f.evidence);
+            })()
+          : undefined;
         const relArtifact = (value: string): string => {
           const rel = path.relative(top, path.resolve(top, value));
           if (path.isAbsolute(value) || rel.startsWith("..") || path.isAbsolute(rel))
@@ -931,7 +1065,7 @@ export const decisionsCommand: CommandSpec = {
           workflow,
           at: statusTimestamp(),
           point,
-          why: runtime === "GITHUB_ACTION" ? "headless" : "ask:false",
+          why: isSettle ? "settled" : runtime === "GITHUB_ACTION" ? "headless" : "ask:false",
           runtime,
         };
         let rows: Array<Record<string, unknown>>;
@@ -960,6 +1094,7 @@ export const decisionsCommand: CommandSpec = {
             chose: lineFlag("chose", f.chose),
             reason: lineFlag("reason", f.reason),
             assumed: false,
+            ...(evidence === undefined ? {} : { evidence }),
           };
           if (f.artifact !== undefined)
             row.artifact = relArtifact(lineFlag("artifact", f.artifact));
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index c3da1086c..70a1b20a2 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -2636,6 +2636,44 @@ describe("buildSummary", () => {
     expect(md).not.toContain(" — recommended answer; nobody was asked");
   });
 
+  it("renders a settled-question row with its evidence and keeps a PASS run at PASS", () => {
+    const planSettled = {
+      type: "decision-answer",
+      workflow: "plan",
+      at: "2026-11-30T02:00:00Z",
+      point: "plan.questions",
+      question: "Which format?",
+      chose: "A) CSV",
+      reason: "matches existing tools",
+      why: "settled",
+      assumed: false,
+      evidence: "src/a.ts:2",
+      runtime: "LOCAL",
+    };
+    const planSummary = buildSummary(input({ workflow: "plan", rows: [planSettled] }));
+    expect(planSummary.verdict).toBe("PASS");
+    const planSection = sectionOf(planSummary.markdown);
+    expect(planSection).toContain(
+      "- plan.questions Which format?: settled as A) CSV — matches existing tools; evidence src/a.ts:2 (settled, LOCAL).",
+    );
+    expect(planSection).toMatch(/override/i);
+    expect(planSection).not.toContain("taken as");
+
+    const designSettled = {
+      ...planSettled,
+      workflow: "design",
+      point: "design.questions",
+      evidence: "goal:Fewer tokens",
+    };
+    const designSummary = buildSummary(input({ workflow: "design", rows: [designSettled] }));
+    expect(designSummary.verdict).toBe("PASS");
+    const designSection = sectionOf(designSummary.markdown);
+    expect(designSection).toContain(
+      "- design.questions Which format?: settled as A) CSV — matches existing tools; evidence goal:Fewer tokens (settled, LOCAL).",
+    );
+    expect(designSection).toMatch(/override/i);
+  });
+
   it("decisions taken without you print the step", () => {
     const stepped = buildRow(1, { step: 3 });
     const goaled = buildRow(2, {
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index 69630c832..b7116d0ed 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -15,6 +15,7 @@ import {
 } from "./open-decision.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
 import type { UnfilledProjectDoc } from "../../checks/after/tools.js";
+import { SETTLE_POINTS } from "../../shared/settings.js";
 import { oneLine } from "../../shared/text.js";
 import { challengeResolution, taskVerified } from "./summary-findings.js";
 import { RED_STEP, redTestsOf, TAKEOVER_STEP } from "./tests.js";
@@ -448,6 +449,10 @@ function choiceLine(
       row.assumed === true ? " Needs your confirmation at the plan's Acceptance Scenario box." : ""
     }${tail}`;
   const reason = str(row.reason) === undefined ? "" : ` — ${str(row.reason)}`;
+  if ((SETTLE_POINTS as readonly string[]).includes(point)) {
+    const evidence = str(row.evidence) === undefined ? "" : `; evidence ${str(row.evidence)}`;
+    return `${head} settled as ${String(row.chose)}${reason}${evidence} ${who}.${note} Answer after close to override.${tail}`;
+  }
   const base = `${head} taken as ${String(row.chose)}${reason} ${who}.${note}`;
   if (row.assumed !== true || !point.startsWith("build.")) return `${base}${tail}`;
   return `${base} ${workflow === "ship" ? stateAtShip(row, read) : "Needs your confirmation: ship asks."}${tail}`;
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index dde53fe90..13600fd34 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -6067,6 +6067,39 @@ describe("bkit workflows summary", () => {
     expect(section).toContain("debug.fix");
   });
 
+  it("ship rolls up the settled-question rows of an earlier plan run", async () => {
+    const cwd = tree([]);
+    write(
+      cwd,
+      `${SREL}/status.jsonl`,
+      jsonl([
+        { type: "workflow-started", workflow: "plan", at: "2020-01-01T00:00:00Z" },
+        {
+          type: "decision-answer",
+          workflow: "plan",
+          at: "2020-01-01T00:01:00Z",
+          point: "plan.questions",
+          question: "Which format?",
+          chose: "A) CSV",
+          reason: "matches existing tools",
+          why: "settled",
+          assumed: false,
+          evidence: "src/a.ts:2",
+          runtime: "LOCAL",
+        },
+        { type: "workflow-started", workflow: "ship", at: "2020-01-04T00:00:00Z" },
+      ]),
+    );
+    const r = await summarize(cwd, "ship");
+    expect(r.code).toBe(0);
+    const md = fs.readFileSync(path.join(cwd, SREL, "ship-summary.md"), "utf-8");
+    const section = md.split("## Decisions Taken Without You\n")[1]!.split("\n## ")[0]!;
+    expect(section).toContain("plan.questions");
+    expect(section).toContain("Which format?");
+    expect(section).toContain("settled as A) CSV");
+    expect(section).toContain("src/a.ts:2");
+  });
+
   it("refuses a status file with no run of the workflow, and a missing one", async () => {
     const cwd = tree([]);
     expect((await summarize(cwd, "ship")).code).toBe(16);
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index b0e41c569..91ef0892e 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -2354,7 +2354,7 @@ function summaryVerb(ctx: RunContext): number {
               (e) =>
                 e.type === "decision-answer" &&
                 typeof e.point === "string" &&
-                ["design", "build", "debug"].includes(String(e.workflow)) &&
+                ["design", "plan", "build", "debug"].includes(String(e.workflow)) &&
                 typeof e.at === "string",
             )
             .sort((a, b) => Date.parse(String(a.at)) - Date.parse(String(b.at)))
diff --git a/.bkit/core/engine/ledgers/status.ts b/.bkit/core/engine/ledgers/status.ts
index 87dd88b99..e173882df 100644
--- a/.bkit/core/engine/ledgers/status.ts
+++ b/.bkit/core/engine/ledgers/status.ts
@@ -712,10 +712,13 @@ export type DecisionRecordRow = {
   question: string;
   chose: string;
   reason: string;
+  /** `"headless"`, `"ask:false"`, or `"settled"` for a settle-point row. */
   why: string;
   runtime: string;
   artifact?: string;
   assumed?: boolean;
+  /** Checked citation for a settled-question row (`{path}:{line}`, decision key, URL, `ladder:{rung}` or `goal:{name}`). */
+  evidence?: string;
   /** The `Decision order` step (1-6) that picked the choice, and the goal at step 6. */
   step?: number;
   goal?: string;
diff --git a/.bkit/core/engine/shared/settings.ts b/.bkit/core/engine/shared/settings.ts
index 401e8201f..3f48c1a8a 100644
--- a/.bkit/core/engine/shared/settings.ts
+++ b/.bkit/core/engine/shared/settings.ts
@@ -97,6 +97,10 @@ export const ASK_POINTS = [
 ] as const;
 export type AskPoint = (typeof ASK_POINTS)[number];
 
+/** Points where an orchestrator settles open questions by `Decision order` before close. */
+export const SETTLE_POINTS = ["design.questions", "plan.questions"] as const;
+export type SettlePoint = (typeof SETTLE_POINTS)[number];
+
 /** One `bkit.workflows.<workflow>.<point>` block. */
 export interface AskSetting {
   /** Stop and ask the owner; false = carry on with the recommendation. Headless never asks. */
diff --git a/.bkit/core/prompts/bkit-design-generate.md b/.bkit/core/prompts/bkit-design-generate.md
index bb2999228..a319ba78e 100644
--- a/.bkit/core/prompts/bkit-design-generate.md
+++ b/.bkit/core/prompts/bkit-design-generate.md
@@ -154,4 +154,6 @@ maxTurns: 100
 
 Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
 
+Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
+
 > ⛔ **STOP** once the design is written. Do not write plans or code.
diff --git a/.bkit/core/prompts/bkit-design-update.md b/.bkit/core/prompts/bkit-design-update.md
index 2eb0f03c2..3b5b7c603 100644
--- a/.bkit/core/prompts/bkit-design-update.md
+++ b/.bkit/core/prompts/bkit-design-update.md
@@ -74,14 +74,18 @@ maxTurns: 200
    - Record its `Unsettled` claims as open questions under `Risks & Open Questions`.
 9. **If** an input carries the `## Owner answers` heading → each answer in it is one `CRITICAL` item:
    - Remove the answered question from `Risks & Open Questions`.
+   - **If** an answer targets a settled assumption → replace it.
    - **If** the answer carries `Decision: {key}` → add a `Decisions` item that states the decision and cites that `key`.
    - Revise every statement the answer overrides to what the answer says.
    - Questions and regions no answer touches stay verbatim.
-10. Shape the open questions:
+10. **If** an input has `## Settled questions` → each entry is one `CRITICAL` item:
+    - Move the question in `Risks & Open Questions` to an assumption bullet with its answer, `Step:`, `Evidence:` and `an owner answer overrides it`.
+11. Shape the open questions:
     - **If** applied findings add or reword open questions under `Risks & Open Questions` → each must carry 2-3 concrete options, one lettered option per line (`A) {option} — {trade-off}`), a `Recommended` naming the chosen letter with a one-line rationale, and a `Default if unanswered`.
     - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
+    - Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
     - Questions in regions no finding touches stay verbatim.
-11. Set `Verdict` in **Create** with `Edit`:
+12. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = every `CRITICAL` item applied, and no `OPTIONAL` item skipped. A `CRITICAL` item that lost a conflict to stricter wording counts as applied.
     - `CONCERNS` = no `FAIL` condition holds, but at least one `OPTIONAL` item was skipped.
     - `FAIL` = a `CRITICAL` item is left unapplied: two `CRITICAL` items contradict and preferring the stricter wording does not settle which one wins, **or** a rule in this file forbids the edit it asks for.
diff --git a/.bkit/core/prompts/bkit-plan-generate.md b/.bkit/core/prompts/bkit-plan-generate.md
index 873442402..d15346396 100644
--- a/.bkit/core/prompts/bkit-plan-generate.md
+++ b/.bkit/core/prompts/bkit-plan-generate.md
@@ -46,6 +46,7 @@ maxTurns: 400
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
+- Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
 - **Smallest alternative:** Cite the source design, else the owner choice that settles it, in the first `Alternative Approaches & Recommendations` entry; **If** no source design or such choice exists **and** the plan goes larger → ask in `Open Questions & Assumptions`, `Default if unanswered: the plan as written`; no alternative may drop a safeguard, test or observability part.
 - **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
diff --git a/.bkit/core/prompts/bkit-plan-update.md b/.bkit/core/prompts/bkit-plan-update.md
index 650e043cc..28a941308 100644
--- a/.bkit/core/prompts/bkit-plan-update.md
+++ b/.bkit/core/prompts/bkit-plan-update.md
@@ -38,6 +38,7 @@ maxTurns: 200
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
+- Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
 - **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Reuse Inventory:** Each capability the plan introduces has a `Reuse Inventory` row, written before `Architecture & Component Changes`, recording the searches run (in-repo text and symbol search, framework built-ins, current practice) and a decision. The default is `EXTEND`: a `[MODIFY]` of the named file plus a runbook task. `NEW` needs one reason: (a) the searches find no candidate, (b) extending breaks the candidate's contract or callers, both named, or (c) the candidate is a `Supersession Inventory` `DELETE`. A cleaner fresh start or a messy or close-but-different candidate is no reason, and a row with no search is unsearched, not `NEW`. Each `[NEW]` file carries its row's reason. Each row names the file it decides in `File`, and each task `CREATE` file needs a `NEW` row naming it.
@@ -103,10 +104,13 @@ maxTurns: 200
     - Questions in regions no finding touches stay verbatim.
 16. **If** an input carries the `## Owner answers` heading → each answer in it is one `CRITICAL` item:
     - Remove the answered question from `Open Questions & Assumptions`.
+    - **If** an answer targets a settled assumption → replace it.
     - **If** the answer carries `Decision: {key}` → add that `key` to the plan's `**Ledger rows:**` line.
     - Revise every statement the answer overrides to what the answer says.
     - Questions and regions no answer touches stay verbatim.
-17. Set `Verdict` in **Create** with `Edit`:
+17. **If** an input has `## Settled questions` → each entry is one `CRITICAL` item:
+    - Move the question in `Open Questions & Assumptions` to an assumption bullet with its answer, `Step:`, `Evidence:` and `an owner answer overrides it`.
+18. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = every `CRITICAL` item applied, and no `OPTIONAL` item skipped. A `CRITICAL` item that lost a conflict to stricter wording counts as applied.
     - `CONCERNS` = no `FAIL` condition holds, but at least one `OPTIONAL` item was skipped.
     - `FAIL` = a `CRITICAL` item is left unapplied: two `CRITICAL` items contradict and preferring the stricter wording does not settle which one wins, **or** a rule in this file forbids the edit it asks for.
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 277ca5fa0..95dea7f9b 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -134,3 +134,6 @@
 {"schema":3,"ts":1797214084425,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":13,"lastConfirmed":1797214084425}
 {"schema":3,"ts":1797244251569,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":21,"lastConfirmed":1797244251569}
 {"schema":3,"ts":1797319112919,"kind":"friction","key":"owner-pause/design.grill","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.grill","description":"The design workflow stopped and asked the owner (`owner-pause` at design.grill).","source":"orchestrator","status":"OPEN","run":{"parentSha":"9c312645ee48d85416dd0585e3a9a09cc76044eb"},"recurrenceCount":3,"lastConfirmed":1797319112919}
+{"schema":3,"ts":1797333531182,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":16,"lastConfirmed":1797333531182}
+{"schema":3,"ts":1797334715179,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":6,"lastConfirmed":1797334715179}
+{"schema":3,"ts":1797336374149,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":17,"lastConfirmed":1797336374149}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 39af24628..00679b719 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -3398,6 +3398,34 @@ Revise every statement the answer overrides to what the answer says.
 Questions and regions no answer touches stay verbatim.
 ```
 
+### owner-answers-override-settled
+
+- prompt: where-used
+- carriers: prompt `bkit-design-update`, `bkit-plan-update`
+
+```text
+**If** an answer targets a settled assumption → replace it.
+```
+
+### settled-questions-critical
+
+- prompt: where-used
+- carriers: prompt `bkit-design-update`, `bkit-plan-update`
+- distinct-from: `owner-answers-critical`
+
+```text
+**If** an input has `## Settled questions` → each entry is one `CRITICAL` item:
+```
+
+### settled-questions-assumption
+
+- prompt: where-used
+- carriers: prompt `bkit-design-update`, `bkit-plan-update`
+
+```text
+Move the question in `{{section}}` to an assumption bullet with its answer, `Step:`, `Evidence:` and `an owner answer overrides it`.
+```
+
 ### set-failures
 
 - prompt: where-used
@@ -3867,6 +3895,15 @@ Record `partial diff coverage` in the verdict.
 Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
 ```
 
+### open-questions-decision-order
+
+- prompt: where-used
+- carriers: prompt `bkit-design-generate`, `bkit-design-update`, `bkit-plan-generate`, `bkit-plan-update`
+
+```text
+Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
+```
+
 ### plan-out-of-scope
 
 - prompt: where-used
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index 350f0f2ee..fa5bb2661 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -342,7 +342,7 @@ Cursor Cloud automation uses `composer-2.5` for metadata / API plumbing, and the
 | `bkit-design-review-1` | Feasibility research with `WebFetch`/`WebSearch`; prior-art search per capability — repo sweep first (in-repo candidate outranks an ecosystem one; an ecosystem-only sweep cannot see the repo's own near-miss helpers), then dependency built-ins and ecosystem practice. Repo sweep — worded identically here and in plan template Pre-Flight — adds language-server symbol references and committed capability map `docs/capabilities.md` to text search. Tools named by capability, never product: prompts stay stack-independent and work with none installed. Both only add candidates — empty language-server answer = unresolved query; code map confirms presence, not absence — so absence (`NEW` reason (a)) rests on recorded text search. `EXTEND-EXISTING` heads the recommendation enum; unrebutted `NEW` verdict over live candidate = `CONCERNS` finding; writes review log. Sole emitter of the `Spike` header field (`true` when an `Unknowns & Blockers` item is settleable only by running code) — gates workflow Step 7. |
 | `bkit-design-review-2` | Same as `-1`; runs at `xhigh` on Sonnet in parallel with `-1`, so it stays a second opinion from a different model. Also audits `Risks & Open Questions` format — question missing options, `Recommended` or `Default if unanswered` (one lettered option per line, `A) …`) → OPTIONAL; options sharing one line count as missing. Does not emit `Spike`. |
 | `bkit-design-spike` | Conditional — runs only when `bkit-design-review-1` sets `Spike` = true. Restates each unknown as a falsifiable claim, writes the smallest probe that could disprove it under `docs/plans/{YYYYMM}/logs/{FID}/spike/`, runs it, records captured output verbatim. Settles claims by evidence only — never infers a result from source reading, never simulates an unavailable service. PASS / CONCERNS / FAIL where FAIL = a design assumption is disproven (Step 8 revises against it) and CONCERNS = unsettleable this run (assumption carried forward unproven); per-claim `SETTLED` / `DISPROVEN` / `BLOCKED` stays in the body. Disproof needs evidence that an honest attempt failed — "could not get it working" is `BLOCKED`, never `DISPROVEN`, and no claim may be weakened or stubbed to make a probe pass. Probe code is throwaway and confined to the artifact tree; never touches tracked source or a repo manifest. |
-| `bkit-design-update` | Apply CRITICAL items and OPTIONAL items judged by `Decision order` from both reviews; whole-doc rewrite of design. Each review's `OUT OF SCOPE` items go to `docs/deferrals.jsonl`, citing the review in `references`, and never into the design, which has no out-of-scope list. Open questions a finding adds or rewords carry options, one lettered option per line (`A) …`), `Recommended` and `Default if unanswered`, written in plain English; untouched regions stay verbatim. Given **Update** instead of **Create**, it skips the seed and edits that design in place. An `## Owner answers` input (the design orchestrator after close) is applied as CRITICAL items: the answered question leaves `Risks & Open Questions`, a `Decision: {key}` becomes a `Decisions` item, and overridden statements follow the answer. |
+| `bkit-design-update` | Apply CRITICAL items and OPTIONAL items judged by `Decision order` from both reviews; whole-doc rewrite of design. Each review's `OUT OF SCOPE` items go to `docs/deferrals.jsonl`, citing the review in `references`, and never into the design, which has no out-of-scope list. Open questions a finding adds or rewords carry options, one lettered option per line (`A) …`), `Recommended` and `Default if unanswered`, written in plain English; untouched regions stay verbatim. Given **Update** instead of **Create**, it skips the seed and edits that design in place. An `## Owner answers` input (the design orchestrator after close) is applied as CRITICAL items: the answered question leaves `Risks & Open Questions`, a settled assumption targeted by an answer is overridden, a `Decision: {key}` becomes a `Decisions` item, and overridden statements follow the answer. A `## Settled questions` input is also applied as CRITICAL items: each settled question leaves `Risks & Open Questions` as a plain assumption citing its `Step:`, `Evidence:` and override note. |
 | `bkit-design-organise` | Decompose `design-v2-reviewed.md` into dependency-annotated workstreams (`WS-1`, `WS-2`, …) with inline `Requires`, then group them into plans (`P-1`, …) by the deliverable test: a plan splits off only for an independent deliverable, its own rollout / rollback, its own risk or owner, or independent release; a same-change mandate keeps workstreams together. No task count or task cap. Each plan states `Deliverable`, `Covers` (every workstream in exactly one plan) and `Requires` (plan ids; cross-plan workstream edges lift to plan edges, intra-plan edges drop). FAIL if either graph has a cycle. `Suggested Plans` is the suggestion; a plan is the filed unit. Workflow Step 11 posts the plan list on the parent issue. It never creates tracker issues. |
 
 ## Plan Phase
@@ -354,7 +354,7 @@ Cursor Cloud automation uses `composer-2.5` for metadata / API plumbing, and the
 | `bkit-plan-review-1` | Read-only critique of the plan text — tightness + dependency-order lens; effort slot 1 (`xhigh`). Parallel with `-2` and `bkit-plan-scope-check`. Drift from source, design-coverage gaps and unjustified expansion → CRITICAL. Tasks declare `DEPENDS ON`, which `bkit tests plan-check` checks mechanically (a missing task, the task itself, a task in a later group); review-1 derives the graph regardless: what each task produces and consumes, read against runbook order (build order), because a declared field lists only the edges its author saw. A consumer before its producer, or a prerequisite no task produces and the repo lacks, is CRITICAL. Surfaces `Suggested Scope Expansion` candidates from the `related-*.md` context. A group that leaves a test failing which only a later group's task fixes is CRITICAL, because the build checks each group before the next. FAIL only for a task-order cycle no reorder resolves, or a plan that contradicts its source design — every other gap is CRITICAL → CONCERNS so `bkit-plan-update` repairs it. Marks each CRITICAL `(plan edit)` or `(design change)`; header `Redesign: true` when any is a design change, which sends a `FAIL` review straight to the Failure Path instead of an apply round and its one re-review. |
 | `bkit-plan-review-2` | Same scope — regression-risk lens, reads the code; effort slot 2 (`xhigh`). Traces each task's files, symbols, schemas and endpoints to their consumers. `TEST FIRST` / `DONE WHEN` check current code cannot pass, no task changing it → CRITICAL, cites the ruling `file:line`. A `TEST FIRST` test whose logic already passes on current code or an earlier task's code → CRITICAL, citing the code that satisfies it: new behaviour needs a new test, judged by reading the test, since no test runs at plan time. A planned test whose fake or fixture value differs from what the cited producing code (`file:line`) returns is CRITICAL, and so is a `TEST FIRST` test that only compares against a regenerated baseline (snapshot, coverage list, generated doc), which regenerating makes pass. FAIL only for a regression vector the source design itself requires and no plan edit mitigates — every other gap is CRITICAL → CONCERNS so `bkit-plan-update` repairs it. Marks each CRITICAL `(plan edit)` or `(design change)`; header `Redesign: true` when any is a design change, which sends a `FAIL` review straight to the Failure Path instead of an apply round and its one re-review. |
 | `bkit-plan-scope-check` | Internal-completeness scope audit; one slot, parallel with both reviewers on the draft (`medium` effort, opus model — depth-sensitive lens). Owns the template checks: sections present; `Acceptance Scenario` / `Derived Test Matrix` missing or vague → CRITICAL; `Open Questions & Assumptions` question missing options, `Recommended` or `Default if unanswered` (one lettered option per line, `A) …`) → OPTIONAL (mirrors `bkit-design-review-2` on the design side). Open questions are written in plain English. Per-task `DONE WHEN` / `TEST FIRST`, the matrix rows' task mapping and each `DELETE`'s `Supersession Inventory` row are not this lens: `bkit tests plan-check` refuses each after every plan write. `Blocking` out-of-scope deferral → CRITICAL. Duplication guard is bidirectional: `Supersession Inventory` catches code the plan replaces but never deletes; `Reuse Inventory` catches capability the plan rebuilds instead of extending. Recorded search (exact commands, not a claim) is the evidence — empty `Search performed` = unsearched, not absence; untraced `[NEW]` → CRITICAL. FAIL only for a `Blocking` out-of-scope deferral no plan edit recovers — a broken template and every other gap is CRITICAL → CONCERNS so `bkit-plan-update` repairs it. Marks each CRITICAL `(plan edit)` or `(design change)`; header `Redesign: true` when any is a design change, which sends a `FAIL` review straight to the Failure Path instead of an apply round and its one re-review. |
-| `bkit-plan-update` | Merge review / scope critique notes → in-place plan edits + record log. Invariant: every task's `**DONE WHEN:**` and `**TEST FIRST:**` fields survive critique-merge (may be tightened, `n/a` → named tests included; never removed / weakened). Writes review's `Suggested Scope Expansion` candidates into the plan section (advisory; never tasks). Open questions a finding adds or rewords carry options, one lettered option per line (`A) …`), `Recommended` and `Default if unanswered`, written in plain English; untouched regions stay verbatim. Human-confirmation checkboxes survive the merge as found — an unconditional invariant beside `DONE WHEN`, not a clause of the open-question rule. Adds each review's `OUT OF SCOPE` items to the plan's `Out of Scope` as `Exempt` rows. Mirrors to `docs/deferrals.jsonl` only the `Out of Scope` `Exempt` rows its update adds; `Suggested Scope Expansion` candidates are never appended — most were read from that ledger, so appending duplicates them. Writes a `docs/decisions.jsonl` row per decision its merge adds or changes, same `key` when changed, and keeps the plan's `**Ledger rows:**` line current for the `bkit tests plan-check --ledger-rows` check after each apply round. Given **Update** instead of **Create** (the re-review round, or the plan orchestrator after close), it skips the seed and edits that plan in place. An `## Owner answers` input is applied as CRITICAL items: the answered question leaves `Open Questions & Assumptions`, a `Decision: {key}` joins the `**Ledger rows:**` line, and overridden tasks and statements follow the answer. |
+| `bkit-plan-update` | Merge review / scope critique notes → in-place plan edits + record log. Invariant: every task's `**DONE WHEN:**` and `**TEST FIRST:**` fields survive critique-merge (may be tightened, `n/a` → named tests included; never removed / weakened). Writes review's `Suggested Scope Expansion` candidates into the plan section (advisory; never tasks). Open questions a finding adds or rewords carry options, one lettered option per line (`A) …`), `Recommended` and `Default if unanswered`, written in plain English; untouched regions stay verbatim. Human-confirmation checkboxes survive the merge as found — an unconditional invariant beside `DONE WHEN`, not a clause of the open-question rule. Adds each review's `OUT OF SCOPE` items to the plan's `Out of Scope` as `Exempt` rows. Mirrors to `docs/deferrals.jsonl` only the `Out of Scope` `Exempt` rows its update adds; `Suggested Scope Expansion` candidates are never appended — most were read from that ledger, so appending duplicates them. Writes a `docs/decisions.jsonl` row per decision its merge adds or changes, same `key` when changed, and keeps the plan's `**Ledger rows:**` line current for the `bkit tests plan-check --ledger-rows` check after each apply round. Given **Update** instead of **Create** (the re-review round, or the plan orchestrator after close), it skips the seed and edits that plan in place. An `## Owner answers` input is applied as CRITICAL items: the answered question leaves `Open Questions & Assumptions`, a settled assumption targeted by an answer is overridden, a `Decision: {key}` joins the `**Ledger rows:**` line, and overridden tasks and statements follow the answer. A `## Settled questions` input is also applied as CRITICAL items: each settled question leaves `Open Questions & Assumptions` as a plain assumption citing its `Step:`, `Evidence:` and override note. |
 
 ## Build Phase
 
diff --git a/.bkit/version b/.bkit/version
index f03ed57d3..6d14b07ce 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -29,15 +29,15 @@
     ".claude/agents/bkit-design-brainstorm-ideate-1.md": "57ed62758268d126118312511ca5ffa546d0d230056bd4c3db11b00cf4f25971",
     ".claude/agents/bkit-design-brainstorm-ideate-2.md": "677c8d1e0fa1886ab3f676b0a247d5b755967f0e0a79b5cb9c0c27f118cb2b2d",
     ".claude/agents/bkit-design-brainstorm-ideate-3.md": "638545c118487cb43371e46027a70478460b6bf5709d6d612153a4ac4529699d",
-    ".claude/agents/bkit-design-generate.md": "982d9924cb05c6c627a3d3f69cfd281ab74ff180325db9ed4d401132dfcff9b4",
+    ".claude/agents/bkit-design-generate.md": "05ae1a402354f08b537e270d28c71697cd381cfaf6d01ff86234c9d6388c771a",
     ".claude/agents/bkit-design-organise.md": "4612e1817b31d3ea95294369ab4ff09ba24e03ef54168c39c05d2645d73dd65c",
     ".claude/agents/bkit-design-review-1.md": "3fa006a49d08ee43076a5008d53c95fb22ce8c9cf5856d0ff673003ec7866335",
     ".claude/agents/bkit-design-review-2.md": "60028a6d2391a2bce14e89f8d1e4ed044af07c516c0a4e5d5a68afd125131f6c",
-    ".claude/agents/bkit-design-update.md": "423ba1bdb32ee92e77fa3ec4914f94e3d90b7f5c2ed48b0ce0fff68f4aba6a96",
-    ".claude/agents/bkit-plan-generate.md": "cfe26291e5d81f0aee892b7a39ae35de2ea3ee12a75c6356b7674a7e471d9cba",
+    ".claude/agents/bkit-design-update.md": "56df90f67a3b3a758dae410c6fbc61afc3cb8a53e476a54a4e605a35cd515f16",
+    ".claude/agents/bkit-plan-generate.md": "78e13fbfae6c04f19be9d20451a685de50daf614745a269160df639c6943bd48",
     ".claude/agents/bkit-plan-review-1.md": "33cc78e15f7b893ee38f6519ae3ccf15aa65e776c2fac61013e8dc5ef0f1c1a3",
     ".claude/agents/bkit-plan-review-2.md": "a326b06fbdeda100d1495f01bca6f2f0fddf2c9438c98c60aac4199ea5202ccc",
-    ".claude/agents/bkit-plan-update.md": "54064dae77d9e000b5370c964e0d0460b4dc5fe72f598b37fadb5b227ba24b87",
+    ".claude/agents/bkit-plan-update.md": "128f9d6fb394fd445a13bf7952dfc98c879b92f1f5cb65c45066fd69396972e9",
     ".claude/agents/bkit-ship-conflict-resolve.md": "e5919e305bc15ceea906c38c752d409791cc42e8cc07df979413327dc0669b73",
     ".claude/agents/bkit-ship-deferred-sweep.md": "8781c85958c0825d0d0f728470fd0f8d58fa0ccb625d055bde8a0fda6a297444",
     ".claude/agents/bkit-ship-update-docs.md": "3ec3532b529d6cc6a645d5a9fa34b7e8649226dbdad147f5531e28c795f45fd1",
@@ -61,15 +61,15 @@
     ".cursor/agents/bkit-design-brainstorm-ideate-1.md": "820b2164e38e2fc2b9f2c036a2331b80037190cac58d49d917740e1e146f87fb",
     ".cursor/agents/bkit-design-brainstorm-ideate-2.md": "ae446b856f6719785348b74431a3879d89c0983f77daf65c1a727f3a0ded24ac",
     ".cursor/agents/bkit-design-brainstorm-ideate-3.md": "a6f7b0f2096ad2bc359f7af22b8f1b6b8428fcadf2e56107a9cb69ec262807b2",
-    ".cursor/agents/bkit-design-generate.md": "c12297c61553456b8d1f9bca1c9b10fac99367321b9faa2871afea762b03651e",
+    ".cursor/agents/bkit-design-generate.md": "65d6ddf91baa7381056ad197995c3fd94ecb5bf8283bc8d7d0ea0414981ec6fa",
     ".cursor/agents/bkit-design-organise.md": "fe7866647537beb72fd941981c8567fce289220fad03599d5f4f4183de08f97e",
     ".cursor/agents/bkit-design-review-1.md": "a97a9d02aab20df0360b168f824d4832ece0d6e065a27207493c73297a7099cd",
     ".cursor/agents/bkit-design-review-2.md": "5351d6e46a347a2c1f1875616ec3133966e769b0d3a0b6ec7889abc7609f88e7",
-    ".cursor/agents/bkit-design-update.md": "4f95e75ba2eb5c5c9efe617840a7c560e63aa32e69220fc89b769f83bd00ece8",
-    ".cursor/agents/bkit-plan-generate.md": "131e46048332cda55176cba3e4c5c2096d714b104a7fb83a7235e01f6b5ecc96",
+    ".cursor/agents/bkit-design-update.md": "d07ae702e626377f347523c0963401a7ee6c2c8c09bda1026e054d3c575714c6",
+    ".cursor/agents/bkit-plan-generate.md": "b4f770d390b49f6e1b0be65a18e511cc1fe25ad57810a5a31446f56a6757b1e4",
     ".cursor/agents/bkit-plan-review-1.md": "0286dc5c657d859540b93e4ea21d772a6570591e8be91243a20fc69ee129d837",
     ".cursor/agents/bkit-plan-review-2.md": "7526ffe6b235f2be1d77f8abebe3323a97923392a6dae88fd653bf299a78f792",
-    ".cursor/agents/bkit-plan-update.md": "bf88ff64cde61792833fe2d3b1bd6bc30bdb0c8b7dcd1b880a1b0938a5b52a77",
+    ".cursor/agents/bkit-plan-update.md": "a78d0a77d508e347829d857e940985fb2b5b9d434fbea7d33c08498ab2d9d1ef",
     ".cursor/agents/bkit-ship-conflict-resolve.md": "974ee70462aed13927857a088abe396a6d21aafa6cafc6e115afe3135d2e1da9",
     ".cursor/agents/bkit-ship-deferred-sweep.md": "6c2dd24ed2a24ede5a9cb2d7588ee0c5ee0a5bf49260c4a1d0d7066e1d177253",
     ".cursor/agents/bkit-ship-update-docs.md": "6cfce69fb5c31ed5a759540d19a2a969d091bcb666b7c56ab7196741e7aba734",
@@ -87,15 +87,15 @@
     ".opencode/agents/bkit-design-brainstorm-ideate-1.md": "e338f8529b446b0ace1f4d202bcdce814f0facf0a458f0bc0f3a80382d2f3942",
     ".opencode/agents/bkit-design-brainstorm-ideate-2.md": "af8bedbb6d5246c11f0eda0a461200fcf5352a6175af7592355a55dc56c29f1f",
     ".opencode/agents/bkit-design-brainstorm-ideate-3.md": "08391209d40eec6f23aea35ce2da797388cc7a13f024a444fbb061989a03eba7",
-    ".opencode/agents/bkit-design-generate.md": "338eb81b705a318e8e1b078063105cf166df1c329d9460828b35eeab90335501",
+    ".opencode/agents/bkit-design-generate.md": "e877dd1e83f7498ee1bb64aa852cee9198e0bf82f91899a530e4fea898591e37",
     ".opencode/agents/bkit-design-organise.md": "504b80fede28bb2c8acc9b441fe93ddb3f0be1aeb5dfe7d4c239c22ef619b80a",
     ".opencode/agents/bkit-design-review-1.md": "04ed17a2dfc6722909e2ee03791477b40173e2036a45d02c5effbc6c4d8a19cc",
     ".opencode/agents/bkit-design-review-2.md": "0d337f08cedda012f502c1991d425a81b4b6fd6fbf9f4bc30222c5e825ef5b4a",
-    ".opencode/agents/bkit-design-update.md": "23365fd1a07663a595f28291f598a9a1f8ba52040e4a1f262d560689290ef17b",
-    ".opencode/agents/bkit-plan-generate.md": "0364e807cf3a8397f43c83b5c20b95746d08aaab73bf20d7b98972dadbb64e5e",
+    ".opencode/agents/bkit-design-update.md": "16cf4889b08f8aa28aedb8d8399f8740d74c80097eaa938350b9c26cf268f334",
+    ".opencode/agents/bkit-plan-generate.md": "ca3baf90f57f08b3528ae43682962c96e53f8936ba9557682c46187dd29f3d9b",
     ".opencode/agents/bkit-plan-review-1.md": "0e6ac9574299fbbe50418bdd456bde7eea4a419c92cdd4b51565f9c484e1c4b7",
     ".opencode/agents/bkit-plan-review-2.md": "884c2dc06c23ec624ca6a0845a0ff5f1a17743adfce22be81dd21a7b76c82ab4",
-    ".opencode/agents/bkit-plan-update.md": "bc90da74a2c435a7840464eb910a88cfd660c1845a2b05574f028ea55d4077b8",
+    ".opencode/agents/bkit-plan-update.md": "f1200146d45a436fe5a5df26154694293581cb7fe7e4821242fd613a47085158",
     ".opencode/agents/bkit-ship-conflict-resolve.md": "f6c1e6f293aaf59a82aab082eee9cd7a48f928ca18d77668576429beddee2be9",
     ".opencode/agents/bkit-ship-deferred-sweep.md": "8834b67681de38df063380ce2de0a3bee65399054cfbc7118b236e183ea2271f",
     ".opencode/agents/bkit-ship-update-docs.md": "6021c4c2ea84ae0076cc3c39549c60dd7778280beaa52d6aeb95034e73e297f3",
@@ -127,16 +127,16 @@
     ".codex/agents/bkit-design-brainstorm-ideate-1.toml": "60e0e11d0a6b3dab492ad811a2b0239060537201092bbd392d80ac9904e2e4ae",
     ".codex/agents/bkit-design-brainstorm-ideate-2.toml": "45f4f84b0ac159fe0537b09b061bbfc4ad8c4129fe05894d2e6c141cbae70917",
     ".codex/agents/bkit-design-brainstorm-ideate-3.toml": "96cbdb1409feb2ce2300f145628c3a385a6eef48323d3bb26084f69ed2eb515e",
-    ".codex/agents/bkit-design-generate.toml": "f2abbb5a2f55d7a21098935a5c1dc7a01ddf64d67651f9a7ccb88f0696e8dce6",
+    ".codex/agents/bkit-design-generate.toml": "71295d1a02fdf5b4673e9a0d50a660fb242035c82803d64cab88cae6926cf34e",
     ".codex/agents/bkit-design-organise.toml": "c02c37e1d7e1777a3da99954eeace499929d490750c9c733af14d7fafdb7aee9",
     ".codex/agents/bkit-design-review-1.toml": "9eb94e0ce95429dfc0729bace4fa1c9d8411a04622eeed4efc6b9c399c6cb056",
     ".codex/agents/bkit-design-review-2.toml": "e66915b258f32e5ed77d25f930ac365f3b713d271ff09f83e3ab317f232b221b",
     ".codex/agents/bkit-design-spike.toml": "856a702916a39623d5eb6d5d331eaa750a62710fec6d4f5decbcbe361dc6b792",
-    ".codex/agents/bkit-design-update.toml": "245ba71003a0badca79a6b8212cf7ac2c05273528988164daaa5d42079cc9bfe",
-    ".codex/agents/bkit-plan-generate.toml": "c356c5662168f3550fb6ff4e08cb919ee436e0b76348c7df185090d2b70dbeda",
+    ".codex/agents/bkit-design-update.toml": "85ba112d37383b07267d4f9e5c6a5981bb72730632f9451fe3695fc0c7745496",
+    ".codex/agents/bkit-plan-generate.toml": "5c26c3abbcc851c48c8d85d96e8fc19a853a2167f06ee6778243a4688ba4048c",
     ".codex/agents/bkit-plan-review-1.toml": "b418a551351367b579607910a7afe388ec525d242a35045f9353021687e4fbce",
     ".codex/agents/bkit-plan-review-2.toml": "a0af2b2927373b32caba82c4a92f4a7e20fdb45b96af6536434d54585fc55cf7",
-    ".codex/agents/bkit-plan-update.toml": "9a5768706712558449ab3cc7731a302cff7654c44988d44429a8a27eb76580ed",
+    ".codex/agents/bkit-plan-update.toml": "c8f89fa81939821a26f351a945b1ab1996dfcedaf23830523ddeaca5099feb6f",
     ".codex/agents/bkit-ship-conflict-resolve.toml": "8df7abf0d2cdb102aa4a594ec5340e45e50ca73c5cb3be1ad2565e7e349105d9",
     ".codex/agents/bkit-ship-deferred-sweep.toml": "335a3e8a5c8baf691b885aca40383b6ac89dc9bb60a2a4c066c661e440f619f7",
     ".codex/agents/bkit-ship-update-docs.toml": "e43a92569e48db3cc7090dc455937522c4815f581a4ab1fef2aa11487c08a299",
@@ -209,7 +209,7 @@
     ".bkit/install.md": "03111b13ce5931717f85be756d4882dd9cc417fc529d4dbdc20c850ebedefde4",
     ".bkit/jsonl.md": "12ba1b731b8899687aed6e7efef185ba5bc66ecf56e981f0856e8a24884461ca",
     ".bkit/providers.md": "ac2dc8d820a7bef5e9738a2b8e6ca9e1dc53b9e32c5b3fc057c4118703ee5778",
-    ".bkit/prompts.md": "e2ed4c51ea16b2665ca77b1890420ad8251f0e842cdde0ff123029bc877c7e0d",
+    ".bkit/prompts.md": "84d3348bbe68f644a40a26ef7c9f5a1e767246fd78ca48294c1a8295b6155037",
     ".bkit/trackers.md": "fc5e4dfd2328c855ee14f9608c7f09110accd4308fbf4ed8139ccab8f5922ee4",
     ".bkit/workflows.md": "23a6a03884cbd70f45ed081d1e35c653d4ad0f099916b9ca522bbc5ccc268d4c",
     ".bkit/README.md": "c8c8be03352cc02bda3c79ba521791bc99489decc01d2eb6761f1407188cb626",
@@ -247,11 +247,11 @@
     ".cursor/agents/bkit-build-plan-convert.md": "e1876289ed4cd72a2d5547d16d37d9caba2f4dbb1150d6ff5b1c8cd53f1747d0",
     ".opencode/agents/bkit-build-plan-convert.md": "4c0a743e50ddc2cde3aa16ee3d98daca803e1d1f11ab526dcfb97e0d41e52182",
     ".codex/agents/bkit-build-plan-convert.toml": "a2b0e6e666f74f5d4e223694dbcc74cf0d1385a86c1096d352b3453c17922fcc",
-    ".bkit/authoring.md": "1dee6bb5a6d43d93ab52500885f845f536c508048cc7186029eb279a29ec9008",
+    ".bkit/authoring.md": "0f885218e58bd534cc7d7b0bcc70848609185374e7145bef507f4227bcfb92f7",
     ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
     ".opencode/plugin/bkit-rules.js": "7b86e2f97ae16d1e6354ae94b16bad10e65b7758148d23331c20bf053e86949c",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "bfe9c426086773fb47bb6188702738536afe160d65c53441559b47e95ed2ba77",
+    ".bkit/cli.md": "c1759cd0a23ea267f784c636e961ca0bf76308fa8b4b87434a335a72e4c9f27a",
     ".claude/agents/bkit-build-plan-tests.md": "bf418b62506ac6d2d1f68b70a0d684f896be36975f7aa9100a703cd42ec702ea",
     ".cursor/agents/bkit-build-plan-tests.md": "7ce5eb1625525a7559b09815757c8ff99fdf390d89282ebc9c13a772f6b43bdc",
     ".opencode/agents/bkit-build-plan-tests.md": "f4a08c8bc06a42fc80c172c4375a6d9809095e6b75971bdd609962ee8db6a005",
diff --git a/.claude/agents/bkit-design-generate.md b/.claude/agents/bkit-design-generate.md
index f00e1367f..f79fc58e6 100644
--- a/.claude/agents/bkit-design-generate.md
+++ b/.claude/agents/bkit-design-generate.md
@@ -156,4 +156,6 @@ autoCompactWindow: 300000
 
 Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
 
+Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
+
 > ⛔ **STOP** once the design is written. Do not write plans or code.
diff --git a/.claude/agents/bkit-design-update.md b/.claude/agents/bkit-design-update.md
index dcba23193..bc1c5bcce 100644
--- a/.claude/agents/bkit-design-update.md
+++ b/.claude/agents/bkit-design-update.md
@@ -76,14 +76,18 @@ autoCompactWindow: 300000
    - Record its `Unsettled` claims as open questions under `Risks & Open Questions`.
 9. **If** an input carries the `## Owner answers` heading → each answer in it is one `CRITICAL` item:
    - Remove the answered question from `Risks & Open Questions`.
+   - **If** an answer targets a settled assumption → replace it.
    - **If** the answer carries `Decision: {key}` → add a `Decisions` item that states the decision and cites that `key`.
    - Revise every statement the answer overrides to what the answer says.
    - Questions and regions no answer touches stay verbatim.
-10. Shape the open questions:
+10. **If** an input has `## Settled questions` → each entry is one `CRITICAL` item:
+    - Move the question in `Risks & Open Questions` to an assumption bullet with its answer, `Step:`, `Evidence:` and `an owner answer overrides it`.
+11. Shape the open questions:
     - **If** applied findings add or reword open questions under `Risks & Open Questions` → each must carry 2-3 concrete options, one lettered option per line (`A) {option} — {trade-off}`), a `Recommended` naming the chosen letter with a one-line rationale, and a `Default if unanswered`.
     - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
+    - Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
     - Questions in regions no finding touches stay verbatim.
-11. Set `Verdict` in **Create** with `Edit`:
+12. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = every `CRITICAL` item applied, and no `OPTIONAL` item skipped. A `CRITICAL` item that lost a conflict to stricter wording counts as applied.
     - `CONCERNS` = no `FAIL` condition holds, but at least one `OPTIONAL` item was skipped.
     - `FAIL` = a `CRITICAL` item is left unapplied: two `CRITICAL` items contradict and preferring the stricter wording does not settle which one wins, **or** a rule in this file forbids the edit it asks for.
diff --git a/.claude/agents/bkit-plan-generate.md b/.claude/agents/bkit-plan-generate.md
index f4ecf7c85..e9cab3698 100644
--- a/.claude/agents/bkit-plan-generate.md
+++ b/.claude/agents/bkit-plan-generate.md
@@ -48,6 +48,7 @@ autoCompactWindow: 300000
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
+- Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
 - **Smallest alternative:** Cite the source design, else the owner choice that settles it, in the first `Alternative Approaches & Recommendations` entry; **If** no source design or such choice exists **and** the plan goes larger → ask in `Open Questions & Assumptions`, `Default if unanswered: the plan as written`; no alternative may drop a safeguard, test or observability part.
 - **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
diff --git a/.claude/agents/bkit-plan-update.md b/.claude/agents/bkit-plan-update.md
index 469f41154..14ac1d9ea 100644
--- a/.claude/agents/bkit-plan-update.md
+++ b/.claude/agents/bkit-plan-update.md
@@ -40,6 +40,7 @@ autoCompactWindow: 300000
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
+- Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
 - **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Reuse Inventory:** Each capability the plan introduces has a `Reuse Inventory` row, written before `Architecture & Component Changes`, recording the searches run (in-repo text and symbol search, framework built-ins, current practice) and a decision. The default is `EXTEND`: a `[MODIFY]` of the named file plus a runbook task. `NEW` needs one reason: (a) the searches find no candidate, (b) extending breaks the candidate's contract or callers, both named, or (c) the candidate is a `Supersession Inventory` `DELETE`. A cleaner fresh start or a messy or close-but-different candidate is no reason, and a row with no search is unsearched, not `NEW`. Each `[NEW]` file carries its row's reason. Each row names the file it decides in `File`, and each task `CREATE` file needs a `NEW` row naming it.
@@ -105,10 +106,13 @@ autoCompactWindow: 300000
     - Questions in regions no finding touches stay verbatim.
 16. **If** an input carries the `## Owner answers` heading → each answer in it is one `CRITICAL` item:
     - Remove the answered question from `Open Questions & Assumptions`.
+    - **If** an answer targets a settled assumption → replace it.
     - **If** the answer carries `Decision: {key}` → add that `key` to the plan's `**Ledger rows:**` line.
     - Revise every statement the answer overrides to what the answer says.
     - Questions and regions no answer touches stay verbatim.
-17. Set `Verdict` in **Create** with `Edit`:
+17. **If** an input has `## Settled questions` → each entry is one `CRITICAL` item:
+    - Move the question in `Open Questions & Assumptions` to an assumption bullet with its answer, `Step:`, `Evidence:` and `an owner answer overrides it`.
+18. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = every `CRITICAL` item applied, and no `OPTIONAL` item skipped. A `CRITICAL` item that lost a conflict to stricter wording counts as applied.
     - `CONCERNS` = no `FAIL` condition holds, but at least one `OPTIONAL` item was skipped.
     - `FAIL` = a `CRITICAL` item is left unapplied: two `CRITICAL` items contradict and preferring the stricter wording does not settle which one wins, **or** a rule in this file forbids the edit it asks for.
diff --git a/.codex/agents/bkit-design-generate.toml b/.codex/agents/bkit-design-generate.toml
index fe904e6eb..60ceadc02 100644
--- a/.codex/agents/bkit-design-generate.toml
+++ b/.codex/agents/bkit-design-generate.toml
@@ -143,5 +143,7 @@ developer_instructions = """
 
 Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
 
+Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
+
 > ⛔ **STOP** once the design is written. Do not write plans or code.
 """
diff --git a/.codex/agents/bkit-design-update.toml b/.codex/agents/bkit-design-update.toml
index f6ee8a778..7ecb5c965 100644
--- a/.codex/agents/bkit-design-update.toml
+++ b/.codex/agents/bkit-design-update.toml
@@ -64,14 +64,18 @@ developer_instructions = """
    - Record its `Unsettled` claims as open questions under `Risks & Open Questions`.
 9. **If** an input carries the `## Owner answers` heading → each answer in it is one `CRITICAL` item:
    - Remove the answered question from `Risks & Open Questions`.
+   - **If** an answer targets a settled assumption → replace it.
    - **If** the answer carries `Decision: {key}` → add a `Decisions` item that states the decision and cites that `key`.
    - Revise every statement the answer overrides to what the answer says.
    - Questions and regions no answer touches stay verbatim.
-10. Shape the open questions:
+10. **If** an input has `## Settled questions` → each entry is one `CRITICAL` item:
+    - Move the question in `Risks & Open Questions` to an assumption bullet with its answer, `Step:`, `Evidence:` and `an owner answer overrides it`.
+11. Shape the open questions:
     - **If** applied findings add or reword open questions under `Risks & Open Questions` → each must carry 2-3 concrete options, one lettered option per line (`A) {option} — {trade-off}`), a `Recommended` naming the chosen letter with a one-line rationale, and a `Default if unanswered`.
     - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
+    - Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
     - Questions in regions no finding touches stay verbatim.
-11. Set `Verdict` in **Create** with `Edit`:
+12. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = every `CRITICAL` item applied, and no `OPTIONAL` item skipped. A `CRITICAL` item that lost a conflict to stricter wording counts as applied.
     - `CONCERNS` = no `FAIL` condition holds, but at least one `OPTIONAL` item was skipped.
     - `FAIL` = a `CRITICAL` item is left unapplied: two `CRITICAL` items contradict and preferring the stricter wording does not settle which one wins, **or** a rule in this file forbids the edit it asks for.
diff --git a/.codex/agents/bkit-plan-generate.toml b/.codex/agents/bkit-plan-generate.toml
index 9bc7a1779..58e171394 100644
--- a/.codex/agents/bkit-plan-generate.toml
+++ b/.codex/agents/bkit-plan-generate.toml
@@ -35,6 +35,7 @@ developer_instructions = """
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
+- Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
 - **Smallest alternative:** Cite the source design, else the owner choice that settles it, in the first `Alternative Approaches & Recommendations` entry; **If** no source design or such choice exists **and** the plan goes larger → ask in `Open Questions & Assumptions`, `Default if unanswered: the plan as written`; no alternative may drop a safeguard, test or observability part.
 - **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
diff --git a/.codex/agents/bkit-plan-update.toml b/.codex/agents/bkit-plan-update.toml
index 8014ffc80..6cfff6799 100644
--- a/.codex/agents/bkit-plan-update.toml
+++ b/.codex/agents/bkit-plan-update.toml
@@ -28,6 +28,7 @@ developer_instructions = """
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
+- Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
 - **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Reuse Inventory:** Each capability the plan introduces has a `Reuse Inventory` row, written before `Architecture & Component Changes`, recording the searches run (in-repo text and symbol search, framework built-ins, current practice) and a decision. The default is `EXTEND`: a `[MODIFY]` of the named file plus a runbook task. `NEW` needs one reason: (a) the searches find no candidate, (b) extending breaks the candidate's contract or callers, both named, or (c) the candidate is a `Supersession Inventory` `DELETE`. A cleaner fresh start or a messy or close-but-different candidate is no reason, and a row with no search is unsearched, not `NEW`. Each `[NEW]` file carries its row's reason. Each row names the file it decides in `File`, and each task `CREATE` file needs a `NEW` row naming it.
@@ -93,10 +94,13 @@ developer_instructions = """
     - Questions in regions no finding touches stay verbatim.
 16. **If** an input carries the `## Owner answers` heading → each answer in it is one `CRITICAL` item:
     - Remove the answered question from `Open Questions & Assumptions`.
+    - **If** an answer targets a settled assumption → replace it.
     - **If** the answer carries `Decision: {key}` → add that `key` to the plan's `**Ledger rows:**` line.
     - Revise every statement the answer overrides to what the answer says.
     - Questions and regions no answer touches stay verbatim.
-17. Set `Verdict` in **Create** with `Edit`:
+17. **If** an input has `## Settled questions` → each entry is one `CRITICAL` item:
+    - Move the question in `Open Questions & Assumptions` to an assumption bullet with its answer, `Step:`, `Evidence:` and `an owner answer overrides it`.
+18. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = every `CRITICAL` item applied, and no `OPTIONAL` item skipped. A `CRITICAL` item that lost a conflict to stricter wording counts as applied.
     - `CONCERNS` = no `FAIL` condition holds, but at least one `OPTIONAL` item was skipped.
     - `FAIL` = a `CRITICAL` item is left unapplied: two `CRITICAL` items contradict and preferring the stricter wording does not settle which one wins, **or** a rule in this file forbids the edit it asks for.
diff --git a/.cursor/agents/bkit-design-generate.md b/.cursor/agents/bkit-design-generate.md
index 95e0bdc2e..4580a3f1b 100644
--- a/.cursor/agents/bkit-design-generate.md
+++ b/.cursor/agents/bkit-design-generate.md
@@ -153,4 +153,6 @@ tools:
 
 Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
 
+Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
+
 > ⛔ **STOP** once the design is written. Do not write plans or code.
diff --git a/.cursor/agents/bkit-design-update.md b/.cursor/agents/bkit-design-update.md
index 5135db1c5..8917393b5 100644
--- a/.cursor/agents/bkit-design-update.md
+++ b/.cursor/agents/bkit-design-update.md
@@ -73,14 +73,18 @@ tools:
    - Record its `Unsettled` claims as open questions under `Risks & Open Questions`.
 9. **If** an input carries the `## Owner answers` heading → each answer in it is one `CRITICAL` item:
    - Remove the answered question from `Risks & Open Questions`.
+   - **If** an answer targets a settled assumption → replace it.
    - **If** the answer carries `Decision: {key}` → add a `Decisions` item that states the decision and cites that `key`.
    - Revise every statement the answer overrides to what the answer says.
    - Questions and regions no answer touches stay verbatim.
-10. Shape the open questions:
+10. **If** an input has `## Settled questions` → each entry is one `CRITICAL` item:
+    - Move the question in `Risks & Open Questions` to an assumption bullet with its answer, `Step:`, `Evidence:` and `an owner answer overrides it`.
+11. Shape the open questions:
     - **If** applied findings add or reword open questions under `Risks & Open Questions` → each must carry 2-3 concrete options, one lettered option per line (`A) {option} — {trade-off}`), a `Recommended` naming the chosen letter with a one-line rationale, and a `Default if unanswered`.
     - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
+    - Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
     - Questions in regions no finding touches stay verbatim.
-11. Set `Verdict` in **Create** with `Edit`:
+12. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = every `CRITICAL` item applied, and no `OPTIONAL` item skipped. A `CRITICAL` item that lost a conflict to stricter wording counts as applied.
     - `CONCERNS` = no `FAIL` condition holds, but at least one `OPTIONAL` item was skipped.
     - `FAIL` = a `CRITICAL` item is left unapplied: two `CRITICAL` items contradict and preferring the stricter wording does not settle which one wins, **or** a rule in this file forbids the edit it asks for.
diff --git a/.cursor/agents/bkit-plan-generate.md b/.cursor/agents/bkit-plan-generate.md
index 1361ba35c..ac5e9ad23 100644
--- a/.cursor/agents/bkit-plan-generate.md
+++ b/.cursor/agents/bkit-plan-generate.md
@@ -45,6 +45,7 @@ tools:
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
+- Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
 - **Smallest alternative:** Cite the source design, else the owner choice that settles it, in the first `Alternative Approaches & Recommendations` entry; **If** no source design or such choice exists **and** the plan goes larger → ask in `Open Questions & Assumptions`, `Default if unanswered: the plan as written`; no alternative may drop a safeguard, test or observability part.
 - **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
diff --git a/.cursor/agents/bkit-plan-update.md b/.cursor/agents/bkit-plan-update.md
index 933cb4b0f..fdd2b0bd8 100644
--- a/.cursor/agents/bkit-plan-update.md
+++ b/.cursor/agents/bkit-plan-update.md
@@ -37,6 +37,7 @@ tools:
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
+- Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
 - **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Reuse Inventory:** Each capability the plan introduces has a `Reuse Inventory` row, written before `Architecture & Component Changes`, recording the searches run (in-repo text and symbol search, framework built-ins, current practice) and a decision. The default is `EXTEND`: a `[MODIFY]` of the named file plus a runbook task. `NEW` needs one reason: (a) the searches find no candidate, (b) extending breaks the candidate's contract or callers, both named, or (c) the candidate is a `Supersession Inventory` `DELETE`. A cleaner fresh start or a messy or close-but-different candidate is no reason, and a row with no search is unsearched, not `NEW`. Each `[NEW]` file carries its row's reason. Each row names the file it decides in `File`, and each task `CREATE` file needs a `NEW` row naming it.
@@ -102,10 +103,13 @@ tools:
     - Questions in regions no finding touches stay verbatim.
 16. **If** an input carries the `## Owner answers` heading → each answer in it is one `CRITICAL` item:
     - Remove the answered question from `Open Questions & Assumptions`.
+    - **If** an answer targets a settled assumption → replace it.
     - **If** the answer carries `Decision: {key}` → add that `key` to the plan's `**Ledger rows:**` line.
     - Revise every statement the answer overrides to what the answer says.
     - Questions and regions no answer touches stay verbatim.
-17. Set `Verdict` in **Create** with `Edit`:
+17. **If** an input has `## Settled questions` → each entry is one `CRITICAL` item:
+    - Move the question in `Open Questions & Assumptions` to an assumption bullet with its answer, `Step:`, `Evidence:` and `an owner answer overrides it`.
+18. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = every `CRITICAL` item applied, and no `OPTIONAL` item skipped. A `CRITICAL` item that lost a conflict to stricter wording counts as applied.
     - `CONCERNS` = no `FAIL` condition holds, but at least one `OPTIONAL` item was skipped.
     - `FAIL` = a `CRITICAL` item is left unapplied: two `CRITICAL` items contradict and preferring the stricter wording does not settle which one wins, **or** a rule in this file forbids the edit it asks for.
diff --git a/.opencode/agents/bkit-design-generate.md b/.opencode/agents/bkit-design-generate.md
index 41ad73b71..495fa377b 100644
--- a/.opencode/agents/bkit-design-generate.md
+++ b/.opencode/agents/bkit-design-generate.md
@@ -154,4 +154,6 @@ tools:
 
 Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
 
+Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
+
 > ⛔ **STOP** once the design is written. Do not write plans or code.
diff --git a/.opencode/agents/bkit-design-update.md b/.opencode/agents/bkit-design-update.md
index 34a04851b..015dd7453 100644
--- a/.opencode/agents/bkit-design-update.md
+++ b/.opencode/agents/bkit-design-update.md
@@ -74,14 +74,18 @@ tools:
    - Record its `Unsettled` claims as open questions under `Risks & Open Questions`.
 9. **If** an input carries the `## Owner answers` heading → each answer in it is one `CRITICAL` item:
    - Remove the answered question from `Risks & Open Questions`.
+   - **If** an answer targets a settled assumption → replace it.
    - **If** the answer carries `Decision: {key}` → add a `Decisions` item that states the decision and cites that `key`.
    - Revise every statement the answer overrides to what the answer says.
    - Questions and regions no answer touches stay verbatim.
-10. Shape the open questions:
+10. **If** an input has `## Settled questions` → each entry is one `CRITICAL` item:
+    - Move the question in `Risks & Open Questions` to an assumption bullet with its answer, `Step:`, `Evidence:` and `an owner answer overrides it`.
+11. Shape the open questions:
     - **If** applied findings add or reword open questions under `Risks & Open Questions` → each must carry 2-3 concrete options, one lettered option per line (`A) {option} — {trade-off}`), a `Recommended` naming the chosen letter with a one-line rationale, and a `Default if unanswered`.
     - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
+    - Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
     - Questions in regions no finding touches stay verbatim.
-11. Set `Verdict` in **Create** with `Edit`:
+12. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = every `CRITICAL` item applied, and no `OPTIONAL` item skipped. A `CRITICAL` item that lost a conflict to stricter wording counts as applied.
     - `CONCERNS` = no `FAIL` condition holds, but at least one `OPTIONAL` item was skipped.
     - `FAIL` = a `CRITICAL` item is left unapplied: two `CRITICAL` items contradict and preferring the stricter wording does not settle which one wins, **or** a rule in this file forbids the edit it asks for.
diff --git a/.opencode/agents/bkit-plan-generate.md b/.opencode/agents/bkit-plan-generate.md
index 5489924f0..758129305 100644
--- a/.opencode/agents/bkit-plan-generate.md
+++ b/.opencode/agents/bkit-plan-generate.md
@@ -46,6 +46,7 @@ tools:
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
+- Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
 - **Smallest alternative:** Cite the source design, else the owner choice that settles it, in the first `Alternative Approaches & Recommendations` entry; **If** no source design or such choice exists **and** the plan goes larger → ask in `Open Questions & Assumptions`, `Default if unanswered: the plan as written`; no alternative may drop a safeguard, test or observability part.
 - **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
diff --git a/.opencode/agents/bkit-plan-update.md b/.opencode/agents/bkit-plan-update.md
index f0b59fa2c..047fc7c61 100644
--- a/.opencode/agents/bkit-plan-update.md
+++ b/.opencode/agents/bkit-plan-update.md
@@ -38,6 +38,7 @@ tools:
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
+- Run each open question through `Decision order`. Answer facts (step 3) with their source. Otherwise give the order's `Recommended` option, naming step and goal, and leave it open for the orchestrator.
 - **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Reuse Inventory:** Each capability the plan introduces has a `Reuse Inventory` row, written before `Architecture & Component Changes`, recording the searches run (in-repo text and symbol search, framework built-ins, current practice) and a decision. The default is `EXTEND`: a `[MODIFY]` of the named file plus a runbook task. `NEW` needs one reason: (a) the searches find no candidate, (b) extending breaks the candidate's contract or callers, both named, or (c) the candidate is a `Supersession Inventory` `DELETE`. A cleaner fresh start or a messy or close-but-different candidate is no reason, and a row with no search is unsearched, not `NEW`. Each `[NEW]` file carries its row's reason. Each row names the file it decides in `File`, and each task `CREATE` file needs a `NEW` row naming it.
@@ -103,10 +104,13 @@ tools:
     - Questions in regions no finding touches stay verbatim.
 16. **If** an input carries the `## Owner answers` heading → each answer in it is one `CRITICAL` item:
     - Remove the answered question from `Open Questions & Assumptions`.
+    - **If** an answer targets a settled assumption → replace it.
     - **If** the answer carries `Decision: {key}` → add that `key` to the plan's `**Ledger rows:**` line.
     - Revise every statement the answer overrides to what the answer says.
     - Questions and regions no answer touches stay verbatim.
-17. Set `Verdict` in **Create** with `Edit`:
+17. **If** an input has `## Settled questions` → each entry is one `CRITICAL` item:
+    - Move the question in `Open Questions & Assumptions` to an assumption bullet with its answer, `Step:`, `Evidence:` and `an owner answer overrides it`.
+18. Set `Verdict` in **Create** with `Edit`:
     - `PASS` = every `CRITICAL` item applied, and no `OPTIONAL` item skipped. A `CRITICAL` item that lost a conflict to stricter wording counts as applied.
     - `CONCERNS` = no `FAIL` condition holds, but at least one `OPTIONAL` item was skipped.
     - `FAIL` = a `CRITICAL` item is left unapplied: two `CRITICAL` items contradict and preferring the stricter wording does not settle which one wins, **or** a rule in this file forbids the edit it asks for.
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 7d8d78ca5..0fcea0759 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -31,7 +31,7 @@
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { activeDoneSteps, appendLine, appendLocked, parseStatusLines, statusTimestamp, } from "../../ledgers/status.js";
-import { readJsonFile, readTextFile } from "../../shared/json.js";
+import { parseJson, readJsonFile, readTextFile } from "../../shared/json.js";
 import { CommandError, EXIT, git } from "../lib.js";
 import { askPoint, askSetting, frozenAskSetting, grantLoopAllowance, loopProgress, } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
@@ -40,7 +40,7 @@ import { checkProblem, decisionFileHeader, decisionItems, decisionRows, EXIT_NO_
 import { classifyAt, headlessRun } from "./runtime.js";
 import { positiveInt, readRuns, str } from "./status.js";
 import { nextChallengeState, resolveDecisionTarget, resumePoint, WORKFLOW_STEPS, recoveryTarget, } from "./step-table.js";
-import { readBkitConfig } from "../../shared/settings.js";
+import { readBkitConfig, SETTLE_POINTS, } from "../../shared/settings.js";
 /** Exit code: `apply --by=headless` left hard blockers (no recommendation) for the owner. */
 export const EXIT_HARD_BLOCKERS = 4;
 /** The option list as it is written: `A) {A} / B) {B}`. */
@@ -383,6 +383,96 @@ function lineFlag(name, value) {
         throw new CommandError(EXIT.USAGE, `--${name} holds a line break; give one line`);
     return v.trim();
 }
+const LADDER_RUNGS = new Set(["usability", "maintainability", "speed", "cost"]);
+/** Bold goal names under `## Project Goals` below `<!-- bkit:end -->` in `.agents/rules.md`, comments stripped. */
+function projectGoalNames(top) {
+    const rulesPath = path.join(top, ".agents", "rules.md");
+    if (!fs.existsSync(rulesPath))
+        return new Set();
+    const text = fs.readFileSync(rulesPath, "utf-8");
+    const end = text.indexOf("<!-- bkit:end -->");
+    const below = (end === -1 ? text : text.slice(end)).replace(/<!--[\s\S]*?-->/g, "");
+    const names = new Set();
+    for (const m of below.matchAll(/^## Project Goals[^\n]*\n([\s\S]*?)(?=^## |(?![\s\S]))/gm)) {
+        const body = m[1] ?? "";
+        for (const bm of body.matchAll(/^\s*(?:[-*+]|\d+[.)])\s+\*\*([^*]+?)\*\*/gm)) {
+            const raw = (bm[1] ?? "").trim().replace(/:$/, "").trim();
+            if (raw !== "")
+                names.add(raw);
+        }
+    }
+    return names;
+}
+/** True when `docs/decisions.jsonl` on disk holds a JSON object row with `key === target`. */
+function hasDecisionKey(top, target) {
+    const file = path.join(top, "docs", "decisions.jsonl");
+    if (!fs.existsSync(file))
+        return false;
+    for (const line of fs.readFileSync(file, "utf-8").split("\n")) {
+        const trimmed = line.trim();
+        if (trimmed === "")
+            continue;
+        const parsed = parseJson(trimmed);
+        if (parsed.ok &&
+            typeof parsed.value === "object" &&
+            parsed.value !== null &&
+            parsed.value.key === target) {
+            return true;
+        }
+    }
+    return false;
+}
+/** Validate `--evidence` for a settle point: repo `{path}:{line}`, decision key, http(s) URL, `ladder:{rung}` or `goal:{name}`. */
+function validateEvidence(top, value) {
+    const ev = lineFlag("evidence", value);
+    if (/^https?:\/\//i.test(ev)) {
+        try {
+            const u = new URL(ev);
+            if ((u.protocol === "http:" || u.protocol === "https:") && u.hostname !== "")
+                return ev;
+        }
+        catch {
+            // fall through to refusal
+        }
+        throw new CommandError(EXIT.USAGE, `--evidence ${ev} is not a valid http(s):// URL`);
+    }
+    if (ev.startsWith("ladder:")) {
+        const rung = ev.slice("ladder:".length);
+        if (LADDER_RUNGS.has(rung))
+            return ev;
+        throw new CommandError(EXIT.USAGE, `--evidence ${ev}: unknown ladder rung "${rung}"; expected one of usability, maintainability, speed, cost`);
+    }
+    if (ev.startsWith("goal:")) {
+        const name = ev.slice("goal:".length);
+        if (name !== "" && projectGoalNames(top).has(name))
+            return ev;
+        throw new CommandError(EXIT.USAGE, `--evidence ${ev}: "${name}" is not a goal under ## Project Goals in .agents/rules.md`);
+    }
+    const lineMatch = /^(.+):(\d+)$/.exec(ev);
+    if (lineMatch) {
+        const filePart = lineMatch[1];
+        const lineNum = Number(lineMatch[2]);
+        const resolved = path.resolve(top, filePart);
+        const rel = path.relative(top, resolved);
+        if (path.isAbsolute(filePart) || rel.startsWith("..") || path.isAbsolute(rel))
+            throw new CommandError(EXIT.USAGE, `--evidence ${ev} must name a file inside the repo, relative to its top`);
+        if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile())
+            throw new CommandError(EXIT.USAGE, `--evidence ${ev}: file ${filePart} does not exist`);
+        const realTop = fs.realpathSync(top);
+        const realFile = fs.realpathSync(resolved);
+        const realRel = path.relative(realTop, realFile);
+        if (realRel.startsWith("..") || path.isAbsolute(realRel))
+            throw new CommandError(EXIT.USAGE, `--evidence ${ev} must name a file inside the repo`);
+        const rawLines = fs.readFileSync(resolved, "utf-8").split("\n");
+        const lineCount = rawLines.at(-1) === "" ? rawLines.length - 1 : rawLines.length;
+        if (lineNum < 1 || lineNum > lineCount)
+            throw new CommandError(EXIT.USAGE, `--evidence ${ev}: ${filePart} has ${lineCount} lines, no line ${lineNum}`);
+        return ev;
+    }
+    if (hasDecisionKey(top, ev))
+        return ev;
+    throw new CommandError(EXIT.USAGE, `--evidence ${ev} is not a repo {path}:{line}, a docs/decisions.jsonl key, an http(s):// URL, ladder:{rung} or goal:{name}`);
+}
 /** `--step` and `--goal` as the row fields they set; a usage error for a step outside 1-6 or a step 6 with no goal. */
 function stepFlags(step, goal) {
     if (step === undefined) {
@@ -670,7 +760,11 @@ export const decisionsCommand = {
             flags: [
                 { name: "file", type: "string", required: true, help: "the run's status.jsonl" },
                 { name: "workflow", type: "string", help: "the workflow that took the choice" },
-                { name: "point", type: "string", help: "the ask point, e.g. design.grill" },
+                {
+                    name: "point",
+                    type: "string",
+                    help: "the ask or settle point, e.g. design.grill, plan.questions",
+                },
                 { name: "question", type: "string", help: "the question the choice answers, one line" },
                 { name: "chose", type: "string", help: "what was chosen, one line" },
                 { name: "reason", type: "string", help: "why it was recommended, one line" },
@@ -694,6 +788,11 @@ export const decisionsCommand = {
                     type: "string",
                     help: "the Project Goals goal that decided, required with --step=6",
                 },
+                {
+                    name: "evidence",
+                    type: "string",
+                    help: "required for a settle point (design.questions, plan.questions): repo {path}:{line}, docs/decisions.jsonl key, http(s):// URL, ladder:{rung} or goal:{name}",
+                },
             ],
             output: { recorded: "the number of rows appended" },
             exitCodes: {
@@ -705,7 +804,12 @@ export const decisionsCommand = {
                 const fromGrill = f.fromGrill;
                 if (typeof f.point !== "string" || f.point === "")
                     throw new CommandError(EXIT.USAGE, "--point is required");
-                const point = askPoint(f.point);
+                const isSettle = SETTLE_POINTS.includes(f.point);
+                const point = isSettle
+                    ? f.point
+                    : askPoint(f.point);
+                if (!isSettle && f.evidence !== undefined)
+                    throw new CommandError(EXIT.USAGE, `--evidence is only for settle points (${SETTLE_POINTS.join(", ")}), not ${point}`);
                 if (fromGrill !== undefined) {
                     if (point !== "design.grill")
                         throw new CommandError(EXIT.USAGE, `--from-grill needs --point=design.grill, not ${point}`);
@@ -717,6 +821,13 @@ export const decisionsCommand = {
                 if (workflow !== point.split(".")[0])
                     throw new CommandError(EXIT.USAGE, `--workflow=${workflow} does not own point ${point}`);
                 const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+                const evidence = isSettle
+                    ? (() => {
+                        if (f.evidence === undefined)
+                            throw new CommandError(EXIT.USAGE, `--evidence is required for settle point ${point}`);
+                        return validateEvidence(top, f.evidence);
+                    })()
+                    : undefined;
                 const relArtifact = (value) => {
                     const rel = path.relative(top, path.resolve(top, value));
                     if (path.isAbsolute(value) || rel.startsWith("..") || path.isAbsolute(rel))
@@ -729,7 +840,7 @@ export const decisionsCommand = {
                     workflow,
                     at: statusTimestamp(),
                     point,
-                    why: runtime === "GITHUB_ACTION" ? "headless" : "ask:false",
+                    why: isSettle ? "settled" : runtime === "GITHUB_ACTION" ? "headless" : "ask:false",
                     runtime,
                 };
                 let rows;
@@ -754,6 +865,7 @@ export const decisionsCommand = {
                         chose: lineFlag("chose", f.chose),
                         reason: lineFlag("reason", f.reason),
                         assumed: false,
+                        ...(evidence === undefined ? {} : { evidence }),
                     };
                     if (f.artifact !== undefined)
                         row.artifact = relArtifact(lineFlag("artifact", f.artifact));
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index 1ddabdde9..aadfd1947 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -6,6 +6,7 @@ import { coversList } from "./plans.js";
 import { issueIdOf } from "./fids.js";
 import { decisionFileHeader, decisionItems, gateRerunAtCounts, settledPause, unwrittenPause, } from "./open-decision.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
+import { SETTLE_POINTS } from "../../shared/settings.js";
 import { oneLine } from "../../shared/text.js";
 import { challengeResolution, taskVerified } from "./summary-findings.js";
 import { RED_STEP, redTestsOf, TAKEOVER_STEP } from "./tests.js";
@@ -333,6 +334,10 @@ function choiceLine(row, workflow, read) {
     if (point === "design.grill")
         return `${head} the design assumes ${String(row.chose)} ${who}${decided !== "" && str(row.reason) !== undefined ? `: ${str(row.reason)}` : ""}.${note}${row.assumed === true ? " Needs your confirmation at the plan's Acceptance Scenario box." : ""}${tail}`;
     const reason = str(row.reason) === undefined ? "" : ` — ${str(row.reason)}`;
+    if (SETTLE_POINTS.includes(point)) {
+        const evidence = str(row.evidence) === undefined ? "" : `; evidence ${str(row.evidence)}`;
+        return `${head} settled as ${String(row.chose)}${reason}${evidence} ${who}.${note} Answer after close to override.${tail}`;
+    }
     const base = `${head} taken as ${String(row.chose)}${reason} ${who}.${note}`;
     if (row.assumed !== true || !point.startsWith("build."))
         return `${base}${tail}`;
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 53dfb8a86..6be7437b4 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -1907,7 +1907,7 @@ function summaryVerb(ctx) {
             ? events
                 .filter((e) => e.type === "decision-answer" &&
                 typeof e.point === "string" &&
-                ["design", "build", "debug"].includes(String(e.workflow)) &&
+                ["design", "plan", "build", "debug"].includes(String(e.workflow)) &&
                 typeof e.at === "string")
                 .sort((a, b) => Date.parse(String(a.at)) - Date.parse(String(b.at)))
             : undefined,
diff --git a/dist/shared/settings.js b/dist/shared/settings.js
index 2e30cec61..b16498f3e 100644
--- a/dist/shared/settings.js
+++ b/dist/shared/settings.js
@@ -25,6 +25,8 @@ export const ASK_POINTS = [
     "debug.soak",
     "ship.merge",
 ];
+/** Points where an orchestrator settles open questions by `Decision order` before close. */
+export const SETTLE_POINTS = ["design.questions", "plan.questions"];
 /** The limit key a point's block holds. */
 export const limitKey = (point) => point === "design.grill" ? "maxTurns" : "maxAttempts";
 /** Minimum accepted `bkit.autoCompactWindow` token count. */
