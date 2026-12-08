Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **Missing verification test for Success Criterion 3 (`.agents/context.md` `web` trigger) `(plan edit)`:** Success Criterion 3 and Edge Case 5 require `.bkit/core/.agents/context.md` to trigger the `web` context-fetch block on retry rounds (`attempt > 1`) or `DEBUG_MODE = SOAK` without referencing strategy labels, and Task 4 updates `.bkit/core/.agents/context.md` and claims this in `DONE WHEN`. However, neither `Derived Test Matrix` nor Task 4's `TEST FIRST` includes a test verifying `.bkit/core/.agents/context.md` (existing `context-fetch-contexts.test.ts` checks only the context vocabulary table). Add a `Derived Test Matrix` row (Unit, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, Task 4 — staying within Task 4's 3-test-file cap) and a matching `TEST FIRST` bullet in Task 4 asserting the updated `web` trigger wording and absence of `Strategy` / `PIVOT` / `FINAL`.

## OPTIONAL

- **Split `Derived Test Matrix` Row 9 target files:** Row 9 names only `.bkit/core/engine/audits/workflows/prompt-notation.test.ts`, while Task 4's `TEST FIRST` splits its assertions across `workflow-shape.test.ts` (prompt retry + `BLOCKED —` rule and dropped `Strategy`) and `prompt-notation.test.ts` (retired `STANDARD` / `PIVOT` / `FINAL` tokens). Splitting Row 9 into two rows keeps 1:1 traceability between `Derived Test Matrix` and Task 4's `TEST FIRST`.
- **Include `status-holes.test.ts` in Task 3 `DONE WHEN`:** Task 3 updates `.bkit/core/engine/checks/status-holes.test.ts` to remove its `--require=strategy` fixture line, but Task 3's `DONE WHEN` `pnpm bkit:test:file` command omits `status-holes.test.ts`. Add it to Task 3's `DONE WHEN` command so the edited test file is verified in the same task.
- **Include `docs/testing.md` line 953 (`steps.test.ts` row) in Task 5:** `Documentation Consultation`, `Documentation Updates`, and Task 5 list `counters.test.ts`, `status.test.ts`, and `workflow-shape.test.ts` in `docs/testing.md`, but line 953 (`commands/workflow/steps.test.ts`) also describes `strategy` validation, `attempt / strategy / scope`, and header `Strategy` on the row. Add `steps.test.ts` to Task 5's `docs/testing.md` update list.
- **Stale `#906` status in `Context & Goals` and `Suggested Scope Expansion`:** `Context & Goals` `**Related Issues:**` lists `#906` as `(open)` and `Suggested Scope Expansion` treats it as active overlapping work, whereas `#906` closed as not planned on 2026-12-01 (with its Step 4 re-fetch defect split into `#1138`). Update `#906` to `(closed)` and note `#1138` if keeping the `Suggested Scope Expansion` row.
- **Example `**Strategy:**` label in `bkit-utility-compress-markdown.md:47`:** `.bkit/core/prompts/bkit-utility-compress-markdown.md:47` still lists `` `**Strategy:**` `` as an example bold field label (`All bold field labels (e.g., **Verdict:**, **Strategy:**, **Files modified:**)`). Consider replacing or removing that example token in Task 4 if you want zero residual `Strategy` examples across prompts (leaving it is harmless for compressing older logs).

## OUT OF SCOPE

None.
