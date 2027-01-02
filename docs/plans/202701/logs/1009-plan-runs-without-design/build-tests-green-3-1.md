Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202701/1009-plan-runs-without-design-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start for plan takes the design from origin/dev when the fetch refspec omits dev" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start for plan takes the design from origin/dev when local dev is behind" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 4 `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start for plan takes the design from origin/dev when local dev is behind" — taken over from Task 3; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("workflows start for plan takes the design from origin/dev when local dev is behind", async () => {
       const t = startRepo();
       const design = `docs/plans/202607/${CSV_FID}-design.md`;
       const designRow = (type: string) =>
         `${JSON.stringify({ type, workflow: "design", at: "2026-07-01T00:00:00Z" })}\n`;
       t.advanceDev({
         [design]: "# Design\n",
         [`docs/plans/202607/logs/${CSV_FID}/status.jsonl`]:
  -        designRow("workflow-started") + designRow("workflow-completed"),
  +        designRow("workflow-started") + designRow("workflow-done"),
       });
       expect(fs.existsSync(path.join(t.cwd, design))).toBe(false);
   
       const go = await t.session("plan", "/bkit-plan #101").start();
   
       expect(go.code, go.err).toBe(0);
       expect(go.json).toMatchObject({
         route: "go",
         fid: CSV_FID,
         month: "202607",
         parentFid: CSV_FID,
         parentMonth: "202607",
         parentPath: design,
         parentPromoted: true,
       });
       expect(fs.readFileSync(path.join(go.json.worktreePath, design), "utf-8")).toBe("# Design\n");
       expect(fs.existsSync(path.join(t.cwd, design))).toBe(false);
   
       // The first run ends, local `dev` catches up, and the plan is started again.
       for (const lock of t.locks()) fs.rmSync(lock);
       git(t.cwd, "merge", "-q", "--ff-only", "origin/dev");
       expect(fs.existsSync(path.join(t.cwd, design))).toBe(true);
       const again = await t.session("plan", "/bkit-plan #101").start();
       expect(again.code, again.err).toBe(0);
       expect(again.json).toMatchObject({ route: "go", fid: CSV_FID, month: "202607" });
     });
  ```

