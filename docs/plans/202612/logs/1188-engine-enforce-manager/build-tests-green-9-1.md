Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1188-engine-enforce-manager-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 35 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 35 `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds" — taken over from Task 30; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds", async () => {
       // 1. Positive timezone offset in Run 1 (11:00+02:00 = 09:00Z) must not beat Run 2 (10:00Z).
       const cwdOffset = closable("build");
       const baseOffset = git(cwdOffset, "rev-parse", "HEAD~1");
       const statusOffset = path.join(cwdOffset, `${REL}/status.jsonl`);
       write(
         cwdOffset,
         `${REL}/status.jsonl`,
         jsonl([
           {
             type: "workflow-started",
             workflow: "build",
             at: "2026-12-08T11:00:00+02:00",
             parentSha: baseOffset,
           },
           {
             type: "directed-fix",
             workflow: "build",
             at: "2026-12-08T09:30:00Z",
             by: "manager",
             words: 40,
             episode: "ep-run1-offset",
             step: "build-group-gate",
             attempt: 1,
             why: "run 1 unstick",
             commit: "1111111",
             files: ["src/run1.ts"],
             fix: "run 1 fix",
             resume: "build-group-gate",
             effortBefore: "medium",
             effortAfter: "high",
             modelBefore: "claude-opus-4-7",
             modelAfter: "claude-opus-4-7",
             redTest: "src/run1.test.ts",
           },
           { type: "workflow-failed", workflow: "build", at: "2026-12-08T09:45:00Z" },
           {
             type: "workflow-started",
             workflow: "build",
             at: "2026-12-08T10:00:00Z",
             parentSha: baseOffset,
           },
           {
             type: "directed-fix",
             workflow: "build",
             at: "2026-12-08T10:05:00Z",
             by: "manager",
             words: 45,
             episode: "ep-run2-utc",
             step: "build-group-gate",
             attempt: 1,
             why: "run 2 unstick",
             commit: "2222222",
             files: ["src/run2.ts"],
             fix: "run 2 fix",
             resume: "build-group-gate",
             effortBefore: "medium",
             effortAfter: "high",
             modelBefore: "claude-opus-4-7",
             modelAfter: "claude-opus-4-7",
             redTest: "src/run2.test.ts",
           },
         ]),
       );
   
       const sumOffset = await run(cwdOffset, [
         "workflows",
         "summary",
         "--workflow=build",
         `--file=${statusOffset}`,
       ]);
       expect(sumOffset.code, sumOffset.err).toBe(0);
       const mdOffset = fs.readFileSync(path.join(cwdOffset, sumOffset.json.file as string), "utf-8");
       expect(mdOffset).toContain("## Manager Unsticks");
       const sectionOffset = mdOffset.split("## Manager Unsticks")[1]!.split("\n## ")[0]!;
       expect(sectionOffset).toContain("Episodes: 1 (1 commit row).");
       expect(sectionOffset).toContain("`ep-run2-utc`");
       expect(sectionOffset).not.toContain("`ep-run1-offset`");
   
       const closeOffset = await run(cwdOffset, wf("close", "build"));
       expect(closeOffset.code, closeOffset.err).toBe(0);
       const outcomeOffset = writtenOutcome(cwdOffset);
       expect(validate(outcomeOffset)).toEqual({ ok: true });
       expect(outcomeOffset?.unsticks).toEqual({
         episodes: 1,
         rows: 1,
         list: [
           {
             episode: "ep-run2-utc",
             commits: 1,
             effortBefore: "medium",
             effortAfter: "high",
             modelBefore: "claude-opus-4-7",
             modelAfter: "claude-opus-4-7",
           },
         ],
       });
   
       // 2. Whole-second Run 1 (10:00:00Z) must not beat later fractional-second Run 2 (10:00:00.500Z).
       const cwdFrac = closable("build");
       const baseFrac = git(cwdFrac, "rev-parse", "HEAD~1");
       const statusFrac = path.join(cwdFrac, `${REL}/status.jsonl`);
       write(
         cwdFrac,
         `${REL}/status.jsonl`,
         jsonl([
           {
             type: "workflow-started",
             workflow: "build",
             at: "2026-12-08T10:00:00Z",
             parentSha: baseFrac,
           },
           {
             type: "directed-fix",
             workflow: "build",
             at: "2026-12-08T10:00:00.100Z",
             by: "manager",
             words: 40,
             episode: "ep-run1-whole",
             step: "build-group-gate",
             attempt: 1,
             why: "run 1 unstick",
             commit: "3333333",
             files: ["src/whole.ts"],
             fix: "whole fix",
             resume: "build-group-gate",
             effortBefore: "medium",
             effortAfter: "high",
             modelBefore: "claude-opus-4-7",
             modelAfter: "claude-opus-4-7",
             redTest: "src/whole.test.ts",
           },
           { type: "workflow-failed", workflow: "build", at: "2026-12-08T10:00:00.200Z" },
           {
             type: "workflow-started",
             workflow: "build",
             at: "2026-12-08T10:00:00.500Z",
             parentSha: baseFrac,
           },
           {
             type: "directed-fix",
             workflow: "build",
             at: "2026-12-08T10:00:01Z",
             by: "manager",
             words: 45,
             episode: "ep-run2-frac",
             step: "build-group-gate",
             attempt: 1,
             why: "run 2 unstick",
             commit: "4444444",
             files: ["src/frac.ts"],
             fix: "frac fix",
             resume: "build-group-gate",
             effortBefore: "medium",
             effortAfter: "high",
             modelBefore: "claude-opus-4-7",
             modelAfter: "claude-opus-4-7",
             redTest: "src/frac.test.ts",
           },
         ]),
       );
   
       const sumFrac = await run(cwdFrac, [
         "workflows",
         "summary",
         "--workflow=build",
         `--file=${statusFrac}`,
       ]);
       expect(sumFrac.code, sumFrac.err).toBe(0);
       const mdFrac = fs.readFileSync(path.join(cwdFrac, sumFrac.json.file as string), "utf-8");
       const sectionFrac = mdFrac.split("## Manager Unsticks")[1]!.split("\n## ")[0]!;
       expect(sectionFrac).toContain("Episodes: 1 (1 commit row).");
       expect(sectionFrac).toContain("`ep-run2-frac`");
       expect(sectionFrac).not.toContain("`ep-run1-whole`");
   
       const closeFrac = await run(cwdFrac, wf("close", "build"));
       expect(closeFrac.code, closeFrac.err).toBe(0);
       const outcomeFrac = writtenOutcome(cwdFrac);
       expect(validate(outcomeFrac)).toEqual({ ok: true });
  -    expect(outcomeFrac?.unsticks?.list.map((e: { episode: string }) => e.episode)).toEqual([
  -      "ep-run2-frac",
  -    ]);
  +    const unsticksFrac = outcomeFrac?.unsticks as { list: Array<{ episode: string }> } | undefined;
  +    expect(unsticksFrac?.list.map((e) => e.episode)).toEqual(["ep-run2-frac"]);
     });
  ```

