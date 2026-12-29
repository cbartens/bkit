Verdict: FAIL
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning
NORMAL — the termination is localised to the reported worker TERM; the mirror failure lacks its error detail. Evidence recovery is needed before a code fix; there is no basis yet to require iterative instrument-fix-reverify (SOAK).

## CI Run
NOT CHECKED: this assignment concerns a local mandatory changed-file gate, not a remote CI run. No new run or test was requested or executed.

## Prior Attempts Reviewed
Group 9's task log records an initial 23-failed/209-passed run from stale Codex standard-form fixtures; parity checks also retained plain-program representatives. Later fixture/representative changes produced the recorded 232/232 pass. Those address owner-answer expectations, not the mirror test.

The same log records two earlier gates stopped at 20 minutes with exit 143; a host retry had 7831 passes and two failures, then stopped during the named stage. The prior shared-checkout error was `git branch --show-current did not finish within 1 ms (the running test remaining time)` as recorded in that log; its cause cannot be inferred from the final child command. Install parity assertions at lines 1111/1137 were stale and the current diff corrects those expectations. The manager reports subsequent independent 240- and 10-test passes; their raw runner results were not supplied here. Neither establishes this gate's result.

The complete status file was queried for directed-fix and why/fix fields. No `directed-fix` row was returned by JSON selection or independent text search (positive control `workflow-started` succeeded). Existing directed-change rows concern host verification and the earlier blocked merge, not a timeout fix. Earlier task logs and gate reports were inspected selectively; large combined outputs were truncated, so historical coverage is partial. This diagnosis changes approach by classifying limits and missing evidence rather than repeating a gate or widening a timeout.

## Prior Knowledge
machine-lock-wrapper-cancellation-keeps-foreground-owner-alive: cancellation must retain lock ownership until the foreground gate stops — applied to avoid recommending wrapper-only termination.

724-tests-changed-lock-wait-exit-81: wait budget and lock outcome are distinct from gate failure — applied to classify this acquired run.

1225-load-wait-shares-host-budget-exit-81: load admission can return 81 without starting tests — applied as a pointer, not proof that admitted tests cannot later encounter load.

Ledger queries completed with nextCursor null and clean coverage (knowledge 174 lines; decisions 1095 lines); summaries were filtered by the symptom before relevant rows were opened. Revert search on the candidate test/config/gate files returned no matching revert; known file history was readable and a broader revert search succeeded. History is not shallow. No proposed remediation re-applies a reverted commit.

Serena could not activate this worktree (`Tool 'activate_project' is not active`) or extract its test symbols; bounded text reads were used. Web and dependency-version research were not triggered: no evidence establishes an upstream or version regression. No dependency change is recommended.

## Related Issues
NOT CHECKED: no remote issue search was performed. Local failure-ledger query found `gate-changed-related-run-saw-pre-task-10-owner-ask-globs`, a different earlier #1234 failure with stale owner-answer rows; it does not establish the mirror failure's cause.

## Failures
1. Captured gate: `shared-checkout.integration.test.ts (10 tests | 1 failed) 376050ms`; the named mirror test failed at 64983ms. There is no assertion diff, exception, stack trace or final Vitest summary in the supplied raw output.
2. The mandatory changed gate was subsequently terminated: `exitCode: 143`, `verdict: FAIL`, `lockHolder: null`. Manager evidence identifies the worker's explicit TERM at 20 minutes. This is separate from the earlier test failure.
3. Named/static stages have no completion evidence for this invocation. Targeted passes cannot close the mandatory gate.

Latest status span: started 2026-12-22T01:16:26.258Z, ended 01:36:30.094Z, testMs 1201484, lockWaitMs 624, outcome acquired, slots 2. No tests, code, workflow status, ledger rows or commits were written during this diagnosis; only this report was created. The caller should record the observed incomplete-gate incident and unclassified mirror failure in normal bookkeeping; do not label machine-load flakiness as confirmed.

