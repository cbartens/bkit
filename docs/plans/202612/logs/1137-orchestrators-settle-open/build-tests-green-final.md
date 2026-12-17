Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 1

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1137-orchestrators-settle-open-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "writes a settled row with its evidence for plan.questions and design.questions" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "refuses a settle point with no --evidence, or evidence naming no repo line, decision key, URL, rung or goal, and writes nothing" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "accepts goal: evidence only for a goal under Project Goals" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "renders a settled-question row with its evidence and keeps a PASS run at PASS" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "ship rolls up the settled-question rows of an earlier plan run" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "the shared shape runs open questions through Decision order, and the four writer prompts carry the rule" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it" | vacuous | passed |
| 9 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it" | taken-over | passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "design Step 10 settles open questions by Decision order with one bkit-design-update call and a decisions record per question before the summary" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "plan Step 7 settles open questions by Decision order with one bkit-plan-update call, a plan check and a decisions record per question before the summary" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "plan and design take an owner override of a settled question through the Owner answers round" | red | passed |
| 10 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "design Step 10 and plan Step 7 pass settled questions to decisions record via a file rather than double-quoted shell placeholders" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "records settled rows from a settled-questions file holding backticks, dollar expansions and double quotes without shell interpolation" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "refuses http(s):// --evidence URLs with embedded credentials or whitespace and redacts credentials from the error" | red | passed |
| 12 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "design Step 10 settles open questions by Decision order with one bkit-design-update call and a decisions record per question before the summary" | taken-over | passed |
| 12 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "plan Step 7 settles open questions by Decision order with one bkit-plan-update call, a plan check and a decisions record per question before the summary" | taken-over | passed |
| 13 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "refuses settled-questions files with subheadings or an empty section instead of silently exiting 0" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "refuses SUPERSEDED docs/decisions.jsonl keys as settle-point evidence after folding" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "redacts embedded credentials on triple-slash http(s):// --evidence URLs and refuses empty userinfo" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "refuses empty or directory --from-settled paths with exit 2 instead of throwing EISDIR" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "refuses http(s):// --evidence URLs with credential query or fragment parameters and redacts their values from errors" | red | passed |

## Gaps

None.

## Taken over

- Task 9 `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it" — taken over from Task 4; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it", () => {
       const targets = [
         { file: DESIGN_UPDATE, name: "bkit-design-update", section: "Risks & Open Questions" },
         {
           file: `${PROMPTS}/bkit-plan-update.md`,
           name: "bkit-plan-update",
           section: "Open Questions & Assumptions",
         },
       ] as const;
   
       const scopeTableLines = read(PROMPTS_INDEX)
         .split("\n\n")
         .filter((block) => block.includes("| Agent | Scope |"))
         .flatMap((block) => block.split("\n"));
       for (const { file, name, section: heading } of targets) {
         const text = read(file);
         const fileSteps = steps(text);
         const settledStep = fileSteps
           .find((s) => s.lines.some((l) => l.includes("## Settled questions")))
           ?.lines.join("\n");
         expect(settledStep, `${file} missing Process step for ## Settled questions`).toBeDefined();
         expect(settledStep).toContain("CRITICAL");
         expect(settledStep).toContain(heading);
         expect(settledStep).toMatch(/assumption/i);
         expect(settledStep).toContain("Step:");
         expect(settledStep).toContain("Evidence:");
         expect(settledStep).toMatch(/owner answer overrides it/i);
   
         const ownerStep = fileSteps
           .find((s) => s.lines.some((l) => l.includes("## Owner answers")))
           ?.lines.join("\n");
         expect(ownerStep, `${file} missing Process step for ## Owner answers`).toBeDefined();
         expect(ownerStep).toMatch(/settled[\s\S]{0,120}assumption|assumption[\s\S]{0,120}settled/i);
   
         const scopeRow = scopeTableLines.find((l) => l.startsWith(`| \`${name}\` |`));
         expect(scopeRow, `${PROMPTS_INDEX} missing Scope row for ${name}`).toBeDefined();
         expect(scopeRow).toContain("## Settled questions");
         expect(scopeRow).toMatch(/override/i);
       }
     });
  ```

- Task 12 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "design Step 10 settles open questions by Decision order with one bkit-design-update call and a decisions record per question before the summary" — taken over from Task 5; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("design Step 10 settles open questions by Decision order with one bkit-design-update call and a decisions record per question before the summary", () => {
       const step10 = stepBody(workflow("design"), /Step 10 — Summary/);
       const resolveIdx = step10.indexOf("workflows promote --workflow=design");
       const summaryIdx = step10.indexOf("workflows summary --workflow=design");
       expect(resolveIdx).toBeGreaterThan(-1);
       expect(summaryIdx).toBeGreaterThan(resolveIdx);
   
       const settle = step10.slice(resolveIdx, summaryIdx);
       const decisionOrderIdx = settle.indexOf("Decision order");
       const settledFileIdx = settle.indexOf("docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md");
       const updateCalls = [...settle.matchAll(/\*\*Subagent:\*\* Invoke `@bkit-design-update`/g)];
       expect(updateCalls).toHaveLength(1);
       const updateIdx = updateCalls[0]!.index;
       const recordLines = commandLines(settle, "decisions record");
       expect(recordLines.length).toBeGreaterThanOrEqual(1);
       const recordIdx = settle.indexOf("decisions record");
   
       expect(decisionOrderIdx).toBeGreaterThan(-1);
       expect(settledFileIdx).toBeGreaterThan(decisionOrderIdx);
       expect(updateIdx).toBeGreaterThan(settledFileIdx);
       expect(recordIdx).toBeGreaterThan(updateIdx);
   
       expect(settle).toContain("Risks & Open Questions");
       expect(settle).toContain("## Settled questions");
       expect(settle).toContain("Settled:");
       expect(settle).toContain("Step:");
       expect(settle).toContain("Evidence:");
       expect(settle).toMatch(/Verdict.*FAIL.*Failure Path/s);
   
       const recordLine = recordLines.find((line) => line.includes("--point=design.questions"));
       expect(recordLine, "no decisions record --point=design.questions line").toBeDefined();
       expect(recordLine).toContain('--file="{STATUS}"');
       expect(recordLine).toContain("--workflow=design");
  -    expect(recordLine).toContain("--reason=");
  -    expect(recordLine).toContain("--evidence=");
  -    expect(recordLine).toContain("--artifact=");
  +    expect(recordLine).toContain(
  +      '--from-settled="docs/plans/{YYYYMM}/logs/{FID}/design-settled-{RUN}.md"',
  +    );
   
       const gateIdx = step10.indexOf("### 🔒 Gate 10 — Summary");
       expect(gateIdx).toBeGreaterThan(-1);
       const gate = step10.slice(gateIdx);
       expect(gate).toMatch(/- \[ \][^\n]*settled[^\n]*decisions record/i);
     });
  ```

