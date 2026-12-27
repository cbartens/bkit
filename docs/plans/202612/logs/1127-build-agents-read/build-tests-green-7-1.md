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
| 21 | `.bkit/core/engine/commands/workflow/context.test.ts` "warns when a group line maps entries that are not valid skill paths" | red | passed |
| 22 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "holistic remediation reads only the newest brief of each gap group" | red | passed |
| 22 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md" | red | passed |
| 23 | `.bkit/core/engine/commands/workflow/steps.test.ts` "build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed" | red | passed |
| 24 | `.bkit/core/engine/commands/workflow/context.test.ts` "brief lists the linked skill files each skill path allows" | red | passed |
| 24 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "build writers open only the linked skill files their brief lists" | red | passed |
| 25 | `.bkit/core/engine/commands/workflow/context.test.ts` "drops planning and orchestration skills from Skills by Group" | red | passed |

## Gaps

None.

## Taken over

- Task 22 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md" — taken over from Task 20; recorded `red` after the rewrite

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
     const readLine = holistic
       .split("\n")
       .find((line) => /Read:[^\n]*build-plan-verify-holistic/.test(line))!;
     expect(readLine).toBeDefined();
     expect(readLine).not.toContain("build-install-skills.md");
  -  expect(readLine).toMatch(
  -    /glob `docs\/plans\/\{YYYYMM\}\/logs\/\{FID\}\/build-brief-\*\.md` \(if present\)/,
  -  );
  +  expect(readLine).not.toContain("build-brief-*.md");
  +  expect(readLine).toContain("docs/plans/{YYYYMM}/logs/{FID}/build-brief-{group}-{n}.md");
   });
  ```

