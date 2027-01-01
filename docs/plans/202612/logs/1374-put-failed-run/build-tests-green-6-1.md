Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1374-put-failed-run-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 15 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input keeps a failed run's handover when the runs after it never opened" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input holds the handover of a run that failed before its start row" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input leaves out a handover when the failed run has no start row of its own" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input obeys no Git settings from the feature's log folder" | red | passed |

## Gaps

None.

## Taken over

- Task 15 `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input holds the handover of a run that failed before its start row" — taken over from Task 12; recorded `red` after the rewrite

  ```diff
     it("the next input holds the handover of a run that failed before its start row", async () => {
       const inputAfter = async (statusRows: object[]) => {
         const cwd = withIssue();
         write(cwd, STATUS, jsonl(statusRows));
         committedHandover(cwd, "build", 3);
         return (await inputOf(cwd, "debug")).text;
       };
       const added = `${PROMPT}\n${section("build", 9)}`;
   
       // A rerun after a failed run, and after a done run.
       expect(
         await inputAfter([
           started("build", 2),
           failed("build", 4),
           failed("build", 9),
           recorded("build", 9),
         ]),
       ).toBe(added);
       expect(
         await inputAfter([
           started("build", 2),
           done("build", 6),
           failed("build", 9),
           recorded("build", 9),
         ]),
       ).toBe(added);
   
  -    // A row before the failure row is an earlier run's.
  +    // The run without a start row recorded nothing: the run that opened keeps its handover.
       expect(
         await inputAfter([
           started("build", 2),
           failed("build", 4),
           recorded("build", 4),
           failed("build", 9),
         ]),
  -    ).toBe(PROMPT);
  +    ).toBe(`${PROMPT}\n${section("build", 4)}`);
       // A row after the next start belongs to that later run.
       expect(
         await inputAfter([failed("build", 9), started("build", 10), recorded("build", 11)]),
       ).toBe(PROMPT);
     });
  ```

- Task 15 `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input leaves out a handover when the failed run has no start row of its own" — taken over from Task 8; recorded `red` after the rewrite

  ```diff
     it("the next input leaves out a handover when the failed run has no start row of its own", async () => {
       const borrowed = withIssue();
       write(
         borrowed,
         STATUS,
         jsonl([started("build", 2), recorded("build", 3), done("build", 6), failed("build", 9)]),
       );
       committedHandover(borrowed, "build", 3);
       expect((await inputOf(borrowed, "debug")).text).toBe(PROMPT);
   
  -    // An earlier failure closes that run's start as a done row does.
  +    // A later failure without a start row does not hide the handover of the run that opened.
       const failedBefore = withIssue();
       write(
         failedBefore,
         STATUS,
         jsonl([started("build", 2), recorded("build", 3), failed("build", 6), failed("build", 9)]),
       );
       committedHandover(failedBefore, "build", 3);
  -    expect((await inputOf(failedBefore, "debug")).text).toBe(PROMPT);
  +    expect((await inputOf(failedBefore, "debug")).text).toBe(`${PROMPT}\n${section("build", 3)}`);
   
       // origin/dev's copy of the same failure row is not an earlier finish.
       const landed = withIssue();
       write(landed, STATUS, jsonl([started("build", 2), failed("build", 4), recorded("build", 4)]));
       commitAt(landed, STATUS, hour(4));
       git(landed, "update-ref", "refs/remotes/origin/dev", "HEAD");
       committedHandover(landed, "build", 3);
       expect((await inputOf(landed, "debug")).text).toBe(`${PROMPT}\n${section("build", 4)}`);
     });
  ```

