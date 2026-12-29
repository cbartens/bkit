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


## Unproven

- Task 4 `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it" — the tests step left it as `vacuous`, not red; the owner answers it at the end of the build
