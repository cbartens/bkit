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
| 11 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "every workflow routes a helper the provider stopped" | red | passed |
| 11 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the check for leftover commands ties a process to the helper's checkout" | red | passed |

## Gaps

None.

## Taken over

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

