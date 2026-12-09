Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **S1 (plan edit) — Derived Test Matrix: two workflow-audit rows assign the wrong verification tier.** The rows “Build publication and debug push or local landing route through the engine check” and “Ship checks both publication and final landing, including retry and conflict-resolution routes” declare `Integration` but target `workflow-shape.test.ts` and `ship-invariants.test.ts`. Task 4 describes assertions over workflow text and provider transforms. `docs/testing.md` § Where tests live places those payload audits in the Unit tier and reserves `*.integration.test.ts` for integration coverage. Correct these two matrix rows to Unit and retain the separate real Git/decision lifecycle integration rows. This repairs the mandated matrix without changing scope or adding files.

## OPTIONAL

- **Task 3 — Make the persistence boundary explicit in its own verification.** The task changes durable answers and restart behavior, but its five test descriptions do not explicitly require real persisted status and review files. State that the decision/resume tests write and reopen actual temporary records, or assign a matching lifecycle integration test to Task 3. Task 4 already tests the broader lifecycle; spelling out Task 3's fixture contract makes its own completion evidence unambiguous.
- **Reuse Inventory — Correct the policy-document task references.** The final row assigns the canonical rule and instruction clause to Task 5, while their actual UPDATE fields and the Documentation Updates table assign them to Task 4. Name Tasks 4 and 5 in that inventory row so the extension has one consistent task trace.

## OUT OF SCOPE

None.
