Verdict: CONCERNS
Failures: 2
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- (plan edit) **Missing render-snapshot scope for workflow edits (`Task 7` / `Task 9`):** `Task 7` modifies `.bkit/core/workflows/bkit-build.md` and `.bkit/core/workflows/bkit-ship.md`, which are snapshotted in `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` and `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt` and checked by `.bkit/core/engine/render/trackers.test.ts`. Neither `Task 7` nor `Task 9` includes those snapshot files in its `UPDATE:` scope or `DONE WHEN` verification, so the `Task 9` gate run will fail on stale snapshots unless snapshot refresh is explicitly scoped.
- (plan edit) **Missing verification for `[check this first]` prompt contract (`Task 6` / `Derived Test Matrix`):** `Success Criteria` #1 and #2 require `.bkit/core/prompts/bkit-plan-generate.md`, `.bkit/core/prompts/bkit-plan-update.md`, and `.bkit/core/prompts/bkit-build-plan-convert.md` to emit and preserve the literal `[check this first]` marker parsed by `extractPlanSummary` (a program-read marker contract). `Task 6` updates all three prompts alongside `.bkit/core/docs/templates/bkit-plan.md`, but both `Derived Test Matrix` and `Task 6`'s `TEST FIRST` verify only `template-shape.test.ts` for Gate 1 wording, leaving the prompt marker contract without a verification test.

## OPTIONAL

- **Clarify `bkit plans summary` vs `build-decision-{RUN}-{DECISION}.md` ordering (`Concrete Example` step 1, `Task 2`, `Task 7`):** `Task 7` calls `bkit plans summary` and posts the issue comment before entering **Decision Pause**, while `Concrete Example` step 1 prints `bkit decisions apply --by=owner --file=".../build-decision-1-1.md" --answer=Q1=A`. Specify how `plans summary` determines the target decision file path (including on run > 1 or when the plan is already reviewed) and ensure the decision file exists when the printed command is run.
- **Specify `PLAN_REVIEW` Decision Pause item format (`Task 7`):** `.bkit/core/workflows/bkit-build.md` § Decision Pause step 2 lists `From: {verify|holistic|challenge|tests|summary}` and enumerates `Items:` per `PAUSE_QUESTION`. Naming `From: plan` and the exact `PLAN_REVIEW` option/recommendation shape (e.g., `A) Accept` / `B) Stop`, `Recommended: A) Accept`) in `Task 7` removes implementation ambiguity for `decisions check` and headless `decisions apply`.
- **Edge-case assertions for malformed `status.jsonl`, >2 `[check this first]` markers, and legacy `stats.jsonl` rows (`Task 2`, `Task 4`):** `Edge Cases` rows 3, 10, and 11 specify capping `[check this first]` at two items, tolerating malformed `status.jsonl` lines without crashing `bkit tips`, and excluding legacy `stats.jsonl` rows lacking `build.planReviewed` from the `M` denominator; covering those assertions inside the planned unit tests in `plans.test.ts` and `analysis.test.ts` strengthens boundary coverage without adding new tasks.

## OUT OF SCOPE

None.
