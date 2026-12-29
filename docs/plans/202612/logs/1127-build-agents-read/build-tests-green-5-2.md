Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1127-build-agents-read-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 17 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build-install-skills keeps the full third-party skill quality bar" | red | passed |
| 18 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "holistic remediation reads only engine-validated skill paths" | red | passed |
| 20 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md" | red | passed |

## Gaps

None.

## Taken over

- Task 20 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md" — taken over from Task 4; recorded `red` after the rewrite

  ```diff
   it("bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md", () => {
     const source = fs.readFileSync(
       path.join(REPO_ROOT, ".bkit/core/workflows/bkit-build.md"),
       "utf-8",
     );
     const gate = source.split(/### .*Gate 6 —/)[1]!.split(/^## /m)[0]!;
     expect(gate).toMatch(/group/i);
     expect(gate).toContain("build-install-skills.md");
     const holistic = source.slice(
       source.indexOf("@bkit-build-plan-gaps-remediate", source.indexOf("Step 10 —")),
     );
  -  expect(holistic).toMatch(/Read:[^\n]*build-install-skills\.md/);
  -  expect(holistic).toMatch(/Read:[^\n]*if present/);
  +  const readLine = holistic
  +    .split("\n")
  +    .find((line) => /Read:[^\n]*build-plan-verify-holistic/.test(line))!;
  +  expect(readLine).toBeDefined();
  +  expect(readLine).not.toContain("build-install-skills.md");
  +  expect(readLine).toMatch(
  +    /glob `docs\/plans\/\{YYYYMM\}\/logs\/\{FID\}\/build-brief-\*\.md` \(if present\)/,
  +  );
   });
  ```

