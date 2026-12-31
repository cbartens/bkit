Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1015-completeness-audit-flags-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/lib.test.ts` "selects the feat/FID branch run when stale IN_PROGRESS logs exist for other features" | red | passed |
| 1 | `.bkit/core/engine/commands/lib.test.ts` "returns undefined on feat/FID when its own run is finished even if another feature log is IN_PROGRESS" | red | passed |
| 1 | `.bkit/core/engine/commands/lib.test.ts` "returns undefined on a malformed feat/ branch suffix without falling back to another feature IN_PROGRESS log" | red | passed |
| 1 | `.bkit/core/engine/commands/lib.test.ts` "selects the single actively locked IN_PROGRESS run in a linked worktree on a non-feat branch and returns undefined when two active locks match" | red | passed |
| 1 | `.bkit/core/engine/commands/lib.test.ts` "selects the single checkout-changed IN_PROGRESS run on an unlocked non-feat branch alongside stale committed IN_PROGRESS logs" | red | passed |
| 1 | `.bkit/core/engine/commands/lib.test.ts` "journals a --file-less command into the active feat/FID run when three stale IN_PROGRESS logs exist" | red | passed |
| 2 | `.bkit/core/engine/checks/status-holes.test.ts` "historical logs 803, 887 and 895 fold their November 2026 build runs to FAILED rather than IN_PROGRESS" | red | passed |
| 3 | `.bkit/core/engine/checks/status-holes.test.ts` "reports CLEAN on a standalone build-group-gate visit after build-decision without demanding build-plan-verify calls" | red | passed |
| 3 | `.bkit/core/engine/checks/status-holes.test.ts` "flags build-group-gate for missing tests run when a standalone build-group-gate visit skips the gate command" | red | passed |
| 3 | `.bkit/core/engine/checks/status-holes.test.ts` "flags build-plan-verify for missing context diff and build-group-gate for missing tests run on a combined Step 8 visit" | red | passed |
| 3 | `.bkit/core/engine/checks/status-holes.test.ts` "accepts a repeat build-plan-verify round of the same group once round 1 resolved GROUP_BASE while requiring status route on a new group or fresh build-group-start" | red | passed |
| 3 | `.bkit/core/engine/checks/status-holes.test.ts` "reports no hole on a complete holistic visit and names only the skipped call when tests run or loops next is missing" | red | passed |
| 3 | `.bkit/core/engine/checks/status-holes.test.ts` "accepts a standalone build-holistic-gate visit after build-decision and flags it when tests run or loops next is missing" | red | passed |
| 3 | `.bkit/core/engine/checks/status-holes.test.ts` "still demands the verify calls on a gate-only visit with no build-decision before it" | red | passed |
| 3 | `.bkit/core/engine/checks/status-holes.test.ts` "reports no nameless call on a Step 9 repair round and still flags a skipped counters progress" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/completeness.test.ts` "emits CLEAN on a complete build run with a standalone build-group-gate rerun and exits 0 when holey" | red | passed |
| 5 | `.bkit/core/engine/checks/status-holes.test.ts` "reports the verify calls of a group gate rerun when a fix step ran after the pause" | red | passed |
| 5 | `.bkit/core/engine/checks/status-holes.test.ts` "reports the verify calls of a group gate rerun when a fix step ran after a restart" | red | passed |
| 5 | `.bkit/core/engine/checks/status-holes.test.ts` "reports the verify calls of a group gate rerun when a code step ran after the pause" | red | passed |
| 5 | `.bkit/core/engine/checks/status-holes.test.ts` "reports the verify calls of a holistic gate rerun when a fix step ran after the pause" | red | passed |
| 7 | `.bkit/core/engine/checks/status-holes.test.ts` "reports the verify calls of a group gate rerun when the run restarted after a fix step" | red | passed |
| 7 | `.bkit/core/engine/checks/status-holes.test.ts` "reports the verify calls of a holistic gate rerun when the run restarted after a fix step" | red | passed |
| 9 | `.bkit/core/engine/commands/lib.test.ts` "selects the checkout-changed run when local dev is behind origin/dev and an unfinished log landed in between" | red | passed |
| 10 | `.bkit/core/engine/commands/lib.test.ts` "selects the checkout-changed run when dev and origin/dev have diverged and both are in the branch" | red | passed |
| 11 | `.bkit/core/engine/commands/lib.test.ts` "returns undefined in the main checkout on dev when the locked run lives in its own feat/FID worktree" | red | passed |

## Gaps

None.
