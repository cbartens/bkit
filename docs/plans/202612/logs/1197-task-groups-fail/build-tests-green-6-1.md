Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1197-task-groups-fail-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 21 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish refuses a third output from a successful graph refresh" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 21 `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish refuses a third output from a successful graph refresh" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("steps finish refuses a third output from a successful graph refresh", async () => {
       const fx = graphFinishFixture({ extra: "unexpected.txt" });
       const result = await fx.finish();
       expect(fx.calls()).toEqual(["refresh"]);
       expect(fs.readFileSync(path.join(fx.cwd, "docs/capabilities.md"), "utf-8")).toBe(
  -      "new capabilities\n",
  +      "old capabilities\n",
       );
  -    expect(fs.readFileSync(path.join(fx.cwd, "DETAILS.md"), "utf-8")).toBe("new details\n");
  +    expect(fs.readFileSync(path.join(fx.cwd, "DETAILS.md"), "utf-8")).toBe("old details\n");
       expect(fs.readFileSync(path.join(fx.cwd, "unexpected.txt"), "utf-8")).toBe("unexpected\n");
       expect(result.code).not.toBe(0);
       expect(result.err).toContain("unexpected.txt");
       expect(git(fx.cwd, "rev-parse", "HEAD")).toBe(fx.head);
     });
  ```

