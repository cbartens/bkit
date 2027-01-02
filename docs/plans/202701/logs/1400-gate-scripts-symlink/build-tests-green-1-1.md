Enforced: true
Verdict: CONCERNS
Gaps: 2
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202701/1400-gate-scripts-symlink-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` "every template script with a start check runs through a symlinked folder" | red | not passed |
| 1 | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` "every bkit-own script with a start check runs through a symlinked folder" | red | not passed |
| 1 | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` "a start check that cannot resolve its path does not pass" | red | passed |
| 2 | `scripts/gate/bkit-gate-changed.test.mjs` "a test reported by related is left out of named" | red | passed |
| 2 | `scripts/gate/bkit-gate-changed.test.mjs` "the gate leaves out only what a passing related run reported" | red | passed |
| 2 | `scripts/gate/bkit-gate-changed.test.mjs` "the template gate leaves out only what a passing related run reported" | red | passed |
| 3 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "slop settings ignore the spike folder" | red | passed |
| 4 | `.bkit/core/engine/install/modules/core.integration.test.ts` "replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, once" | red | passed |

## Gaps

- Task 1 `not-green` — "every template script with a start check runs through a symlinked folder" failure: expected [ …(8) ] to deeply equal [ Array(1) ] — Fixable: true — log: TASK 1: `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `every template script with a start check runs through a symlinked folder` — not-green — Fixable: true
- Task 1 `not-green` — "every bkit-own script with a start check runs through a symlinked folder" failure: expected [ …(9) ] to deeply equal [ Array(1) ] — Fixable: true — log: TASK 1: `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `every bkit-own script with a start check runs through a symlinked folder` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/audits/templates/ci-scripts.test.ts`

```
    692|       );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/templates/ci-scripts.test.ts > start checks of the shipped and own scripts > every bkit-own script with a start check runs through a symlinked folder
AssertionError: expected [ …(9) ] to deeply equal [ Array(1) ]

- Expected
+ Received

  [
+   "scripts/ci/bkit-check-capstone.mjs",
+   "scripts/ci/bkit-check-dependency-audit.mjs",
+   "scripts/ci/bkit-test-awake.mjs",
+   "scripts/ci/bkit-test-file.mjs",
+   "scripts/ci/bkit-test-powers.mjs",
    "scripts/ci/lanes/bkit-resolve-push-base.mjs",
+   "scripts/cleanup/bkit-tmp-prune.mjs",
+   "scripts/gate/bkit-gate-changed.mjs",
+   "scripts/harvest/bkit-harvest.mjs",
  ]

 ❯ .bkit/core/engine/audits/templates/ci-scripts.test.ts:701:58
    699|     { timeout: localLimit(60_000) },
    700|     () => {
    701|       expect(START_CHECKS.own.map((c) => c.file).sort()).toEqual(scrip…
       |                                                          ^
    702|       expect(silentStarts(START_CHECKS.own)).toEqual([]);
    703|     },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 31 passed (33)
   Start at  03:23:41
   Duration  21.63s (tests 100%)

JUNIT report written to /tmp/bkit-test-report-0IbN2z/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