- Task 12 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "plan Step 7 settles open questions by Decision order with one bkit-plan-update call, a plan check and a decisions record per question before the summary" — taken over from Task 6; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("plan Step 7 settles open questions by Decision order with one bkit-plan-update call, a plan check and a decisions record per question before the summary", () => {
       const step7 = stepBody(workflow("plan"), /Step 7 — Summary/);
       const resolveIdx = step7.indexOf("workflows promote --workflow=plan");
       const summaryIdx = step7.indexOf("workflows summary --workflow=plan");
       expect(resolveIdx).toBeGreaterThan(-1);
       expect(summaryIdx).toBeGreaterThan(resolveIdx);
   
       const settle = step7.slice(resolveIdx, summaryIdx);
       const decisionOrderIdx = settle.indexOf("Decision order");
       const settledFileIdx = settle.indexOf("docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md");
       const updateCalls = [...settle.matchAll(/\*\*Subagent:\*\* Invoke `@bkit-plan-update`/g)];
       expect(updateCalls).toHaveLength(1);
       const updateIdx = updateCalls[0]!.index;
       const planCheckLines = commandLines(settle, "tests plan-check");
       expect(planCheckLines.length).toBeGreaterThanOrEqual(1);
       const planCheckIdx = settle.indexOf("tests plan-check");
       const recordLines = commandLines(settle, "decisions record");
       expect(recordLines.length).toBeGreaterThanOrEqual(1);
       const recordIdx = settle.indexOf("decisions record");
   
       expect(decisionOrderIdx).toBeGreaterThan(-1);
       expect(settledFileIdx).toBeGreaterThan(decisionOrderIdx);
       expect(updateIdx).toBeGreaterThan(settledFileIdx);
       expect(planCheckIdx).toBeGreaterThan(updateIdx);
       expect(recordIdx).toBeGreaterThan(planCheckIdx);
   
       expect(settle).toContain("Open Questions & Assumptions");
       expect(settle).toContain("## Settled questions");
       expect(settle).toContain("bkit.workflows.tasks");
       expect(settle).toContain("{PLAN_FINAL}");
   
       const planCheckLine = planCheckLines.find((line) => line.includes("--existence=refuse"));
       expect(planCheckLine, "no tests plan-check --existence=refuse line").toBeDefined();
       expect(settle).toMatch(/second exit 1[^\n]*\*\*Failure Path\*\*/);
   
       const recordLine = recordLines.find((line) => line.includes("--point=plan.questions"));
       expect(recordLine, "no decisions record --point=plan.questions line").toBeDefined();
       expect(recordLine).toContain('--file="{STATUS}"');
       expect(recordLine).toContain("--workflow=plan");
  -    expect(recordLine).toContain("--reason=");
  -    expect(recordLine).toContain("--evidence=");
  -    expect(recordLine).toContain("--artifact=");
  +    expect(recordLine).toContain(
  +      '--from-settled="docs/plans/{YYYYMM}/logs/{FID}/plan-settled-{RUN}.md"',
  +    );
   
       const gateIdx = step7.indexOf("### 🔒 Gate 7 — Summary");
       expect(gateIdx).toBeGreaterThan(-1);
       const gate = step7.slice(gateIdx);
       expect(gate).toMatch(/- \[ \][^\n]*settled[^\n]*decisions record/i);
     });
  ```


## Unproven

- Task 4 `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it" — the tests step left it as `vacuous`, not red; the owner answers it at the end of the build
