diff --git a/.agents/plugins/bkit/agents/bkit-plan-generate.md b/.agents/plugins/bkit/agents/bkit-plan-generate.md
index d95ebfbeb..b0bbb4269 100644
--- a/.agents/plugins/bkit/agents/bkit-plan-generate.md
+++ b/.agents/plugins/bkit/agents/bkit-plan-generate.md
@@ -45,7 +45,7 @@ tools:
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Pre-Flight:** Every Core item applies; a Conditional item applies when its trigger does. Record any missing required item in `Prerequisite Plans` or as an open question (default: stops at Gate 1 until you answer). Run the repo's `bkit:deps:outdated` script and check toolchain and stack CLI versions, flagging outdated ones that may block the build (a CLI and backend version mismatch often shows as an infra error). Confirm access to the files the plan needs, and record missing user information as an open question, per **Open questions** above. List the plans that must be fully built and verified first. New credentials → check the project's secret store and service-account roles; database reads or writes → confirm the schema against `docs/data-schema.md` when it is present; new logs, audit tables or traces → `docs/observability.md` when it is present; alerts or toasts → the notifications doc via `.agents/docs.md`.
 - **Reuse Inventory:** Each capability the plan introduces has a `Reuse Inventory` row, written before `Architecture & Component Changes`, recording the searches run (in-repo text and symbol search, framework built-ins, current practice) and a decision. The default is `EXTEND`: a `[MODIFY]` of the named file plus a runbook task. `NEW` needs one reason: (a) the searches find no candidate, (b) extending breaks the candidate's contract or callers, both named, or (c) the candidate is a `Supersession Inventory` `DELETE`. A cleaner fresh start or a messy or close-but-different candidate is no reason, and a row with no search is unsearched, not `NEW`. Each `[NEW]` file carries its row's reason. Each row names the file it decides in `File`, and each task `CREATE` file needs a `NEW` row naming it.
diff --git a/.agents/plugins/bkit/agents/bkit-plan-review-1.md b/.agents/plugins/bkit/agents/bkit-plan-review-1.md
index 018472af0..2e78250c9 100644
--- a/.agents/plugins/bkit/agents/bkit-plan-review-1.md
+++ b/.agents/plugins/bkit/agents/bkit-plan-review-1.md
@@ -34,7 +34,7 @@ tools:
 - **Scenario detail:** `Process Sketch` restates the `Concrete Example` and `Edge Cases` as 3-7 `WHEN X → THEN Y` outcome lines, with no new examples. `Concrete Example` is one scenario: role, starting state, numbered steps, observable outcome. `Edge Cases` keep the design's Key Edge Cases, else the issue's rows, word for word, and add validation, error and boundary cases. `Derived Test Matrix` has the header `Test description | Type | Target file | Task`, in that order, with no extra columns, and one row per testable behaviour, each with a target file and a `Task` cell naming the one runbook task that lands its test; issue rows stay word for word, and each in-scope audit behaviour has a row.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Ledger rows line:** The plan's `**Ledger rows:**` line lists the `key` of every `docs/decisions.jsonl` and `docs/deferrals.jsonl` row written for it, comma-separated, or `None`. No runbook task writes or checks a ledger row.
 - **Runbook tasks:** The runbook is groups of task blocks in build order (schema, then API, then UI). A group is `<!-- bkit:group N start -->`, `### TASK GROUP N: {title}`, its task blocks and `<!-- bkit:group N end -->`. Pack tasks into the fewest groups within the per-group plan caps your Context names (`bkit.workflows.tasks`), never splitting off a 0-test docs or rebuild tail group when the prior group has room; bigger → split the group. A task is `<!-- bkit:task N start -->`, `- [ ] **TASK N:** {title}`, one sub-bullet per field and `<!-- bkit:task N end -->`, its number unique in the plan. Fields, uppercase: `**CREATE:**` / `**READ:**` / `**UPDATE:**` / `**DELETE:**` (`` `{symbol}` in `{file}`: {what} `` or `` `{file}`: {what} ``, one line per reference), `**DEPENDS ON:**` (task numbers, same or earlier group), `**DONE WHEN:**`, `**TEST FIRST:**`, `**TEST EXCEPTION:**`. `bkit tests plan-check` refuses task-like text outside blocks. `DONE WHEN` is short and checkable in the codebase (a file exists, a signature matches, a test passes, a behaviour shows). A task adding or changing logic names its own tests and fixes broken tests, never leaving tests to a later task. Behaviour tests come only from `Derived Test Matrix` rows, and a task crossing a boundary (DB, API, model, network, migration) pairs them with non-mock tests. An audit plan has one task per in-scope finding id, grouping findings only on one shared root cause while naming every id.
diff --git a/.agents/plugins/bkit/agents/bkit-plan-scope-check.md b/.agents/plugins/bkit/agents/bkit-plan-scope-check.md
index 0842a4dea..211c8ee58 100644
--- a/.agents/plugins/bkit/agents/bkit-plan-scope-check.md
+++ b/.agents/plugins/bkit/agents/bkit-plan-scope-check.md
@@ -35,7 +35,7 @@ tools:
 - **Scenario detail:** `Process Sketch` restates the `Concrete Example` and `Edge Cases` as 3-7 `WHEN X → THEN Y` outcome lines, with no new examples. `Concrete Example` is one scenario: role, starting state, numbered steps, observable outcome. `Edge Cases` keep the design's Key Edge Cases, else the issue's rows, word for word, and add validation, error and boundary cases. `Derived Test Matrix` has the header `Test description | Type | Target file | Task`, in that order, with no extra columns, and one row per testable behaviour, each with a target file and a `Task` cell naming the one runbook task that lands its test; issue rows stay word for word, and each in-scope audit behaviour has a row.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Reuse Inventory:** Each capability the plan introduces has a `Reuse Inventory` row, written before `Architecture & Component Changes`, recording the searches run (in-repo text and symbol search, framework built-ins, current practice) and a decision. The default is `EXTEND`: a `[MODIFY]` of the named file plus a runbook task. `NEW` needs one reason: (a) the searches find no candidate, (b) extending breaks the candidate's contract or callers, both named, or (c) the candidate is a `Supersession Inventory` `DELETE`. A cleaner fresh start or a messy or close-but-different candidate is no reason, and a row with no search is unsearched, not `NEW`. Each `[NEW]` file carries its row's reason. Each row names the file it decides in `File`, and each task `CREATE` file needs a `NEW` row naming it.
 - **Ledger rows line:** The plan's `**Ledger rows:**` line lists the `key` of every `docs/decisions.jsonl` and `docs/deferrals.jsonl` row written for it, comma-separated, or `None`. No runbook task writes or checks a ledger row.
 - **Supersession Inventory:** Each existing artifact the new code replaces has a row. The default is `DELETE`, mirrored as `[DELETE]` in `Architecture & Component Changes` and a removal task. `RETAIN-WITH-REASON` needs (a) an external contract that cannot migrate at once (third-party callers, public API) or (b) a staged rollout with a kill date and a follow-up issue; a `@deprecated` export left in place is not a resolution.
@@ -61,7 +61,7 @@ tools:
 1. Write the **Create** output stub, with `PENDING` in every placeholder.
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
-4. Update **Create** — replace each `PENDING` via `Edit` as content becomes available.
+4. Update **Create** — replace each `PENDING` via `Edit`.
 5. Check that every section `docs/templates/bkit-plan.md` mandates is present and filled in. A missing or broken section → `CRITICAL`.
 6. Check the scenario sections and the open questions:
    - **If** the `Acceptance Scenario` or `Derived Test Matrix` section is missing or vague → `CRITICAL`.
@@ -72,10 +72,10 @@ tools:
    - **If** it is a kind the output's `CRITICAL` section lists → `CRITICAL`.
    - **Else** → `OPTIONAL`.
 10. Check that each capability the plan introduces has a `Reuse Inventory` row, per **Reuse Inventory** above. A missing row, an empty `Search performed`, a rejected `NEW` reason, or an untraced `[NEW]` / `EXTEND` row → `CRITICAL`.
-11. Check that each `Out of Scope` entry is `Exempt` per **Out of Scope** above. Required work parked out of scope is a `Blocking` deferral → `CRITICAL`.
+11. Check that each `Out of Scope` entry is `Exempt`, or `pulled in` naming what needs it, per **Out of Scope** above. Other required work parked out of scope is a `Blocking` deferral → `CRITICAL`.
 12. Check that no task scopes edits inside a `bkit:start` / `bkit:end` block. A task that does → `CRITICAL`, because `bkit upgrade` overwrites that block. The edit belongs below `bkit:end`.
 13. Sort findings into the three categories `CRITICAL`, `OPTIONAL` and `OUT OF SCOPE`.
-14. Mark each `CRITICAL` finding `(plan edit)` when an edit to the plan resolves it, or `(design change)` when only a change to the source design resolves it.
+14. Mark each `CRITICAL` finding `(plan edit)` when a plan edit resolves it, or `(design change)` when only a source design change resolves it.
 15. Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each top-level item under `## CRITICAL`.
 16. Set `Redesign` in **Create** with `Edit` = `true` when at least one `CRITICAL` finding is marked `(design change)`, and `false` otherwise.
 17. Set `Verdict` in **Create** with `Edit`:
diff --git a/.agents/plugins/bkit/agents/bkit-plan-update.md b/.agents/plugins/bkit/agents/bkit-plan-update.md
index c44c8e0d5..7489d9f5b 100644
--- a/.agents/plugins/bkit/agents/bkit-plan-update.md
+++ b/.agents/plugins/bkit/agents/bkit-plan-update.md
@@ -37,7 +37,7 @@ tools:
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Reuse Inventory:** Each capability the plan introduces has a `Reuse Inventory` row, written before `Architecture & Component Changes`, recording the searches run (in-repo text and symbol search, framework built-ins, current practice) and a decision. The default is `EXTEND`: a `[MODIFY]` of the named file plus a runbook task. `NEW` needs one reason: (a) the searches find no candidate, (b) extending breaks the candidate's contract or callers, both named, or (c) the candidate is a `Supersession Inventory` `DELETE`. A cleaner fresh start or a messy or close-but-different candidate is no reason, and a row with no search is unsearched, not `NEW`. Each `[NEW]` file carries its row's reason. Each row names the file it decides in `File`, and each task `CREATE` file needs a `NEW` row naming it.
 - **Ledger rows line:** The plan's `**Ledger rows:**` line lists the `key` of every `docs/decisions.jsonl` and `docs/deferrals.jsonl` row written for it, comma-separated, or `None`. No runbook task writes or checks a ledger row.
diff --git a/.bkit/core/docs/templates/bkit-plan.md b/.bkit/core/docs/templates/bkit-plan.md
index 223ad473b..31df4e58d 100644
--- a/.bkit/core/docs/templates/bkit-plan.md
+++ b/.bkit/core/docs/templates/bkit-plan.md
@@ -122,13 +122,14 @@ _e.g.,_ **WHEN** a user submits the form with a valid file **→ THEN** it is qu
 
 ## Out of Scope
 
-[Each excluded item, marked `Exempt`. **If** none → `None`. Initially set to `PENDING`.]
+[Each excluded item, marked `Exempt`, or `pulled in` when the plan needs it: the `Why` cell reads `pulled in` and names the `Success Criteria` row, `Derived Test Matrix` row or design item that needs it. **If** none → `None`. Initially set to `PENDING`.]
 
 <!-- prettier-ignore -->
