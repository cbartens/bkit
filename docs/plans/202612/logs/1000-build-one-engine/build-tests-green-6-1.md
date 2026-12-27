Enforced: true
Verdict: CONCERNS
Gaps: 2
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1000-build-one-engine-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 23 | `.bkit/core/engine/commands/workflow/status.test.ts` "decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer" | red | not passed |
| 24 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "bkit-build.md exit 81 re-run outranks every step route Else" | red | not passed |

## Gaps

- Task 23 `not-green` — "decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer" failure: expected { ticked: [], granted: false, …(11) } to match object { route: 'verify', …(4) } (8 matching properties omitted from actual) — Fixable: true — log: TASK 23: `.bkit/core/engine/commands/workflow/status.test.ts` `decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer` — not-green — Fixable: true
- Task 24 `not-green` — "bkit-build.md exit 81 re-run outranks every step route Else" failure: expected [ { …(2) }, { …(2) }, { …(2) }, …(6) ] to have a length of 8 but got 9 — Fixable: true — log: TASK 24: `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `bkit-build.md exit 81 re-run outranks every step route Else` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/commands/workflow/status.test.ts`

```
     ✓ status route floors raw PASS plan-review with checked unsettled CRITICAL to CONCERNS while preserving CONCERNS without upgrading to FAIL 60ms
     ✓ status route preserves PASS when a stale rejected plan-review check is superseded by a fresh re-check 496ms
     ✓ status route uses folded last step reviewFindings on union-merged out-of-order status rows 43ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/status.test.ts > decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer
AssertionError: expected { ticked: [], granted: false, …(11) } to match object { route: 'verify', …(4) }
(8 matching properties omitted from actual)

- Expected
+ Received

  {
    "gateRerun": true,
    "record": "verify",
    "route": "verify",
-   "step": "build-group-gate-1",
+   "step": "build-plan-verify",
    "subStep": 7,
  }

 ❯ .bkit/core/engine/commands/workflow/status.test.ts:156:25
    154|     const second = await f.command(args);
    155|     expect(second.code, second.err).toBe(0);
    156|     expect(second.json).toMatchObject({
       |                         ^
    157|       route: from,
    158|       record: from,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 139 passed (140)
   Start at  08:46:56
   Duration  20.84s (tests 90%, transform 6%, import 4%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-HPt7Gr/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Runner output — `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`

```
     ✓ holistic remediate runs the Holistic gate command until it exits 0 0ms
     ✓ the holistic remediate gate re-runs on exit 81 0ms
   ✓ group gate scope (5)
     ✓ group gate runs the changed-files scope from GROUP_BASE 1ms
     ✓ the remediate group gate runs the changed-files scope from GROUP_BASE 226ms
     ✓ Step 8's group gate tests from the newest passing run of the gate or its fix run 2ms
     ✓ the remediate Group gate command writes a build-group-gate fix row from the same passing runs 272ms
     ✓ both group-gate sites re-derive GROUP_BASE before the changed-since gate 321ms
   ✓ debug soak gate scope (1)
     ✓ soak runs the changed-files gate 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/local-gate-audit.test.ts > bkit-build.md exit 81 re-run outranks every step route Else
AssertionError: expected [ { …(2) }, { …(2) }, { …(2) }, …(6) ] to have a length of 8 but got 9

- Expected
+ Received

- 8
+ 9

 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:64:20
     62|   const sites = commandRoutes(text, /tests (?:run|red|green)\b|branche…
     63|   const withElse = sites.filter(({ route }) => /\*\*Else\*\* → \*\*Fai…
     64|   expect(withElse).toHaveLength(8);
       |                    ^
     65|   for (const { route } of withElse) {
     66|     expect(route).not.toMatch(/exit 81[^\n]*end turn[^\n]*re-run/);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 52 passed | 3 skipped (56)
   Start at  08:50:30
   Duration  3.51s (tests 60%, transform 23%, import 15%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-xi5muI/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
