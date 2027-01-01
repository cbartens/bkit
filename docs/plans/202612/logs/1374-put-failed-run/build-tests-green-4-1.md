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
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "a failed run's new handover gets one failure-handover row" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "a stale handover gets no failure-handover row and a new text gets one" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the push and the flush save the failure-handover row" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "a question-handover row carries the blob of its handover" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input holds the failed run's handover word for word under a dated heading" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input takes a ship handover that is only on origin/dev" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input leaves out the handover of a stop that the failed run resumed from" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input leaves out an earlier run's handover that was committed during the failed run" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input leaves out a handover when the failed run has no start row of its own" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "a build started again after a failed build gets the handover start moved aside" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input takes the failed run's own handover from origin/dev" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input holds the handover that workflows handover recorded" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input leaves out a handover that is a link out of the checkout" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the handover section says its quoted output is untrusted and does not override the owner" | red | passed |

## Gaps

None.

## Taken over

- Task 8 `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input holds the failed run's handover word for word under a dated heading" — taken over from Task 1; recorded `red` after the rewrite

  ```diff
     it("the next input holds the failed run's handover word for word under a dated heading", async () => {
       const afterBuild = withIssue();
       write(
         afterBuild,
         STATUS,
  -      jsonl([started("build", 2), failed("build", 4), started("debug", 5)]),
  +      jsonl([started("build", 2), failed("build", 4), recorded("build", 4), started("debug", 5)]),
       );
       committedHandover(afterBuild, "build", 3);
  -    expect((await inputOf(afterBuild, "debug")).text).toBe(
  -      `${PROMPT}\n${section("build", committed(3))}`,
  -    );
  +    expect((await inputOf(afterBuild, "debug")).text).toBe(`${PROMPT}\n${section("build", 4)}`);
   
       // Plan again after a failed plan: after the audit reports, before the grill text.
       const afterPlan = withIssue();
  -    write(afterPlan, STATUS, jsonl([started("plan", 2), failed("plan", 4), started("plan", 5)]));
  +    write(
  +      afterPlan,
  +      STATUS,
  +      jsonl([started("plan", 2), failed("plan", 4), recorded("plan", 4), started("plan", 5)]),
  +    );
       writtenAt(afterPlan, "plan", 3);
       write(afterPlan, "docs/audits/a.md", "A report\n");
       write(afterPlan, `${REL}/plan-grill-2.md`, GRILL);
       expect((await inputOf(afterPlan, "plan", "--audit=docs/audits/a.md")).text).toBe(
         `${PROMPT}\n` +
           `## Audit Report — docs/audits/a.md — ${UNCOMMITTED}\n\nA report\n\n` +
  -        `${section("plan", UNCOMMITTED)}\n${GRILL}`,
  +        `${section("plan", 4)}\n${GRILL}`,
       );
     });
  ```

- Task 8 `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one" — taken over from Task 1; recorded `red` after the rewrite

  ```diff
     it("the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one", async () => {
  -    const failedBuild = [started("build", 2), failed("build", 4)];
  +    const failedBuild = [started("build", 2), failed("build", 4), recorded("build", 4)];
   
  -    // Current: dated the same instant the failed run started, so not older than it.
  +    // Current: the failed run's own row records it.
       const current = withIssue();
       write(current, STATUS, jsonl(failedBuild));
       committedHandover(current, "build", 2);
  -    expect((await inputOf(current, "debug")).text).toBe(
  -      `${PROMPT}\n${section("build", committed(2))}`,
  -    );
  +    expect((await inputOf(current, "debug")).text).toBe(`${PROMPT}\n${section("build", 4)}`);
   
       // A later run of any workflow ended well.
       const ended = withIssue();
       write(ended, STATUS, jsonl([...failedBuild, started("debug", 5), done("debug", 6)]));
       committedHandover(ended, "build", 3);
       expect((await inputOf(ended, "debug")).text).toBe(PROMPT);
   
  +    /** An earlier build recorded the handover; the newest failed one recorded none. */
  +    const onlyEarlier = [
  +      started("build", 0),
  +      failed("build", 1),
  +      recorded("build", 1),
  +      started("build", 2),
  +      failed("build", 4),
  +    ];
  +
       // Committed before the failed run started.
       const older = withIssue();
  -    write(older, STATUS, jsonl(failedBuild));
  +    write(older, STATUS, jsonl(onlyEarlier));
       committedHandover(older, "build", 1);
       expect((await inputOf(older, "debug")).text).toBe(PROMPT);
   
       // Uncommitted, and written before the failed run started.
       const olderFile = withIssue();
  -    write(olderFile, STATUS, jsonl(failedBuild));
  +    write(olderFile, STATUS, jsonl(onlyEarlier));
       writtenAt(olderFile, "build", 1);
       expect((await inputOf(olderFile, "debug")).text).toBe(PROMPT);
   
       // The newest failed run wrote none; another workflow's earlier one is still there.
       const earlier = withIssue();
  -    write(earlier, STATUS, jsonl([started("plan", 0), failed("plan", 1), ...failedBuild]));
  +    write(
  +      earlier,
  +      STATUS,
  +      jsonl([
  +        started("plan", 0),
  +        failed("plan", 1),
  +        recorded("plan", 1),
  +        ...failedBuild.slice(0, 2),
  +      ]),
  +    );
       committedHandover(earlier, "plan", 1);
       expect((await inputOf(earlier, "debug")).text).toBe(PROMPT);
   
  -    // No start row for the failed run, so the handover cannot be dated against it.
  +    // No start row for the failed run, so no row can be said to be its own.
       const unstarted = withIssue();
  -    write(unstarted, STATUS, jsonl([failed("build", 4)]));
  +    write(unstarted, STATUS, jsonl([failed("build", 4), recorded("build", 4)]));
       committedHandover(unstarted, "build", 3);
       expect((await inputOf(unstarted, "debug")).text).toBe(PROMPT);
   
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
  -    write(rewritten, STATUS, jsonl([...failedBuild, started("build", 5)]));
  +    write(rewritten, STATUS, jsonl([...failedBuild, started("build", 5), asked("build", hour(5))]));
       writtenAt(rewritten, "build", 5);
       expect((await inputOf(rewritten, "debug")).text).toBe(PROMPT);
     });
  ```

