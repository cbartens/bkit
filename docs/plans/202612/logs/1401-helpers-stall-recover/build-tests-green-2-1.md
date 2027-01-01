Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1401-helpers-stall-recover-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/tests.test.ts` "progress counts new report lines but not the run journal" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 6 `.bkit/core/engine/commands/workflow/tests.test.ts` "progress counts new report lines but not the run journal" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("progress counts new report lines but not the run journal", async () => {
       const logs = "docs/plans/202612/logs/1-x";
       const checkout = gitCheckout({
         [`${logs}/status.jsonl`]: "{}\n",
         ".bkit/friction.jsonl": "{}\n",
       });
       // The helper's report is still untracked while it works.
       put(checkout, `${logs}/report.md`, "Verdict: PENDING\n");
       const { progress } = helper(checkout);
       expect(await progress(1000)).toMatchObject({ remainingMs: 1000 });
       put(checkout, `${logs}/status.jsonl`, "{}\n");
       put(checkout, ".bkit/friction.jsonl", "{}\n");
       put(checkout, `${logs}/.lock`, "lock\n");
       expect(await progress(1400)).toMatchObject({
         chargedMs: 400,
         remainingMs: 600,
         extendedMs: 0,
       });
       put(checkout, `${logs}/report.md`, "RUN — pnpm test\n");
       expect(await progress(1800)).toMatchObject({
         chargedMs: 0,
         remainingMs: 1000,
         extendedMs: 800,
       });
   
       const plain = tmp("bkit-activity-plain-");
  -    const outside = helper(plain);
  +    // Only the observed folder lacks Git: the command keeps its writer lock in a Git folder.
  +    const outside = helper(plain, 1000, checkout);
       expect(await outside.progress(1000)).toMatchObject({ remainingMs: 1000 });
       put(plain, "report.md", "RUN — pnpm test\n");
       expect(await outside.progress(1400)).toMatchObject({
         chargedMs: 400,
         remainingMs: 600,
         extendedMs: 0,
       });
     });
  ```

