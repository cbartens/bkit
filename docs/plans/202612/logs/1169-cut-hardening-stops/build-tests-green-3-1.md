Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1169-cut-hardening-stops-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 11 | `.bkit/core/engine/commands/workflow/tests.test.ts` "a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 11 `.bkit/core/engine/commands/workflow/tests.test.ts` "a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task" — taken over from Task 5; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task", () => {
       git("config", "commit.gpgsign", "false");
       const TEST = "src/a.test.ts";
       const NAME = "adds a row";
       const STATUS = "logs/status.jsonl";
       const PLAN_REL = "plan.md";
       const body = (n: number) => `it('${NAME}', () => {\n  expect(rows()).toBe(${n});\n});\n`;
       const planBody = [
         "# Plan",
         "",
         "<!-- bkit:group 1 start -->",
         "### TASK GROUP 1: Rows",
         "<!-- bkit:task 1 start -->",
         "- [x] **TASK 1:** Add rows",
         "  - **DONE WHEN:** passes",
         "  - **TEST FIRST:**",
         `    - \`${TEST}\` \`${NAME}\` fails on the stub`,
         "<!-- bkit:task 1 end -->",
         "<!-- bkit:group 1 end -->",
         "",
       ].join("\n");
   
       fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
       fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
       fs.writeFileSync(path.join(cwd, PLAN_REL), planBody);
       fs.writeFileSync(path.join(cwd, TEST), body(1));
       git("add", "-A");
       git("commit", "-q", "-m", "initial");
   
       const statusAbs = path.join(cwd, STATUS);
  -    const planAbs = path.join(cwd, PLAN_REL);
       const redBlob = git("hash-object", "-w", TEST);
       fs.writeFileSync(
         statusAbs,
         [
           JSON.stringify({
             type: "workflow-started",
             workflow: "build",
             at: "2026-11-01T04:00:00Z",
             parentSha: git("rev-parse", "HEAD"),
             decisionLayout: "rows",
           }),
           JSON.stringify({
             type: "step-done",
             workflow: "build",
             step: "build-tests-red",
             status: "DONE",
             at: "2026-11-01T05:00:00Z",
             parentSha: git("rev-parse", "HEAD"),
             group: 1,
             attempt: 1,
             enforced: true,
             artifacts: ["logs/build-tests-red-1-1.md"],
             tests: [
               {
                 task: 1,
                 test: TEST,
                 testName: NAME,
                 state: "red",
                 blob: redBlob,
                 block: blockHash(body(1), NAME),
               },
             ],
           }),
         ].join("\n") + "\n",
       );
       git("add", "-A");
       git("commit", "-q", "-m", "chore(1-x): tests-red group 1");
   
       fs.writeFileSync(path.join(cwd, TEST), body(2));
       fs.appendFileSync(
         statusAbs,
         JSON.stringify({
           type: "step-done",
           workflow: "build",
           step: "build-plan-tasks",
           status: "DONE",
           at: "2026-11-01T05:05:00Z",
           parentSha: git("rev-parse", "HEAD"),
           group: 1,
           attempt: 1,
           artifacts: ["logs/build-plan-tasks-1-log.md"],
           changedTests: [
             {
               task: 1,
               test: TEST,
               testName: NAME,
               reason: "setup update",
               blob: redBlob,
               after: git("hash-object", "-w", TEST),
               block: blockHash(body(2), NAME),
             },
           ],
         }) + "\n",
       );
       git("add", "-A");
       git("commit", "-q", "-m", "chore(1-x): plan-tasks group 1");
   
       fs.writeFileSync(
         path.join(cwd, "logs/build-decision-1-1.md"),
         [
           "Question: CHANGED_TESTS",
           "From: summary",
           "Pause step: 15",
           "Plan: plan.md",
           "",
           `**Q1 — Task 1 \`${TEST}\` \`${NAME}\`:** Planned test \`${TEST}\` \`${NAME}\` was modified by a code step (setup update). Accept the change?`,
           "A) Accept — keep the recorded test change",
           "B) Stop — stop the build and hand over",
           "Recommended: A) Accept — legacy changedTests approval",
           "Default if unanswered: the run waits for you",
           "",
         ].join("\n"),
       );
       fs.appendFileSync(
         statusAbs,
         [
           JSON.stringify({
             type: "decision-counts",
             workflow: "build",
             at: "2026-11-01T05:10:00Z",
             file: "logs/build-decision-1-1.md",
           }),
           JSON.stringify({
             type: "decision-answer",
             workflow: "build",
             at: "2026-11-01T05:10:01Z",
             file: "logs/build-decision-1-1.md",
             q: 1,
             answer: "Accept — the owner's choice (owner, 2026-11-01)",
             by: "owner",
           }),
           JSON.stringify({
             type: "step-done",
             workflow: "build",
             step: "build-decision",
             status: "DONE",
             at: "2026-11-01T05:10:02Z",
             parentSha: git("rev-parse", "HEAD"),
             attempt: 1,
             route: "summary",
             artifacts: ["logs/build-decision-1-1.md"],
           }),
         ].join("\n") + "\n",
       );
       git("add", "logs/build-decision-1-1.md", STATUS);
       git("commit", "-q", "-m", "chore(1-x): changed-tests decision");
   
  -    expect(touchedTests(cwd, STATUS, "build", planBody, planAbs).map((t) => t.name)).toEqual([
  -      NAME,
  -    ]);
  +    const touched = touchedTests(cwd, STATUS, "build", planBody);
  +    expect(touched.map((t) => t.name)).toEqual([NAME]);
  +    // The answered decision approves nothing: the baseline stays the recorded red, so the test
  +    // is still reported touched and a takeover task follows.
  +    expect(touched[0]).toMatchObject({
  +      task: 1,
  +      test: TEST,
  +      fromChange: false,
  +      reasons: [],
  +      block: blockHash(body(2), NAME),
  +    });
     });
  ```

