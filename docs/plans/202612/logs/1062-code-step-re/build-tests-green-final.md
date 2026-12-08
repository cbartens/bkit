Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1062-code-step-re-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/tests.test.ts` "refuses tests red after a group code step until a new build-plan-tests row reopens the group" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/tests.test.ts` "refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/tests.test.ts` "refuses tests red after holistic or failure remediation without an open build-plan-tests row" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "refuses tests red when the only open build-plan-tests row is uncommitted" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests.test.ts` "refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/tests.test.ts` "refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/tests.test.ts` "refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "blocks a code step from reopening tests red with a committed steps done build-plan-tests row" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/steps.test.ts` "refuses steps done for build-plan-tests in the build workflow" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "blocks a code step from reopening tests red via steps finish build-plan-tests after group reds are proven" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/steps.test.ts` "refuses steps finish build-plan-tests when the group already has proven reds and no verify loosened restore" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/tests.test.ts` "does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 9 `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` "blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row", () => {
       write(
         "runner.mjs",
         [
           'import fs from "node:fs";',
           "const cases = process.argv.slice(2).map((f) => {",
           '  const src = fs.readFileSync(f, "utf8");',
           "  const name = /it\\('([^']+)'/.exec(src)[1];",
           '  const fail = src.includes("toBe(1)") && !fs.existsSync("src/c.ts");',
           "  return fail",
           '    ? `<testcase name="${name}" file="${f}"><failure message="red"/></testcase>`',
           '    : `<testcase name="${name}" file="${f}"/>`;',
           "});",
           'const failed = cases.some((c) => c.includes("<failure"));',
           'fs.writeFileSync(process.env.BKIT_TEST_REPORT, "<testsuite>" + cases.join("") + "</testsuite>");',
           "process.exit(failed ? 1 : 0);",
           "",
         ].join("\n"),
       );
       git("add", "runner.mjs");
       git("commit", "-q", "-m", "runner");
   
       const head = git("rev-parse", "HEAD");
       write(
         STATUS,
         [
           JSON.stringify({
             type: "workflow-started",
             workflow: "build",
             at: "2026-11-01T05:00:00Z",
             parentSha: head,
           }),
           JSON.stringify({
             type: "step-done",
             workflow: "build",
             step: "build-plan-tests",
             status: "DONE",
             at: "2026-11-01T05:01:00Z",
             parentSha: head,
             group: 2,
             attempt: 1,
             agent: "bkit-build-plan-tests",
             artifacts: ["logs/build-plan-tests-2-log.md"],
           }),
           "",
         ].join("\n"),
       );
       const initialRed = bkit(
         "tests",
         "red",
         `--file=${STATUS}`,
         "--workflow=build",
         "--group=2",
         "--plan=plan.md",
         "--log=logs/build-tests-red-2-1.md",
       );
       expect(initialRed.status).toBe(0);
       git("add", "-A");
       git("commit", "-q", "-m", "chore(1-x): record group 2 red");
   
       write("src/c.ts", "export const other = () => 2;\n");
       write(SECOND.file, "it('does other', () => expect(other()).toBe(2));\n");
       write(
         "logs/build-plan-tests-2-log.md",
         [
           "Verdict: PASS",
           "",
           "<!-- verdict:end -->",
           "",
           "# Build Plan Tests",
           "",
           "## Test Log",
           "",
           `PASSES — TASK 2: \`${SECOND.file}\` \`${SECOND.name}\`: already returns 2`,
           "",
         ].join("\n"),
       );
   
  +    const statusBeforeDone = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
       const fakePlanTests = bkit(
         "steps",
         "done",
         "--workflow=build",
         "--step=build-plan-tests",
         `--file=${STATUS}`,
         "--group=2",
         "--commit=none",
       );
  -    expect(fakePlanTests.status, fakePlanTests.stderr).toBe(0);
  -    expect(fakePlanTests.json.row).toMatchObject({
  +    expect(fakePlanTests.status).toBe(2);
  +    expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(statusBeforeDone);
  +
  +    fs.appendFileSync(
  +      path.join(cwd, STATUS),
  +      `${JSON.stringify({
  +        type: "step-done",
  +        workflow: "build",
  +        step: "build-plan-verify",
  +        status: "DONE",
  +        at: new Date().toISOString().replace(/\.\d{3}Z$/, "Z"),
  +        parentSha: git("rev-parse", "HEAD"),
  +        group: 2,
  +        attempt: 1,
  +        loosened: `\`${SECOND.file}\` \`${SECOND.name}\``,
  +      })}\n`,
  +    );
  +    const uncommittedFinish = bkit(
  +      "steps",
  +      "finish",
  +      "--workflow=build",
  +      "--step=build-plan-tests",
  +      `--file=${STATUS}`,
  +      "--attempt-of=build-plan-tests:next",
  +      "--group=2",
  +      "--plan=plan.md",
  +      "--agent=bkit-build-plan-tests",
  +      "--artifact=logs/build-plan-tests-2-log.md",
  +      "--commit=none",
  +    );
  +    expect(uncommittedFinish.status, uncommittedFinish.stderr).toBe(0);
  +    expect(uncommittedFinish.json.row).toMatchObject({
         step: "build-plan-tests",
         group: 2,
         uncommitted: true,
       });
   
       const statusBefore = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
       const rogueRed = bkit(
         "tests",
         "red",
         `--file=${STATUS}`,
         "--workflow=build",
         "--group=2",
         "--plan=plan.md",
         "--log=logs/build-tests-red-2-2.md",
         "--writer-log=logs/build-plan-tests-2-log.md",
       );
       const statusAfter = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
   
       write(
         "logs/execute-2-log.md",
         [
           "Verdict: PASS",
           "",
           "<!-- verdict:end -->",
           "",
           "# Build Plan",
           "",
           "DONE — TASK 2: added other",
           "",
         ].join("\n"),
       );
       const finish = bkit(
         ...finishArgs("build-plan-tasks", "bkit-build-plan-tasks", "logs/execute-2-log.md", 2),
       );
   
       expect(rogueRed.status).toBe(2);
       expect(fs.existsSync(path.join(cwd, "logs/build-tests-red-2-2.md"))).toBe(false);
       expect(statusAfter).toBe(statusBefore);
       expect(finish.status).toBe(11);
       expect(finish.json.tests).toEqual([{ test: SECOND.file, name: SECOND.name }]);
     });
  ```

