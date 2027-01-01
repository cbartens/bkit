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
| 12 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input holds the handover of a run that failed before its start row" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "a new handover gets its failure-handover row when Git hides untracked files" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the handover heading prints its row's time in one fixed form" | red | passed |

## Gaps

None.

## Taken over

- Task 12 `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one" — taken over from Task 8; recorded `red` after the rewrite

  ```diff
     it("the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one", async () => {
       const failedBuild = [started("build", 2), failed("build", 4), recorded("build", 4)];
   
       // Current: the failed run's own row records it.
       const current = withIssue();
       write(current, STATUS, jsonl(failedBuild));
       committedHandover(current, "build", 2);
       expect((await inputOf(current, "debug")).text).toBe(`${PROMPT}\n${section("build", 4)}`);
   
       // A later run of any workflow ended well.
       const ended = withIssue();
       write(ended, STATUS, jsonl([...failedBuild, started("debug", 5), done("debug", 6)]));
       committedHandover(ended, "build", 3);
       expect((await inputOf(ended, "debug")).text).toBe(PROMPT);
   
       /** An earlier build recorded the handover; the newest failed one recorded none. */
       const onlyEarlier = [
         started("build", 0),
         failed("build", 1),
         recorded("build", 1),
         started("build", 2),
         failed("build", 4),
       ];
   
       // Committed before the failed run started.
       const older = withIssue();
       write(older, STATUS, jsonl(onlyEarlier));
       committedHandover(older, "build", 1);
       expect((await inputOf(older, "debug")).text).toBe(PROMPT);
   
       // Uncommitted, and written before the failed run started.
       const olderFile = withIssue();
       write(olderFile, STATUS, jsonl(onlyEarlier));
       writtenAt(olderFile, "build", 1);
       expect((await inputOf(olderFile, "debug")).text).toBe(PROMPT);
   
       // The newest failed run wrote none; another workflow's earlier one is still there.
       const earlier = withIssue();
       write(
         earlier,
         STATUS,
         jsonl([
           started("plan", 0),
           failed("plan", 1),
           recorded("plan", 1),
           ...failedBuild.slice(0, 2),
         ]),
       );
       committedHandover(earlier, "plan", 1);
       expect((await inputOf(earlier, "debug")).text).toBe(PROMPT);
   
  -    // No start row for the failed run, so no row can be said to be its own.
  +    // No start row for the failed run: the row after its failure row is its own.
       const unstarted = withIssue();
       write(unstarted, STATUS, jsonl([failed("build", 4), recorded("build", 4)]));
       committedHandover(unstarted, "build", 3);
  -    expect((await inputOf(unstarted, "debug")).text).toBe(PROMPT);
  +    expect((await inputOf(unstarted, "debug")).text).toBe(`${PROMPT}\n${section("build", 4)}`);
   
       // The done row is only in origin/dev's copy of status.jsonl.
       const landed = withIssue();
       write(landed, STATUS, jsonl([...failedBuild, started("debug", 5), done("debug", 6)]));
       commitAt(landed, STATUS, hour(6));
       git(landed, "update-ref", "refs/remotes/origin/dev", "HEAD");
       write(landed, STATUS, jsonl(failedBuild));
       committedHandover(landed, "build", 3);
       expect((await inputOf(landed, "debug")).text).toBe(PROMPT);
   
       // A later run of the same workflow, still open, rewrote the file when it was stopped.
       const rewritten = withIssue();
       write(rewritten, STATUS, jsonl([...failedBuild, started("build", 5), asked("build", hour(5))]));
       writtenAt(rewritten, "build", 5);
       expect((await inputOf(rewritten, "debug")).text).toBe(PROMPT);
     });
  ```

