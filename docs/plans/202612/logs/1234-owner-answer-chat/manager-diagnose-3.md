Verdict: FAIL
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

NORMAL — evidence recovery is the next action. The termination source is unknown, but nothing establishes that iterative instrumentation and fixes against a real boundary are required. This mode does not imply a diagnosed cause or permission to retry.

## CI Run

NOT CHECKED: local Step 12, sub-step 2 only. HEAD `06efc74ae0774b35960165b90378eca89b1d5bb8`, branch `feat/1234-owner-answer-chat`. No remote run, test or retry was requested or executed.

## Prior Attempts Reviewed

`manager-diagnose-1.md` records Group 9's explicit worker TERM at the 20-minute background-helper boundary, exit 143, and a separate mirror-test failure lacking its exception. `manager-diagnose-2.md` records Q49's completed failed gate: subprocess deadline exceptions, a conditional-expression lint error and two formatting errors. That report does not establish the cause of this interruption. Its historical detail was read selectively where tool output was capped.

The current status was parsed through all 730 rows. Earlier `directed-change` rows concern host verification and a merge pause; no `directed-fix` row was returned. Rows with `why`/`fix` were inspected. No prior timing fix is proposed again. The approach here is capture and process-outcome classification, not another fixture change or test attempt.

Rows 720–724 record the separate seven-file holistic gate PASS. Row 727 records this `tests run` call; rows 728–730 record escalation and Failure Path calls. They contain no completed `build-run-tests` result. The manager reports the Failure Path returned exit 8 and escalation used 0/2 with 0 grants; this diagnosis did not invoke counters or alter their state.

## Prior Knowledge

`machine-lock-wrapper-cancellation-keeps-foreground-owner-alive`: wrapper cancellation must preserve ownership until its foreground gate stops — applied to exclude wrapper-only termination from recovery advice.

`unit-coverage-gate-single-source-script` (decision): retain the package-script gate and coverage floor — applied to reject substituting passing subsets.

`928-tests-lock-hold-limit-enforced-by-holder` (decision): the acquiring holder enforces the default 3600-second limit — applied to separate hold time from admission. Its older description says no status file is written at expiry; current source supersedes that detail under Decision order step 3: `scripts/ci/bkit-machine-lock.sh:894` writes `held-too-long`, and `tests.ts:3807` returns no verdict/exit 4 for that outcome. Step 2 remains a pointer, not proof of present behavior.

Knowledge and decision brief queries reached `nextCursor: null`, with clean coverage of 174 and 1095 lines respectively; relevant rows were opened. An initially capped knowledge result was recovered with symptom filtering. History is not shallow. The candidate-path revert search found `73e6b09b3`, which restores the narrower documentation-only `minPushPaths`; it supplies no explanation for this interruption. No remedy reinstates that reverted relaxation.

No dependency-version or vendor-regression evidence surfaced. Version investigation and web research were not triggered. Host execution-lifetime records and OS termination records were not supplied or inspected. Serena targets the main checkout, so worktree source reads used scoped text search.

## Related Issues

NOT CHECKED: no tracker search in this local, read-only diagnosis. Prior reports are retained as earlier incidents, not proof of a matching cause.

## Failures

The supplied `build-error.md` reports outer command exit 137 after 1,827,817 ms including admission. The feature capture `tmp/1234-takeover-9/step12-gate1.log` and `build-stderr.md` contain only the direnv line and two `[bkit-tests]` startup lines, with no verdict.

Recovered evidence is partial: the manager-bound copy at the main checkout's `tmp/manage-1094/1234-step12-1-partial/gate.log` has 1631 lines/147560 bytes; `vitest-27552.xml` is empty. The log was processed completely for stage and failure markers, with relevant ranges read verbatim.

- Lines 5–24 show admission waiting through the 19-minute note. Lines 26 onward show the gate started, so this is not a queue-only attempt.
- Static checks reached completion into unit coverage: formatting passed; prose reported 0 errors and 3 warnings with `passed: true`; slop reported no new/worsened findings.
- Lines 107–1609 contain 15 passing unit-file summaries. The final captured line is a passing tracker-test case. There is no terminal failed-case marker, assertion stack, final Vitest summary, coverage result or gate result in this partial capture. Successful positive matches establish that the scan read the log; the empty JUnit and absent status result independently corroborate incomplete evidence, not success.
- Bats, awake checks and integration have no execution evidence in this invocation. The package's `&&` chain places them after unit coverage.

