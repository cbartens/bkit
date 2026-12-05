Verdict: PASS
Failures: 0
Fixable: false
Tasks: 28
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 10

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Inputs read: `build-brief-10-1.md` (the Group 10 brief for TASK 28; no `Deviations` section), `build-diff-10-1.md` (one line: no change in `cb6709b26...HEAD` outside `docs/plans/**`), `build-plan-tasks-10-log.md` (`DONE — TASK 28`, no code change), `build-tests-green-10-1.md`, `build-plan-current.md` (`Verdict: PASS`, `Affected: 0`), `.agents/rules.md` from `bkit:end` on, `.agents/docs.md`. No earlier `build-plan-verify-10-*.md` exists.
- The diff is empty, so I judged TASK 28 against the committed test and code. `git status --porcelain` shows no working-tree change to `.bkit/core/engine/install/shell-permissions.test.ts`, `.bkit/core/engine/install/shell-permissions.ts` or `.bkit/core/hooks/`. The test file was last changed in `9d904f4ef`.
- Decision records via `bkit decisions answers`: `build-decision-1-6.md` (owner, `assumed: false`) answers Tasks 19-22 and creates fix tasks 29-31. A `grep` of `build-decision-1-1.md` to `1-6.md` for `npm publish` and Task 28 found nothing. No record names TASK 28, and none was needed.
- Test-first audit `build-tests-green-10-1.md`: `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. It has no `Updated tests` or `Already landed` sections, so no test was loosened. Its `Taken over` section lists one test, which I judged as a new planned test of TASK 28:
  - TASK 28 `.bkit/core/engine/install/shell-permissions.test.ts:195` `shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool`, taken over from TASK 14. The rewrite moves `npm publish` from the refused-once list (expected `allow`) to the hard list (expected `deny`). That matches `Derived Test Matrix` row 175 (`npm publish` ... are hard denies) and rows 242 and 277. The test calls the real `buildClaudeShellPermissions` and runs each command through a local glob matcher (`evaluateClaudeBash`, :115-133). It would fail if a refused-once command such as `git reset --hard`, `git stash drop` or `gh release delete v1.0.0` got a deny row. It would also fail if the generator dropped the deny row for any of the five hard commands, or if more than one non-`Bash(` deny entry appeared. It does not use `vi.mock` or `vi.spyOn`: the file imports only `describe`, `expect` and `it` from vitest, and a `grep -c` for `vi.` returned 0.
- `npm publish` is a hard deny in the guard code. `shellDenyTable` in `.bkit/core/hooks/guardrails-deny.js:45-52` has a `package-publish` row (`pnpm`, `npm`, `bun` with operand `publish`). `hardRule` (:243) matches it, `denyRule` (:301-302) returns it, and `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js:965-966` returns it as `{ tier: "deny", table: "hard" }`. The generated backstop row `Bash(npm publish:*)` is in `.claude/settings.json:236`, and `CANONICAL_REPRESENTATIVES` in `.bkit/core/engine/install/shell-permissions.ts:440` expects `npm publish` → `deny`.
- The docs say the same thing. `.bkit/core/.bkit/providers.md:288` lists "package publish" under "hard deny (every time, on every host)". `.bkit/instructions.md:9449` lists package publish under the hard-deny tier, and `### deny-publish` (:9786-9795) is `tier: deny` with `Bash(npm publish:*)`. No doc lists publish as refused once.
- The permission-mode tool deny row is still left out. `buildClaudeShellPermissions` (`shell-permissions.ts:234-237`) builds only `Bash(` rows from the deny table, and a `git grep` for `ExitPlanMode`, `permission-mode` and `permissionMode` in that file found nothing. TASK 14's `DONE WHEN` allows the row to be left out as long as the build surfaces it, and `build-plan-verify-5-3.md:34` already did that. The test's `toBeLessThanOrEqual(1)` allows zero, so this is not a TASK 28 gap.
- Checks run this attempt:
  - `pnpm -s exec vitest run .bkit/core/engine/install/shell-permissions.test.ts --reporter=verbose` reported `Test Files  1 passed (1)`, `Tests  8 passed (8)`, including `✓ .bkit/core/engine/install/shell-permissions.test.ts > shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool 1ms`.
  - As a cross-check of the runtime tier, `pnpm -s exec vitest run .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts --reporter=verbose -t "publish"` reported `Tests  1 passed | 29 skipped (30)`, including `✓ ... > hard tier › publish, gh repo delete, text ceiling raise and manage end are refused 4ms`.
- Mandatory checks: `Derived Test Matrix` row 277 names TASK 28, and its test is in TASK 28's `DONE WHEN`. No task broke a test. No `Documentation Updates` row names TASK 28. `docs/observability.md` does not apply, because the group changes no code.
- I wrote no `docs/failures.jsonl` rows, because I found no bug or flaky test. No host refused any call.

## Identified Gaps Log

None
