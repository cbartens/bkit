# Manual finish — 1288-opencode-v2-plugins, Task 7

## What stalled

- Group 1's gate failed on one cause only: `TS2339` at `.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts:1180` (`delete childEnv.BKIT_GATEGUARD` on a spread that lost its index signature). The `scripts/gate/bkit-gate-changed.test.mjs:350` failure and the probe `format` row follow from it; none of the 3 fail on base `0094b9a05`.
- The line sits inside the planned Task 2 test, so the Step 9 fixer may not change it (attempt 2: Fixed 0).
- Task 7 (plan revision 3) takes that test over, but group 1 holds the 5-task cap, so Task 7 sits in group 2.
- Decision pause 4 (`build-decision-1-4.md`), answered Try again by the manager: `decisions route` printed `granted: false`, `gateRerun: true`, `pendingTakeovers: false`. The gate rerun sees no takeover outside the current group, so it would loop. Logged as `docs/failures.jsonl` row `later-group-takeover-invisible-to-gate-rerun`.

## Approval

- Owner answer Q11 on #1094: "Q11 A" — approves unsticking this build by hand, limited to Task 7. https://github.com/cbartens/bkit/issues/1094#issuecomment-7899592473

## Diff

`@bkit-build-plan-gaps-remediate` (log `build-plan-gaps-remediate-1-3-log.md`) changed one line:

```diff
-      const childEnv = { ...env, TMPDIR: state, TMP: state, TEMP: state };
+      const childEnv: NodeJS.ProcessEnv = { ...env, TMPDIR: state, TMP: state, TEMP: state };
```

No cast or type-check escape; test name and every assertion unchanged.

## Test evidence

<!-- prettier-ignore -->
| Check | Command | Result |
| --- | --- | --- |
| Unit | `pnpm exec vitest run .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts` | `Test Files 1 passed (1)`, `Tests 58 passed (58)` |
| Typecheck | `pnpm exec tsc -p tsconfig.test.json --noEmit` | no output, exit 0 |

Task 7 is ticked in the plan. No gate checklist is ticked; group 1's gate runs again from the recorded step.
