Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1052-helper-timers-build-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` "structured queue identifies a live waiter and its process instance" | red | passed |
| 1 | `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` "structured queue distinguishes a held place from an active waiter" | red | passed |
| 1 | `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` "structured queue preserves ambiguity and rejects dead or unverifiable tickets" | red | passed |
| 1 | `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` "structured queue leaves plain queue and slot ordering unchanged" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "helper budget excludes only the same continuously verified waiter" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "helper budget charges held places running work and unknown observations" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "helper budget does not bridge repeated invocations or reused process identities" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "helper budget rejects mismatched snapshots and invalid clock continuity" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` "helper progress observes its exact live waiter and then running work" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` "helper progress preserves duplicate-name uncertainty and unrelated lock owners" | red | not passed |

## Gaps

- Task 2 `not-green` — "helper progress preserves duplicate-name uncertainty and unrelated lock owners" failure: expected 'external holder — /private/var/folder…' to be 'external holder — /private/var/folder…' // Object.is equality — Fixable: true — log: TASK 2: `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `helper progress preserves duplicate-name uncertainty and unrelated lock owners` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts`

```
   ✓ helper progress state protection (3)
     ✓ preserves unrelated files and expires damaged owned snapshots 718ms
     ✓ observes a unique helper identity through the real changed-files gate 1312ms
     ✓ charges an unavailable queue observation before a later verified wait 1441ms
   ✓ bkit tests jump (3)
     ✓ tests jump moves a waiting run to the front of the tests line 2116ms
     ✓ tests jump refuses a run name no waiting run carries 932ms
     ✓ tests jump refuses a run name two waiting runs share 295ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts > bkit tests helper progress > helper progress preserves duplicate-name uncertainty and unrelated lock owners
AssertionError: expected 'external holder — /private/var/folder…' to be 'external holder — /private/var/folder…' // Object.is equality

- Expected
+ Received

- external holder — /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tests-lock-1HFgYN/consumer (pid 43355, since 22:02:30)
+ external holder — /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tests-lock-1HFgYN/consumer (pid 43355, since 22:02:30)
+ started=Wed Nov 25 22:02:30 2026


 ❯ .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts:593:49
    591|     expect(events()).toEqual([]);
    592|     expect(holder.child.exitCode).toBeNull();
    593|     expect(fs.readFileSync(holderFile, "utf8")).toBe(originalHolder);
       |                                                 ^
    594|     expect(jumpMarkers()).toEqual([]);
    595|     holder.child.kill("SIGTERM");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 22 passed (23)
   Start at  22:02:19
   Duration  19.14s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-iIElQx/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
