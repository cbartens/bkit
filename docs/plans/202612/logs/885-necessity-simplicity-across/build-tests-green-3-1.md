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
| 11 | `.bkit/core/engine/tools/instructions-coverage.test.ts` "bkit-build-challenge-2 carries a security real-path clause beside the shared LOW clause" | taken-over | passed |
| 12 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked" | red | passed |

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

