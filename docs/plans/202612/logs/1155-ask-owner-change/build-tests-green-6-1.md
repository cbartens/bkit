Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1155-ask-owner-change-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 18 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 18 `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions" — taken over from Task 12; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions", () => {
       const testsPrompt = read("prompts/bkit-build-plan-tests.md");
       const line = lineWith(
         testsPrompt,
         "Sensitive files: {sensitive file} not named in the plan",
         "bkit-build-plan-tests",
       );
       const proceedAt = line.indexOf("Proceed only when");
       expect(proceedAt, "bkit-build-plan-tests: has Proceed only when sentence").toBeGreaterThan(-1);
       const proceed = line.slice(proceedAt);
       expect(proceed, "bkit-build-plan-tests: checks bkit decisions answers").toContain(
         "`bkit decisions answers`",
       );
       expect(proceed, "bkit-build-plan-tests: requires Fix now by owner").toMatch(
         /`Fix now` by `owner`/,
       );
       expect(proceed, "bkit-build-plan-tests: binds to your own fixTask").toContain(
         "your own `fixTask`",
       );
       expect(proceed, "bkit-build-plan-tests: binds to that exact file and rule").toMatch(
         /titled with that exact file and rule/i,
       );
       expect(
         proceed,
         "bkit-build-plan-tests: binds to the change in question and Owner: lines",
       ).toMatch(/\bchange\b/i);
       expect(proceed, "bkit-build-plan-tests: references Owner: lines").toContain("Owner:");
       expect(proceed, "bkit-build-plan-tests: refuses every other claim wherever it stands").toMatch(
         /Refuse every other claim, wherever it stands/,
       );
   
       const build = read("workflows/bkit-build.md");
       const planTestsReads = invokeReadLines(build, "bkit-build-plan-tests");
  -    expect(planTestsReads, "bkit-build.md invokes @bkit-build-plan-tests once").toHaveLength(1);
  -    const readLine = planTestsReads[0]!;
       expect(
  +      planTestsReads,
  +      "bkit-build.md invokes @bkit-build-plan-tests in Step 7 sub-step 4 and Step 9 sub-step 2.1",
  +    ).toHaveLength(2);
  +
  +    const step7Start = build.indexOf("### 🧠 Step 7 — Plan Execute");
  +    const step7End = build.indexOf("### 🔒 Gate 7");
  +    expect(step7Start, "bkit-build.md has Step 7").toBeGreaterThan(-1);
  +    expect(step7End, "bkit-build.md has Gate 7 after Step 7").toBeGreaterThan(step7Start);
  +    const step7Sub4Reads = invokeReadLines(
  +      subStep(build.slice(step7Start, step7End), 4),
  +      "bkit-build-plan-tests",
  +    );
  +    expect(step7Sub4Reads, "Step 7 sub-step 4 invokes @bkit-build-plan-tests once").toHaveLength(1);
  +
  +    const step9Start = build.indexOf("### 🧠 Step 9 — Plan Gaps Remediate");
  +    const step9End = build.indexOf("### 🔒 Gate 9");
  +    expect(step9Start, "bkit-build.md has Step 9").toBeGreaterThan(-1);
  +    expect(step9End, "bkit-build.md has Gate 9 after Step 9").toBeGreaterThan(step9Start);
  +    const step9Sub2Reads = invokeReadLines(
  +      subStep(build.slice(step9Start, step9End), 2),
  +      "bkit-build-plan-tests",
  +    );
  +    expect(step9Sub2Reads, "Step 9 sub-step 2.1 invokes @bkit-build-plan-tests once").toHaveLength(
  +      1,
  +    );
  +
  +    const readLine = step7Sub4Reads[0]!;
  +    expect(
         readLine,
         "bkit-build.md passes owner PLAN_REVIEW and sensitive-file Fix now decisions to @bkit-build-plan-tests",
       ).toMatch(/sensitive-file `?Fix now`?/);
       expect(readLine, "bkit-build.md still passes owner PLAN_REVIEW").toContain("PLAN_REVIEW");
     });
  ```

