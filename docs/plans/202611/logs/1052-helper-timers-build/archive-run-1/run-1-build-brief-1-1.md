# Brief: group 1 — Observe and account the exact helper wait

Plan: Helper timers and build gates under machine load Implementation Plan

## Why and what

### Context & Goals

A helper's fallback budget excludes intervals verified to be waiting for its own tests lock. Final helper reports end the helper's work. Gate failures retain their original result while one bounded failed-file comparison supplies additional evidence. A passing comparison alone leaves the cause unresolved.

The build uses the manager-approved committed local `dev` base `e2cc5298b`, its existing worktree and `publish=false`. The manager owns landing, archive and the operating rule for its 20-minute fallback timer. The ordinary shared test slot has been released. Check load below 10 before each suite or gate, and preserve the repository's lock rules. Use isolated lock caches, controlled clocks, benign recorded reports and disposable children. The implementation performs no host stress test.

[Helper timers and build gates fail under machine load](https://github.com/cbartens/bkit/issues/1052) supplies the incident scope. The newest session instructions in `docs/plans/202611/logs/1052-helper-timers-build/build-input-1.md` take precedence over proposed fixes in the older description.

## Where it fits

- Group 1: Observe and account the exact helper wait — this group
  - TASK 1: Extend the authoritative queue reader with structured live-wait evidence — open
  - TASK 2: Add optional helper progress accounting to the tests command — open
- Group 2: Preserve failure evidence and integrate its consumers — next
  - TASK 3: Add one separately recorded failed-file diagnostic comparison — open
  - TASK 4: Connect helper timing and bounded diagnosis to the build workflow — open
  - TASK 5: Document the proven states and hand the active timer rule to the manager — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Extend the authoritative queue reader with structured live-wait evidence
  - **READ:** `docs/architecture.md`: use the template and engine ownership boundaries.
  - **READ:** `docs/technology.md`: use the installed shell and test conventions.
  - **READ:** `docs/security.md`: validate inputs and pass names and checkouts as argv.
  - **READ:** `docs/testing.md`: use isolated lock caches and disposable process groups.
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-machine-lock.sh`: expose structured queue observations from its existing scan, with active-wait versus held-place state and a process-instance identity sufficient to distinguish repeated invocations and PID reuse.
  - **UPDATE:** `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts`: add benign holder/waiter fixtures and structured-output coverage.
  - **DONE WHEN:** Structured observations identify live waiters and held places separately, reject unverifiable identity, preserve plain queue output and existing slot, jump, refusal and hold-limit behavior, and all four listed tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` `structured queue identifies a live waiter and its process instance` fails on the queue omitting the verified live-wait identity.
    - `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` `structured queue distinguishes a held place from an active waiter` fails on a parked place being reported as an active waiting process.
    - `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` `structured queue preserves ambiguity and rejects dead or unverifiable tickets` fails on a duplicate name or unverifiable ticket being reported as one verified waiter.
    - `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` `structured queue leaves plain queue and slot ordering unchanged` fails on requesting structured evidence changing the legacy queue result or slot ownership.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Add optional helper progress accounting to the tests command
  - **READ:** `docs/security.md`: apply private path validation and safe subprocess arguments.
  - **READ:** `docs/observability.md`: correlate the snapshot to one helper and report uncertainty explicitly.
  - **READ:** `docs/data-schema.md`: scope the private snapshot to the helper invocation.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-jump.ts`: reuse its script invocation for structured reads, preserving jump permissions and exit behavior.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: add the optional progress verb, its validated invocation identity and atomic private snapshot, and a controlled-clock accounting function.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: cover conservative interval accounting and malformed or mismatched snapshots.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts`: exercise the new verb across a real benign waiter and its transition into running.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate the command catalog through its existing tooling.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** Progress returns charged and remaining budget for the exact helper, credits only continuous verified waits, charges all ambiguous intervals, survives restart safely, preserves existing command import order, and all six listed tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `helper budget excludes only the same continuously verified waiter` fails on the configured budget including a verified wait interval.
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `helper budget charges held places running work and unknown observations` fails on any unverified interval extending the fallback budget.
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `helper budget does not bridge repeated invocations or reused process identities` fails on a new command inheriting the previous wait credit.
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `helper budget rejects mismatched snapshots and invalid clock continuity` fails on stale identity, malformed state or clock discontinuity granting extra time.
    - `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `helper progress observes its exact live waiter and then running work` fails on the command confusing a live wait with an acquired lock or another checkout.
    - `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `helper progress preserves duplicate-name uncertainty and unrelated lock owners` fails on a duplicate name receiving verified credit or observing progress disturbing a holder.

<!-- bkit:task 2 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Identify a live waiter separately from a held place | `.bkit/templates/scripts/ci/bkit-machine-lock.sh` | Read the queue scan, ticket flock and held-place branches after searching queue and holder markers. | Existing queue and jump share the authoritative ticket scan. | EXTEND | Add structured observations to this owner while preserving the existing plain queue output and slot policy. |
| Account a configured helper fallback budget | `.bkit/core/engine/commands/workflow/tests.ts` | Searched fallback timer, progress, queue, lockHolder and classifyLockOutcome in engine and workflows. Symbol lookup in the worktree was unavailable because Serena ignores worktrees, so declarations were verified by text. | `testsJumpVerb`, queue reader, `underTestsLock`, `classifyLockOutcome` and status events. No existing helper budget consumer was found. | EXTEND | Add an optional progress verb under the existing tests command and reuse the lock reader. The manager and build orchestrator consume it only when a host fallback timer exists. |
| Deterministic observation and diagnosis tests | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` | Read isolated cache setup, benign gate fixture, process-group cleanup and lock integration cases. Reviewed Node monotonic-clock and Vitest fake-timer documentation. | Existing gate fixtures, `junit.test.ts`, `tests.test.ts`, `tests-base.integration.test.ts` and template integration tests. | EXTEND | Keep real local boundaries where they matter and control elapsed-budget calculations without generating machine load. |

## Deviations

Own [Helper timers and build gates fail under machine load](https://github.com/cbartens/bkit/issues/1052) in one sidebar chat. Run /bkit-build #1052 publish=false under tmp/v63/briefs/codex-1052.md. Start with the original five recorded cases and the later Codex observations on the issue. Distinguish a confirmed job waiting for the machine-wide test lock, a live runner, a failed assertion and a timed-out process. Do not presume load caused an assertion just because it passed elsewhere. No stress testing on the shared host. Use small deterministic benign fixtures, controlled clocks and disposable children where applicable. Do not loosen test deadlines or bypass formal gates. The shared main checkout has many staged changes owned by another chat. Before the pre-worktree commit, prove it would exclude that staged index. If that cannot be guaranteed, wait or report the exact risk before touching it; the manager can arrange an isolated checkout. Other worktrees are owned by other chats. The current quiet test window belongs to the reviewer-recovery build, so do the issue evidence, normal lightweight Step 1 startup and static analysis now. Hold heavy setup and tests for a manager release. Recheck the 40 GB free-disk minimum before creating the worktree. Checkpoint and compact in this same issue chat. Fresh independent reviewers are internal subagents. The manager handles final landing and archive.
