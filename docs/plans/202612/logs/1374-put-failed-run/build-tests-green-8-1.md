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
| 18 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the push and the flush save the failure-handover row" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 18 `.bkit/core/engine/commands/workflow/workflows.test.ts` "the push and the flush save the failure-handover row" — taken over from Task 7; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("the push and the flush save the failure-handover row", async () => {
       const branch = withRemote();
       write(branch.cwd, `${REL}/status.jsonl`, jsonl(failedRun("build")));
       write(branch.cwd, HANDOVER_REL, BROKE);
       const branchRow = rowFor("build", blobOf(branch.cwd));
       await handOver(branch.cwd, "build", "--push", "--open-pr=none");
       expect(handoverRowsOn(branch.remote, `feat/${FID}`)).toEqual([branchRow]);
   
       // A shared checkout on dev whose status log already holds an earlier run.
       const { cwd, remote } = withRemote();
       git(cwd, "checkout", "-q", "dev");
       write(
         cwd,
         `${REL}/status.jsonl`,
         jsonl([
           { type: "workflow-started", workflow: "design", at: "2026-06-30T01:00:00Z" },
           { type: "workflow-done", workflow: "design", at: "2026-06-30T02:00:00Z" },
         ]),
       );
       git(cwd, "add", "--", `${REL}/status.jsonl`);
       git(cwd, "commit", "-qm", "an earlier run");
       git(cwd, "push", "-q", "origin", "dev");
       fs.appendFileSync(statusOf(cwd), jsonl(failedRun("build")));
       write(cwd, HANDOVER_REL, BROKE);
       const sharedRow = rowFor("build", blobOf(cwd));
       await handOver(cwd, "build", "--push", "--open-pr=none");
       expect(handoverRowsOn(remote, "dev")).toEqual([sharedRow]);
  -    // The landing took the run's rows out of the local log.
  -    expect(handoverRows(cwd)).toEqual([]);
  +    // The landing brings local dev level, so the log holds the landed row once.
  +    expect(handoverRows(cwd)).toEqual([sharedRow]);
   
       await handOver(cwd, "build", "--push", "--open-pr=none");
  -    expect(handoverRows(cwd)).toEqual([]);
  +    expect(handoverRows(cwd)).toEqual([sharedRow]);
       expect(handoverRowsOn(remote, "dev")).toEqual([sharedRow]);
       // The same text on disk again: origin/dev's row already names it.
       write(cwd, HANDOVER_REL, BROKE);
       await handOver(cwd, "build");
  -    expect(handoverRows(cwd)).toEqual([]);
  +    expect(handoverRows(cwd)).toEqual([sharedRow]);
   
       const landedAt = String(handoverRowsOn(remote, "dev")[0]!.at);
       write(cwd, "s/prompt.md", "/bkit-debug #12\n");
       const next = await run(cwd, [
         "workflows",
         "input",
         "--workflow=debug",
         `--fid=${FID}`,
         `--month=${M}`,
         "--run=2",
         "--prompt-file=s/prompt.md",
       ]);
       expect(next.code, next.err).toBe(0);
       const text = fs.readFileSync(path.join(cwd, REL, "debug-input-2.md"), "utf-8");
       expect(text).toContain(`## Handover — ${HANDOVER_REL} — written ${landedAt}\n`);
       expect(text).toContain(BROKE);
   
       // Ship's flush, from the feature's worktree.
       const flush = withDevRemote();
       write(flush.wt, `${REL}/status.jsonl`, jsonl(failedRun("ship")));
       write(flush.wt, `${REL}/ship-handover.md`, BROKE);
       const flushRow = rowFor("ship", blobOf(flush.wt, `${REL}/ship-handover.md`));
       await handOver(flush.wt, "ship", "--flush");
       expect(handoverRowsOn(flush.remote, "dev")).toEqual([flushRow]);
     });
  ```