-| Excluded item | Why `Exempt` | Where it belongs |
+| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
 | --- | --- | --- |
 | [the excluded feature or fix] | [why it only adds to the plan's goal] | [a design `Out of Scope` item, a follow-up issue or a future phase] |
 | [e.g., bulk status change] | [e.g., single changes meet the goal, and bulk changes add to it] | [e.g., follow-up #N] |
+| [an issue item the plan needs] | [`pulled in`: the `Success Criteria` row, `Derived Test Matrix` row or design item that needs it] | [the runbook task that does the work] |
 
 ## Suggested Scope Expansion
 
diff --git a/.bkit/core/engine/commands/workflow/ledgers.test.ts b/.bkit/core/engine/commands/workflow/ledgers.test.ts
index 96be7859f..001741822 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.test.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.test.ts
@@ -2293,6 +2293,22 @@ describe("bkit ledgers triage", () => {
     expect(lines(r)).toHaveLength(1);
   });
 
+  it("triage does not count a pulled in Out of Scope row as a declaration", async () => {
+    const r = triageRepo([deferral({ references: ["701", "Pulled-in guard work"] })]);
+    put(
+      r,
+      PLAN_FILE,
+      PLAN.replace(
+        "| Something else entirely | declared before work | `docs/elsewhere.md` |",
+        "| Pulled-in guard work | pulled in: Success Criteria row 1 | the runbook |",
+      ),
+    );
+    commitAll(r, "pulled in row");
+    const res = await triage(r);
+    expect(res.json.rows[0]).toMatchObject({ bucket: "Lazy" });
+    expect(held(res.json.rows[0])).toContain("own-declaration");
+  });
+
   it("triage marks an unjustified deferral lazy", async () => {
     const r = triageRepo([deferral()]);
     const res = await triage(r);
diff --git a/.bkit/core/engine/commands/workflow/ledgers.ts b/.bkit/core/engine/commands/workflow/ledgers.ts
index 776a9c501..e5f58b1f7 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.ts
@@ -2865,10 +2865,14 @@ const within = (a: string, b: string) => a === b || a.startsWith(`${b}/`) || b.s
 
 const NORMAL = (s: string) => s.toLowerCase().replace(/\s+/g, " ").trim();
 
-/** The items the plan's `Out of Scope` rows declare: their excluded item and every backticked token. */
+/**
+ * The items the plan's `Out of Scope` rows declare: their excluded item and every backticked
+ * token. A `pulled in` row (required runbook work) declares nothing.
+ */
 function declaredItems(rows: OutOfScopeRow[] | null): Set<string> {
   const out = new Set<string>();
   for (const row of rows ?? []) {
+    if (/\bpulled in\b/i.test(row.cells[1] ?? "")) continue;
     const item = row.cells[0] ?? "";
     if (item !== "") out.add(NORMAL(item));
     for (const cell of row.cells)
diff --git a/.bkit/core/engine/tools/instructions.test.ts b/.bkit/core/engine/tools/instructions.test.ts
index 7cc73122a..fcad306bd 100644
--- a/.bkit/core/engine/tools/instructions.test.ts
+++ b/.bkit/core/engine/tools/instructions.test.ts
@@ -406,6 +406,23 @@ describe("the plan-out-of-scope clause, needed items", () => {
   );
 });
 
+describe("the plan-out-of-scope clause, record of needed items", () => {
+  it(
+    "plan-out-of-scope never drops a needed issue Out of Scope item without a record",
+    CORPUS_CASE,
+    () => {
+      const text = clause("plan-out-of-scope").texts[0]!;
+      expect(text).toContain("`pulled in`");
+      const pulledIn = text.split(/(?<=\.)\s/).find((s) => s.includes("`pulled in`"));
+      expect(pulledIn).toBeDefined();
+      expect(pulledIn).toMatch(/word for word/);
+      expect(pulledIn).toMatch(/names? (the|what)/);
+      expect(text).toMatch(/`pulled in` row is not `Exempt`/);
+      expect(text).toMatch(/no `docs\/deferrals\.jsonl` row/);
+    },
+  );
+});
+
 describe("the prompts.md untrusted-input doctrine row", () => {
   // `.bkit/core/.bkit/prompts.md` ships to consumers, and its doctrine row is the
   // deliverable the universal-coverage decision names — the artifact IS prose, so
diff --git a/.bkit/core/prompts/bkit-plan-generate.md b/.bkit/core/prompts/bkit-plan-generate.md
index 6e2e041cb..2a87af67f 100644
--- a/.bkit/core/prompts/bkit-plan-generate.md
+++ b/.bkit/core/prompts/bkit-plan-generate.md
@@ -47,7 +47,7 @@ autoCompactWindow: 300000
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Pre-Flight:** Every Core item applies; a Conditional item applies when its trigger does. Record any missing required item in `Prerequisite Plans` or as an open question (default: stops at Gate 1 until you answer). Run the repo's `bkit:deps:outdated` script and check toolchain and stack CLI versions, flagging outdated ones that may block the build (a CLI and backend version mismatch often shows as an infra error). Confirm access to the files the plan needs, and record missing user information as an open question, per **Open questions** above. List the plans that must be fully built and verified first. New credentials → check the project's secret store and service-account roles; database reads or writes → confirm the schema against `docs/data-schema.md` when it is present; new logs, audit tables or traces → `docs/observability.md` when it is present; alerts or toasts → the notifications doc via `.agents/docs.md`.
 - **Reuse Inventory:** Each capability the plan introduces has a `Reuse Inventory` row, written before `Architecture & Component Changes`, recording the searches run (in-repo text and symbol search, framework built-ins, current practice) and a decision. The default is `EXTEND`: a `[MODIFY]` of the named file plus a runbook task. `NEW` needs one reason: (a) the searches find no candidate, (b) extending breaks the candidate's contract or callers, both named, or (c) the candidate is a `Supersession Inventory` `DELETE`. A cleaner fresh start or a messy or close-but-different candidate is no reason, and a row with no search is unsearched, not `NEW`. Each `[NEW]` file carries its row's reason. Each row names the file it decides in `File`, and each task `CREATE` file needs a `NEW` row naming it.
diff --git a/.bkit/core/prompts/bkit-plan-review-1.md b/.bkit/core/prompts/bkit-plan-review-1.md
index 3104afaec..4daa0cc58 100644
--- a/.bkit/core/prompts/bkit-plan-review-1.md
+++ b/.bkit/core/prompts/bkit-plan-review-1.md
@@ -36,7 +36,7 @@ autoCompactWindow: 300000
 - **Scenario detail:** `Process Sketch` restates the `Concrete Example` and `Edge Cases` as 3-7 `WHEN X → THEN Y` outcome lines, with no new examples. `Concrete Example` is one scenario: role, starting state, numbered steps, observable outcome. `Edge Cases` keep the design's Key Edge Cases, else the issue's rows, word for word, and add validation, error and boundary cases. `Derived Test Matrix` has the header `Test description | Type | Target file | Task`, in that order, with no extra columns, and one row per testable behaviour, each with a target file and a `Task` cell naming the one runbook task that lands its test; issue rows stay word for word, and each in-scope audit behaviour has a row.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Ledger rows line:** The plan's `**Ledger rows:**` line lists the `key` of every `docs/decisions.jsonl` and `docs/deferrals.jsonl` row written for it, comma-separated, or `None`. No runbook task writes or checks a ledger row.
 - **Runbook tasks:** The runbook is groups of task blocks in build order (schema, then API, then UI). A group is `<!-- bkit:group N start -->`, `### TASK GROUP N: {title}`, its task blocks and `<!-- bkit:group N end -->`. Pack tasks into the fewest groups within the per-group plan caps your Context names (`bkit.workflows.tasks`), never splitting off a 0-test docs or rebuild tail group when the prior group has room; bigger → split the group. A task is `<!-- bkit:task N start -->`, `- [ ] **TASK N:** {title}`, one sub-bullet per field and `<!-- bkit:task N end -->`, its number unique in the plan. Fields, uppercase: `**CREATE:**` / `**READ:**` / `**UPDATE:**` / `**DELETE:**` (`` `{symbol}` in `{file}`: {what} `` or `` `{file}`: {what} ``, one line per reference), `**DEPENDS ON:**` (task numbers, same or earlier group), `**DONE WHEN:**`, `**TEST FIRST:**`, `**TEST EXCEPTION:**`. `bkit tests plan-check` refuses task-like text outside blocks. `DONE WHEN` is short and checkable in the codebase (a file exists, a signature matches, a test passes, a behaviour shows). A task adding or changing logic names its own tests and fixes broken tests, never leaving tests to a later task. Behaviour tests come only from `Derived Test Matrix` rows, and a task crossing a boundary (DB, API, model, network, migration) pairs them with non-mock tests. An audit plan has one task per in-scope finding id, grouping findings only on one shared root cause while naming every id.
diff --git a/.bkit/core/prompts/bkit-plan-scope-check.md b/.bkit/core/prompts/bkit-plan-scope-check.md
index 22b4960db..8cce59819 100644
--- a/.bkit/core/prompts/bkit-plan-scope-check.md
+++ b/.bkit/core/prompts/bkit-plan-scope-check.md
@@ -37,7 +37,7 @@ autoCompactWindow: 300000
 - **Scenario detail:** `Process Sketch` restates the `Concrete Example` and `Edge Cases` as 3-7 `WHEN X → THEN Y` outcome lines, with no new examples. `Concrete Example` is one scenario: role, starting state, numbered steps, observable outcome. `Edge Cases` keep the design's Key Edge Cases, else the issue's rows, word for word, and add validation, error and boundary cases. `Derived Test Matrix` has the header `Test description | Type | Target file | Task`, in that order, with no extra columns, and one row per testable behaviour, each with a target file and a `Task` cell naming the one runbook task that lands its test; issue rows stay word for word, and each in-scope audit behaviour has a row.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Reuse Inventory:** Each capability the plan introduces has a `Reuse Inventory` row, written before `Architecture & Component Changes`, recording the searches run (in-repo text and symbol search, framework built-ins, current practice) and a decision. The default is `EXTEND`: a `[MODIFY]` of the named file plus a runbook task. `NEW` needs one reason: (a) the searches find no candidate, (b) extending breaks the candidate's contract or callers, both named, or (c) the candidate is a `Supersession Inventory` `DELETE`. A cleaner fresh start or a messy or close-but-different candidate is no reason, and a row with no search is unsearched, not `NEW`. Each `[NEW]` file carries its row's reason. Each row names the file it decides in `File`, and each task `CREATE` file needs a `NEW` row naming it.
 - **Ledger rows line:** The plan's `**Ledger rows:**` line lists the `key` of every `docs/decisions.jsonl` and `docs/deferrals.jsonl` row written for it, comma-separated, or `None`. No runbook task writes or checks a ledger row.
 - **Supersession Inventory:** Each existing artifact the new code replaces has a row. The default is `DELETE`, mirrored as `[DELETE]` in `Architecture & Component Changes` and a removal task. `RETAIN-WITH-REASON` needs (a) an external contract that cannot migrate at once (third-party callers, public API) or (b) a staged rollout with a kill date and a follow-up issue; a `@deprecated` export left in place is not a resolution.
@@ -63,7 +63,7 @@ autoCompactWindow: 300000
 1. Write the **Create** output stub, with `PENDING` in every placeholder.
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
-4. Update **Create** — replace each `PENDING` via `Edit` as content becomes available.
+4. Update **Create** — replace each `PENDING` via `Edit`.
 5. Check that every section `docs/templates/bkit-plan.md` mandates is present and filled in. A missing or broken section → `CRITICAL`.
 6. Check the scenario sections and the open questions:
    - **If** the `Acceptance Scenario` or `Derived Test Matrix` section is missing or vague → `CRITICAL`.
@@ -74,10 +74,10 @@ autoCompactWindow: 300000
    - **If** it is a kind the output's `CRITICAL` section lists → `CRITICAL`.
    - **Else** → `OPTIONAL`.
 10. Check that each capability the plan introduces has a `Reuse Inventory` row, per **Reuse Inventory** above. A missing row, an empty `Search performed`, a rejected `NEW` reason, or an untraced `[NEW]` / `EXTEND` row → `CRITICAL`.
-11. Check that each `Out of Scope` entry is `Exempt` per **Out of Scope** above. Required work parked out of scope is a `Blocking` deferral → `CRITICAL`.
+11. Check that each `Out of Scope` entry is `Exempt`, or `pulled in` naming what needs it, per **Out of Scope** above. Other required work parked out of scope is a `Blocking` deferral → `CRITICAL`.
 12. Check that no task scopes edits inside a `bkit:start` / `bkit:end` block. A task that does → `CRITICAL`, because `bkit upgrade` overwrites that block. The edit belongs below `bkit:end`.
 13. Sort findings into the three categories `CRITICAL`, `OPTIONAL` and `OUT OF SCOPE`.
-14. Mark each `CRITICAL` finding `(plan edit)` when an edit to the plan resolves it, or `(design change)` when only a change to the source design resolves it.
+14. Mark each `CRITICAL` finding `(plan edit)` when a plan edit resolves it, or `(design change)` when only a source design change resolves it.
 15. Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each top-level item under `## CRITICAL`.
 16. Set `Redesign` in **Create** with `Edit` = `true` when at least one `CRITICAL` finding is marked `(design change)`, and `false` otherwise.
 17. Set `Verdict` in **Create** with `Edit`:
diff --git a/.bkit/core/prompts/bkit-plan-update.md b/.bkit/core/prompts/bkit-plan-update.md
index 4e3502c0d..ce768ea65 100644
--- a/.bkit/core/prompts/bkit-plan-update.md
+++ b/.bkit/core/prompts/bkit-plan-update.md
@@ -39,7 +39,7 @@ autoCompactWindow: 300000
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Reuse Inventory:** Each capability the plan introduces has a `Reuse Inventory` row, written before `Architecture & Component Changes`, recording the searches run (in-repo text and symbol search, framework built-ins, current practice) and a decision. The default is `EXTEND`: a `[MODIFY]` of the named file plus a runbook task. `NEW` needs one reason: (a) the searches find no candidate, (b) extending breaks the candidate's contract or callers, both named, or (c) the candidate is a `Supersession Inventory` `DELETE`. A cleaner fresh start or a messy or close-but-different candidate is no reason, and a row with no search is unsearched, not `NEW`. Each `[NEW]` file carries its row's reason. Each row names the file it decides in `File`, and each task `CREATE` file needs a `NEW` row naming it.
 - **Ledger rows line:** The plan's `**Ledger rows:**` line lists the `key` of every `docs/decisions.jsonl` and `docs/deferrals.jsonl` row written for it, comma-separated, or `None`. No runbook task writes or checks a ledger row.
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index f87f67abc..26ddd0f1b 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -52,3 +52,4 @@
 {"schema":3,"ts":1796561025190,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate-holistic","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate-holistic"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate-holistic and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"c72b69473883f632e24f3a2fd3922364fd0e47aa"},"recurrenceCount":1}
 {"schema":3,"ts":1796598257246,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":6,"lastConfirmed":1796598257246}
 {"schema":3,"ts":1796601272616,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":15,"lastConfirmed":1796601272616}
+{"schema":3,"ts":1796611325200,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":7,"lastConfirmed":1796611325200}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index bbe3cb0ae..598598df9 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -3603,7 +3603,7 @@ The summary's `## Documentation Warnings` section lists this run's attributed do
 ### replace-pending
 
 - prompt: where-used
-- carriers: prompt `bkit-design-review-*`, `bkit-plan-review-*`, `bkit-audit-generate`, `bkit-build-plan-verify`, `bkit-debug-abort-handover`, `bkit-debug-failure-diagnose`, `bkit-design-generate`, `bkit-design-spike`, `bkit-plan-generate`, `bkit-plan-scope-check`, `bkit-ship-deferred-sweep`
+- carriers: prompt `bkit-design-review-*`, `bkit-plan-review-*`, `bkit-audit-generate`, `bkit-build-plan-verify`, `bkit-debug-abort-handover`, `bkit-debug-failure-diagnose`, `bkit-design-generate`, `bkit-design-spike`, `bkit-plan-generate`, `bkit-ship-deferred-sweep`
 
 ```text
 Update **Create** — replace each `PENDING` via `Edit` as content becomes available.
@@ -4137,10 +4137,14 @@ Write each open question, what each option does and the reason for the recommend
 - carriers: prompt `bkit-plan-generate`, `bkit-plan-review-1`, `bkit-plan-scope-check`, `bkit-plan-update`
 
 ```text
-**Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+**Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 ```
 
 ```retired
+**Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt` and has no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+**Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word: an `Exempt` row, except a `pulled in` row naming what needs it. A `pulled in` row is not `Exempt` and has no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+**Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word into the plan's `Out of Scope`. An item nothing needs is an `Exempt` row. An item that a `Success Criteria`, `Derived Test Matrix` row or design item needs stays runbook work and is still copied word for word as a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt` and has no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+**Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, beside yours, except an item a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, beside yours, except an item that a `Success Criteria`, `Derived Test Matrix` row or design item needs: that is runbook work. A row is `Exempt` ONLY when nothing needs it; it says why and where it belongs. Required parked work belongs in the runbook. Each `Exempt` row has a `docs/deferrals.jsonl` row, an audit `LOW` finding left out included.
 **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, beside yours, unless a `Success Criteria`, `Acceptance Scenario`, `Derived Test Matrix` row or design item needs it: that item is runbook work, not an `Exempt` row. A row is `Exempt` ONLY when no `Success Criteria`, `Acceptance Scenario`, `Derived Test Matrix` row or design item needs it; it says why and where it belongs. Required parked work is a `Blocking` deferral and belongs in the runbook. Each `Exempt` row has a `docs/deferrals.jsonl` row, an audit `LOW` finding left out included.
@@ -4378,7 +4382,7 @@ Sort findings: `CRITICAL` / OPTIONAL / OUT OF SCOPE.
 ### plan-review-mark-fix
 
 - prompt: where-used
-- carriers: prompt `bkit-plan-review-*`, `bkit-plan-scope-check`
+- carriers: prompt `bkit-plan-review-*`
 
 ```text
 Mark each `CRITICAL` finding `(plan edit)` when an edit to the plan resolves it, or `(design change)` when only a change to the source design resolves it.
@@ -12222,6 +12226,8 @@ Contradicting tests: a later task whose change makes an earlier task's planned t
 - source: `.bkit/core/prompts/bkit-plan-scope-check.md`
 
 ```text
+Update **Create** — replace each `PENDING` via `Edit`.
+Mark each `CRITICAL` finding `(plan edit)` when a plan edit resolves it, or `(design change)` when only a source design change resolves it.
 **Plan-check findings:** Report every supplied plan-check finding as a `CRITICAL` plan-edit finding, retaining its location and message.
 **Role:** Senior auditor verifying every plan task has scope, criteria, and verification.
 [plans] Check that every section `docs/templates/bkit-plan.md` mandates is present and filled in. A missing or broken section → `CRITICAL`.
@@ -12234,7 +12240,7 @@ Identify gaps, edge cases, untested assumptions and missing error handling. Give
 **If** it is a kind the output's `CRITICAL` section lists → `CRITICAL`.
 **Else** → `OPTIONAL`.
 [improve-over-duplicate] Check that each capability the plan introduces has a `Reuse Inventory` row, per **Reuse Inventory** above. A missing row, an empty `Search performed`, a rejected `NEW` reason, or an untraced `[NEW]` / `EXTEND` row → `CRITICAL`.
-[finish-over-deferrals] Check that each `Out of Scope` entry is `Exempt` per **Out of Scope** above. Required work parked out of scope is a `Blocking` deferral → `CRITICAL`.
+[finish-over-deferrals] Check that each `Out of Scope` entry is `Exempt`, or `pulled in` naming what needs it, per **Out of Scope** above. Other required work parked out of scope is a `Blocking` deferral → `CRITICAL`.
 Check that no task scopes edits inside a `bkit:start` / `bkit:end` block. A task that does → `CRITICAL`, because `bkit upgrade` overwrites that block. The edit belongs below `bkit:end`.
 `CONCERNS` = `CRITICAL` gaps for plan-update to apply, and no `FAIL` condition holds.
 `FAIL` = a `CRITICAL` finding names a `Blocking` out-of-scope deferral that no plan edit recovers.
@@ -15768,7 +15774,7 @@ C) [option] — [trade-off] (optional)
 Recommended: A) [option] — [why]
 Default if unanswered: [the plan assumes A | the plan stops at Gate 1 until you answer]
 **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.
-[Each excluded item, marked `Exempt`. **If** none → `None`. Initially set to `PENDING`.]
+[Each excluded item, marked `Exempt`, or `pulled in` when the plan needs it: the `Why` cell reads `pulled in` and names the `Success Criteria` row, `Derived Test Matrix` row or design item that needs it. **If** none → `None`. Initially set to `PENDING`.]
 [The candidates that overlap this plan's surfaces. **If** none → `None`. Initially set to `PENDING`.]
 **New API Route** — an auth guard (e.g., a `requireMember`-style check). **If** the route is auth-adjacent → a rate limit as well.
 **New DB Table/Column** — a deny-by-default row or tenant access policy (e.g., a row-level policy in the database), scoped to the tenant.
diff --git a/.bkit/version b/.bkit/version
index 9169f3420..1e9967416 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -34,10 +34,10 @@
     ".claude/agents/bkit-design-review-1.md": "4ee8f9fbba12d2a90e509a94bc53537817b88f9d2dc1c94e247f0c9c161eb8c8",
     ".claude/agents/bkit-design-review-2.md": "d694c7e4174485543e0be83d321c288a90dbba939e58a3d2d6d281963f139f7c",
     ".claude/agents/bkit-design-update.md": "3f88845cc5fe039d8d9d1e84fc90cdb65db09b1dc6e61fb88fb269e9c6be9f10",
-    ".claude/agents/bkit-plan-generate.md": "2a787e830557d3c1e32d2e95ef5fe405a287b8bf893b7f1893785d7ccc4b7fdc",
-    ".claude/agents/bkit-plan-review-1.md": "ba1ef3a9de778c64bf69912a2023ffd15ac1d9b1832bd35d153348d82dad20c3",
+    ".claude/agents/bkit-plan-generate.md": "27dc7f7415603ee9c73aae131cbc67ff42d16485518fc940b8ea8036dabb321c",
+    ".claude/agents/bkit-plan-review-1.md": "1aa870174d0a57514a396c78a182483aeb64005873f58757a803851bd4f17395",
     ".claude/agents/bkit-plan-review-2.md": "0119c95373e004c21c5dca2c88c79c0b7a6d4144fa6e9a88adbdd6d2b03c9b37",
-    ".claude/agents/bkit-plan-update.md": "98d1d9ca16fef344adfd2a0a021efe56492aebab45bc8665749c5a038c6ed176",
+    ".claude/agents/bkit-plan-update.md": "1cbf60fcd230297871ac2e74351d7936f78adb01c3e577a58cd716f5c688b48f",
     ".claude/agents/bkit-ship-conflict-resolve.md": "a199fa39cf39655d7b6d15afcc5824556c97f5ef18d4ea035426ee312ebc5ae2",
     ".claude/agents/bkit-ship-deferred-sweep.md": "6a487b5a8644e1a1a8029a0f2db9bf117ae43db908a2462d20d6f9391b7f9d42",
     ".claude/agents/bkit-ship-update-docs.md": "c1220a8b81542e7d3b00d0686aeb6e78cd7fb297255ea3a243b3c3a38e1cb5bf",
@@ -66,10 +66,10 @@
     ".cursor/agents/bkit-design-review-1.md": "f59dd37dc00adbcecadd1c16623f4e51420a117c3426b0e1d8501b6d98df54d1",
     ".cursor/agents/bkit-design-review-2.md": "168d731ed44efb8a554162a096b2aad8bc026544044544895682ffde88661738",
     ".cursor/agents/bkit-design-update.md": "4559d845b5bf7205c1d475fb23aaa0b8ec357ad6d30056d617d3f9951b164ea4",
-    ".cursor/agents/bkit-plan-generate.md": "f4d8450803e963b3890164ee8b01ddd26d754651e07fcefb0d3600cc044617ff",
-    ".cursor/agents/bkit-plan-review-1.md": "629caafb04df0bdcbb0b6b213db40d74bd7bb6df1e87b2026019cc168f78c917",
+    ".cursor/agents/bkit-plan-generate.md": "8c4e6b9a11de31ab9d2c57dbcade71bdfa234871cef93fba4cdb8d50d2eabbbf",
+    ".cursor/agents/bkit-plan-review-1.md": "e49dfcefc5053f82371918cedc61955f5a2b2fbf4c43c2f35e0dddb677c667e2",
     ".cursor/agents/bkit-plan-review-2.md": "6c0861a6ecc9f80aeb1fff2a8afd9e458f5e2bb17f294ebe7829da57af7e6a03",
-    ".cursor/agents/bkit-plan-update.md": "42428fb7e742edd999aedf1ba17d53d83fa8b3a78167063a4eb7e99ee091e8cf",
+    ".cursor/agents/bkit-plan-update.md": "f1b71506a096af3297c6b1484ecf84a2deabd7523d70a277dad8d24dc6f0c114",
     ".cursor/agents/bkit-ship-conflict-resolve.md": "730bf918f4eeadf2ba6bac32f45a074c783a9c12b185837b5b4f94f8b73d6fad",
     ".cursor/agents/bkit-ship-deferred-sweep.md": "fd7e9b0d40bcc1a3ef60df260207c52c2948d1c4e21b6cb727f7a944194953e5",
     ".cursor/agents/bkit-ship-update-docs.md": "1e5ed5378485756498bae3f0f4eca470e1cc942cf3ade3039c14c136ef4072c5",
@@ -92,10 +92,10 @@
     ".opencode/agents/bkit-design-review-1.md": "c87e4bad2d59254368421f557b189041d8d8475841890fdedc088babc1655b40",
     ".opencode/agents/bkit-design-review-2.md": "7add7d5ece1743dcb63f86acfcb4fca07c40172d9f503897022d08a3c4ebe891",
     ".opencode/agents/bkit-design-update.md": "06d31aeaecb869e479d8cd9a87cc24cb7764f6bc755c3b840f79df4adf9100f7",
-    ".opencode/agents/bkit-plan-generate.md": "93be546c6ca3bde15f55895645697c53920c0c49500dabc8df3a5266fc32ad92",
-    ".opencode/agents/bkit-plan-review-1.md": "a2bd9af68cd732e007abcb2bc106ead48836ad3062e1a9096fddf895b5b617b3",
+    ".opencode/agents/bkit-plan-generate.md": "3818cee713d5bf08d2d22a4da0d68c440670ffddc3dd89b4f4b524353aba1220",
+    ".opencode/agents/bkit-plan-review-1.md": "b8cf24fd6def2747c599fd63e9ed5b93cb31cf527788df6cd70a030ea2688783",
     ".opencode/agents/bkit-plan-review-2.md": "5b2e59bbd246ef42a0d16c70843829ff2e831713deba2e735b4149fa274c4299",
-    ".opencode/agents/bkit-plan-update.md": "2edd720ad8c4bceebf26d913dca869fdfece071e7042441a1d3fa446fa73ad95",
+    ".opencode/agents/bkit-plan-update.md": "4f1940f8406bc093e4788866cfcc81c55a56b03ccb1d7e21e7bb0bf1e6c2d49d",
     ".opencode/agents/bkit-ship-conflict-resolve.md": "51aa9048c4ef4f1bff43aeebe78a6f1a833d1262a548188355425b7c43c2d2a9",
     ".opencode/agents/bkit-ship-deferred-sweep.md": "cf73b1b8c401649f5e845e734d89ceb8be9203cd2f562867f3b5c22cee9eb1be",
     ".opencode/agents/bkit-ship-update-docs.md": "af02b7c52fa23e46c0223db65b200ed1fad32d52110d06372744027dd32dd3d8",
@@ -133,10 +133,10 @@
     ".codex/agents/bkit-design-review-2.toml": "e8a495f75c19c7f4ba65981eb6abc3297106039b4faa81764255f8d21f120527",
     ".codex/agents/bkit-design-spike.toml": "af4c46926db20f5ae9ba9e97925ecc6fb6d290bc3aba646d774522e75e6c0ae3",
     ".codex/agents/bkit-design-update.toml": "a0d7bdc99c3f1893fdf916e1e9e0d01a298a3f5165b9a3a560df844527326249",
-    ".codex/agents/bkit-plan-generate.toml": "e7d71fa949cbd85c704481b871b004e6a200695275e0a564bf50064bcd7dfca4",
-    ".codex/agents/bkit-plan-review-1.toml": "0bd917a5aeca704a2432e60570392c6a63a09fb5f048aacade296f16191a9b59",
+    ".codex/agents/bkit-plan-generate.toml": "2d7f44f1cac528b4ca13ca7b5f98a1093a42665f6de215c134cddd64b39b030c",
+    ".codex/agents/bkit-plan-review-1.toml": "350cc967c5f06626569e94e3c00b5ff9ea71ae27800bebd6f652ad076f869863",
     ".codex/agents/bkit-plan-review-2.toml": "9afc2ac1d7e1300b8058ff109b5e347d9cc2097d0540cfa9dbb7a6e227b7909c",
-    ".codex/agents/bkit-plan-update.toml": "98ef74280882972b7adfdf16c629c8ff0694491d108214c54dfcc4c7996f18e5",
+    ".codex/agents/bkit-plan-update.toml": "3d223e27f44f9017eed43c4bfc2befe23f7562280b4f11b9e3e37aab4a54ff9f",
     ".codex/agents/bkit-ship-conflict-resolve.toml": "3a584ddc2b6876995cd95b9e7441ca6cd0aa95b87227f42f4151e70b7eac1956",
     ".codex/agents/bkit-ship-deferred-sweep.toml": "9b7e03c51e0222271d082d96f18f3747cafbf8bd0a27074b15f9e952cb28d554",
     ".codex/agents/bkit-ship-update-docs.toml": "e3b516e4d74801dd4968d0a8286f0409111c4605ddd4ea6485ed384df2411db3",
@@ -161,7 +161,7 @@
     ".cursor/agents/bkit-utility-update-knowledge.md": "128d47a057a5bb01ea6003c567b97ce18fd0602380f99b9ffdb100d08276e8a2",
     ".opencode/agents/bkit-audit-generate.md": "84c270c0fc01126ce78ae2822ea28294de54bfe46b842529d9f2a464e94a3385",
     ".codex/agents/bkit-audit-generate.toml": "e10dcab2b506309da25356bd8170fb34c3d4565e4e07aacbe33c54fc4c055425",
-    "docs/templates/bkit-plan.md": "6f9ec4ef8366f6e49f6c33b5d8bade339b4669c70861ad96652fe9257d829a69",
+    "docs/templates/bkit-plan.md": "f511e369066fab7dd998abb2f6d893fef8695ee48319246ebe4ad9a16148c098",
     ".claude/agents/bkit-audit-generate.md": "40839b122d46c912eb1a9276c45ed47db4b05433c0c60396833a0766d5969160",
     ".cursor/agents/bkit-audit-generate.md": "94b21324f1e1f7e077f83101440b65fed15aa312ecd3a93fbf3ba05d14c8e0cf",
     "docs/templates/bkit-audit-accessibility.md": "5187888aeab3607476cf6b653371735e0c9eb61f6bcfbf1328a820c06162c2bd",
@@ -239,10 +239,10 @@
     ".cursor/agents/bkit-utility-update-tracker.md": "4e601d0686e591a0db1529b02867d2be1d80203fdffee67f37b4ca0df8ae4708",
     ".opencode/agents/bkit-utility-update-tracker.md": "6efcabff9ebd9ac9faffa60ac610049d82ed10ac85bffb06a1a1b4a5f58f9e9d",
     ".codex/agents/bkit-utility-update-tracker.toml": "3bfc93749f215572d2f17d1dc84b5804f35a584100b57cf31a44b53098d4274a",
-    ".claude/agents/bkit-plan-scope-check.md": "2a5f0870ca10d4af3b9c6e6a44d924bed7652866991a65c2dabbf6ef5040ee46",
-    ".cursor/agents/bkit-plan-scope-check.md": "8127ee8d0c51830a8473c7873dea62b0ee05747f127da1d19814359c1feba6cb",
-    ".opencode/agents/bkit-plan-scope-check.md": "4054780b70ab2918fe79aa87aa4c76b8f030bdd07beaf967c6c049a77d115d23",
-    ".codex/agents/bkit-plan-scope-check.toml": "841608e380c06fa3a6acbf403c8c5abb6a41b5e836528df42014dfff3ea05c1f",
+    ".claude/agents/bkit-plan-scope-check.md": "9ec20c30e35243fc361549c2b19c3aad40a39c5e204c797b02244659d8f5f290",
+    ".cursor/agents/bkit-plan-scope-check.md": "3b45fdd486923e8e99c5f9f36423f1983cedaccabd97fc0fc2dc61b866cf67e2",
+    ".opencode/agents/bkit-plan-scope-check.md": "b6ab4d0dc2b94182d785cc3a82f619aa13ebc34614fab2cd09498ad838760b60",
+    ".codex/agents/bkit-plan-scope-check.toml": "be898e77dd86e1771a107b8ae417c5563b47b9229c1635b0fdc38f2fb0489e7a",
     ".claude/agents/bkit-build-plan-convert.md": "f0e874ce7a7049fa2efadaec80a6dbbf92aa84e24692b5bab11e226828ca1267",
     ".cursor/agents/bkit-build-plan-convert.md": "41710d9419a5529567f3e192f5a44c806042a7c14928914508ab17d898c6295f",
     ".opencode/agents/bkit-build-plan-convert.md": "3dc3e57d0bc130435f969a48b0708e6d76e6008e3ff7d2f9cc66b9f0fa4f9751",
diff --git a/.claude/agents/bkit-plan-generate.md b/.claude/agents/bkit-plan-generate.md
index 766c65f5b..be23dae58 100644
--- a/.claude/agents/bkit-plan-generate.md
+++ b/.claude/agents/bkit-plan-generate.md
@@ -48,7 +48,7 @@ autoCompactWindow: 300000
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Pre-Flight:** Every Core item applies; a Conditional item applies when its trigger does. Record any missing required item in `Prerequisite Plans` or as an open question (default: stops at Gate 1 until you answer). Run the repo's `bkit:deps:outdated` script and check toolchain and stack CLI versions, flagging outdated ones that may block the build (a CLI and backend version mismatch often shows as an infra error). Confirm access to the files the plan needs, and record missing user information as an open question, per **Open questions** above. List the plans that must be fully built and verified first. New credentials → check the project's secret store and service-account roles; database reads or writes → confirm the schema against `docs/data-schema.md` when it is present; new logs, audit tables or traces → `docs/observability.md` when it is present; alerts or toasts → the notifications doc via `.agents/docs.md`.
 - **Reuse Inventory:** Each capability the plan introduces has a `Reuse Inventory` row, written before `Architecture & Component Changes`, recording the searches run (in-repo text and symbol search, framework built-ins, current practice) and a decision. The default is `EXTEND`: a `[MODIFY]` of the named file plus a runbook task. `NEW` needs one reason: (a) the searches find no candidate, (b) extending breaks the candidate's contract or callers, both named, or (c) the candidate is a `Supersession Inventory` `DELETE`. A cleaner fresh start or a messy or close-but-different candidate is no reason, and a row with no search is unsearched, not `NEW`. Each `[NEW]` file carries its row's reason. Each row names the file it decides in `File`, and each task `CREATE` file needs a `NEW` row naming it.
diff --git a/.claude/agents/bkit-plan-review-1.md b/.claude/agents/bkit-plan-review-1.md
index 307993751..629dfe968 100644
--- a/.claude/agents/bkit-plan-review-1.md
+++ b/.claude/agents/bkit-plan-review-1.md
@@ -37,7 +37,7 @@ autoCompactWindow: 300000
 - **Scenario detail:** `Process Sketch` restates the `Concrete Example` and `Edge Cases` as 3-7 `WHEN X → THEN Y` outcome lines, with no new examples. `Concrete Example` is one scenario: role, starting state, numbered steps, observable outcome. `Edge Cases` keep the design's Key Edge Cases, else the issue's rows, word for word, and add validation, error and boundary cases. `Derived Test Matrix` has the header `Test description | Type | Target file | Task`, in that order, with no extra columns, and one row per testable behaviour, each with a target file and a `Task` cell naming the one runbook task that lands its test; issue rows stay word for word, and each in-scope audit behaviour has a row.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Ledger rows line:** The plan's `**Ledger rows:**` line lists the `key` of every `docs/decisions.jsonl` and `docs/deferrals.jsonl` row written for it, comma-separated, or `None`. No runbook task writes or checks a ledger row.
 - **Runbook tasks:** The runbook is groups of task blocks in build order (schema, then API, then UI). A group is `<!-- bkit:group N start -->`, `### TASK GROUP N: {title}`, its task blocks and `<!-- bkit:group N end -->`. Pack tasks into the fewest groups within the per-group plan caps your Context names (`bkit.workflows.tasks`), never splitting off a 0-test docs or rebuild tail group when the prior group has room; bigger → split the group. A task is `<!-- bkit:task N start -->`, `- [ ] **TASK N:** {title}`, one sub-bullet per field and `<!-- bkit:task N end -->`, its number unique in the plan. Fields, uppercase: `**CREATE:**` / `**READ:**` / `**UPDATE:**` / `**DELETE:**` (`` `{symbol}` in `{file}`: {what} `` or `` `{file}`: {what} ``, one line per reference), `**DEPENDS ON:**` (task numbers, same or earlier group), `**DONE WHEN:**`, `**TEST FIRST:**`, `**TEST EXCEPTION:**`. `bkit tests plan-check` refuses task-like text outside blocks. `DONE WHEN` is short and checkable in the codebase (a file exists, a signature matches, a test passes, a behaviour shows). A task adding or changing logic names its own tests and fixes broken tests, never leaving tests to a later task. Behaviour tests come only from `Derived Test Matrix` rows, and a task crossing a boundary (DB, API, model, network, migration) pairs them with non-mock tests. An audit plan has one task per in-scope finding id, grouping findings only on one shared root cause while naming every id.
diff --git a/.claude/agents/bkit-plan-scope-check.md b/.claude/agents/bkit-plan-scope-check.md
index 95f590d72..3049b7cd2 100644
--- a/.claude/agents/bkit-plan-scope-check.md
+++ b/.claude/agents/bkit-plan-scope-check.md
@@ -38,7 +38,7 @@ autoCompactWindow: 300000
 - **Scenario detail:** `Process Sketch` restates the `Concrete Example` and `Edge Cases` as 3-7 `WHEN X → THEN Y` outcome lines, with no new examples. `Concrete Example` is one scenario: role, starting state, numbered steps, observable outcome. `Edge Cases` keep the design's Key Edge Cases, else the issue's rows, word for word, and add validation, error and boundary cases. `Derived Test Matrix` has the header `Test description | Type | Target file | Task`, in that order, with no extra columns, and one row per testable behaviour, each with a target file and a `Task` cell naming the one runbook task that lands its test; issue rows stay word for word, and each in-scope audit behaviour has a row.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Reuse Inventory:** Each capability the plan introduces has a `Reuse Inventory` row, written before `Architecture & Component Changes`, recording the searches run (in-repo text and symbol search, framework built-ins, current practice) and a decision. The default is `EXTEND`: a `[MODIFY]` of the named file plus a runbook task. `NEW` needs one reason: (a) the searches find no candidate, (b) extending breaks the candidate's contract or callers, both named, or (c) the candidate is a `Supersession Inventory` `DELETE`. A cleaner fresh start or a messy or close-but-different candidate is no reason, and a row with no search is unsearched, not `NEW`. Each `[NEW]` file carries its row's reason. Each row names the file it decides in `File`, and each task `CREATE` file needs a `NEW` row naming it.
 - **Ledger rows line:** The plan's `**Ledger rows:**` line lists the `key` of every `docs/decisions.jsonl` and `docs/deferrals.jsonl` row written for it, comma-separated, or `None`. No runbook task writes or checks a ledger row.
 - **Supersession Inventory:** Each existing artifact the new code replaces has a row. The default is `DELETE`, mirrored as `[DELETE]` in `Architecture & Component Changes` and a removal task. `RETAIN-WITH-REASON` needs (a) an external contract that cannot migrate at once (third-party callers, public API) or (b) a staged rollout with a kill date and a follow-up issue; a `@deprecated` export left in place is not a resolution.
@@ -64,7 +64,7 @@ autoCompactWindow: 300000
 1. Write the **Create** output stub, with `PENDING` in every placeholder.
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
-4. Update **Create** — replace each `PENDING` via `Edit` as content becomes available.
+4. Update **Create** — replace each `PENDING` via `Edit`.
 5. Check that every section `docs/templates/bkit-plan.md` mandates is present and filled in. A missing or broken section → `CRITICAL`.
 6. Check the scenario sections and the open questions:
    - **If** the `Acceptance Scenario` or `Derived Test Matrix` section is missing or vague → `CRITICAL`.
@@ -75,10 +75,10 @@ autoCompactWindow: 300000
    - **If** it is a kind the output's `CRITICAL` section lists → `CRITICAL`.
    - **Else** → `OPTIONAL`.
 10. Check that each capability the plan introduces has a `Reuse Inventory` row, per **Reuse Inventory** above. A missing row, an empty `Search performed`, a rejected `NEW` reason, or an untraced `[NEW]` / `EXTEND` row → `CRITICAL`.
-11. Check that each `Out of Scope` entry is `Exempt` per **Out of Scope** above. Required work parked out of scope is a `Blocking` deferral → `CRITICAL`.
+11. Check that each `Out of Scope` entry is `Exempt`, or `pulled in` naming what needs it, per **Out of Scope** above. Other required work parked out of scope is a `Blocking` deferral → `CRITICAL`.
 12. Check that no task scopes edits inside a `bkit:start` / `bkit:end` block. A task that does → `CRITICAL`, because `bkit upgrade` overwrites that block. The edit belongs below `bkit:end`.
 13. Sort findings into the three categories `CRITICAL`, `OPTIONAL` and `OUT OF SCOPE`.
-14. Mark each `CRITICAL` finding `(plan edit)` when an edit to the plan resolves it, or `(design change)` when only a change to the source design resolves it.
+14. Mark each `CRITICAL` finding `(plan edit)` when a plan edit resolves it, or `(design change)` when only a source design change resolves it.
 15. Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each top-level item under `## CRITICAL`.
 16. Set `Redesign` in **Create** with `Edit` = `true` when at least one `CRITICAL` finding is marked `(design change)`, and `false` otherwise.
 17. Set `Verdict` in **Create** with `Edit`:
diff --git a/.claude/agents/bkit-plan-update.md b/.claude/agents/bkit-plan-update.md
index ca2c94a72..dba314062 100644
--- a/.claude/agents/bkit-plan-update.md
+++ b/.claude/agents/bkit-plan-update.md
@@ -40,7 +40,7 @@ autoCompactWindow: 300000
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Reuse Inventory:** Each capability the plan introduces has a `Reuse Inventory` row, written before `Architecture & Component Changes`, recording the searches run (in-repo text and symbol search, framework built-ins, current practice) and a decision. The default is `EXTEND`: a `[MODIFY]` of the named file plus a runbook task. `NEW` needs one reason: (a) the searches find no candidate, (b) extending breaks the candidate's contract or callers, both named, or (c) the candidate is a `Supersession Inventory` `DELETE`. A cleaner fresh start or a messy or close-but-different candidate is no reason, and a row with no search is unsearched, not `NEW`. Each `[NEW]` file carries its row's reason. Each row names the file it decides in `File`, and each task `CREATE` file needs a `NEW` row naming it.
 - **Ledger rows line:** The plan's `**Ledger rows:**` line lists the `key` of every `docs/decisions.jsonl` and `docs/deferrals.jsonl` row written for it, comma-separated, or `None`. No runbook task writes or checks a ledger row.
diff --git a/.codex/agents/bkit-plan-generate.toml b/.codex/agents/bkit-plan-generate.toml
index 1a5486a5c..03f848d4e 100644
--- a/.codex/agents/bkit-plan-generate.toml
+++ b/.codex/agents/bkit-plan-generate.toml
@@ -35,7 +35,7 @@ developer_instructions = """
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Pre-Flight:** Every Core item applies; a Conditional item applies when its trigger does. Record any missing required item in `Prerequisite Plans` or as an open question (default: stops at Gate 1 until you answer). Run the repo's `bkit:deps:outdated` script and check toolchain and stack CLI versions, flagging outdated ones that may block the build (a CLI and backend version mismatch often shows as an infra error). Confirm access to the files the plan needs, and record missing user information as an open question, per **Open questions** above. List the plans that must be fully built and verified first. New credentials → check the project's secret store and service-account roles; database reads or writes → confirm the schema against `docs/data-schema.md` when it is present; new logs, audit tables or traces → `docs/observability.md` when it is present; alerts or toasts → the notifications doc via `.agents/docs.md`.
 - **Reuse Inventory:** Each capability the plan introduces has a `Reuse Inventory` row, written before `Architecture & Component Changes`, recording the searches run (in-repo text and symbol search, framework built-ins, current practice) and a decision. The default is `EXTEND`: a `[MODIFY]` of the named file plus a runbook task. `NEW` needs one reason: (a) the searches find no candidate, (b) extending breaks the candidate's contract or callers, both named, or (c) the candidate is a `Supersession Inventory` `DELETE`. A cleaner fresh start or a messy or close-but-different candidate is no reason, and a row with no search is unsearched, not `NEW`. Each `[NEW]` file carries its row's reason. Each row names the file it decides in `File`, and each task `CREATE` file needs a `NEW` row naming it.
diff --git a/.codex/agents/bkit-plan-review-1.toml b/.codex/agents/bkit-plan-review-1.toml
index c6d8a917f..579164d9b 100644
--- a/.codex/agents/bkit-plan-review-1.toml
+++ b/.codex/agents/bkit-plan-review-1.toml
@@ -25,7 +25,7 @@ developer_instructions = """
 - **Scenario detail:** `Process Sketch` restates the `Concrete Example` and `Edge Cases` as 3-7 `WHEN X → THEN Y` outcome lines, with no new examples. `Concrete Example` is one scenario: role, starting state, numbered steps, observable outcome. `Edge Cases` keep the design's Key Edge Cases, else the issue's rows, word for word, and add validation, error and boundary cases. `Derived Test Matrix` has the header `Test description | Type | Target file | Task`, in that order, with no extra columns, and one row per testable behaviour, each with a target file and a `Task` cell naming the one runbook task that lands its test; issue rows stay word for word, and each in-scope audit behaviour has a row.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Ledger rows line:** The plan's `**Ledger rows:**` line lists the `key` of every `docs/decisions.jsonl` and `docs/deferrals.jsonl` row written for it, comma-separated, or `None`. No runbook task writes or checks a ledger row.
 - **Runbook tasks:** The runbook is groups of task blocks in build order (schema, then API, then UI). A group is `<!-- bkit:group N start -->`, `### TASK GROUP N: {title}`, its task blocks and `<!-- bkit:group N end -->`. Pack tasks into the fewest groups within the per-group plan caps your Context names (`bkit.workflows.tasks`), never splitting off a 0-test docs or rebuild tail group when the prior group has room; bigger → split the group. A task is `<!-- bkit:task N start -->`, `- [ ] **TASK N:** {title}`, one sub-bullet per field and `<!-- bkit:task N end -->`, its number unique in the plan. Fields, uppercase: `**CREATE:**` / `**READ:**` / `**UPDATE:**` / `**DELETE:**` (`` `{symbol}` in `{file}`: {what} `` or `` `{file}`: {what} ``, one line per reference), `**DEPENDS ON:**` (task numbers, same or earlier group), `**DONE WHEN:**`, `**TEST FIRST:**`, `**TEST EXCEPTION:**`. `bkit tests plan-check` refuses task-like text outside blocks. `DONE WHEN` is short and checkable in the codebase (a file exists, a signature matches, a test passes, a behaviour shows). A task adding or changing logic names its own tests and fixes broken tests, never leaving tests to a later task. Behaviour tests come only from `Derived Test Matrix` rows, and a task crossing a boundary (DB, API, model, network, migration) pairs them with non-mock tests. An audit plan has one task per in-scope finding id, grouping findings only on one shared root cause while naming every id.
diff --git a/.codex/agents/bkit-plan-scope-check.toml b/.codex/agents/bkit-plan-scope-check.toml
index 98a7e5876..45dd666e8 100644
--- a/.codex/agents/bkit-plan-scope-check.toml
+++ b/.codex/agents/bkit-plan-scope-check.toml
@@ -26,7 +26,7 @@ developer_instructions = """
 - **Scenario detail:** `Process Sketch` restates the `Concrete Example` and `Edge Cases` as 3-7 `WHEN X → THEN Y` outcome lines, with no new examples. `Concrete Example` is one scenario: role, starting state, numbered steps, observable outcome. `Edge Cases` keep the design's Key Edge Cases, else the issue's rows, word for word, and add validation, error and boundary cases. `Derived Test Matrix` has the header `Test description | Type | Target file | Task`, in that order, with no extra columns, and one row per testable behaviour, each with a target file and a `Task` cell naming the one runbook task that lands its test; issue rows stay word for word, and each in-scope audit behaviour has a row.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Reuse Inventory:** Each capability the plan introduces has a `Reuse Inventory` row, written before `Architecture & Component Changes`, recording the searches run (in-repo text and symbol search, framework built-ins, current practice) and a decision. The default is `EXTEND`: a `[MODIFY]` of the named file plus a runbook task. `NEW` needs one reason: (a) the searches find no candidate, (b) extending breaks the candidate's contract or callers, both named, or (c) the candidate is a `Supersession Inventory` `DELETE`. A cleaner fresh start or a messy or close-but-different candidate is no reason, and a row with no search is unsearched, not `NEW`. Each `[NEW]` file carries its row's reason. Each row names the file it decides in `File`, and each task `CREATE` file needs a `NEW` row naming it.
 - **Ledger rows line:** The plan's `**Ledger rows:**` line lists the `key` of every `docs/decisions.jsonl` and `docs/deferrals.jsonl` row written for it, comma-separated, or `None`. No runbook task writes or checks a ledger row.
 - **Supersession Inventory:** Each existing artifact the new code replaces has a row. The default is `DELETE`, mirrored as `[DELETE]` in `Architecture & Component Changes` and a removal task. `RETAIN-WITH-REASON` needs (a) an external contract that cannot migrate at once (third-party callers, public API) or (b) a staged rollout with a kill date and a follow-up issue; a `@deprecated` export left in place is not a resolution.
@@ -52,7 +52,7 @@ developer_instructions = """
 1. Write the **Create** output stub, with `PENDING` in every placeholder.
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
-4. Update **Create** — replace each `PENDING` via `Edit` as content becomes available.
+4. Update **Create** — replace each `PENDING` via `Edit`.
 5. Check that every section `docs/templates/bkit-plan.md` mandates is present and filled in. A missing or broken section → `CRITICAL`.
 6. Check the scenario sections and the open questions:
    - **If** the `Acceptance Scenario` or `Derived Test Matrix` section is missing or vague → `CRITICAL`.
@@ -63,10 +63,10 @@ developer_instructions = """
    - **If** it is a kind the output's `CRITICAL` section lists → `CRITICAL`.
    - **Else** → `OPTIONAL`.
 10. Check that each capability the plan introduces has a `Reuse Inventory` row, per **Reuse Inventory** above. A missing row, an empty `Search performed`, a rejected `NEW` reason, or an untraced `[NEW]` / `EXTEND` row → `CRITICAL`.
-11. Check that each `Out of Scope` entry is `Exempt` per **Out of Scope** above. Required work parked out of scope is a `Blocking` deferral → `CRITICAL`.
+11. Check that each `Out of Scope` entry is `Exempt`, or `pulled in` naming what needs it, per **Out of Scope** above. Other required work parked out of scope is a `Blocking` deferral → `CRITICAL`.
 12. Check that no task scopes edits inside a `bkit:start` / `bkit:end` block. A task that does → `CRITICAL`, because `bkit upgrade` overwrites that block. The edit belongs below `bkit:end`.
 13. Sort findings into the three categories `CRITICAL`, `OPTIONAL` and `OUT OF SCOPE`.
-14. Mark each `CRITICAL` finding `(plan edit)` when an edit to the plan resolves it, or `(design change)` when only a change to the source design resolves it.
+14. Mark each `CRITICAL` finding `(plan edit)` when a plan edit resolves it, or `(design change)` when only a source design change resolves it.
 15. Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each top-level item under `## CRITICAL`.
 16. Set `Redesign` in **Create** with `Edit` = `true` when at least one `CRITICAL` finding is marked `(design change)`, and `false` otherwise.
 17. Set `Verdict` in **Create** with `Edit`:
diff --git a/.codex/agents/bkit-plan-update.toml b/.codex/agents/bkit-plan-update.toml
index df52fb26c..c71193575 100644
--- a/.codex/agents/bkit-plan-update.toml
+++ b/.codex/agents/bkit-plan-update.toml
@@ -28,7 +28,7 @@ developer_instructions = """
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Reuse Inventory:** Each capability the plan introduces has a `Reuse Inventory` row, written before `Architecture & Component Changes`, recording the searches run (in-repo text and symbol search, framework built-ins, current practice) and a decision. The default is `EXTEND`: a `[MODIFY]` of the named file plus a runbook task. `NEW` needs one reason: (a) the searches find no candidate, (b) extending breaks the candidate's contract or callers, both named, or (c) the candidate is a `Supersession Inventory` `DELETE`. A cleaner fresh start or a messy or close-but-different candidate is no reason, and a row with no search is unsearched, not `NEW`. Each `[NEW]` file carries its row's reason. Each row names the file it decides in `File`, and each task `CREATE` file needs a `NEW` row naming it.
 - **Ledger rows line:** The plan's `**Ledger rows:**` line lists the `key` of every `docs/decisions.jsonl` and `docs/deferrals.jsonl` row written for it, comma-separated, or `None`. No runbook task writes or checks a ledger row.
diff --git a/.cursor/agents/bkit-plan-generate.md b/.cursor/agents/bkit-plan-generate.md
index 299e8c6d8..18033893d 100644
--- a/.cursor/agents/bkit-plan-generate.md
+++ b/.cursor/agents/bkit-plan-generate.md
@@ -45,7 +45,7 @@ tools:
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Pre-Flight:** Every Core item applies; a Conditional item applies when its trigger does. Record any missing required item in `Prerequisite Plans` or as an open question (default: stops at Gate 1 until you answer). Run the repo's `bkit:deps:outdated` script and check toolchain and stack CLI versions, flagging outdated ones that may block the build (a CLI and backend version mismatch often shows as an infra error). Confirm access to the files the plan needs, and record missing user information as an open question, per **Open questions** above. List the plans that must be fully built and verified first. New credentials → check the project's secret store and service-account roles; database reads or writes → confirm the schema against `docs/data-schema.md` when it is present; new logs, audit tables or traces → `docs/observability.md` when it is present; alerts or toasts → the notifications doc via `.agents/docs.md`.
 - **Reuse Inventory:** Each capability the plan introduces has a `Reuse Inventory` row, written before `Architecture & Component Changes`, recording the searches run (in-repo text and symbol search, framework built-ins, current practice) and a decision. The default is `EXTEND`: a `[MODIFY]` of the named file plus a runbook task. `NEW` needs one reason: (a) the searches find no candidate, (b) extending breaks the candidate's contract or callers, both named, or (c) the candidate is a `Supersession Inventory` `DELETE`. A cleaner fresh start or a messy or close-but-different candidate is no reason, and a row with no search is unsearched, not `NEW`. Each `[NEW]` file carries its row's reason. Each row names the file it decides in `File`, and each task `CREATE` file needs a `NEW` row naming it.
diff --git a/.cursor/agents/bkit-plan-review-1.md b/.cursor/agents/bkit-plan-review-1.md
index de2a2318d..d755e9ea5 100644
--- a/.cursor/agents/bkit-plan-review-1.md
+++ b/.cursor/agents/bkit-plan-review-1.md
@@ -34,7 +34,7 @@ tools:
 - **Scenario detail:** `Process Sketch` restates the `Concrete Example` and `Edge Cases` as 3-7 `WHEN X → THEN Y` outcome lines, with no new examples. `Concrete Example` is one scenario: role, starting state, numbered steps, observable outcome. `Edge Cases` keep the design's Key Edge Cases, else the issue's rows, word for word, and add validation, error and boundary cases. `Derived Test Matrix` has the header `Test description | Type | Target file | Task`, in that order, with no extra columns, and one row per testable behaviour, each with a target file and a `Task` cell naming the one runbook task that lands its test; issue rows stay word for word, and each in-scope audit behaviour has a row.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Ledger rows line:** The plan's `**Ledger rows:**` line lists the `key` of every `docs/decisions.jsonl` and `docs/deferrals.jsonl` row written for it, comma-separated, or `None`. No runbook task writes or checks a ledger row.
 - **Runbook tasks:** The runbook is groups of task blocks in build order (schema, then API, then UI). A group is `<!-- bkit:group N start -->`, `### TASK GROUP N: {title}`, its task blocks and `<!-- bkit:group N end -->`. Pack tasks into the fewest groups within the per-group plan caps your Context names (`bkit.workflows.tasks`), never splitting off a 0-test docs or rebuild tail group when the prior group has room; bigger → split the group. A task is `<!-- bkit:task N start -->`, `- [ ] **TASK N:** {title}`, one sub-bullet per field and `<!-- bkit:task N end -->`, its number unique in the plan. Fields, uppercase: `**CREATE:**` / `**READ:**` / `**UPDATE:**` / `**DELETE:**` (`` `{symbol}` in `{file}`: {what} `` or `` `{file}`: {what} ``, one line per reference), `**DEPENDS ON:**` (task numbers, same or earlier group), `**DONE WHEN:**`, `**TEST FIRST:**`, `**TEST EXCEPTION:**`. `bkit tests plan-check` refuses task-like text outside blocks. `DONE WHEN` is short and checkable in the codebase (a file exists, a signature matches, a test passes, a behaviour shows). A task adding or changing logic names its own tests and fixes broken tests, never leaving tests to a later task. Behaviour tests come only from `Derived Test Matrix` rows, and a task crossing a boundary (DB, API, model, network, migration) pairs them with non-mock tests. An audit plan has one task per in-scope finding id, grouping findings only on one shared root cause while naming every id.
diff --git a/.cursor/agents/bkit-plan-scope-check.md b/.cursor/agents/bkit-plan-scope-check.md
index fd6fe52b0..682e7ef55 100644
--- a/.cursor/agents/bkit-plan-scope-check.md
+++ b/.cursor/agents/bkit-plan-scope-check.md
@@ -35,7 +35,7 @@ tools:
 - **Scenario detail:** `Process Sketch` restates the `Concrete Example` and `Edge Cases` as 3-7 `WHEN X → THEN Y` outcome lines, with no new examples. `Concrete Example` is one scenario: role, starting state, numbered steps, observable outcome. `Edge Cases` keep the design's Key Edge Cases, else the issue's rows, word for word, and add validation, error and boundary cases. `Derived Test Matrix` has the header `Test description | Type | Target file | Task`, in that order, with no extra columns, and one row per testable behaviour, each with a target file and a `Task` cell naming the one runbook task that lands its test; issue rows stay word for word, and each in-scope audit behaviour has a row.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Reuse Inventory:** Each capability the plan introduces has a `Reuse Inventory` row, written before `Architecture & Component Changes`, recording the searches run (in-repo text and symbol search, framework built-ins, current practice) and a decision. The default is `EXTEND`: a `[MODIFY]` of the named file plus a runbook task. `NEW` needs one reason: (a) the searches find no candidate, (b) extending breaks the candidate's contract or callers, both named, or (c) the candidate is a `Supersession Inventory` `DELETE`. A cleaner fresh start or a messy or close-but-different candidate is no reason, and a row with no search is unsearched, not `NEW`. Each `[NEW]` file carries its row's reason. Each row names the file it decides in `File`, and each task `CREATE` file needs a `NEW` row naming it.
 - **Ledger rows line:** The plan's `**Ledger rows:**` line lists the `key` of every `docs/decisions.jsonl` and `docs/deferrals.jsonl` row written for it, comma-separated, or `None`. No runbook task writes or checks a ledger row.
 - **Supersession Inventory:** Each existing artifact the new code replaces has a row. The default is `DELETE`, mirrored as `[DELETE]` in `Architecture & Component Changes` and a removal task. `RETAIN-WITH-REASON` needs (a) an external contract that cannot migrate at once (third-party callers, public API) or (b) a staged rollout with a kill date and a follow-up issue; a `@deprecated` export left in place is not a resolution.
@@ -61,7 +61,7 @@ tools:
 1. Write the **Create** output stub, with `PENDING` in every placeholder.
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
-4. Update **Create** — replace each `PENDING` via `Edit` as content becomes available.
+4. Update **Create** — replace each `PENDING` via `Edit`.
 5. Check that every section `docs/templates/bkit-plan.md` mandates is present and filled in. A missing or broken section → `CRITICAL`.
 6. Check the scenario sections and the open questions:
    - **If** the `Acceptance Scenario` or `Derived Test Matrix` section is missing or vague → `CRITICAL`.
@@ -72,10 +72,10 @@ tools:
    - **If** it is a kind the output's `CRITICAL` section lists → `CRITICAL`.
    - **Else** → `OPTIONAL`.
 10. Check that each capability the plan introduces has a `Reuse Inventory` row, per **Reuse Inventory** above. A missing row, an empty `Search performed`, a rejected `NEW` reason, or an untraced `[NEW]` / `EXTEND` row → `CRITICAL`.
-11. Check that each `Out of Scope` entry is `Exempt` per **Out of Scope** above. Required work parked out of scope is a `Blocking` deferral → `CRITICAL`.
+11. Check that each `Out of Scope` entry is `Exempt`, or `pulled in` naming what needs it, per **Out of Scope** above. Other required work parked out of scope is a `Blocking` deferral → `CRITICAL`.
 12. Check that no task scopes edits inside a `bkit:start` / `bkit:end` block. A task that does → `CRITICAL`, because `bkit upgrade` overwrites that block. The edit belongs below `bkit:end`.
 13. Sort findings into the three categories `CRITICAL`, `OPTIONAL` and `OUT OF SCOPE`.
-14. Mark each `CRITICAL` finding `(plan edit)` when an edit to the plan resolves it, or `(design change)` when only a change to the source design resolves it.
+14. Mark each `CRITICAL` finding `(plan edit)` when a plan edit resolves it, or `(design change)` when only a source design change resolves it.
 15. Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each top-level item under `## CRITICAL`.
 16. Set `Redesign` in **Create** with `Edit` = `true` when at least one `CRITICAL` finding is marked `(design change)`, and `false` otherwise.
 17. Set `Verdict` in **Create** with `Edit`:
diff --git a/.cursor/agents/bkit-plan-update.md b/.cursor/agents/bkit-plan-update.md
index 98a52b896..ad0b453c2 100644
--- a/.cursor/agents/bkit-plan-update.md
+++ b/.cursor/agents/bkit-plan-update.md
@@ -37,7 +37,7 @@ tools:
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Reuse Inventory:** Each capability the plan introduces has a `Reuse Inventory` row, written before `Architecture & Component Changes`, recording the searches run (in-repo text and symbol search, framework built-ins, current practice) and a decision. The default is `EXTEND`: a `[MODIFY]` of the named file plus a runbook task. `NEW` needs one reason: (a) the searches find no candidate, (b) extending breaks the candidate's contract or callers, both named, or (c) the candidate is a `Supersession Inventory` `DELETE`. A cleaner fresh start or a messy or close-but-different candidate is no reason, and a row with no search is unsearched, not `NEW`. Each `[NEW]` file carries its row's reason. Each row names the file it decides in `File`, and each task `CREATE` file needs a `NEW` row naming it.
 - **Ledger rows line:** The plan's `**Ledger rows:**` line lists the `key` of every `docs/decisions.jsonl` and `docs/deferrals.jsonl` row written for it, comma-separated, or `None`. No runbook task writes or checks a ledger row.
diff --git a/.opencode/agents/bkit-plan-generate.md b/.opencode/agents/bkit-plan-generate.md
index 548ca59d4..4cc5363e4 100644
--- a/.opencode/agents/bkit-plan-generate.md
+++ b/.opencode/agents/bkit-plan-generate.md
@@ -46,7 +46,7 @@ tools:
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Pre-Flight:** Every Core item applies; a Conditional item applies when its trigger does. Record any missing required item in `Prerequisite Plans` or as an open question (default: stops at Gate 1 until you answer). Run the repo's `bkit:deps:outdated` script and check toolchain and stack CLI versions, flagging outdated ones that may block the build (a CLI and backend version mismatch often shows as an infra error). Confirm access to the files the plan needs, and record missing user information as an open question, per **Open questions** above. List the plans that must be fully built and verified first. New credentials → check the project's secret store and service-account roles; database reads or writes → confirm the schema against `docs/data-schema.md` when it is present; new logs, audit tables or traces → `docs/observability.md` when it is present; alerts or toasts → the notifications doc via `.agents/docs.md`.
 - **Reuse Inventory:** Each capability the plan introduces has a `Reuse Inventory` row, written before `Architecture & Component Changes`, recording the searches run (in-repo text and symbol search, framework built-ins, current practice) and a decision. The default is `EXTEND`: a `[MODIFY]` of the named file plus a runbook task. `NEW` needs one reason: (a) the searches find no candidate, (b) extending breaks the candidate's contract or callers, both named, or (c) the candidate is a `Supersession Inventory` `DELETE`. A cleaner fresh start or a messy or close-but-different candidate is no reason, and a row with no search is unsearched, not `NEW`. Each `[NEW]` file carries its row's reason. Each row names the file it decides in `File`, and each task `CREATE` file needs a `NEW` row naming it.
diff --git a/.opencode/agents/bkit-plan-review-1.md b/.opencode/agents/bkit-plan-review-1.md
index c7bfb14b9..daef97369 100644
--- a/.opencode/agents/bkit-plan-review-1.md
+++ b/.opencode/agents/bkit-plan-review-1.md
@@ -35,7 +35,7 @@ tools:
 - **Scenario detail:** `Process Sketch` restates the `Concrete Example` and `Edge Cases` as 3-7 `WHEN X → THEN Y` outcome lines, with no new examples. `Concrete Example` is one scenario: role, starting state, numbered steps, observable outcome. `Edge Cases` keep the design's Key Edge Cases, else the issue's rows, word for word, and add validation, error and boundary cases. `Derived Test Matrix` has the header `Test description | Type | Target file | Task`, in that order, with no extra columns, and one row per testable behaviour, each with a target file and a `Task` cell naming the one runbook task that lands its test; issue rows stay word for word, and each in-scope audit behaviour has a row.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Ledger rows line:** The plan's `**Ledger rows:**` line lists the `key` of every `docs/decisions.jsonl` and `docs/deferrals.jsonl` row written for it, comma-separated, or `None`. No runbook task writes or checks a ledger row.
 - **Runbook tasks:** The runbook is groups of task blocks in build order (schema, then API, then UI). A group is `<!-- bkit:group N start -->`, `### TASK GROUP N: {title}`, its task blocks and `<!-- bkit:group N end -->`. Pack tasks into the fewest groups within the per-group plan caps your Context names (`bkit.workflows.tasks`), never splitting off a 0-test docs or rebuild tail group when the prior group has room; bigger → split the group. A task is `<!-- bkit:task N start -->`, `- [ ] **TASK N:** {title}`, one sub-bullet per field and `<!-- bkit:task N end -->`, its number unique in the plan. Fields, uppercase: `**CREATE:**` / `**READ:**` / `**UPDATE:**` / `**DELETE:**` (`` `{symbol}` in `{file}`: {what} `` or `` `{file}`: {what} ``, one line per reference), `**DEPENDS ON:**` (task numbers, same or earlier group), `**DONE WHEN:**`, `**TEST FIRST:**`, `**TEST EXCEPTION:**`. `bkit tests plan-check` refuses task-like text outside blocks. `DONE WHEN` is short and checkable in the codebase (a file exists, a signature matches, a test passes, a behaviour shows). A task adding or changing logic names its own tests and fixes broken tests, never leaving tests to a later task. Behaviour tests come only from `Derived Test Matrix` rows, and a task crossing a boundary (DB, API, model, network, migration) pairs them with non-mock tests. An audit plan has one task per in-scope finding id, grouping findings only on one shared root cause while naming every id.
diff --git a/.opencode/agents/bkit-plan-scope-check.md b/.opencode/agents/bkit-plan-scope-check.md
index 300f00bcd..39f09c9ac 100644
--- a/.opencode/agents/bkit-plan-scope-check.md
+++ b/.opencode/agents/bkit-plan-scope-check.md
@@ -36,7 +36,7 @@ tools:
 - **Scenario detail:** `Process Sketch` restates the `Concrete Example` and `Edge Cases` as 3-7 `WHEN X → THEN Y` outcome lines, with no new examples. `Concrete Example` is one scenario: role, starting state, numbered steps, observable outcome. `Edge Cases` keep the design's Key Edge Cases, else the issue's rows, word for word, and add validation, error and boundary cases. `Derived Test Matrix` has the header `Test description | Type | Target file | Task`, in that order, with no extra columns, and one row per testable behaviour, each with a target file and a `Task` cell naming the one runbook task that lands its test; issue rows stay word for word, and each in-scope audit behaviour has a row.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Reuse Inventory:** Each capability the plan introduces has a `Reuse Inventory` row, written before `Architecture & Component Changes`, recording the searches run (in-repo text and symbol search, framework built-ins, current practice) and a decision. The default is `EXTEND`: a `[MODIFY]` of the named file plus a runbook task. `NEW` needs one reason: (a) the searches find no candidate, (b) extending breaks the candidate's contract or callers, both named, or (c) the candidate is a `Supersession Inventory` `DELETE`. A cleaner fresh start or a messy or close-but-different candidate is no reason, and a row with no search is unsearched, not `NEW`. Each `[NEW]` file carries its row's reason. Each row names the file it decides in `File`, and each task `CREATE` file needs a `NEW` row naming it.
 - **Ledger rows line:** The plan's `**Ledger rows:**` line lists the `key` of every `docs/decisions.jsonl` and `docs/deferrals.jsonl` row written for it, comma-separated, or `None`. No runbook task writes or checks a ledger row.
 - **Supersession Inventory:** Each existing artifact the new code replaces has a row. The default is `DELETE`, mirrored as `[DELETE]` in `Architecture & Component Changes` and a removal task. `RETAIN-WITH-REASON` needs (a) an external contract that cannot migrate at once (third-party callers, public API) or (b) a staged rollout with a kill date and a follow-up issue; a `@deprecated` export left in place is not a resolution.
@@ -62,7 +62,7 @@ tools:
 1. Write the **Create** output stub, with `PENDING` in every placeholder.
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
-4. Update **Create** — replace each `PENDING` via `Edit` as content becomes available.
+4. Update **Create** — replace each `PENDING` via `Edit`.
 5. Check that every section `docs/templates/bkit-plan.md` mandates is present and filled in. A missing or broken section → `CRITICAL`.
 6. Check the scenario sections and the open questions:
    - **If** the `Acceptance Scenario` or `Derived Test Matrix` section is missing or vague → `CRITICAL`.
@@ -73,10 +73,10 @@ tools:
    - **If** it is a kind the output's `CRITICAL` section lists → `CRITICAL`.
    - **Else** → `OPTIONAL`.
 10. Check that each capability the plan introduces has a `Reuse Inventory` row, per **Reuse Inventory** above. A missing row, an empty `Search performed`, a rejected `NEW` reason, or an untraced `[NEW]` / `EXTEND` row → `CRITICAL`.
-11. Check that each `Out of Scope` entry is `Exempt` per **Out of Scope** above. Required work parked out of scope is a `Blocking` deferral → `CRITICAL`.
+11. Check that each `Out of Scope` entry is `Exempt`, or `pulled in` naming what needs it, per **Out of Scope** above. Other required work parked out of scope is a `Blocking` deferral → `CRITICAL`.
 12. Check that no task scopes edits inside a `bkit:start` / `bkit:end` block. A task that does → `CRITICAL`, because `bkit upgrade` overwrites that block. The edit belongs below `bkit:end`.
 13. Sort findings into the three categories `CRITICAL`, `OPTIONAL` and `OUT OF SCOPE`.
-14. Mark each `CRITICAL` finding `(plan edit)` when an edit to the plan resolves it, or `(design change)` when only a change to the source design resolves it.
+14. Mark each `CRITICAL` finding `(plan edit)` when a plan edit resolves it, or `(design change)` when only a source design change resolves it.
 15. Set `Failures` in **Create** with `Edit` = the number of `CRITICAL` findings: each top-level item under `## CRITICAL`.
 16. Set `Redesign` in **Create** with `Edit` = `true` when at least one `CRITICAL` finding is marked `(design change)`, and `false` otherwise.
 17. Set `Verdict` in **Create** with `Edit`:
diff --git a/.opencode/agents/bkit-plan-update.md b/.opencode/agents/bkit-plan-update.md
index e64238b1b..fa1dc9880 100644
--- a/.opencode/agents/bkit-plan-update.md
+++ b/.opencode/agents/bkit-plan-update.md
@@ -38,7 +38,7 @@ tools:
 - **Test tiers:** A `Derived Test Matrix` row's `Type` is a tier name exactly as `docs/testing.md` writes it when that document is present (if it is missing, use the tiers the repo's gate scripts show), picked by its tier-selection rubric: the lowest tier that exercises the behaviour, or several. Boundary rows reach the real boundary and assert a ground-truth signal, with `@live` for an external or deployed boundary.
 - **Open questions:** Each open question gives 2-3 options, one lettered option per line (`A) {option} — {trade-off}`), then a `Recommended` naming the chosen letter with its reason and a `Default if unanswered` (`the plan assumes A`, or `the plan stops at Gate 1 until you answer` when no assumption is safe); the design's options and recommendation carry forward where it already answered. Each assumption names what breaks if it is wrong.
 - Write each open question, what each option does and the reason for the recommendation in plain English, before naming any file, test or identifier.
-- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word as an `Exempt` row, except what a `Success Criteria`, `Derived Test Matrix` row or design item needs. A row is `Exempt` ONLY when nothing needs it. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs and has a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
+- **Out of Scope:** Plan work is in scope by default. Copy each item of the issue's `Out of Scope` section word for word, newest text winning: an `Exempt` row, except a `pulled in` row that names what needs it. A `pulled in` row is not `Exempt`: no `docs/deferrals.jsonl` row. Required parked work belongs in the runbook. Each `Exempt` row says why and where it belongs, with a `docs/deferrals.jsonl` row; an audit `LOW` finding left out counts.
 - **Suggested Scope Expansion:** List prior work overlapping the plan's surfaces as candidates (related open issues, open `docs/deferrals.jsonl` and `docs/failures.jsonl` rows, audit findings the input did not name), each with source, overlap and recommendation. Candidates are for the human, not runbook tasks; one joins the plan ONLY through design scope or a human decision, and then leaves the list.
 - **Reuse Inventory:** Each capability the plan introduces has a `Reuse Inventory` row, written before `Architecture & Component Changes`, recording the searches run (in-repo text and symbol search, framework built-ins, current practice) and a decision. The default is `EXTEND`: a `[MODIFY]` of the named file plus a runbook task. `NEW` needs one reason: (a) the searches find no candidate, (b) extending breaks the candidate's contract or callers, both named, or (c) the candidate is a `Supersession Inventory` `DELETE`. A cleaner fresh start or a messy or close-but-different candidate is no reason, and a row with no search is unsearched, not `NEW`. Each `[NEW]` file carries its row's reason. Each row names the file it decides in `File`, and each task `CREATE` file needs a `NEW` row naming it.
 - **Ledger rows line:** The plan's `**Ledger rows:**` line lists the `key` of every `docs/decisions.jsonl` and `docs/deferrals.jsonl` row written for it, comma-separated, or `None`. No runbook task writes or checks a ledger row.
diff --git a/dist/commands/workflow/ledgers.js b/dist/commands/workflow/ledgers.js
index 6ee2120ef..ac0195077 100644
--- a/dist/commands/workflow/ledgers.js
+++ b/dist/commands/workflow/ledgers.js
@@ -2331,10 +2331,15 @@ function existsIn(root, paths) {
 /** True when `a` and `b` name the same path, or one sits inside the other. */
 const within = (a, b) => a === b || a.startsWith(`${b}/`) || b.startsWith(`${a}/`);
 const NORMAL = (s) => s.toLowerCase().replace(/\s+/g, " ").trim();
-/** The items the plan's `Out of Scope` rows declare: their excluded item and every backticked token. */
+/**
+ * The items the plan's `Out of Scope` rows declare: their excluded item and every backticked
+ * token. A `pulled in` row (required runbook work) declares nothing.
+ */
 function declaredItems(rows) {
     const out = new Set();
     for (const row of rows ?? []) {
+        if (/\bpulled in\b/i.test(row.cells[1] ?? ""))
+            continue;
         const item = row.cells[0] ?? "";
         if (item !== "")
             out.add(NORMAL(item));
diff --git a/docs/templates/bkit-plan.md b/docs/templates/bkit-plan.md
index 2aae3ba63..7505dc9e1 100644
--- a/docs/templates/bkit-plan.md
+++ b/docs/templates/bkit-plan.md
@@ -122,13 +122,14 @@ _e.g.,_ **WHEN** a user submits the form with a valid file **→ THEN** it is qu
 
 ## Out of Scope
 
-[Each excluded item, marked `Exempt`. **If** none → `None`. Initially set to `PENDING`.]
+[Each excluded item, marked `Exempt`, or `pulled in` when the plan needs it: the `Why` cell reads `pulled in` and names the `Success Criteria` row, `Derived Test Matrix` row or design item that needs it. **If** none → `None`. Initially set to `PENDING`.]
 
 <!-- prettier-ignore -->
-| Excluded item | Why `Exempt` | Where it belongs |
+| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
 | --- | --- | --- |
 | [the excluded feature or fix] | [why it only adds to the plan's goal] | [a design `Out of Scope` item, a follow-up issue or a future phase] |
 | [e.g., bulk status change] | [e.g., single changes meet the goal, and bulk changes add to it] | [e.g., follow-up #N] |
+| [an issue item the plan needs] | [`pulled in`: the `Success Criteria` row, `Derived Test Matrix` row or design item that needs it] | [the runbook task that does the work] |
 
 ## Suggested Scope Expansion
 
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 8bf67af61..e60068993 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -1,6 +1,6 @@
 {
   "prompts": {
-    "ceiling": 79487,
+    "ceiling": 79483,
     "reason": "1151 Task 6-7: Fix now on a forbids-it item adds the named line; wording in six fix prompts and bkit-build.md"
   },
   "workflows": {
