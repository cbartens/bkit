Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1002-build-one-planned-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "a takeover reuses an open later task whose TEST FIRST already names the test" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "a conflicting takeover allocation preserves the plan and status" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "a refusal whose changing task sits in a later group than the reused owner does not write an invalid DEPENDS ON" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "addTakeoverTasks compares open later owners by plan order when an earlier group holds a higher-numbered task" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/steps.test.ts` "latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/steps.test.ts` "a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "addTakeoverTasks deduplicates suite-path and bare-name entries for the same test" | red | passed |
| 10 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Pending takeovers loops until every pending takeover group is recorded" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "pendingTakeovers returns the earliest pending takeover group while addTakeoverTasks still reuses an unrecorded last group" | red | passed |

## Gaps

None.

## Taken over

- Task 6 `.bkit/core/engine/commands/workflow/tasks.test.ts` "a takeover reuses an open later task whose TEST FIRST already names the test" — taken over from Task 1; recorded `red` after the rewrite

  ```diff
     it("a takeover reuses an open later task whose TEST FIRST already names the test", () => {
       setup();
  -    const before = plan();
  -    expect(takeover("counts rows")).toEqual([2]);
  -    expect(plan()).toBe(before);
  -    expect(rows()).toEqual([expect.objectContaining({ task: 2, test: TEST, name: "counts rows" })]);
  +    expect(takeover("counts rows")).toEqual([3]);
  +    const purePlan = plan();
  +    expect(purePlan).toContain("- [ ] **TASK 3:** Take over `counts rows` from TASK 1");
  +    expect(rows()).toEqual([expect.objectContaining({ task: 3, test: TEST, name: "counts rows" })]);
  +    expect(takeover("counts rows")).toEqual([3]);
  +    expect(plan()).toBe(purePlan);
  +    expect(rows()).toHaveLength(1);
     });
  ```

- Task 6 `.bkit/core/engine/commands/workflow/tasks.test.ts` "a conflicting takeover allocation preserves the plan and status" — taken over from Task 1; recorded `red` after the rewrite

  ```diff
     it("a conflicting takeover allocation preserves the plan and status", () => {
       setup();
  -    const text = PLAN.replace(
  +    const regularText = PLAN.replace(
         "## Tail",
         [...group(3, testTask(3, "later case", " ")), "", "## Tail"].join("\n"),
       ).replace(
         "## Implementation Tasks",
         `| later case | Unit | \`${TEST}\` | 3 |\n\n## Implementation Tasks`,
       );
  -    fs.writeFileSync(path.join(cwd, "plan.md"), text);
  +    fs.writeFileSync(path.join(cwd, "plan.md"), regularText);
       fs.writeFileSync(path.join(cwd, STATUS), "");
  +    const nonConflicting = addTakeoverTasks(
  +      cwd,
  +      path.join(cwd, "plan.md"),
  +      path.join(cwd, STATUS),
  +      ["fresh case", "counts rows", "later case"].map((name) => ({
  +        test: TEST,
  +        name,
  +        from: 1,
  +        task: 1,
  +        reason: "new row contract",
  +      })),
  +      () => {},
  +    );
  +    expect(nonConflicting).toEqual([4, 5, 6]);
  +
  +    writeIn(
  +      cwd,
  +      "package.json",
  +      JSON.stringify({ bkit: { workflows: { tasks: { maxPerGroup: 1 } } } }),
  +    );
  +    fs.writeFileSync(path.join(cwd, "plan.md"), PLAN);
  +    fs.writeFileSync(path.join(cwd, STATUS), "");
  +    expect(takeover("alpha")).toEqual([3]);
  +    expect(takeover("beta")).toEqual([4]);
  +    const beforePlan = plan();
  +    const beforeStatus = read(path.join(cwd, STATUS));
       const allocate = () =>
         addTakeoverTasks(
           cwd,
           path.join(cwd, "plan.md"),
           path.join(cwd, STATUS),
  -        ["fresh case", "counts rows", "later case"].map((name) => ({
  +        ["alpha", "beta", "gamma"].map((name) => ({
             test: TEST,
             name,
             from: 1,
             task: 1,
             reason: "new row contract",
           })),
           () => {},
         );
  -    expect(allocate).toThrow();
  -    expect(plan()).toBe(text);
  -    expect(read(path.join(cwd, STATUS))).toBe("");
  +    expect(allocate).toThrow(/takeover allocation conflict/);
  +    expect(plan()).toBe(beforePlan);
  +    expect(read(path.join(cwd, STATUS))).toBe(beforeStatus);
     });
  ```

