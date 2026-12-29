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
| 27 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "restarted full review clears uncertain handover and survives build-decision commit" | taken-over | passed |
| 28 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 27 `.bkit/core/engine/commands/workflow/review.integration.test.ts` "restarted full review clears uncertain handover and survives build-decision commit" — taken over from Task 11; changed hands and passes after the rewrite: not proven failing, and never a gap

  ````diff
     it("restarted full review clears uncertain handover and survives build-decision commit", () => {
       const { input, coverage, current } = candidateFixture();
       persistCandidateFullReview({
         ...input,
         reason: "uncertain handover recovery",
         requiredScope: "full",
       });
       // Truncate both handover sections so pending.input === null while group/artifact stay linked.
       const sourceWithoutHandover = fs
         .readFileSync(path.join(cwd, CANDIDATE_SOURCE), "utf-8")
         .replace(/## Full Review Handover[\s\S]*$/, "");
       write(
         CANDIDATE_SOURCE,
         `${sourceWithoutHandover.trimEnd()}\n\n## Full Review Handover\n\n\`\`\`json\n${JSON.stringify({ requiredScope: "full", group: 1, artifact: CANDIDATE_CONTEXT })}\n\`\`\`\n`,
       );
       write(
         CANDIDATE_CONTEXT,
         '# Selected context\n\n## Pending Full Review\n\n```json\n{"requiredScope":"full"}\n```\n',
       );
       // Candidate report must still be refused against uncertain handover.
       write(CANDIDATE_DEST, reviewBody(coverage));
       const refusedCandidate = candidateFinish();
       expect(refusedCandidate.status).not.toBe(0);
       // Completed full report at HEAD clears the uncertain handover.
       write(
         CANDIDATE_DEST,
         reviewBody({
           ...coverage,
           scope: "full",
           observational: false,
           retained: [],
           fresh: [1, 2].map((task) => ({ task, revision: current, source: CANDIDATE_DEST })),
         }),
       );
       const clearedUncertain = candidateFinish();
       expect(clearedUncertain.status, clearedUncertain.stderr).toBe(0);
       expect(fs.readFileSync(path.join(cwd, CANDIDATE_SOURCE), "utf-8")).not.toContain(
         "## Full Review Handover",
       );
       expect(fs.readFileSync(path.join(cwd, CANDIDATE_CONTEXT), "utf-8")).not.toContain(
         "## Pending Full Review",
       );
  +    git("add", STATUS);
  +    git("commit", "-q", "-m", "record verify attempt 2");
   
       // Intervening committed build-decision advances HEAD past input.currentRevision.
       const dest3 = `${LOG_DIR}/build-plan-verify-1-3.md`;
       persistCandidateFullReview({
         ...input,
         attempt: 3,
         invocation: "review-fixture-3",
         destinationReport: dest3,
         reason: "decision commit advance check",
         requiredScope: "full",
       });
       const decisionFile = `${LOG_DIR}/build-decision-1-2.md`;
       write(
         decisionFile,
         [
  +        "Status: DECIDED",
           "Question: VERIFY_GAPS",
           "From: verify",
           "Group: 1",
  +        "Source changed: false",
           "",
  -        "**Q1 — Verify recovery:** continue full verify?",
  -        "A) Fix now — continue",
  +        "**Q1 — Verify recovery:** accept gap and continue?",
  +        "A) Accept — accept and continue",
           "B) Stop — stop",
  -        "Recommended: A) Fix now — continue",
  +        "Recommended: A) Accept — accept and continue",
  +        "Decision: Accept — accept and continue",
           "Default if unanswered: wait",
           "",
         ].join("\n"),
       );
       const decisionDone = bkit(
         "steps",
         "finish",
         `--file=${STATUS}`,
         "--workflow=build",
         "--step=build-decision",
         "--attempt=1",
         `--artifact=${decisionFile}`,
         "--field=route=continue",
         "--commit=auto",
         "--message=chore(1237-review-int): record build-decision",
       );
       expect(decisionDone.status, decisionDone.stderr).toBe(0);
       const afterDecision = git("rev-parse", "HEAD");
       expect(afterDecision).not.toBe(current);
       write(
         dest3,
         reviewBody({
           ...coverage,
           attempt: 3,
           invocation: "review-fixture-3",
           currentRevision: afterDecision,
           scope: "full",
           observational: false,
           retained: [],
           fresh: [1, 2].map((task) => ({ task, revision: afterDecision, source: dest3 })),
         }),
       );
       const clearedAfterDecision = bkit(
         "steps",
         "finish",
         `--file=${STATUS}`,
         "--workflow=build",
         "--step=build-plan-verify",
         "--attempt=3",
         "--group=1",
         "--agent=bkit-build-plan-verify",
         `--artifact=${dest3}`,
         `--plan=${CANDIDATE_PLAN}`,
         "--commit=none",
       );
       expect(clearedAfterDecision.status, clearedAfterDecision.stderr).toBe(0);
       expect(fs.readFileSync(path.join(cwd, CANDIDATE_SOURCE), "utf-8")).not.toContain(
         "## Full Review Handover",
       );
     });
  ````

- Task 28 `.bkit/core/engine/commands/workflow/review.integration.test.ts` "planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full" — taken over from Task 14; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full", () => {
       // 1. Task 1's DONE WHEN changes between planRevision and reviewedRevision, then reverts at currentRevision;
       //    and 2. same-revision repeat (reviewedRevision === currentRevision) with that planRevision..reviewedRevision edit.
       write(CANDIDATE_PLAN, candidatePlan());
       write(
         "src/core.test.ts",
         "import { expect, it } from 'vitest';\nimport { a } from './a';\nimport { b } from './b';\nit('exports value 1', () => expect(a).toBe(1));\nit('exports value 2', () => expect(b).toBe(3));\n",
       );
       git("add", ".");
       git("commit", "-q", "-m", "original plan revision");
       const planRev = git("rev-parse", "HEAD");
   
       write(
         CANDIDATE_PLAN,
         candidatePlan().replace("The exported value is 1.", "The exported value is 9."),
       );
       git("add", CANDIDATE_PLAN);
       git("commit", "-q", "-m", "mutate task 1 done-when at reviewed revision");
       const reviewedRev = git("rev-parse", "HEAD");
   
       const baselineAtReviewed = {
         run: 1,
         attempt: 1,
         invocation: "review-fixture-1",
         plan: CANDIDATE_PLAN,
         planRevision: planRev,
         reviewedRevision: reviewedRev,
         currentRevision: reviewedRev,
         scope: "full",
         observational: false,
         fresh: [1, 2].map((task) => ({ task, revision: reviewedRev, source: CANDIDATE_SOURCE })),
         retained: [],
         unresolved: [{ task: 2, gap: "TASK 2: repair binding — Fixable: true" }],
       };
       write(
         CANDIDATE_SOURCE,
         reviewBody(baselineAtReviewed, "TASK 2: repair binding — Fixable: true", "FAIL").replace(
           "Tasks: 1, 2",
           "Tasks: 1",
         ),
       );
       writeStatusRows([
         { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
         {
           type: "step-done",
           workflow: "build",
           step: "build-plan-verify",
           status: "DONE",
           at: "2026-12-14T10:05:00Z",
           group: 1,
           attempt: 1,
           parentSha: reviewedRev,
           verdict: "FAIL",
           failures: 1,
           artifacts: [CANDIDATE_SOURCE],
         },
       ]);
   
       const diff = `${LOG_DIR}/build-group-diff.md`;
       expect(bkit("context", "diff", `--base=${reviewedRev}`, `--artifact=${diff}`).status).toBe(0);
       const sameRev = selectCandidateReview({
         cwd,
         run: 1,
         attempt: 2,
         invocation: "review-fixture-2",
         plan: CANDIDATE_PLAN,
         planRevision: planRev,
         reviewedRevision: reviewedRev,
         currentRevision: reviewedRev,
         group: 1,
         mode: "group",
         requestedScope: "candidate",
         status: STATUS,
         sourceReport: CANDIDATE_SOURCE,
         artifact: CANDIDATE_CONTEXT,
         destinationReport: CANDIDATE_DEST,
         diff,
       });
       expect(sameRev.scope).toBe("full");
       expect(sameRev.retained).toEqual([]);
   
       write(CANDIDATE_PLAN, candidatePlan());
  -    write("src/b.ts", "export const b = 3;\n");
  -    git("add", ".");
  +    write("src/b.ts", "export const b = 4;\n");
  +    git("add", CANDIDATE_PLAN, "src/b.ts");
       git("commit", "-q", "-m", "revert plan at current and fix task 2");
       const currentRev = git("rev-parse", "HEAD");
       expect(bkit("context", "diff", `--base=${reviewedRev}`, `--artifact=${diff}`).status).toBe(0);
       const revertedPlan = selectCandidateReview({
         cwd,
         run: 1,
         attempt: 2,
         invocation: "review-fixture-2",
         plan: CANDIDATE_PLAN,
         planRevision: planRev,
         reviewedRevision: reviewedRev,
         currentRevision: currentRev,
         group: 1,
         mode: "group",
         requestedScope: "candidate",
         status: STATUS,
         sourceReport: CANDIDATE_SOURCE,
         artifact: CANDIDATE_CONTEXT,
         destinationReport: CANDIDATE_DEST,
         diff,
       });
       expect(revertedPlan.scope).toBe("full");
       expect(revertedPlan.retained).toEqual([]);
   
  +    fs.rmSync(path.join(cwd, diff), { force: true });
       // 3. planRevision on a non-ancestor branch forces full review.
       const clean = candidateFixture();
       git("checkout", "-q", "-b", "other-plan-branch", "dev");
       write(CANDIDATE_PLAN, candidatePlan());
       git("add", CANDIDATE_PLAN);
       git("commit", "-q", "-m", "unrelated plan branch");
       const nonAncestorPlanRev = git("rev-parse", "HEAD");
       git("checkout", "-q", "feat/1237-review-int");
       write(
         CANDIDATE_SOURCE,
         reviewBody(
           { ...clean.baseline, planRevision: nonAncestorPlanRev },
           "TASK 2: repair binding — Fixable: true",
           "FAIL",
         ).replace("Tasks: 1, 2", "Tasks: 1"),
       );
       const nonAncestor = selectCandidateReview({
         ...clean.input,
         planRevision: nonAncestorPlanRev,
       });
       expect(nonAncestor.scope).toBe("full");
       expect(nonAncestor.retained).toEqual([]);
   
       // 4. Docs-only (docs/plans/**) range with stale input.diff containing code hunks forces full review.
       const docsBase = clean.current;
       write(
         CANDIDATE_SOURCE,
         reviewBody(
           {
             ...clean.baseline,
             planRevision: docsBase,
             reviewedRevision: docsBase,
             currentRevision: docsBase,
             fresh: [1, 2].map((task) => ({ task, revision: docsBase, source: CANDIDATE_SOURCE })),
           },
           "TASK 2: repair binding — Fixable: true",
           "FAIL",
         ).replace("Tasks: 1, 2", "Tasks: 1"),
       );
       writeStatusRows([
         { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
         {
           type: "step-done",
           workflow: "build",
           step: "build-plan-verify",
           status: "DONE",
           at: "2026-12-14T10:05:00Z",
           group: 1,
           attempt: 1,
           parentSha: docsBase,
           verdict: "FAIL",
           failures: 1,
           artifacts: [CANDIDATE_SOURCE],
         },
       ]);
       git("add", CANDIDATE_SOURCE, STATUS);
       git("commit", "-q", "-m", "docs-only update under docs/plans");
       const docsOnlyCurrent = git("rev-parse", "HEAD");
       // clean.input.diff still holds the stale code hunk "+export const b = 3;" from the prior range.
       expect(fs.readFileSync(path.join(cwd, clean.input.diff), "utf-8")).toContain(
         "+export const b = 3;",
       );
       const staleEmptyDiff = selectCandidateReview({
         ...clean.input,
         planRevision: docsBase,
         reviewedRevision: docsBase,
         currentRevision: docsOnlyCurrent,
       });
       expect(staleEmptyDiff.scope).toBe("full");
       expect(staleEmptyDiff.retained).toEqual([]);
     });
  ```

