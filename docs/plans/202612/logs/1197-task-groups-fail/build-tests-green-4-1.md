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
| 20 | `.bkit/core/engine/audits/repo/package-json.test.ts` "bkit:generate runs build after prettier formats .bkit/core so dist stays fresh for bkit:check:dist" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 20 `.bkit/core/engine/audits/repo/package-json.test.ts` "bkit:generate runs build after prettier formats .bkit/core so dist stays fresh for bkit:check:dist" — taken over from Task 9; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("bkit:generate runs build after prettier formats .bkit/core so dist stays fresh for bkit:check:dist", () => {
       const { result, calls } = generationFixture(false, false);
       expect(result.status, result.stdout + result.stderr).toBe(0);
  -    const prettierCore = calls.findLastIndex((line) =>
  -      /(?:prettier.*--write|^--write).*\.bkit\/core(?:\s|$)|^format$/.test(line),
  +    const prettierCorePattern = /(?:prettier.*--write|^--write).*\.bkit\/core(?:\s|$)|^format$/;
  +    const prettierCore = Math.max(
  +      -1,
  +      ...calls
  +        .map((line, index) => ({ line, index }))
  +        .filter(({ line }) => prettierCorePattern.test(line))
  +        .map(({ index }) => index),
       );
       const lastBuild = calls.lastIndexOf("build");
       const upgrade = calls.findIndex((line) => line.startsWith("bkit upgrade"));
       expect(prettierCore, calls.join("\n")).toBeGreaterThanOrEqual(0);
       expect(lastBuild, calls.join("\n")).toBeGreaterThan(prettierCore);
       expect(upgrade, calls.join("\n")).toBeGreaterThan(prettierCore);
     });
  ```

