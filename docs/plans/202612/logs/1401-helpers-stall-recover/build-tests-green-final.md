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
| 1 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "every workflow routes a helper the provider stopped" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "progress extends the timer while the helper is active" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "progress counts new report lines but not the run journal" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "a running test restores the helper budget" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "a helper snapshot of schema 1 expires" | red | passed |
| 2 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "every manage prompt takes the helper budget from tests progress" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "the code helper checks its own files and starts no gate" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "every fixing helper logs each run before it starts" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` "registers bkit-plan-review-2 in § Models with 200 maxTurns" | red | passed |
| 4 | `.bkit/core/engine/render/hosts.test.ts` "the Antigravity instructions check the model list first" | red | passed |
| 4 | `.bkit/core/engine/render/hosts.test.ts` "an Antigravity model that is not offered follows the recorded route" | red | passed |
| 4 | `.bkit/core/engine/render/hosts.test.ts` "an unreadable Antigravity model list starts the helper as today" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "currency prints a shared file's diff once" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "currency lists the diff of a matched task under its file" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "currency lists no file outside the matched set" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the plan-currency prompt reads each diff from files by path" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/tests.test.ts` "progress counts new report lines but not the run journal" | taken-over | passed |
| 7 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "the code helper sets a report path for each single-file test run" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/tests.test.ts` "progress ignores the snapshot of another helper" | red | passed |
| 9 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "every run log line leaves out environment values" | red | passed |
| 10 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the check for leftover commands lists processes by name only" | red | passed |
| 11 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "every workflow routes a helper the provider stopped" | red | passed |
| 11 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the check for leftover commands ties a process to the helper's checkout" | red | passed |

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

- Task 11 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "every workflow routes a helper the provider stopped" — taken over from Task 1; recorded `red` after the rewrite

  ```diff
   it("every workflow routes a helper the provider stopped", () => {
     const routes = ["build", "debug", "design", "plan"].map((phase) => {
       const source = workflow(phase);
       const route = bulletBlock(source, "Provider stop");
       const at = source.indexOf("\n- **Provider stop:**");
       expect(at, phase).toBeGreaterThan(source.indexOf("\n- **Friction:**"));
       expect(at, phase).toBeLessThan(source.indexOf("\n- **Finish:**"));
       return route;
     });
     expect(new Set(routes).size).toBe(1);
   
     const route = routes[0]!.replace(/[*`]/g, "");
     expect(route).toMatch(/provider stops a helper/i);
     expect(route).toMatch(/once more[^.]*fresh|fresh[^.]*once more/i);
     // Nothing of the stopped helper may still run when the next one starts.
     expect(route).toMatch(
  -    /before the restart[^.]*old helper has ended[^.]*no command it started still runs/i,
  +    /check it has ended and none of its commands still run[^.]*\.[^.]*Start fresh once more/i,
     );
  -  expect(route).toMatch(/process ID/);
  +  expect(route).toMatch(/stop only its own by process ID/);
     expect(route).toMatch(/stopped again[^.]*Failure Path[^.]*provider's message/i);
   });
  ```

