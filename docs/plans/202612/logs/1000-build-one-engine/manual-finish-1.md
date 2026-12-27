# Manual repair 1 — Task 15

Q70 A authorized changes to 30 existing failing cases in four files at `c3d8ba93d`. Work stopped before edits because one assertion requires a workflow change.

## Limits contract

`.bkit/core/engine/audits/workflows/workflow-shape.test.ts:3997–4004` checks that the Limits line names `bkit decisions route` as the allowance grant and excludes `bkit counters grant`. The former was present at `832fe6d3e` and is absent from `.bkit/core/workflows/bkit-build.md:112`. Searching the whole workflow would let the header omit the grant and weaken coverage.

The raw `build-group-gate-3-2.log` records the same failure at lines 3717–3728 and 34094–34105. The smallest source repair would name the grant command in Limits. Q70 A excludes workflow edits.

## Pending work

No targeted tests ran. All 17 workflow-shape, 10 local-gate, two status-holes and one sensitive-files cases remain unchanged. The other 29 cases still require review. Generation, changed-files checks, Task 15’s separate test-first replay of both branches, Task 16 and all remaining gates stay open. Decision 4 remains stopped at Group 3 verification attempt 2 of 2.

## Process friction

The remediation worker returned the blocker without its normal completion report because that procedure requires generation, a changed-files gate and a verdict. The orchestrator recorded this partial account under the manual-work instructions. No workflow records, locks or task boxes changed.
