Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **Missing verification for checkout-changed `IN_PROGRESS` disambiguation (tier 3 of `resolveActiveRun`)** `(plan edit)`: Success Criterion 1 (`plan-v1-draft.md:44`), Assumption 2 (`plan-v1-draft.md:129`), `Reuse Inventory` (`plan-v1-draft.md:238`), `Architecture & Component Changes` (`plan-v1-draft.md:261`), and `TASK 1` `UPDATE` (`plan-v1-draft.md:347`) all require `resolveActiveRun` on a non-`feat/*` branch (when no active `.lock` matches) to select a single `IN_PROGRESS` `status.jsonl` changed since the trunk merge-base or dirty/untracked in `top`. However, `Derived Test Matrix` (`plan-v1-draft.md:89-101`), `TASK 1`'s `lib.test.ts` `UPDATE` (`plan-v1-draft.md:348`), `DONE WHEN` (`plan-v1-draft.md:354`), and `TEST FIRST` (`plan-v1-draft.md:355-360`) have no test or verification for this scope item. Add a `Derived Test Matrix` row (and matching `Edge Cases` row, `DONE WHEN` clause, and `TEST FIRST` case in `TASK 1`) covering single checkout-changed `IN_PROGRESS` selection alongside stale committed `IN_PROGRESS` logs (and `undefined` when multiple changed logs are `IN_PROGRESS`).

## OPTIONAL

- **Omitted `tests green` in Step 8 `build-plan-verify` call lists**: `.bkit/core/workflows/bkit-build.md` Step 8 sub-step 2 (line 801) requires `bkit tests green` before `steps finish --step=build-plan-verify`. While the plan's partitioning rule (`plan-v1-draft.md:292`) captures it automatically, Success Criterion 3 (`plan-v1-draft.md:46`) and `TASK 3`'s first `TEST FIRST` bullet (`plan-v1-draft.md:393`) omit `tests green` from the parenthetical list of `build-plan-verify` calls. Adding `tests green` to both keeps the contract wording exact.
- **Untested `build-group-start` reset boundary in `TASK 3`**: Assumption 3 (`plan-v1-draft.md:130`), `Architecture & Component Changes` (`plan-v1-draft.md:298`), and `TASK 3` `UPDATE` (`plan-v1-draft.md:384`) specify that a new `build-group-start` row for the same group resets group-scoped `status route` satisfaction so `status route` is required again after it. Adding an edge-case row and unit assertion in `status-holes.test.ts` would pin that reset behaviour.
- **Untested stale-lock (> 30 min idle) boundary in `TASK 1`**: Assumption 2 (`plan-v1-draft.md:129`) and `Architecture & Component Changes` (`plan-v1-draft.md:260`) specify that a `.lock` older than `1800`s (`WORKFLOW_LOCK_IDLE_S`) is treated as stale and ignored. Adding a `lib.test.ts` case verifying that an expired `.lock` is skipped (falling through to a fresh `.lock` or checkout-changed log) would directly exercise the idle-window boundary.
- **Plain-English ordering in Q1 `Recommended` line**: `plan-v1-draft.md:134` names file paths (`docs/plans/202611/logs/...`, `.bkit/issues.jsonl`) at the start of the `Recommended` justification before giving the plain-English reason; lead with the plain-English reason first and mention paths after.

## OUT OF SCOPE

None
