Verdict: PASS
Failures: 0
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

None

## OPTIONAL

- **Task 1 & Task 4 `READ:` traceability to the audited design baseline (`docs/plans/202612/1153-may-answer-each-design.md`):** Task 1 instructs the build worker to write all 42 `Point` rows into `.bkit/core/.bkit/workflows.md` and Task 4 reconciles 14 sections of `#260`, yet neither task lists `docs/plans/202612/1153-may-answer-each-design.md` in `READ:`. Adding it to Task 1 and Task 4 `READ:` ensures the build worker gets the exact owner-signed-off `Point` keys, groups, and 14-section mapping directly rather than re-deriving them.
- **`Suggested Scope Expansion` missing `#1188` deferral (`1188-guardrails-hard-deny-owner-answer-in-managed-run`):** `related-deferrals.md` contains an `OPEN` deferral (`1188-guardrails-hard-deny-owner-answer-in-managed-run`) explicitly naming `#1153` to evaluate a managed-run guardrails hard-deny rule for `bkit status row --type=owner-answer --field=by=owner` in `.bkit/core/hooks/guardrails-tiers.js`. Adding it to `Suggested Scope Expansion` with recommendation `Keep deferred` (hook enforcement is explicitly `Exempt` / out of scope for `#1153`, belonging to `#260` WS-7) makes its triage explicit.
- **Pre-Flight Core `Reuse Inventory` count typo (line 191):** Pre-Flight Core bullet 3 states `recorded in Reuse Inventory (7 EXTEND, 1 NEW)`, whereas `Reuse Inventory` (lines 257–264) contains 6 rows (`5` `EXTEND`, `1` `NEW`). Fix the count to `(5 EXTEND, 1 NEW)`.
- **Task 2 `DONE WHEN` test coverage for `universalWorkflowSentences`:** Task 2 modifies Universal Rules in `.bkit/core/.agents/rules.md` and `.bkit/instructions.md`; adding `instructions.test.ts` (and `instructions-sources.test.ts`) to Task 2 `DONE WHEN` catches any `universalWorkflowSentences` regression immediately at Task 2 rather than waiting for the final Verification Plan gate.
- **`Documentation Updates` row for `docs/decisions.jsonl` vs `Gate 3` and `**Ledger rows:**`:** `Documentation Updates` lists `docs/decisions.jsonl` (`1153-managed-run-ask-point-authority`) as recorded outside runbook tasks (consistent with the contract that no runbook task writes or checks ledger rows), while `**Ledger rows:**` is currently `None`. During the `/bkit-plan` orchestrator / `plan-update` pass, ensure the `Exempt` deferral rows and owner-confirmed ADR row are recorded (and `**Ledger rows:**` updated) so `Gate 3` and Success Criterion 5 are satisfied cleanly before `/bkit-build`.

## OUT OF SCOPE

- Adding a managed-run guardrails hard-deny rule in `.bkit/core/hooks/guardrails-tiers.js` for `bkit status row --type=owner-answer --field=by=owner` (`1188-guardrails-hard-deny-owner-answer-in-managed-run` in `related-deferrals.md`) — belongs to `#260` WS-7 rather than `#1153`'s zero-runtime-code policy scope.