- Task 8 `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input takes a ship handover that is only on origin/dev" — taken over from Task 1; recorded `red` after the rewrite

  ```diff
     it("the next input takes a ship handover that is only on origin/dev", async () => {
       const cwd = withIssue();
       git(cwd, "checkout", "-q", "-b", "landed");
  -    write(cwd, STATUS, jsonl([started("ship", 2), failed("ship", 4)]));
  +    write(cwd, STATUS, jsonl([started("ship", 2), failed("ship", 4), recorded("ship", 4)]));
       commitAt(cwd, STATUS, hour(4));
       committedHandover(cwd, "ship", 3);
       git(cwd, "update-ref", "refs/remotes/origin/dev", "HEAD");
       git(cwd, "checkout", "-q", "dev");
       expect(fs.existsSync(path.join(cwd, handoverOf("ship")))).toBe(false);
       // This branch's own copies are behind: an earlier done run, and another handover text.
       write(cwd, STATUS, jsonl([started("plan", 0), done("plan", 1)]));
       write(cwd, handoverOf("ship"), "An older ship handover.\n");
   
  -    expect((await inputOf(cwd, "debug")).text).toBe(`${PROMPT}\n${section("ship", committed(3))}`);
  +    expect((await inputOf(cwd, "debug")).text).toBe(`${PROMPT}\n${section("ship", 4)}`);
     });
  ```

- Task 8 `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input leaves out the handover of a stop that the failed run resumed from" — taken over from Task 4; recorded `red` after the rewrite

  ```diff
     it("the next input leaves out the handover of a stop that the failed run resumed from", async () => {
       /** A build that stopped at a question and was then resumed. */
       const resumed = [
         started("build", 2),
  -      { type: "question-handover", workflow: "build", at: hour(3), handover: handoverOf("build") },
  +      asked("build", hour(3)),
         { type: "owner-answer", workflow: "build", at: hour(4), by: "owner" },
       ];
  -    const inputAfter = async (failedHour: number, handoverHour: number) => {
  +    const inputAfter = async (failedHour: number, handoverHour: number, rows: object[] = []) => {
         const cwd = withIssue();
  -      write(cwd, STATUS, jsonl([...resumed, failed("build", failedHour)]));
  +      write(cwd, STATUS, jsonl([...resumed, failed("build", failedHour), ...rows]));
         committedHandover(cwd, "build", handoverHour);
         return (await inputOf(cwd, "debug")).text;
       };
   
       // The stop's own text: the run went on after it.
       expect(await inputAfter(5, 3)).toBe(PROMPT);
       // Written after the run went on: added, before or after the failure row.
  -    expect(await inputAfter(6, 5)).toBe(`${PROMPT}\n${section("build", committed(5))}`);
  -    expect(await inputAfter(6, 7)).toBe(`${PROMPT}\n${section("build", committed(7))}`);
  +    expect(await inputAfter(6, 5, [recorded("build", 5)])).toBe(
  +      `${PROMPT}\n${section("build", 5)}`,
  +    );
  +    expect(await inputAfter(6, 7, [recorded("build", 7)])).toBe(
  +      `${PROMPT}\n${section("build", 7)}`,
  +    );
     });
  ```

