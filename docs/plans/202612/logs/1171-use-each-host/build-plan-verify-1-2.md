Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 4, 5
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-1-1.md`: CONCERNS, 2 gaps (TASK 3 Codex root-delete rule dropped the `/*` roots; TASK 5 row coverage true by construction), tasks 1, 2, 4 satisfied.
- `build-plan-gaps-remediate-1-1-log.md`: both gaps marked DONE (header `Verdict: FAIL`, `Fixed: 2`); it named the planned-test rewrite for TASK 3 as work for the tests step. No tests step ran after it (`status.jsonl` goes from remediation straight to `tests green` and this verify).

## Notes

- Judged against `build-diff-1-2.md` and commit `ae50980b3` (the remediation); the brief has no `Deviations` section and there are no decision records. Working tree code is unchanged since that commit (only log files differ).
- Test-first audit `build-tests-green-1-2.md`: `Enforced: true`, `Verdict: CONCERNS`, `Gaps: 1`, `Unproven: 0`. Its one gap (TASK 3 `not-green`, `Fixable: true`) stands as logged below. No `Taken over`, `Unproven`, `Updated tests` or `Already landed` sections. `build-tests-red-1-2.md`: all 11 planned tests red, no gaps.
- I ran no tests. The audit's run of `shell-permissions.test.ts` (start 23:03:41, after the remediation commit at 23:03:30) shows 16 passed, 1 failed; the other planned tests in `cloud-env.test.ts` and `modules/index.integration.test.ts` are reported passed. The remediation changed no rendered host file other than `.codex/rules/bkit.rules`, so `index.integration.test.ts` § permissions-parity is unaffected.
- I ran `codex execpolicy check --rules .codex/rules/bkit.rules` (codex on `PATH`): `rm -rf '/*'` and `git push --force origin HEAD` are `forbidden`, `rm -rf /tmp/x` has no match.
- TASK 1, 2, 4 still satisfied after the remediation refactor (per-row entry builders); their tests pass and `verifyShellPermissionParity()` returns `[]` in the passing tests.
- TASK 5 now satisfied: `verifyShellPermissionParity` counts a row as rendered on a host only when that host's builder emitted entries for it and the built output carries every one (`renderedOn`), so a builder that emits nothing for a row yields a finding. All three TEST FIRST tests pass, plus the remediation's new test `the parity check reports a table row that a host's built output carries no entry for`.
- TASK 3 not ticked: the code gap from attempt 1 is fixed (`codexSpecsForDenyRule` adds `rule.rootGlobs`; the four `/*` canonical rows carry `hostSurface: { codex: "deny" }`), but its TEST FIRST test still fails on the contradicting assertion at line 379, so DONE WHEN ("the tests below pass") is not met. Only the tests step may change that planned test.
- The repo's own `.claude/settings.json` and `.opencode/opencode.json` still carry old `/*` root rows; that is TASK 7 (group 2).

## Identified Gaps Log

1 gap.
TASK 3: `.bkit/core/engine/install/shell-permissions.test.ts` `codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples` — not-green — the code now follows the plan (the Codex root-delete pattern carries every root glob, including `/*`, `~/*`, `$HOME/*`, `${HOME}/*`), but the planned test still asserts `expect(JSON.stringify(rmRoots[0])).not.toContain("/*")` at line 379, which contradicts TASK 3 UPDATE (`[<every root glob of the row, as a literal token>]`); the tests step drops that one assertion and keeps the rest — Fixable: true
