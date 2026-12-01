Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

Reviewed `plan-repair-1-input.md` and `plan-v3-repair-1.md` against the role contract, plan template and applicable repository documentation. This is a separate repair review; it changes no historical report or workflow record.

All four requested corrections have implementation owners and observable verification: Task 1 isolates execution outputs through capture/publication and excludes queue-only results; Task 2 restores pinned nested-report ordering and rejects ambiguous same-journal/same-path selection; Task 4 owns producer-backed lock/refusal fixtures and resume coverage. The four task blocks and their group have paired markers. The 16 TEST FIRST entries fit the supplied group and task caps. Existing lock classification is correctly distinguished from newly failing behavior. Reuse and removal stay within the existing producer, parser, diagnostic and validation owners; no required work is deferred and no task edits an installed managed block.

The repair structural check was still queued when this review completed. No structural result is claimed, and no tests or implementation were run. Delivery remains open and local with `publish=false`.

## CRITICAL

- (plan edit) `docs/plans/202611/logs/1052-gate-evidence-plan/plan-v3-repair-1.md:122` — The Derived Test Matrix omits the bound-capture diagnostic lock-wait/refusal preservation behavior. Task 4 explicitly adapts the existing lock test, proves runner entry and retains null-verdict/lock assertions, but its sole matrix row covers resume/retry. This leaves a required behavior from repair finding 1 outside the mandated matrix-to-task traceability. Add an Integration row targeting `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`, owned by Task 4, describing verified capture reaching the runner and preserving lock/refusal outcomes without a formal passing row. Keep its preservation classification; this correction does not require inventing a new red or expanding implementation scope.

## OPTIONAL

None.

## OUT OF SCOPE

None.
