Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1238-plan-design-reviews-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 22 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-design.md binds RUNTIME_HEADLESS in Step 2 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings" | taken-over | passed |
| 23 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 22 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-design.md binds RUNTIME_HEADLESS in Step 2 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings" — taken over from Task 6; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("bkit-design.md binds RUNTIME_HEADLESS in Step 2 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings", () => {
       const source = workflow("design");
   
       const step2 = stepBody(source, /Step 2 — Worktree Setup/);
       const runtimeAssertLines = commandLines(step2, "runtime assert");
       expect(runtimeAssertLines, "Step 2 needs runtime assert").toHaveLength(1);
       expect(runtimeAssertLines[0], "Step 2 runtime assert must not silence stdout").not.toContain(
         ">/dev/null",
       );
       expect(step2, "Step 2 must hold runtimeHeadless as RUNTIME_HEADLESS").toMatch(
         /`runtimeHeadless` as `RUNTIME_HEADLESS`/,
       );
   
       const step7 = stepBody(source, /Step 7 — Spike/);
       const step7Finish = commandLines(step7, "steps finish");
       expect(step7Finish).toHaveLength(1);
       expect(step7Finish[0]).toContain("--step=design-spike");
       expect(step7Finish[0]).toContain("design-spike.md");
       expect(commandLines(step7, "review check")).toEqual([]);
   
       const step8 = stepBody(source, /Step 8 — Apply Review/);
       const updateIdx = step8.indexOf("Invoke `@bkit-design-update`");
       expect(updateIdx, "Step 8 needs @bkit-design-update").toBeGreaterThan(-1);
   
       const validationBlock = step8.slice(0, updateIdx);
       const step8Open = commandLines(validationBlock, "review open");
       expect(
         step8Open.length,
         "Step 8 needs initial and refresh review open calls",
       ).toBeGreaterThanOrEqual(2);
       for (const line of step8Open) {
         expect(line).toContain("--step=design-review");
         expect(line).toContain("--round=1");
         expect(line).toContain('--file="{STATUS}"');
         expect(line).toContain('--artifact="docs/plans/{YYYYMM}/logs/{FID}/design-review-open.md"');
       }
   
       const step8Check = commandLines(validationBlock, "review check");
       expect(
         step8Check.length,
         "Step 8 needs spike and remaining review check calls",
       ).toBeGreaterThanOrEqual(2);
  +    expect(
  +      validationBlock,
  +      "Step 8 sets EVIDENCE_FILE to the committed design-spike.md path",
  +    ).toContain("`EVIDENCE_FILE` = `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md`");
       const spikeCheckIdx = step8Check.findIndex((line) =>
  -      line.includes('--evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md"'),
  -    );
  -    expect(spikeCheckIdx, "Step 8 needs spike review check with design-spike.md").toBeGreaterThan(
  -      -1,
  +      line.includes("--evidence-file='{EVIDENCE_FILE}'"),
       );
  +    expect(spikeCheckIdx, "Step 8 needs spike review check with EVIDENCE_FILE").toBeGreaterThan(-1);
  +    expect(
  +      step8Check[spikeCheckIdx],
  +      "the spike check must not carry a literal design-spike.md path",
  +    ).not.toContain("design-spike.md");
       const remainingCheckIdx = nextIndexMatching(step8Check, spikeCheckIdx, (line) =>
         line.includes("--step=design-review"),
       );
       expect(
         remainingCheckIdx,
         "Step 8 needs remaining review check after spike check",
       ).toBeGreaterThan(spikeCheckIdx);
       for (const line of step8Check) {
         expect(line).toContain("--step=design-review");
         expect(line).toContain("--round=1");
         expect(line).toContain("--attempt=1");
       }
   
       expect(validationBlock).toContain("needsValidation");
       expect(validationBlock).toContain("bkit:test:file");
       expect(validationBlock).toMatch(/exit 81|lock/i);
       expect(validationBlock).toContain("unsettled");
       expect(validationBlock).toContain("RUNTIME_HEADLESS");
       expect(validationBlock).toContain("Recommended:");
       expect(validationBlock).toContain("Default if unanswered:");
       expect(validationBlock).toContain(LETTER_REPLY_CLAUSE);
       expect(validationBlock).toContain("--type=owner-pause");
       expect(validationBlock).toContain("--field=reason=decision");
       expect(validationBlock).toContain("--type=owner-answer");
   
       expect(agentsReading(step8, "design-review-open.md")).toContain("bkit-design-update");
     });
  ```

- Task 23 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts" — taken over from Task 6; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts", () => {
       const renderAllHosts = (phase: "plan" | "design") => {
         const source = workflow(phase);
         const skill = `bkit-${phase}`;
         return (["github", "linear", "jira", "none"] as const).flatMap((tracker) => {
           const resolved = substituteWorkflow(source, tracker);
           expect(resolved.orphans, `${phase}/${tracker}`).toEqual([]);
           return [
             { host: "claude", body: resolved.output },
             { host: "cursor", body: applyT2(applyT1(resolved.output)) },
             { host: "codex", body: applyCodexSkill(source, skill, tracker) },
             { host: "antigravity", body: applyAntigravitySkill(resolved.output, skill) },
             { host: "opencode", body: applyOpencodeCommand(resolved.output) },
           ].map(({ host, body }) => ({ label: `${phase}/${tracker}/${host}`, body }));
         });
       };
   
       const planRenders = renderAllHosts("plan");
       expect(planRenders).toHaveLength(4 * 5);
       for (const { label, body } of planRenders) {
         const step5 = stepBody(body, /Step 5 — Review Plan/);
         const step6 = stepBody(body, /Step 6 — Apply Review/);
         const step5Open = commandLines(step5, "review open");
         expect(step5Open, `${label}: Step 5 review open`).toHaveLength(1);
         expect(step5Open[0], label).toContain("--step=plan-review");
         expect(step5Open[0], label).toContain("plan-review-open.md");
   
         const step6Open = commandLines(step6, "review open");
         expect(step6Open.length, `${label}: Step 6 review open`).toBeGreaterThanOrEqual(2);
         for (const line of step6Open) {
           expect(line, label).toContain("--step=plan-review");
           expect(line, label).toContain("plan-review-open.md");
         }
         const step6Check = commandLines(step6, "review check");
         expect(step6Check.length, `${label}: Step 6 review check`).toBeGreaterThanOrEqual(1);
         expect(step6Check[0], label).toContain("--step=plan-review");
       }
   
       const designRenders = renderAllHosts("design");
       expect(designRenders).toHaveLength(4 * 5);
       for (const { label, body } of designRenders) {
         const step8 = stepBody(body, /Step 8 — Apply Review/);
         const step8Open = commandLines(step8, "review open");
         expect(step8Open.length, `${label}: Step 8 review open`).toBeGreaterThanOrEqual(2);
         for (const line of step8Open) {
           expect(line, label).toContain("--step=design-review");
           expect(line, label).toContain("design-review-open.md");
         }
         const step8Check = commandLines(step8, "review check");
         expect(step8Check.length, `${label}: Step 8 review check`).toBeGreaterThanOrEqual(2);
         expect(
  -        step8Check.some((line) => line.includes("design-spike.md")),
  +        step8Check.some((line) => line.includes("--evidence-file='{EVIDENCE_FILE}'")),
           `${label}: Step 8 spike review check`,
         ).toBe(true);
  +      expect(step8, `${label}: Step 8 sets EVIDENCE_FILE to design-spike.md`).toContain(
  +        "`EVIDENCE_FILE` = `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md`",
  +      );
       }
     });
  ```

