Verdict: PASS
Failures: 0
Fixable: false
Tasks: 25, 27
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 9

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-9-1.md`: `CONCERNS`, one gap on Task 27 (`decisions apply --by=manager` never read `--reason`). `build-plan-gaps-remediate-9-1-log.md` logs it as fixed.

## Notes

- **Task 27, gap closed:** in scratch checkouts, `dist/cli.js decisions apply --by=manager` now gives exit 7 and writes no row when the reason names `.bkit/allowlist.json` or `allowed-domains`. This held for `Fix now` on a sensitive-file item, `Fix now` on an ordinary gap, two answers of which one is `Stop`, and a plan review's `Accept`. Other spellings of the names (`./`, a backslash, capitals) are refused too.
- **Task 27, other paths:** the file or the block in the question or in a plan review's list gives exit 7, and so does `decisions record` for the question, the reason and the artifact. `.agents/context.md` without the block stays with the manager in `apply`, `record` and a plan review.
- **Limit of the new check, as ordered:** a reason that merely mentions `.claude/settings.json` or `.github/workflows/ci.yml` is still accepted. `Stop` on an ordinary gap is accepted with a reason that names the allowlist. `Stop` on a sensitive-file item is the owner's, also with a plain reason, so the new check does not cause that.
- **Pattern:** `OWNER_ONLY_PROTECTED_PATH` in `dist/` has the same source text and flags as at `8cf2953c4` and as in the current source. Over 15642 tracked files, nothing is lost and nothing is new against `8cf2953c4`. Against `937087c2a`, only `.bkit/allowlist.json` is new.
- **Task 25:** `CASE_TEST` has not changed since attempt 1, which tried all 16 hook test files. That probe was not repeated; the three planned tests pass.
- **Checks run:** `decisions.test.ts`, `open-decision.test.ts` and `summary.test.ts`, 654 of 654 passed. `oxlint` and Prettier on the five changed source and test files, `pnpm typecheck` and `pnpm bkit:text:ceiling check` (6095, 89731, 59146) passed.
- **Not run:** `node dist/cli.js tests changed --fallback=bkit:gate:static`, which the permission check refused earlier. No build was run. A full comparison of the two `dist/` files with freshly compiled source failed on the probe's own TypeScript call and was not completed; the `dist/` diff shows the same changes as the source, and the behaviour above was measured on `dist/`.
- **Nothing loosened:** the test files only gained lines since `937087c2a`, and no guard, must-block case or text ceiling changed. The test-first audit has no gaps, unproven, taken-over or updated tests. The remediation's extra test, `apply --by=manager refuses a reason that names the network allowlist`, is not in that audit; its red run is known from the remediation log only.
- **Sensitive files:** `build-decision-1-1.md` Q1 (owner, Q26 A) covers `open-decision.ts` and `decisions.ts`.
- **Outside the tasks, no gap:** the refusal text of `decisions record` still lists the owner-only file kinds without the network allowlist.

## Identified Gaps Log

None