No named failing test is established. The diagnosis verdict below is not a formal test verdict.

## Root Cause

Not identified. Exit 137 is compatible with SIGKILL propagation; it does not identify the sender, target process or reason. The supplied host elapsed time includes a long queue wait and is not a measured test duration. It proves neither a host background-lifetime limit, memory-pressure kill, manual kill nor assertion failure.

The inspected execution chain has separate limits. `package.json:60–61` wraps the full gate in the machine tests lock. `scripts/ci/bkit-machine-lock.sh:831–895` starts its hold supervisor after acquisition, defaults to 3600 seconds plus a 10-second termination grace, and recognizes normal expiry by exit 124 plus its stopped marker. `scripts/ci/bkit-test-awake.mjs:191–226,307–311` sends TERM then KILL at that deadline and returns 124. `junit.ts:186–200` uses synchronous process execution without its own timeout and maps a returned signal to 128 plus the signal number. No inspected source establishes a 20- or 30-minute total command limit.

The reported total is shorter than the default one-hour hold even before subtracting admission. No expiry message, stopped marker or bound lock-status artifact was supplied. This weighs against normal configured hold expiry; it does not exclude the supervisor being killed externally, a historical environment override or missing tail output. Historical environment values, process tree, host lifecycle policy for this exact call and termination provenance remain unknown.

The capture boundary explains why recovered output cannot be treated as a formal result. `tests.ts:3350–3398` allocates private execution paths before admission and waits for the gate. Result extraction, sealing, status publication and compatibility-log publication follow return (`3408–3495`, `3753–3816`). Abrupt interruption before those steps can leave the private log and unfinished XML behind. This is consistent with the supplied state; it does not prove which process was killed.

The scoped three-dot branch diff contains no changes to the runner, supervisor, Vitest settings or package manifest. The affected check changes concern host-permission expectations, with no failure trace implicating them. Current `dev` has later configuration-layout changes, so the entire feature is not claimed byte-identical to current `dev`. No source regression, load-induced flake or upstream cause is established. Decision order step 3 settles the observed mechanism; step 1 bars inventing a verdict or changing limits without evidence.

## Rot Signals

observability

- observability: the invocation has neither a formal result nor termination provenance; only an unsealed partial log and empty report survived. Existing capture code publishes formal evidence only after execution returns. This evidence gap does not establish a code defect or authorize changing the capture contract.

## Recommended Remediation

BLOCKED — the interruption's cause is unknown; no code repair or automatic retry is justified by the supplied evidence.

1. Retain the manager handoff and all original/partial captures. Keep `build-error.md` and `build-stderr.md` accurate about exit 137 and unknown cause; do not create a test verdict or failure count from this report.
2. Ask the manager to recover any existing host execution completion/cancellation record and invocation-bound lock status, stopped marker or process-exit evidence. Correlate by exact command, checkout, start and process identity. Do not attribute the earlier Group 9 TERM to this attempt.
3. If the manager authorizes normal recovery within the existing allowance, resume the existing Step 12 sub-step 2 through its engine route on the unchanged tree, with the same full gate and fallback, coverage, assertions, queue/load checks, 1200-second admission waits and one-hour hold supervisor. Preserve the exact command's stdout/stderr and private execution artifacts from the start. A yielded host tool session alone does not make this mandatory foreground gate a background helper.
4. First establish that the chosen supported host execution mode can retain this foreground command through admission and execution. If it cannot within existing host limits, report that blocker; do not widen a budget, detach an untracked process, add a timer or change supervision. No retry, grant, source edit or tool change is authorized here.

## Out-of-Scope Recommendations

None. The investigation does not justify editing runner, supervisor, test, policy or configuration files. Any future capture redesign needs separate scope and exact sensitive-file approval.

## Blast Radius

Operational only if a later attempt is authorized: one normally admitted tests slot remains held through the unchanged full gate. Preserve queue order, descendant supervision and lock ownership; compatibility is unchanged. No source/API/schema change is recommended.

## Suggested Tests

None to add yet. No failing assertion has been identified. An authorized recovery must complete the existing full gate and its coverage floor, shell checks and integration stage. Earlier changed-gate passes and these 15 summaries cannot replace it.