## Root Cause
Termination: the worker applied the background-helper 20-minute timer to the foreground mandatory gate. The attachment's worker rule (line 391) explicitly says `give background helpers a 20-minute timer (one retry)`. `.codex/agents/bkit-build-plan-tasks.toml:114` requires the changed gate; `.bkit/workflows.md:1340` gives the tests-lock holder its own default 3600-second bound. A yielded tool session does not change the command's purpose. Decision order step 3 settles the command class and configured limits; step 1 forbids bypassing the gate or widening a budget. Correcting that classification uses the existing gate limit, not a larger user budget.

Mirror test: NOT DIAGNOSED. Its explicit `vi.setConfig({ testTimeout: 60_000 })` at `.bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts:21` overrides the setup's ordinary local integration default (180000ms). The 64983ms duration is consistent with exhausting that limit but does not prove timeout, load, a failed assertion, or the failing operation. The body at lines 341–357 chains fixture setup, workflow operations, mirror, close and final content checks. No pinpoint from this invocation selects one.

The shared-checkout test, timeout settings and changed-gate runner have no diff against dev in the inspected candidate paths; the uncommitted changes affect Codex owner-answer policy and fixtures. This is not proof of independence: the test imports the command registry and Vitest's related traversal legitimately includes broad dependencies. No last-passing remote CI baseline was established.

Limits are separate: BKIT_LOCK_WAIT_S/LOCAL_STACK_LOCK_WAIT_S=1200 bound admission waiting; LOCAL_STACK_LOCK_HOLD_S defaults to 3600 once the tests lock is acquired; the test's own limit is 60000ms. Parent confirms current direnv leaves HOLD_S, HOLD_GRACE_S and CI unset (current evidence, not a historical environment capture). A real lock hold expiry is classified through held-too-long status and exit 124/engine exit 4, unlike this recorded 143/FAIL. Acquired status with 624ms wait refutes lock-wait expiry. No historical CPU/load sample was captured, so runtime contention remains unknown.

## Rot Signals
observability, tests, docs-drift

- observability: termination left the captured report without the failed test's error details or later-stage results; that prevents a causal diagnosis.
- tests: this test chains several real Git/workflow operations under one explicit 60-second budget; a late child can inherit only 1ms, as the prior task log records, without identifying which preceding operation consumed the budget.
- docs-drift: docs/testing.md:724 says file-specific limits go through localLimit; this test uses a bare 60000ms limit. This mismatch is observed, but does not authorize raising it or establish the current failure's cause.

## Recommended Remediation
BLOCKED — the mirror test's causal error is missing; no code fix is justified by the captured output.

1. Preserve the open Group 9 gate and this invocation's failure. In `build-plan-tasks-9-log.md`, subsequent bookkeeping should distinguish the failed test from worker cancellation and keep static verification unfinished.
2. For the next manager-authorized mandatory gate, retain existing per-test limits, load admission, lock wait budget and the existing 3600-second hold supervisor. Do not add a 20-minute background-helper kill to that foreground gate. Do not change HOLD_S, slots, test timeouts, retry counters, approvals or sensitive config. This report authorizes no retry.
3. First recover any existing complete runner/JUnit evidence for the exact failed invocation. The supplied captured output has none. If unavailable, the manager must authorize a bounded evidence-producing run on the unchanged tree before selecting a source fix. A passing narrow rerun leaves this gate failed and the original cause unknown.
4. `shared-checkout.integration.test.ts:21,341–357` was named in the supplied investigation inputs: retain its assertions and limits pending evidence. Investigate the operation named by the actual error, then propose the smallest causal fix. Do not pre-emptively wrap 60000 in localLimit or alter timeout configuration.

## Out-of-Scope Recommendations
None. No unrelated changes are proposed. Broader fixture timing policy/doc alignment requires its own review; this diagnosis does not prescribe that change.

## Blast Radius
Operational only: allowing the mandatory foreground gate to finish under its existing supervisor holds one tests slot until completion or the existing hold limit; compatibility preserved. Background helper bounds remain unchanged. No public contracts, host policy or source behavior is changed. Tests-lock cancellation must continue to cover descendants and retain ownership; never terminate just its wrapper. A later source fix needs a fresh caller/blast-radius review.

