Verdict: CONCERNS
Failures: 2
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **(plan edit)** Missing verification test for `summary.ts` reading floored `reviewVerdict` (Task 5 / `Derived Test Matrix`): `Success Criteria` 5, design `D28`, and Task 5's `UPDATE:` for `.bkit/core/engine/commands/workflow/summary.ts` require `buildSummary` to derive the build-challenge verdict through `reviewVerdict` instead of the raw header verdict. Today `summary.ts:679` skips `build-challenge` whenever `row.verdict !== "FAIL" && row.verdict !== "CONCERNS"`, so an untested edit can still emit `PASS` when a finding is `needs-validation`, unsettled High/Critical, or over check budget. Add a `Derived Test Matrix` row and a Task 5 `TEST FIRST` test verifying that `buildSummary` floors a raw `PASS` `build-challenge` step row via `reviewVerdict` (for example in `.bkit/core/engine/commands/workflow/summary-findings.test.ts` to stay within Task 5's 3-test-file cap, or by splitting Task 5 if targeting `summary.test.ts`).
- **(plan edit)** Missing verification test for `steps finish` writing the best-effort friction row on all-unmarked confidence (Task 4 / `Derived Test Matrix`): design `WS-1` / `D4`, `Data Schema Usage`, and Task 4's `UPDATE:` for `.bkit/core/engine/commands/workflow/steps.ts` require `bkit steps finish` (`build-challenge`) to emit a warning and append a best-effort `.bkit/friction.jsonl` row when every finding in a report omits `**Confidence:**`. Task 1's `review-findings.test.ts` only tests the leaf-module count and warning, while Task 4's `Derived Test Matrix` row (`steps.test.ts`, line 120) and `TEST FIRST` (line 547) cover only snapshot keys, no stored status, and exit 22 on out-of-set confidence. Add a `Derived Test Matrix` row and a Task 4 `TEST FIRST` test in `.bkit/core/engine/commands/workflow/steps.test.ts` verifying the all-unmarked confidence warning and best-effort friction row write.

## OPTIONAL

- **`Open Questions & Assumptions` Q1 plain-English ordering and default ambiguity (`plan-v1-draft.md:178-182`):** Q1's options (`A) Use \`why\`…`, `B) Keep \`reason\`…`) and `Recommended` line name identifiers before stating what each option does and why in plain English. In addition, `Default if unanswered` leaves the CLI flag open (`--why` with `--reason` accepted as an alias if needed, or single canonical `--why`); pick one concrete default (such as canonical `--why` only) so Task 3 has no unstated branch.
- **`Edge Cases` row 3 rewords design `Key Edge Cases` item 3 (`plan-v1-draft.md:80`):** Keep the design's `Expected Behavior` text word for word (`the report goes back once through report repair, with the item shape named, before any finding gets an id`) and append the P-1/P-2 deferral note rather than replacing the design sentence.
- **Overflow pause item format and `UNSETTLED` item detail in Task 7 (`plan-v1-draft.md:596`):** Task 7's `UPDATE:` for `.bkit/core/workflows/bkit-build.md` names `Task {N} {id}` for `CHALLENGE` items but omits overflow items (`{id} [{loc}]`, D8) and does not state the `UNSETTLED` item title (`Task {N} {id} [{location}]`) or required per-item body (finding, every check and its result, what is still unknown).
- **Raised challenge limit assertion in Task 5 (`plan-v1-draft.md:130, 573`):** `WS-4` asks for tests covering the grant, the raised challenge limit, and no grant headless; extend the `UNSETTLED` `Try again` test in `.bkit/core/engine/commands/workflow/decisions.test.ts` to also assert that the `build.challenge` allowance/limit increases by one full allowance after the grant.

## OUT OF SCOPE

None.
