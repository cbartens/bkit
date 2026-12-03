Verdict: CONCERNS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

NORMAL: the gate log names each failing file, line and rule, so the cause is localised. The fix is not yet concrete because no diagnose subagent could read the code (see Failures).

## CI Run

NOT CHECKED: local gate run only (`bkit:gate:static-unit-integration`, attempt 1); no CI run exists for this branch.

## Prior Attempts Reviewed

None

## Prior Knowledge

NOT CHECKED: this diagnosis is taken from the gate log alone, per the manager's instruction carrying owner option A.

## Related Issues

None

## Failures

This diagnosis comes from the Step 12 gate log (`run-tests-1.md` lines 64-70), not from a diagnose subagent's reading of the code. Two `bkit-debug-failure-diagnose` subagent attempts were stopped by an API safeguard before writing a report (request ids `req_011CheYVRGbyKYAaetgHwqgk` and `req_011CheYbsu9ufDa4242ufZ53`). A third attempt was stopped by the orchestrator at the manager's request. The owner chose option A: the diagnosis is the seven findings below, word for word. The gate stopped at `bkit ci slop` (base 838948cdc), so no unit or integration test ran.

Net-new findings against 838948cdc (added 8, resolved 1, worsened 0, net findings 5):

- `.bkit/core/engine/install/project-docs.ts:729` defensive.empty-catch: Found 2 empty catch blocks
- `.bkit/core/engine/install/project-docs.ts:997` defensive.empty-catch: Found 2 empty catch blocks
- `.bkit/core/engine/install/project-docs.ts:986` defensive.error-obscuring: Found 2 error-obscuring catch blocks
- `.bkit/core/engine/install/project-docs.ts:1114` defensive.error-obscuring: Found 2 error-obscuring catch blocks
- `.bkit/core/engine/install/project-docs.ts:786` structure.pass-through-wrappers: Found 1 pass-through wrapper
- `.bkit/core/engine/install/project-docs.atomic.test.ts:37` defensive.error-obscuring: Found 1 error-obscuring catch block
- `.bkit/core/engine/audits/templates/templates-content.test.ts:1407` structure.pass-through-wrappers: Found 1 pass-through wrapper

## Root Cause

Each finding is in a file this build changed (group 8, Tasks 26-29, plus the Task 27 test), so each is net-new. The checks that run per group (`bkit:gate:changed`) skip `slop:delta`, so the findings first appeared in the full gate. The code-level cause of each finding is not diagnosed here: the remediator reads the code at each listed line.

## Rot Signals

debt: seven net-new slop findings in files changed by this build.

## Recommended Remediation

For each of the seven findings above, fix the root cause in place, keeping behaviour identical:

- Empty catch (`project-docs.ts:729`, `:997`): handle or report the caught error in code; no empty catch.
- Error-obscuring catch (`project-docs.ts:986`, `:1114`, `project-docs.atomic.test.ts:37`): keep or surface the original error; do not replace it with a generic value.
- Pass-through wrapper (`project-docs.ts:786`, `templates-content.test.ts:1407`): remove the one-line forwarding function within the file by calling the wrapped function directly, or give the wrapper real work.

Limits: no lint disables, no per-file opt-outs, no skips, no swallowed errors. Do not delete, move or merge files, and do not rewire callers across files to clear a structural finding. If a finding seems to need an opt-out or a structural move, stop and report its exact text to the manager. Keep the behaviour pinned by the tests: a failed map, link or index write keeps the original bytes; the tag read falls back to `.git/refs/tags` and `.git/packed-refs`; the unreadable-row warning stays.

## Out-of-Scope Recommendations

None

## Blast Radius

Localised: the three files named above. The helpers at the findings are used inside those files; check callers before removing a wrapper.

## Suggested Tests

No new tests. The existing tests for Tasks 26-29 and 30 in `project-docs.test.ts` and `project-docs.atomic.test.ts`, and the Task 27 test in `templates-content.test.ts`, must stay green.

## Verification Commands

- `SLOP_BASE_REF=838948cdc node_modules/.bin/bkit ci slop` must report 0 added.
- `pnpm bkit:test:file .bkit/core/engine/install/project-docs.test.ts`
- `pnpm bkit:test:file .bkit/core/engine/install/project-docs.atomic.test.ts`
- `pnpm bkit:test:file .bkit/core/engine/audits/templates/templates-content.test.ts`

## Hypotheses

### Hypothesis 1: The seven findings come from code added in group 8 and the Task 27 test

#### Reason

The findings sit in the files group 8 changed, and `bkit:gate:changed` skips `slop:delta`.

#### Act

Read the gate log lines 64-70 of `run-tests-1.md`.

#### Observe

`added 8, resolved 1, worsened 0; net findings 5, net score 13.20` against base 838948cdc.

#### Result

INCONCLUSIVE — the log names the files and rules; the cause at each line is for the remediator to confirm in the code.