## Verification Commands

No tests or retry commands were executed. The supported command is the existing block in `.bkit/core/workflows/bkit-build.md:1209`, including both `--gate` flags, the existing status, output paths, FID and engine-derived attempt. The same section routes exit 137 to Failure Path, not to `steps finish` with a fabricated verdict. The manager must release the present no-retry instruction before any further execution.

The latest progress line supplied by the caller remains:

Progress: █████████░ 87% · Step 10/16 Plan Verify Holistic · Attempt 6

Only this report was created. No source, status or counter edits, tests, commits, publication or security challenge were performed. No new confirmed bug or flaky case was established for a failure-ledger append.

## Hypotheses

### Hypothesis 1: a host background-lifetime limit killed the command

#### Reason

The outer result was 137 and a prior Group 9 attempt was manually terminated at a helper boundary. Neither fact identifies this invocation's termination source.

#### Act

Read the supplied error/capture, both prior diagnoses and current runner chain; no host lifecycle record was supplied.

#### Observe

`build-error.md`: "The build-run-tests attempt 1 command exited 137 after 1,827,817 ms including admission. No verdict or final runner report was recorded. Cause unknown."

#### Result

INCONCLUSIVE — no bound host deadline or cancellation event proves this cause. No earlier timeout remedy is reapplied.

### Hypothesis 2: the tests-lock hold supervisor expired normally

#### Reason

The full gate is supervised after it acquires a slot.

#### Act

Read the supervisor's configured default, termination sequence and result classifier against the captured output.

#### Observe

`scripts/ci/bkit-machine-lock.sh:831`: `_lsl_run_seconds LOCAL_STACK_LOCK_HOLD_S 1 3600`

`scripts/ci/bkit-machine-lock.sh:894`: `_lsl_run_write_status held-too-long "$_lsl_run_wait_ms" "$_lsl_run_held_ms"`

`scripts/ci/bkit-test-awake.mjs:310`: `if (await held) return 124;`

#### Result

INCONCLUSIVE — normal default expiry is inconsistent with the supplied total duration and expected result shape, but the historical environment and bound supervisor status are unavailable. External interruption of the supervisor remains possible. No limit change is proposed.

### Hypothesis 3: a test assertion failed and explains exit 137

#### Reason

This was a required test gate, but an interrupted output stream need not include a completed test result.

#### Act

Scan the entire recovered capture for file summaries and failed-case markers; inspect the empty XML, stage chain and journal.

#### Observe

`gate.log:898`: ` ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (296 tests) 453267ms`

`gate.log:1609`: ` ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (112 tests) 20703ms`

`gate.log:1631`: `     ✓ writeLabels creates missing next:* label on linear before updating issue labels and state 331ms`

#### Result

INCONCLUSIVE — no failed assertion is established; partial passing output also cannot prove overall success. The old Q49 failures are not evidence that those cases failed here.

### Hypothesis 4: this was only an admission timeout, with no tests executed

#### Reason

The capture contains admission waiting notes through 19 minutes under a 1200-second budget.

#### Act

Read the stage transition after the waiting notes and the current package gate chain.

#### Observe

`gate.log:26`: `> @cbartens/bkit@6.3.0 bkit:gate:static-unit /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat`

`gate.log:96`: `> @cbartens/bkit@6.3.0 test:coverage:unit /Users/christian/Documents/GitHub/bkit/.worktrees/1234-owner-answer-chat`

#### Result

REFUTED — static checks and unit tests ran after admission. Queue time must remain separate from test time; no completed span establishes their exact split.

### Hypothesis 5: incomplete publication means the passing unit summaries can be promoted to a gate result

#### Reason

The recovered private output contains passing summaries but the named compatibility log has no completed result.

#### Act

Trace private execution, post-return sealing/publication and the workflow's exit routing.

#### Observe

`tests.ts:3753`: `// Publish compatibility views only after private sealing and formal row publication complete.`

`.bkit/core/workflows/bkit-build.md:1215`: `   - **If** exit 81 → end turn, re-run this block.`

`.bkit/core/workflows/bkit-build.md:1216`: `   - **Else** → **Failure Path**.`

#### Result

REFUTED — partial output cannot supply a formal verdict or establish later tiers. Preserve the handoff; normal authorized recovery must retain the full gate. No prior fixture change, reverted relaxation or security review is repeated.
