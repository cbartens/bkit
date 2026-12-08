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
| 1 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "a refusal batch opens one fresh takeover group when the last group is at the task cap" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "a refusal batch opens one fresh takeover group when the last group is at the test cap" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "pending takeovers recognizes a red recorded under the same key in another group" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "a takeover reuses an open later task whose TEST FIRST already names the test" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "a conflicting takeover allocation preserves the plan and status" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "a fix that removes lines of an open task's planned test in its own group" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "one refused finish hands a ticked owner's test and an open owner's test to one takeover group" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "a BLOCKED line cannot permit an additive change to a planned test" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "a takeover reason comes from the recorded test change without a BLOCKED line" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "the tests step's refusal names the recorded red of the test it refuses" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "the code step's refusal identifies the recorded red to restore" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "an existing CHANGED_TESTS pause remains readable after the summary stops creating it" | passed-accepted | passed |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question" | passed-accepted | passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "build exit 11 re-asks pass the engine problem without the planned-test escape" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the build summary asks about unproven tests without creating a changed-test question" | red | passed |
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
| 11 | `.bkit/core/engine/commands/workflow/steps.test.ts` "code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/steps.test.ts` "tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/steps.test.ts` "refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "pack rejects an infeasible multi-file refusal batch without exponential backtracking" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "an unapproved legacy changedTests row cannot silently clear a weakened planned test through green" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "addTakeoverTasks rejects placing a new takeover task into an earlier reused group ahead of its from owner" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/tasks.test.ts` "pendingTakeovers skips ticked takeover tasks and advances to later open takeover groups" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/tests.test.ts` "lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts" | red | passed |
| 21 | `.bkit/core/engine/commands/workflow/tests.test.ts` "changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles" | red | passed |
| 22 | `.bkit/core/engine/commands/workflow/tests.test.ts` "changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item" | red | passed |
| 23 | `.bkit/core/engine/commands/workflow/tests.test.ts` "a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision" | red | passed |

## Gaps

None.

## Already landed

- Task 4 `.bkit/core/engine/commands/workflow/open-decision.test.ts` "an existing CHANGED_TESTS pause remains readable after the summary stops creating it" — passed at the group's red, and the tests step accepted it: the existing bare-question reader preserves the open question.; no red is due
- Task 4 `.bkit/core/engine/commands/workflow/decisions.test.ts` "an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question" — passed at the group's red, and the tests step accepted it: the existing decision engine preserves the answer provenance and returns the persisted summary resume metadata with `pauseStep: 15`.; no red is due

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

