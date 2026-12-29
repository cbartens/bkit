Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1335-plan-review-ignores-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "new and resumed plan runs freeze ask independently of package edits and headless override" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 6 `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "new and resumed plan runs freeze ask independently of package edits and headless override" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("new and resumed plan runs freeze ask independently of package edits and headless override", () => {
       const { cwd, home } = gitRepo("bkit-plan-ask-resume-");
       const start = () => {
         const res = cli(cwd, home, [
           "workflows",
           "start",
           "--workflow=build",
           `--fid=${fid}`,
           `--month=${month}`,
         ]);
         fs.rmSync(String((res.json?.lock as { path?: string } | undefined)?.path), { force: true });
         return res;
       };
       const rows = () =>
         read(cwd, statusPath)
           .split("\n")
           .filter((l) => l !== "")
           .map((l) => JSON.parse(l) as Record<string, any>);
   
       // New run: the row holds ask only, even with a retired limit in the package.
       setPackage(cwd, { plan: { ask: false, maxAttempts: 5 } });
       write(cwd, statusPath, "");
       const first = start();
       expect(first.code, first.stderr).toBe(0);
       expect(first.json).toMatchObject({ resumed: false });
       const begun = rows().find((r) => r.type === "workflow-started");
       expect(begun?.limits?.["build.plan"]).toEqual({ ask: false });
   
       // Resume after the package flips: no new row, the saved ask stays.
       setPackage(cwd, { plan: { ask: true } });
  -    const bytes = read(cwd, statusPath);
  +    const savedStart = rows().filter((r) => r.type === "workflow-started");
  +    expect(savedStart).toHaveLength(1);
       const second = start();
       expect(second.json).toMatchObject({ resumed: true });
  -    expect(read(cwd, statusPath)).toBe(bytes);
  +    // A resume may append a session row; the saved workflow-started row stays as it was.
  +    expect(rows().filter((r) => r.type === "workflow-started")).toEqual(savedStart);
  +    expect(savedStart[0]?.limits?.["build.plan"]).toEqual({ ask: false });
       expect(maxOf(cwd, home).json).toMatchObject({ ask: false, limitsFrom: "run" });
   
       // A resumed legacy row keeps its saved ask against the package too.
       write(cwd, statusPath, jsonl([startedRow("build", { "build.plan": { ask: true, max: 1 } })]));
       setPackage(cwd, { plan: { ask: false } });
  -    const legacyBytes = read(cwd, statusPath);
  +    const legacyStart = rows().filter((r) => r.type === "workflow-started");
  +    expect(legacyStart).toHaveLength(1);
       expect(start().json).toMatchObject({ resumed: true });
  -    expect(read(cwd, statusPath)).toBe(legacyBytes);
  +    expect(rows().filter((r) => r.type === "workflow-started")).toEqual(legacyStart);
       expect(maxOf(cwd, home).json).toMatchObject({ ask: true });
   
       // Headless never asks, whatever the run saved.
       const headless = maxOf(cwd, home, [], { BKIT_RUNTIME: "GITHUB_ACTION" });
       expect(headless.json).toMatchObject({ ask: false });
     });
  ```

