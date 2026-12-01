Verdict: PASS
Failures: 0
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

Reviewed `plan-v3-repair-1.md` against `plan-repair-1-input.md`, the approved supplemental scope, the pinned pre-feature source at `224c20accf62f32de6f867963cce3fba5ce95aa7`, and the read-only held implementation at `23e46b6944b3d46e4e563baeba87108b67c50ca9`. Paths below are relative to the plan worktree unless explicitly identified as held source. This is a separate repair review; it does not amend or resume the closed workflow or its historical reports.

The four requested corrections have executable owners and evidence requirements:

- **Fixture ownership and reachability:** Held `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts:277` constructs a synthetic row in `recordFailedGate`; the actual lock test at line 734 calls that helper. The repair assigns creation of the real producer/capture fixture to Task 1 (`plan-v3-repair-1.md:408`) and adaptation of that exact existing lock test to Task 4 (line 472). Configuration must precede the producer snapshot; a marker outside the tested source must prove diagnostic runner entry after capture validation. Null verdict, exit 75, `gave-up`, refusal mapping and absence of a formal passing row remain required. Legacy rows have a separate no-runner path. Lines 390 and 492 correctly distinguish the 16 new red-first tests from existing passing classification coverage.
- **Pre-feature plain-base contract:** Pinned `.bkit/core/engine/commands/workflow/junit.ts:116` preserves recursive enumeration order; held `readFailureReports` at line 138 sorts paths. The held plain consumer actually reaches that reader through `tests-base.ts:174`, `:430` and `:476`, so a wrapper-only check would be insufficient. Task 2 owns the restoration and the full CLI nested-report fixture (`plan-v3-repair-1.md:428`, `:430`, `:438`). Its literal `failing`, `baseRed`, `branch`, `undetermined` and ordered `{name,file,atBase}` assertions match the actual pinned output fields. Verification at line 516 requires the real pinned CLI oracle and rejects both a reader-only probe and held-to-held comparison. The test therefore covers the actual consumer path as well as the reader contract.
- **Same-journal ambiguity:** Held `tests-base.ts:158` scans backward and selects a matching normalized log. Task 2 replaces that selection with exactly one candidate under the existing journal/workflow/active-boundary/log inputs (`plan-v3-repair-1.md:427`). The new fixture at line 439 produces two real failures in one journal and boundary using the same normalized requested log, preserves both row/capture digests and requires unknown, null selected count, empty original cases/files and no diagnostic runner entry. No selector or guessed latest-row identity is introduced. Task 4 adds prior-boundary/resume coverage at line 481.
- **Output ownership before initialization:** Held `tests.ts:224` clears the report directory, its caller at line 2849 does so before `runGateUnderLock`, and held `junit.ts:50` opens the log with `w` before the child runs. The repair allocates exclusive execution paths before all such operations, counts and seals only those paths, publishes the formal row before compatibility views, and keeps queue-only attempts out of views and formal results (`plan-v3-repair-1.md:307–313`). Task 1 owns both actual overlapping executed invocations and the verified raw-75 queue-only contender (lines 413–414). The fixture requires real writers/admission with external synchronization, intact separate captures/counts, and no contender gate-entry marker. This covers the parent-side interval that the child's lock cannot protect.

The dependency graph is acyclic and follows its artifacts: Task 1 produces capture/schema and producer fixtures; Task 2 consumes them for selection, identity matching and plain-base compatibility; Task 3 consumes both for exact output provenance; Task 4 consumes the established consumer/provenance behavior for resume, preservation fixtures, documentation and fresh-consumer verification. The held-feature reconciliation is an explicit pre-Task-1 prerequisite at lines 219 and 390. One group contains four tasks and 16 new tests (5/6/4/1); each task stays within the test and test-file caps, and the group closes at line 485. No group hands an expected failure to a later group.

The unique generation, leaf-helper placement and compiled-CLI verification are consistent with `docs/architecture.md`, decision `1052-local-gate-evidence-bound-at-completion`, and the supplied active knowledge rows `workflow-ledgers-importing-tests-closes-a-steps-cycle`, `status-ci-evidence-identity-needs-generation-with-second-resolution-timestamps` and `tests-command-shared-lock-classifier-import-direction`. Isolated execution paths are preferable to extending the machine lock across publication: they satisfy the requested ownership interval without changing FIFO/admission behavior. Conservative unknown under ambiguous existing inputs is preferable to a new selector, which the repair does not authorize.

This verdict concerns plan executability and coverage. No implementation, tests, build, baseline CLI execution, commit or remote action was performed during this review. The planned reds, pinned oracle and concurrent fixtures remain build evidence to produce. The related-context exports explicitly disclose truncated content; unread dropped records are not treated as evidence of absence.

## CRITICAL

None.

## OPTIONAL

None.

## OUT OF SCOPE

None. All four requested corrections remain in the runbook; this review adds no implementation scope.

## SUGGESTED SCOPE EXPANSION

These are the existing plan's advisory candidates, not additions to this repair:

- CI failed-job count validation — `related-deferrals.md`, key `912-debug-loop-question-challenge-low-bkit-core-engine-ledgers-status-ts-338`; keep deferred while preserving the CI branch.
- Existing timing failures — `related-failures.md`, including `tracker-test-comment-budget-flaky-under-machine-load`, `publication-lock-test-fails-under-load-30ms-ps-budget` and `vitest-child-deadline-past-clock-test-timing-flaky-under-machine-load`; retain with their existing owners, without clock relaxation or causal claims from diagnostic recovery.
- Gate-rerun summary behavior — `plan-related-issues.md`, issue #1065; retain separately and preserve formal failures independently of diagnostic PASS.
- Owning-run push-gate marker restoration — `related-deferrals.md`, key `951-build-repeat-whole-challenge-low-bkit-core-engine-commands-ci-push-gate-ts-108`; keep separate from local capture ownership.
- Stale worktree status selection — `related-deferrals.md`, key `1050-host-made-worktrees-challenge-low-bkit-core-engine-commands-lib-ts-1238`; keep separate and bind this diagnostic to its explicit journal and current boundary.
- Intermittently missing local pre-push artifact — `related-failures.md`, key `debug-ci-evidence-local-round-artifact-missing-in-pre-push`; keep open because conservative unknown handling does not establish or fix its cause.
- Deterministic bookkeeping and recovery — `plan-related-issues.md`, issue #860; reuse the existing ownership/attribution contracts without introducing a parallel registry.
