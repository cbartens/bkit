Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/885-necessity-simplicity-across-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 2 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "shipped and adopted issue forms capture smallest fix and discovery evidence" | red | passed |
| 6 | `.bkit/core/engine/tools/instructions-coverage.test.ts` "every smallest-change CRITICAL line routes the choice to an owner question" | red | passed |
| 7 | `.bkit/core/engine/tools/instructions-coverage.test.ts` "a smallest-change review caveat reaches the owner as a question, never as an applied edit" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "the Grill's smaller-change question defaults to the issue as written" | red | passed |
| 9 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked" | red | passed |
| 10 | `.bkit/core/engine/tools/instructions-coverage.test.ts` "bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause" | red | passed |
| 11 | `.bkit/core/engine/tools/instructions-coverage.test.ts` "bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause" | taken-over | passed |
| 12 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked" | red | passed |
| 13 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "the Grill records an unanswered question with its Default if unanswered" | red | passed |
| 14 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the smaller-alternative checks skip every plan that has a source design" | red | passed |
| 15 | `.bkit/core/engine/tools/instructions-coverage.test.ts` "every smallest-change CRITICAL line exempts a safeguard, test or observability part" | red | passed |
| 15 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the plan reviewer's smaller-alternative question defaults to the plan as written" | red | passed |
| 16 | `.bkit/core/engine/tools/instructions-coverage.test.ts` "every smallest-change owner question defaults to the work as written" | red | passed |
| 17 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the converter takes a smallest fix only by owner choice and never one that leaves out a safeguard" | red | passed |
| 17 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the plan generator's smallest-alternative question keeps safeguards and defaults to the plan as written" | red | passed |
| 18 | `.bkit/core/engine/tools/instructions-coverage.test.ts` "the challenger LOW clause counts a shipped entry point as a real path" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "--from-grill refuses an assumed answer that only repeats the default's option letter" | red | passed |
| 20 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "the Grill's smaller-change question never offers a cut of a safeguard, test or observability part" | red | passed |
| 20 | `.bkit/core/engine/tools/instructions-coverage.test.ts` "every smallest-change line that offers a smaller option keeps safeguards, tests and observability" | red | passed |
| 21 | `.bkit/core/engine/tools/instructions-coverage.test.ts` "the challenger LOW clause keeps a finding with no input at its severity" | red | passed |

## Gaps

None.

## Taken over

- Task 11 `.bkit/core/engine/tools/instructions-coverage.test.ts` "bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause" — taken over from Task 10; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause", () => {
  -    const sections = STORE.split(/^### /m).filter((sec) =>
  -      /^- carriers:.*`bkit-build-challenge-2`/m.test(sec),
  +    const section = STORE.split(/^### /m).find((sec) =>
  +      sec.startsWith("challenge-low-no-real-path\n"),
       );
  -    expect(sections.length).toBeGreaterThan(0);
  -    const text = sections.join("\n");
  -    expect(text).toMatch(/untrusted|attacker/i);
  -    expect(text).toMatch(/unobserved|not (been )?(seen|exploited)|nobody has (seen|exploited)/i);
  -    expect(text).toMatch(/diff leaves|code the diff/i);
  +    expect(section, "no challenge-low-no-real-path clause").toBeDefined();
  +    expect(section!).toMatch(/^- carriers: prompt `bkit-build-challenge-\*`$/m);
  +    expect(section!).toMatch(/in the code the diff leaves/);
  +    expect(section!).toMatch(/accidental, attacker-triggered or untrusted-input path/);
  +    expect(section!).toMatch(/even unobserved, keeps its `severity`/);
     });
  ```

- Task 12 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked" — taken over from Task 9; recorded `red` after the rewrite

  ```diff
     it("the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked", () => {
       const prompt = fs.readFileSync(
         path.join(REPO_ROOT, ".bkit", "core", "prompts", "bkit-plan-review-1.md"),
         "utf-8",
       );
       const line = prompt.split("\n").find((l) => l.includes("smaller alternative"));
       expect(line, "no smaller-alternative line").toBeDefined();
       expect(line!).toMatch(/source design/i);
       expect(line!).toMatch(/already/i);
  +    expect(line!).toMatch(/already asks/i);
  +    expect(line!).toMatch(/owner decision/i);
       expect(line!).toContain("Open Questions & Assumptions");
     });
  ```

