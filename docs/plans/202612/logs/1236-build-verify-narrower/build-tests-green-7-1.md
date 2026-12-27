Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1236-build-verify-narrower-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 29 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "validated challenge additions receive fresh coverage" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 29 `.bkit/core/engine/commands/workflow/review.integration.test.ts` "validated challenge additions receive fresh coverage" — taken over from Task 1; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("validated challenge additions receive fresh coverage", () => {
  -    const { input, current } = candidateFixture();
  +    const { input, reviewed, current } = candidateFixture();
  +    const challengeGroup = [
  +      "<!-- bkit:group 2 start -->",
  +      "### TASK GROUP 2: Challenge fix",
  +      "",
  +      "<!-- bkit:task 3 start -->",
  +      "- [ ] **TASK 3:** Repair C1-1",
  +      "  - **UPDATE:** `src/c.ts`: Repair C1-1.",
  +      "  - **DONE WHEN:** C1-1 is fixed.",
  +      "  - **TEST FIRST:** `src/c.test.ts` `repairs C1-1`",
  +      "<!-- bkit:task 3 end -->",
  +      "",
  +      "<!-- bkit:group 2 end -->",
  +    ].join("\n");
       write(
         CANDIDATE_PLAN,
  -      candidatePlan() +
  -        "\n<!-- bkit:group 2 start -->\n### TASK GROUP 2: Challenge fix\n<!-- bkit:task 3 start -->\n- [ ] **TASK 3:** Repair C1-1\n  - **UPDATE:** `src/c.ts`: Repair C1-1.\n  - **DONE WHEN:** C1-1 is fixed.\n  - **TEST FIRST:** `src/c.test.ts` `repairs C1-1`\n<!-- bkit:task 3 end -->\n<!-- bkit:group 2 end -->\n\n| repairs C1-1 | Unit | `src/c.test.ts` | 3 |\n",
  +      candidatePlan().replace(
  +        "<!-- bkit:group 1 end -->",
  +        `<!-- bkit:group 1 end -->\n\n${challengeGroup}`,
  +      ) + "| repairs C1-1 | Unit | `src/c.test.ts` | 3 |\n",
       );
       write("src/c.ts", "export const c = 1;\n");
       write(
         "src/c.test.ts",
         "import { expect, it } from 'vitest';\nimport { c } from './c';\nit('repairs C1-1', () => expect(c).toBe(1));\n",
       );
       const rows = readStatusRows();
       rows.push({
         type: "step-done",
         workflow: "build",
         step: "build-challenge",
         status: "DONE",
         at: "2026-12-14T10:06:00Z",
         parentSha: current,
         round: 1,
         attempt: 1,
         verdict: "CONCERNS",
         challengeFindings: [
           {
             id: "C1-1",
             key: findingKey("src/c.ts:1", "HIGH", "Binding repair"),
             severity: "HIGH",
             location: "src/c.ts:1",
             title: "Binding repair",
             goal: "in",
             confidence: "likely",
             confidenceMarked: true,
           },
         ],
       });
       const decision = `${LOG_DIR}/build-decision-challenge-1.md`;
       write(
         decision,
  -      "Question: CHALLENGE\nFrom: challenge\n\n**Q1 — C1-1 Binding repair:** fix it?\nA) Fix now — TASK 3 repairs C1-1\nB) Stop — stop\nRecommended: A) Fix now — TASK 3 repairs C1-1\nFix task: 3\nDefault if unanswered: the run waits for you; taken as A when nobody can be asked\n",
  +      [
  +        "Question: CHALLENGE",
  +        "From: challenge",
  +        "",
  +        "**Q1 — C1-1 Binding repair:** fix it?",
  +        "A) Fix now — TASK 3 repairs C1-1",
  +        "B) Stop — stop",
  +        "Recommended: A) Fix now — TASK 3 repairs C1-1",
  +        "Fix task: 3",
  +        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
  +        "",
  +      ].join("\n"),
       );
       rows.push({
         type: "decision-counts",
         workflow: "build",
         at: "2026-12-14T10:06:30Z",
         file: decision,
       });
       rows.push({
         type: "decision-answer",
         workflow: "build",
  +      at: "2026-12-14T10:06:45Z",
  +      file: decision,
  +      q: 1,
  +      answer: "Stop — stop",
  +      by: "owner",
  +      assumed: false,
  +    });
  +    rows.push({
  +      type: "decision-answer",
  +      workflow: "build",
         at: "2026-12-14T10:07:00Z",
         file: decision,
         q: 1,
         answer: "Fix now — TASK 3 repairs C1-1",
         by: "owner",
         assumed: false,
       });
       writeStatusRows(rows);
  -    git("add", ".");
  +    git("add", CANDIDATE_PLAN, STATUS, decision, "src/c.ts", "src/c.test.ts");
       git("commit", "-q", "-m", "matching challenge fix group");
       const revision = git("rev-parse", "HEAD");
  +    expect(bkit("context", "diff", `--base=${reviewed}`, `--artifact=${input.diff}`).status).toBe(
  +      0,
  +    );
       const selected = selectCandidateReview({ ...input, currentRevision: revision });
  +    expect(selected.scope).toBe("candidate");
  +    expect(selected.reasons).toEqual([]);
       expect(selected.fresh).toEqual(
         expect.arrayContaining([
  -        expect.objectContaining({ task: 3, group: 2, revision, scope: "full" }),
  +        expect.objectContaining({
  +          task: 2,
  +          group: 1,
  +          revision,
  +          source: CANDIDATE_DEST,
  +          scope: "candidate",
  +        }),
  +        expect.objectContaining({
  +          task: 3,
  +          group: 2,
  +          revision,
  +          source: CANDIDATE_DEST,
  +          scope: "full",
  +        }),
         ]),
       );
  +    expect(selected.retained).toEqual([
  +      expect.objectContaining({
  +        task: 1,
  +        revision: reviewed,
  +        source: CANDIDATE_SOURCE,
  +      }),
  +    ]);
       expect(selected.retained).not.toEqual(
         expect.arrayContaining([expect.objectContaining({ task: 3 })]),
       );
     });
  ```

