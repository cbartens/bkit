# Helper timers and build gates under machine load Implementation Plan

> [!CAUTION]
> **Purpose:** Make helper waits observable and preserve the evidence of failed gates during bounded diagnosis.
> **Rules:** Preserve the configured deadlines, formal gates, first outcomes and separate diagnostic outcomes. Use the sources and task order below.

## Context & Goals

A helper's fallback budget excludes intervals verified to be waiting for its own tests lock. Final helper reports end the helper's work. Gate failures retain their original result while one bounded failed-file comparison supplies additional evidence. A passing comparison alone leaves the cause unresolved.

The build uses the manager-approved committed local `dev` base `e2cc5298b`, its existing worktree and `publish=false`. The manager owns landing, archive and the operating rule for its 20-minute fallback timer. The ordinary shared test slot has been released. Check load below 10 before each suite or gate, and preserve the repository's lock rules. Use isolated lock caches, controlled clocks, benign recorded reports and disposable children. The implementation performs no host stress test.

[Helper timers and build gates fail under machine load](https://github.com/cbartens/bkit/issues/1052) supplies the incident scope. The newest session instructions in `docs/plans/202611/logs/1052-helper-timers-build/build-input-1.md` take precedence over proposed fixes in the older description.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | Containers, Package boundaries, File placement | Covered | Extend the existing command and template boundaries. |
| Technology | `docs/technology.md` | Yes | Stack, Conventions | Covered | Use the existing Node, Perl, Vitest and real-process fixtures. |
| Security | `docs/security.md` | Yes | Trust boundaries, Input validation, Shell Injection | Covered | Treat queue and report content as data, validate identities and pass argv. |
| Testing | `docs/testing.md` | Yes | Stack, Test data, Tests lock, JUnit reports for bkit | Covered | Add controlled contention and diagnostic evidence coverage at existing tiers. |
| Observability | `docs/observability.md` | Yes | Signals, Scope, Log Format | Covered | Document helper observations and diagnostic artifacts with their correlation. |
| Data schema | `docs/data-schema.md` | Yes | Overview, Checkout records | Covered | Document the private helper accounting snapshot and diagnostic evidence additions. No database changes. |
| Deployments | `docs/deployments.md` | Yes | Pre-push checklist, dist commit policy | Covered | Preserve current gates and compile engine changes into the same commit. |
| Setup | `docs/setup.md` | No | Prerequisites | Covered | The change adds no prerequisite or install procedure. |
| Design | `docs/design.md` | No | Tokens, Typography | Covered | There is no user interface change. |
| Noise | `docs/noise.md` | No | None needed | Not applicable | The change introduces no signal downgrade or mute. |

## Documentation Warnings

None.

## Incident Evidence and Required Disposition

Preserve the original log and report generations. The implementation log for the last task records the reproduction, original outcome, isolated comparison, cause confidence and disposition for every row.

<!-- prettier-ignore -->
| Case | Recorded evidence | Required treatment |
| --- | --- | --- |
| 1 | `1030-later-scope-passing`, `plan-tasks-gate-wait/build-plan-tasks`: tasks DONE, report PENDING, confirmed gate waiting until the 20-minute helper fallback. | Reproduce with a ready benign holder and the exact helper's live ticket. Exclude verified waiting intervals from the configured helper budget. |
| 2 | `1039-ledger-query-status`, the same friction key: report PASS with a second gate alive for 30 minutes. | Preserve mandatory checks before the final verdict. Finalization ends the helper with all owned checks completed. |
| 3 | `1018-subagent-commits-makes`, `helper-overrun-under-load/build-plan-gaps-remediate`: two helper expiries, first fix present without its report, second with no progress. Third attempt passed. | Lock state was unverified. Preserve that uncertainty and keep unverified intervals consuming the fallback budget. |
| 4 | Same feature, `holistic-gate-red-on-load/build-holistic-gate`: recorded 30 ms lock fixture failure and tracker cache/receipt assertion. Retained gate-6 log is the 5,020-test passing retry. | Report the original two failures and missing first finished row. Reproduce deterministic states independently. Route any proposed 30 ms change to the manager. |
| 5 | `1035-ledger-commit-outbox/build-group-gate-1-1.timeout-run1.log`: two Git ETIMEDOUT results with remaining budgets 163 and 148 ms, missed cancellation observations, wrong comment body and done=false assertion. Retry passed 4,251 related tests. | Keep subprocess timeouts and assertion failures distinct. Preserve the first red gate and each diagnostic result. |
| 6 | Package setup failed in `pnpm pack --dry-run --json`; same call later exited 0 in 1.2 seconds and its file passed 14/14. | Record a command failure with unresolved cause unless direct timeout evidence exists. |
| 7 | Corepack could not fetch pnpm in 16 cases; isolated file passed 17/17. | Preserve the fetch failure and isolated pass. A fetch failure alone does not establish load or timeout. |
| 8 | Repair helper launched the whole gate twice while finding no fix. | Return the no-fix result through the normal workflow and its Decision Pause. Workflow-owned verification remains mandatory. |
| 9 | Tracker elapsed assertion was 2,106.32 ms against 1,500, then the same gate passed unchanged. | Preserve the elapsed-bound assertion and its values. A controlled-clock case may verify budget semantics independently. |
| 10 | Lock-order refusal messages passed, elapsed assertion was 2,794 ms against 2,000. | Preserve all refusal and deadline assertions. Record any proposed deterministic replacement for manager decision before applying it. |
| Later tracker | The first 200 ms publication returned done=false where true was expected. | Reproduce the assertion independently of elapsed-bound failures. Preserve its existing ledger key and unresolved cause. |
| Later Cursor | Cold start measured 1,062 ms against 1,000 after starting at load 4.770. Quiet retry exposed two different assertion failures. | Preserve the original timing assertion and the retry's actual failures. Start load and isolated passes establish no cause. |
| Later generator | Outer lock exited 75 before generation began. Exact later generation passed all 290 renderer tests. | Report that the waiting attempt produced no test verdict. Retain the later executed result separately. |

Original friction rows are recoverable from `1d608d673^:.bkit/friction.jsonl`. The issue input preserves the descriptions. Main-checkout private evidence under `.git/bkit-outbox/` includes the first case-5 log and its passing retry, the case-4 passing retry, and both Cursor attempts. Missing original detail stays explicitly missing.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Identify a live waiter separately from a held place | `.bkit/templates/scripts/ci/bkit-machine-lock.sh` | Read the queue scan, ticket flock and held-place branches after searching queue and holder markers. | Existing queue and jump share the authoritative ticket scan. | EXTEND | Add structured observations to this owner while preserving the existing plain queue output and slot policy. |
| Account a configured helper fallback budget | `.bkit/core/engine/commands/workflow/tests.ts` | Searched fallback timer, progress, queue, lockHolder and classifyLockOutcome in engine and workflows. Symbol lookup in the worktree was unavailable because Serena ignores worktrees, so declarations were verified by text. | `testsJumpVerb`, queue reader, `underTestsLock`, `classifyLockOutcome` and status events. No existing helper budget consumer was found. | EXTEND | Add an optional progress verb under the existing tests command and reuse the lock reader. The manager and build orchestrator consume it only when a host fallback timer exists. |
| Bounded failed-file comparison | `.bkit/core/engine/commands/workflow/tests-base.ts` | Read `testsBaseVerb`, `caseFile`, `baseVerdict`, JUnit failure selection and `runTestFile`. | Existing base comparison already resolves failed files and invokes the declared one-file script. | EXTEND | Add one separately recorded unchanged-checkout comparison to that path, preserving the existing base analysis and original gate verdict. |
| Complete checks before helper finalization | `.bkit/core/prompts/bkit-build-plan-tasks.md` | Read both implementation and remediation processes, their verdict rules and final STOP lines, and searched gate call sites. | Existing local check, final verdict and workflow-owned group and holistic gates. | EXTEND | Tighten check ownership and finalization in those sources and the build workflow. |
| Deterministic observation and diagnosis tests | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` | Read isolated cache setup, benign gate fixture, process-group cleanup and lock integration cases. Reviewed Node monotonic-clock and Vitest fake-timer documentation. | Existing gate fixtures, `junit.test.ts`, `tests.test.ts`, `tests-base.integration.test.ts` and template integration tests. | EXTEND | Keep real local boundaries where they matter and control elapsed-budget calculations without generating machine load. |

Node provides a monotonic high-resolution clock and Vitest supports explicitly advanced fake timers. Persisted observations also validate their host and clock domain before crediting an interval. [Node clock API](https://nodejs.org/api/process.html#processhrtimebigint), [Vitest timer guide](https://main.vitest.dev/guide/mocking/timers)

## Architecture & Component Changes

The template script remains the owner of queue truth. The tests command owns conservative helper accounting. The existing base comparison owns failed-file diagnosis. The build orchestrator owns helper fallback decisions, remediation rounds and formal gates.

The new optional `tests progress` verb accepts the exact run name, checkout, helper invocation identity, configured budget and a private snapshot path. It returns the observed state, credited wait, charged elapsed time and remaining budget. Initialize its snapshot before the helper starts. Successive observations credit only intervals bracketed by the same live waiting instance. Held places, old script output, ambiguous matches, missing identities, changed invocation, PID reuse, a different host or clock domain, malformed state and unreadable observations credit no time. Changes to the observed process end a wait segment. Store snapshots atomically and scope them to one helper invocation in the private outbox. A completed verdict and a live command are separate observations.

Reuse the existing script invocation in `tests-jump.ts` for structured queue reads. Preserve its approval-controlled jump behavior. Keep shared lock classification in the existing dependency direction described by the knowledge ledger. Preserve the terminal lock-status file and exit mapping used by tests and push callers.

The optional unchanged-checkout comparison on `tests base` runs each uniquely resolved failed file once through the existing declared one-file script. Give it separate logs and reports and an output section identifying its source commit, command, original case and result. Missing reports, unresolved paths and failed setup produce explicit unknown evidence. The original log, reports, status result and counts remain authoritative for the failed formal gate. The comparison cannot emit a formal passing test-run or prove that machine load caused a failure.

## Manager Operating Rule Handoff

The manager owns `tmp/v63/briefs/build-rules.md`. The build supplies this exact replacement for its fallback-timer rule in its final report. The manager applies it before using the new accounting in an active run.

> Whenever a background helper has a configured 20-minute fallback timer, initialize its private `bkit tests progress` snapshot before launching it, using that helper invocation's unique identity, exact gate run name and checkout. On each existing helper wait poll, refresh the snapshot and use its remaining charged budget to arm the host timer. Credit only verified intervals of the same live tests-lock waiter. Keep counting every unverified interval, including held queue places and repeated command invocations with a different identity. When the charged budget expires and the report remains PENDING, stop the helper and retry the step once. If it fails a second time, message the manager. Complete required checks before the final verdict and end the helper after finalization.

The shipped build workflow gives these concrete initialization, poll and expiry operations at its helper waits when a host fallback limit is configured. Builds with no configured fallback limit keep their existing wait mechanism. The build reports when this manager handoff has been applied or remains pending.

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Structured queue distinguishes a live waiter, held place, dead ticket and duplicate name while preserving plain output. | Integration | `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` | TASK 1 |
| Controlled-clock accounting credits only continuous verified wait identity and charges unknown, running and restarted invocations. | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | TASK 2 |
| Real benign contention is observed for the exact helper checkout and ends when the gate runs. | Integration | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` | TASK 2 |
| A passing diagnostic comparison preserves the original failed gate, original report bytes and failed status. | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | TASK 3 |
| Unchanged diagnostic files run once with separate evidence, missing evidence stays unknown and assertion text cannot alone classify a process timeout. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | TASK 3 |
| Helper finalization follows required checks and the workflow consumes configured timer evidence without removing its group and holistic gates. | Unit | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | TASK 4 |
| diagnostic comparison does not substitute a same-name case from another class | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 6 |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Observe and account the exact helper wait

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Extend the authoritative queue reader with structured live-wait evidence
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

- [x] **TASK 2:** Add optional helper progress accounting to the tests command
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

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Preserve failure evidence and integrate its consumers

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Add one separately recorded failed-file diagnostic comparison
  - **READ:** `docs/testing.md`: preserve formal gate results and real local test boundaries.
  - **READ:** `docs/security.md`: treat JUnit paths and messages as untrusted input.
  - **READ:** `docs/observability.md`: preserve original evidence generations and diagnostic correlation.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.ts`: extend the existing base check with an explicit optional unchanged-checkout failed-file comparison, once per unique resolvable file, using the existing one-file runner and safe path resolver.
  - **READ:** `.bkit/core/engine/commands/workflow/junit.ts`: reuse report parsing and `runTestFile`, and retain raw assertion and error detail.
  - **READ:** `.bkit/core/engine/commands/lib.ts`: retain terminal wrapper status classification.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`: use small recorded reports and benign one-file runner fixtures.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: prove diagnostic success cannot rewrite the original gate's failure.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate the optional diagnosis flag and evidence output contract through existing tooling.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** Each failed file runs at most once in the optional comparison with separate logs and results, unresolved or absent evidence is unknown, the original failed gate remains failed, the existing base verdict remains available, and all six listed tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `diagnostic comparison runs each unchanged failed file once` fails on duplicate failure cases launching duplicate file runs or unrelated passing files being run.
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `diagnostic comparison retains original reports beside its own outcomes` fails on diagnostic output replacing the original red log or report bytes.
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `diagnostic comparison keeps missing reports setup failures and unresolved paths unknown` fails on incomplete evidence being reported as a passing comparison.
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `diagnostic assertion messages cannot establish a process timeout or machine-load cause` fails on an assertion containing timeout wording or an isolated pass receiving a proven causal classification.
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `diagnostic comparison preserves a verified lock wait without a test verdict` fails on a lock give-up being converted into a failing test or a passing comparison.
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `a passing diagnostic leaves the original gate failed and its counts unchanged` fails on diagnostic success writing a passing formal test-run or clearing the original failure count.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Connect helper timing and bounded diagnosis to the build workflow
  - **READ:** `docs/architecture.md`: preserve the host, command and template responsibilities.
  - **READ:** `docs/testing.md`: keep mandatory pre-verdict checks and workflow-owned verification.
  - **READ:** `.bkit/core/.bkit/workflows.md`: use current workflow contracts and local gate ownership.
  - **READ:** `.bkit/core/.bkit/prompts.md`: use the current specialist contracts.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: initialize and consume progress observations at helper waits only when the host has a fallback limit, retain expiry and retry limits, and request the bounded diagnostic comparison in the existing red-gate Decision Pause.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: bind checks to the supplied helper identity, keep required checks before the final verdict, and end work after finalization.
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: retain required local checks, return a no-fix result through the workflow, and assign repeat formal-gate decisions to their workflow owner.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: assert the rule's actual ownership and ordering with negative controls.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update the build row and explain optional timer consumption and diagnostic evidence.
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: update the implementation and remediation rows with finalization ownership.
  - **DEPENDS ON:** 2, 3
  - **DONE WHEN:** A configured timer uses the engine's remaining charged budget, an unconfigured build keeps its existing wait mechanism, every required local check precedes final verdict, helpers finish with no extra gate after verdict, workflow group and holistic gates still execute, and all three listed tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `configured helper fallback consumes exact wait accounting and preserves unverified expiry` fails on the caller starting an unconditional fallback or crediting an unverified waiter.
    - `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `build helpers complete required checks before finalizing and stop after verdict` fails on a final verdict preceding mandatory checks or allowing a further confirming gate.
    - `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `no-fix remediation returns to workflow-owned gates and diagnostic passes retain red routing` fails on a no-change helper launching a repeated whole gate or a diagnostic pass bypassing the normal Decision Pause.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Document the proven states and hand the active timer rule to the manager
  - **READ:** `docs/technology.md`: keep fixtures within the supported runtime and runner.
  - **READ:** `docs/deployments.md`: preserve formal gates and compile generated output together.
  - **READ:** `.bkit/core/engine/commands/workflow/locks.test.ts`: retain the recorded 30 ms publication-lock fixture and inspect its exact failed behavior.
  - **READ:** `.bkit/core/engine/commands/workflow/tracker.test.ts`: distinguish elapsed-budget, expected-success and cache/receipt assertions.
  - **READ:** `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts`: preserve lock-order messages and current elapsed limits.
  - **READ:** `docs/plans/202611/logs/1052-helper-timers-build/build-input-1.md`: report each original and later incident with its actual evidence.
  - **UPDATE:** `docs/testing.md`: document controlled-clock accounting, real benign contention, retained gate evidence and bounded diagnostic comparisons.
  - **UPDATE:** `docs/observability.md`: document exact helper correlation, uncertain observations, charged elapsed time and separate diagnostic results.
  - **UPDATE:** `docs/data-schema.md`: document private helper snapshots and their lifecycle.
  - **DEPENDS ON:** 4
  - **DONE WHEN:** The task log accounts for all thirteen evidence rows above, shows the deterministic reproduction or unresolved evidence for each, preserves the original 30, 200, 1,000, 1,500 and 2,000 ms contracts, gives any requested deadline proposal to the manager before an edit, and records delivery and application state of the exact manager operating-rule handoff. The build report names any surviving uncertainty.
  - **TEST FIRST:** n/a — documentation and incident evidence analysis, with behavior covered by Tasks 1–4 and the existing unchanged deadline assertions.

<!-- bkit:task 5 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 6 start -->

- [x] **TASK 6:** A same-name test from another class can turn missing diagnostic evidence into PASS
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-base.ts:172` · **Round:** 1
  - **DONE WHEN:** Diagnostic success requires an unambiguous match to each original failed case using its name and available class/file identity. A different class or file cannot supply that match; absent or ambiguous original cases remain unknown. Preserve the original gate result and evidence.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `diagnostic comparison does not substitute a same-name case from another class` fails when the original report contains failed `SuiteA` / `works` in `tests/a.test.ts`, but an exit-zero diagnostic report contains only passed `SuiteB` / `works` in the same file: the current predicate returns PASS instead of unknown.

<!-- bkit:task 6 end -->
<!-- bkit:group 3 end -->

## Verification and Completion

Use the normal build test-first, verify, challenge and full-gate steps. After engine changes, build and commit matching `dist/`. After authored source changes, run the existing upgrade/generation path and verify each rendered host. Follow the text ceiling contract, including lowering a reduced ceiling and preserving the owner-controlled raise restriction.

Dogfood the built CLI on a fresh scratch consumer with an isolated cache. Inspect its live-wait observation, acquired-gate state, original failed result and separate passing diagnostic evidence. Keep the initial gate failed until its normal formal verification succeeds. Record any remaining incident that could not be reproduced deterministically and retain its original failure.

The final held report includes the manager operating-rule handoff, every incident's disposition and the build's required receipts. The manager owns final landing and cleanup.

## Removes

Remove the manager's unconditional fallback decision for verified wait intervals once the manager applies the supplied rule. Remove redundant helper gate launches after finalization and repeated whole-gate diagnosis by a no-fix repair helper. Replace unsupported causal guesses with explicit original and diagnostic evidence.

## Rollback Strategy

Code-only. Revert this feature's commits through the normal reviewed path. Remove only this helper invocation's private progress snapshot after its helper ends. Existing queue, terminal lock status, gate reports and workflow status remain compatible.