- Task 8 `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input leaves out an earlier run's handover that was committed during the failed run" — taken over from Task 5; recorded `red` after the rewrite

  ```diff
     it("the next input leaves out an earlier run's handover that was committed during the failed run", async () => {
       const twiceFailed = [
         started("ship", 2),
         failed("ship", 4),
         started("ship", 5),
         failed("ship", 7),
       ];
  -    const inputAfter = async (writtenHour: number) => {
  +    const inputAfter = async (writtenHour: number, rowHour: number) => {
         const cwd = withIssue();
  -      write(cwd, STATUS, jsonl(twiceFailed));
  +      write(cwd, STATUS, jsonl([...twiceFailed, recorded("ship", rowHour)]));
         writtenAt(cwd, "ship", writtenHour);
         commitAt(cwd, handoverOf("ship"), hour(6));
         return (await inputOf(cwd, "debug")).text;
       };
   
       // Written by the first run; the second run only committed it.
  -    expect(await inputAfter(3)).toBe(PROMPT);
  +    expect(await inputAfter(3, 4)).toBe(PROMPT);
       // Written and committed in the failed run.
  -    expect(await inputAfter(6)).toBe(`${PROMPT}\n${section("ship", committed(6))}`);
  +    expect(await inputAfter(6, 7)).toBe(`${PROMPT}\n${section("ship", 7)}`);
  +
  +    // The first run's text and its row are only on origin/dev.
  +    const shared = withIssue();
  +    git(shared, "checkout", "-q", "-b", "landed");
  +    write(shared, STATUS, jsonl([...twiceFailed.slice(0, 2), recorded("ship", 4)]));
  +    commitAt(shared, STATUS, hour(4));
  +    committedHandover(shared, "ship", 3);
  +    git(shared, "update-ref", "refs/remotes/origin/dev", "HEAD");
  +    git(shared, "checkout", "-q", "dev");
  +    write(shared, STATUS, jsonl(twiceFailed));
  +    expect((await inputOf(shared, "debug")).text).toBe(PROMPT);
     });
  ```

- Task 8 `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input leaves out a handover when the failed run has no start row of its own" — taken over from Task 6; recorded `red` after the rewrite

  ```diff
     it("the next input leaves out a handover when the failed run has no start row of its own", async () => {
       const borrowed = withIssue();
  -    write(borrowed, STATUS, jsonl([started("build", 2), done("build", 6), failed("build", 9)]));
  +    write(
  +      borrowed,
  +      STATUS,
  +      jsonl([started("build", 2), recorded("build", 3), done("build", 6), failed("build", 9)]),
  +    );
       committedHandover(borrowed, "build", 3);
       expect((await inputOf(borrowed, "debug")).text).toBe(PROMPT);
   
       // An earlier failure closes that run's start as a done row does.
       const failedBefore = withIssue();
       write(
         failedBefore,
         STATUS,
  -      jsonl([started("build", 2), failed("build", 6), failed("build", 9)]),
  +      jsonl([started("build", 2), recorded("build", 3), failed("build", 6), failed("build", 9)]),
       );
       committedHandover(failedBefore, "build", 3);
       expect((await inputOf(failedBefore, "debug")).text).toBe(PROMPT);
   
       // origin/dev's copy of the same failure row is not an earlier finish.
       const landed = withIssue();
  -    write(landed, STATUS, jsonl([started("build", 2), failed("build", 4)]));
  +    write(landed, STATUS, jsonl([started("build", 2), failed("build", 4), recorded("build", 4)]));
       commitAt(landed, STATUS, hour(4));
       git(landed, "update-ref", "refs/remotes/origin/dev", "HEAD");
       committedHandover(landed, "build", 3);
  -    expect((await inputOf(landed, "debug")).text).toBe(
  -      `${PROMPT}\n${section("build", committed(3))}`,
  -    );
  +    expect((await inputOf(landed, "debug")).text).toBe(`${PROMPT}\n${section("build", 4)}`);
     });
  ```

