Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 1

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/985-install-settings-merge-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 10 | `tests/shell/bkit-rotate-gh-token.bats` "runs no bkit-secrets.mjs from a folder outside the trusted checkouts" | no row | file missing |
| 11 | `.bkit/core/engine/install/write.test.ts` "writeTier2JsonContained — retired settings entries > a moved bkit hook command holding a Unicode line separator is named on one line in the advisory and the removed line" | red | passed |

## Gaps

- Task 10 `not-green` — `tests/shell/bkit-rotate-gh-token.bats` does not exist — Fixable: true — log: TASK 10: `tests/shell/bkit-rotate-gh-token.bats` `runs no bkit-secrets.mjs from a folder outside the trusted checkouts` — not-green — Fixable: true

## Unproven

- Task 10 `tests/shell/bkit-rotate-gh-token.bats` "runs no bkit-secrets.mjs from a folder outside the trusted checkouts" — no tests step recorded a red for it (`bkit tests red --group=4`); the owner answers it at the end of the build
