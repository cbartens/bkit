Verdict: PASS
Failures: 0
Fixable: false
Tasks: 12, 13
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 6

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Group 6 (`TASK 12`, `TASK 13`) is a pure test-takeover group for the two OpenCode integration tests originally owned by TASK 2 and updated for TASK 10's `permission.bash` ordering in `.bkit/shared/.opencode/opencode.json` (lines 74–86). `build-diff-6-1.md` is empty (`No changes in d006b2a6023677780c75bd4c7f910a6b18e57098...HEAD outside docs/plans/**.`) as expected because the test takeover landed in commit `e8f0a7f76` (`plan-tests group 6 attempt 1`) and the production ordering landed in Group 5 (`TASK 10`).

Test-first audit (`build-tests-green-6-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. Both taken-over tests were judged against their `DONE WHEN` criteria, Derived Test Matrix rows, and `.bkit/shared/.opencode/opencode.json`:

- **Taken over — TASK 12:** `.bkit/core/engine/install/modules/opencode.integration.test.ts` `the rendered config ends on ask for a plain push, deny for a force push and ask for a lease push` (lines 563–573). Retains all verdict checks (`PUSH_VERDICTS`: plain `ask`, force/forceShort/forceAfterArgs `deny`, lease `ask`; `"git push*"` `ask` before `"git push --force*"`) and updates the key-order check from `keys.at(-1)` to placing `"git push --force-with-lease*"` immediately after `"git push -f*"` and before `"git push --force *"`. Satisfies `DONE WHEN` and Derived Test Matrix.
- **Taken over — TASK 13:** `.bkit/core/engine/install/modules/opencode.integration.test.ts` `an old consumer config holding the lease allow value gives the same three verdicts after the merge` (lines 575–616). Retains reconciliation of legacy `"git push --force-with-lease*": "allow"` to `"ask"`, consumer key preservation, and all `PUSH_VERDICTS` checks, updating the key-order check to place `"git push --force-with-lease*"` immediately after `"git push -f*"` and before `"git push * --force"`. Satisfies `DONE WHEN` and Derived Test Matrix.

Direct verification: targeted Vitest integration run (`pnpm exec vitest run .bkit/core/engine/install/modules/opencode.integration.test.ts -t "the rendered config ends on ask|an old consumer config holding the lease allow value"`) passed (`2 passed | 39 skipped (41)`).

Supplied decision records `build-decision-1-1.md` (Group 2, TASK 2 — accepted under away rule, assumed, not the owner's acceptance) and `build-decision-1-2.md` (Group 3, TASK 6 — fix round) apply to earlier groups; no Group 6 gap relies on them.

## Identified Gaps Log

None