## Suggested Tests
No new test is justified yet. Preserve all ten shared-checkout cases and existing Codex parity coverage. On an authorized diagnostic run, collect the mirror case's actual exception/assertion and stage results with existing limits. Then verify any eventual causal fix against the failing case, full shared-checkout file and mandatory changed gate. No retry was run here.

## Verification Commands
For the caller after explicit release of the current no-retry instruction: the unchanged workflow command is `BKIT_LOCK_WAIT_S=1200 LOCAL_STACK_LOCK_WAIT_S=1200 direnv exec . node_modules/.bin/bkit tests changed --fallback=bkit:gate:static` from this worktree. Preserve any helper identity already required by the active workflow. Let the existing lock supervisor govern hold time; save complete stdout/stderr and any existing test reports. Do not substitute a direct runner pass for this gate. No test command was executed in this diagnosis.

Snapshot inspected: HEAD `96b48c5e97f79b8c299c2de810785835b8e0d268` with existing uncommitted Group 9 changes preserved.

Progress: ███████░░░ 72% · Step 7/16 Plan Execute · Group 9 of 10

## Hypotheses

### Hypothesis 1: the gate reached its configured hold deadline

#### Reason
Exit 143 arrived near 20 minutes, which could be mistaken for the gate limit.

#### Act
Read the raw gate output, status span, worker budget instruction and tests-lock contract.

#### Observe
`exitCode: 143`
`verdict: FAIL`
`lockHolder: null`
`.bkit/workflows.md:1340`: `A run that took the tests lock holds it at most LOCAL_STACK_LOCK_HOLD_S seconds (default 3600).` (Markdown code delimiters omitted.)
Manager supplied the explicit worker TERM cause.

#### Result
REFUTED — cancellation at the helper timer is not the configured hold-limit outcome. The bounded correction changes command classification, not a timeout or prior reverted code.

### Hypothesis 2: lock contention exhausted the 1200-second budget

#### Reason
Both lock-wait environment variables were set to 1200.

#### Act
Read the exact latest tests-changed span and lock classification contract.

#### Observe
`"testMs":1201484,"lockWaitMs":624,"outcome":"acquired","slots":2`

#### Result
REFUTED — the gate acquired its slot promptly and ran tests. No retry of an earlier lock fix is proposed.

### Hypothesis 3: the mirror test exhausted its own 60-second limit

#### Reason
The observed duration is near the explicit per-file limit, and the prior task log reports a remaining-time child deadline error in this file.

#### Act
Read test configuration, test body and synchronous-child deadline setup without rerunning tests.

#### Observe
`[bkit-tests]      × debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 64983ms`
Source: `vi.setConfig({ testTimeout: 60_000 });`

#### Result
INCONCLUSIVE — plausible, but the current error/stack is absent. Wrapping the literal in localLimit would raise the budget without causal evidence; not recommended and not justified by earlier passes.

### Hypothesis 4: load caused the mirror failure, or the mirror assertion exposed a feature regression

#### Reason
The file runs a chain of real subprocesses; either timing or functional failure is possible.

#### Act
Compare the captured signal with prior attempt notes and current candidate-file diffs.

#### Observe
`[bkit-tests]  ❯ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests | 1 failed) 376050ms`
The captured output contains no assertion or stack after that failed-test line before termination.

#### Result
INCONCLUSIVE — no operation-level timing, historical load or assertion evidence selects either cause. Independent passes do not prove load or correctness in the failed invocation. No earlier fix is re-applied.

### Hypothesis 5: independent green tests satisfy the mandatory changed gate

#### Reason
The manager reports 240 and 10 independent passes after fixture fixes.

#### Act
Read task-runner step 10, changed-gate stage order and captured final result.

#### Observe
`[bkit-tests]  ELIFECYCLE  Command failed with exit code 143.`
`gate: bkit:gate:changed`
`verdict: FAIL`

#### Result
REFUTED — the mandatory gate remains incomplete/failed, with no completed static-stage evidence for this invocation; no gate bypass or silent retry is justified.
