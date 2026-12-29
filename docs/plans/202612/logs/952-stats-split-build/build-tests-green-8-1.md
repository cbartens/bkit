Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/952-stats-split-build-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 29 | `.bkit/core/engine/commands/workflow/junit.test.ts` "underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 29 `.bkit/core/engine/commands/workflow/junit.test.ts` "underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files" — taken over from Task 25; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files", () => {
       const dbLock = underTestsLock((lockEnv) => {
         fs.writeFileSync(
           lockEnv[LOCK_STATUS_FILE_ENV]!,
           "lock=database\noutcome=acquired\nholder=other\nwait_ms=1800\nheld_ms=420\nslots=1\n",
         );
         return 0;
       });
       expect(dbLock.lockWaitMs).toBe(0);
       expect(dbLock.slots).toBeNull();
  -    expect(dbLock.lock).toBeNull();
  +    expect(dbLock.lock).toBe("gate");
   
       const unnamedLock = underTestsLock((lockEnv) => {
         fs.writeFileSync(
           lockEnv[LOCK_STATUS_FILE_ENV]!,
           "lock=\noutcome=gave-up\nholder=other\nwait_ms=2500\nslots=1\n",
         );
         return 0;
       });
       expect(unnamedLock.lockWaitMs).toBe(0);
       expect(unnamedLock.slots).toBeNull();
   
       expect(
         resolveSpanTestMs(
           { lock: "database", outcome: "gave-up", holder: "other", waitMs: 3200, slots: 1 },
           900,
           0,
         ),
       ).toBe(900);
       expect(resolveSpanTestMs({ lock: "database", outcome: "refused", holder: "" }, 750, 0)).toBe(
         750,
       );
       expect(
         resolveSpanTestMs(
           { lock: "database", outcome: "acquired", holder: "", waitMs: 400, heldMs: 120, slots: 1 },
           950,
           0,
         ),
       ).toBe(950);
       expect(
         resolveSpanTestMs(
           { lock: "", outcome: "acquired", holder: "", waitMs: 400, heldMs: 120, slots: 1 },
           800,
           0,
         ),
       ).toBe(800);
     });
  ```

