Verdict: PASS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning

NORMAL: the gate log names the file, line, column and rule, and the fix is one expression.

## CI Run

NOT CHECKED: local gate run only (`bkit:gate:static-unit-integration`, attempt 2); no CI run exists for this branch.

## Prior Attempts Reviewed

None

## Prior Knowledge

NOT CHECKED: this diagnosis is taken from the gate log alone, per the manager's instruction carrying the owner's answer A.

## Related Issues

None

## Failures

This diagnosis comes from the Step 12 gate log (`run-tests-2.md`), not from a diagnose subagent's reading of the code. The diagnose subagent for this attempt was stopped by an API safeguard before it wrote a report (request id `req_011CheZtSpdLjwbsPuYSQuEN`). The owner chose option A, and the manager relayed it, so the diagnosis is written from the gate log only.

Failure, word for word from the lint step of `bkit:gate:static-unit-integration`:

- `.bkit/core/engine/audits/templates/templates-content.test.ts:1680:22: error vitest(no-conditional-in-test): Avoid having conditionals in tests.`

The slop check passed this round (net findings 0). The lint step stopped the gate, so no unit or integration test ran at the gate.

## Root Cause

Slop fix 7 (round 1) removed the function `listShippedFormYamlFiles` from `templates-content.test.ts` and inlined it at its only call site. The inlined body contains `f.endsWith(".yml") || f.endsWith(".yaml")` inside the `.filter` callback at line 1680. The `||` is a conditional inside a test, which the rule `vitest(no-conditional-in-test)` denies.

## Rot Signals

None

## Recommended Remediation

In `.bkit/core/engine/audits/templates/templates-content.test.ts` at line 1680, replace the callback condition with one regex test, for example `.filter((f) => /\.ya?ml$/.test(f))`. Keep the `.sort()` and the `toEqual(["bkit-bug.yml", "bkit-feature.yml", "bkit-task.yml"])` assertion unchanged.

Limits:

- Do not bring back a helper function (that is slop finding 7 again).
- No lint disable and no per-file opt-out.
- No conditional of any kind in the test body.

## Out-of-Scope Recommendations

None

## Blast Radius

Localised: one expression in one test file. The set of files the filter matches stays `.yml` and `.yaml`.

## Suggested Tests

No new tests. The existing test "filing starters expose exactly Feature Task and Bug types and labels" must stay green.

## Verification Commands

Run before the gate, one command per call:

- Lint on that file: `pnpm exec oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/audits/templates/templates-content.test.ts` must report no errors.
- `SLOP_BASE_REF=838948cdc node_modules/.bin/bkit ci slop` must report no net-new findings.
- `pnpm bkit:test:file .bkit/core/engine/audits/templates/templates-content.test.ts`
- `pnpm bkit:test:file .bkit/core/engine/install/project-docs.test.ts`
- `pnpm bkit:test:file .bkit/core/engine/install/project-docs.atomic.test.ts`

## Hypotheses

### Hypothesis 1: The lint error comes from the inlined `||` left by slop fix 7

#### Reason

The error line is the `.filter` callback, the code that replaced the removed helper.

#### Act

Read the lint line in the gate log of attempt 2.

#### Observe

`.bkit/core/engine/audits/templates/templates-content.test.ts:1680:22: error vitest(no-conditional-in-test): Avoid having conditionals in tests.`

#### Result

CONFIRMED — the log names line 1680 and the rule; the remediator confirms the expression in the code.
