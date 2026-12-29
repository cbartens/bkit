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
| 41 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 41 `.bkit/core/engine/commands/workflow/review.integration.test.ts` "prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching" — taken over from Task 32; changed hands and passes after the rewrite: not proven failing, and never a gap

  ````diff
     it("prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching", () => {
       candidateFixture();
   
       // Production report with prefix-matching prose headings must not trigger candidate guards or uncertain handovers.
       const proseReportRel = `${LOG_DIR}/build-plan-verify-1-2.md`;
       const proseReport = [
         "Verdict: PASS",
         "Failures: 0",
         "Fixable: false",
         "Tasks: 1, 2",
         "Loosened: none",
         "",
         "<!-- verdict:end -->",
         "",
         "# Build Plan Verify",
         "",
         "## Scope",
         "",
         "Group 1",
         "",
         "## Groups Verified",
         "",
         "- Group 1: Tasks 1, 2",
         "",
         "## Integration Gaps",
         "",
         "None",
         "",
         "## Previously Attempted",
         "",
         "None",
         "",
  +      "## Notes",
  +      "",
  +      "Fixture review.",
  +      "",
         "## Review Coverage Notes",
         "",
         "Discussing how review coverage works in prose without a JSON block.",
         "",
         "## Full Review Handover Notes",
         "",
         "Explaining handover semantics in prose.",
         "",
         "## Identified Gaps Log",
         "",
         "None",
         "",
       ].join("\n");
       write(proseReportRel, proseReport);
       expect(candidateContext.candidateCompletionProblem(proseReport)).toBeNull();
       const finishRes = candidateFinish("build-plan-verify", proseReportRel);
       expect(finishRes.status, finishRes.stderr).toBe(0);
       expect(candidateContext.pendingCandidateFullReviews(cwd, STATUS)).toEqual([]);
   
       // Leading gap-count line (`1 gap:`) must be skipped when matching unresolved gaps.
       const countedGapReport = [
         "Verdict: FAIL",
         "Failures: 1",
         "Fixable: true",
         "Tasks: 1",
         "Loosened: none",
         "",
         "<!-- verdict:end -->",
         "",
         "## Identified Gaps Log",
         "",
         "1 gap:",
         "- TASK 2: repair binding — Fixable: true",
         "",
       ].join("\n");
       expect(
         candidateContext.candidateUnresolvedGapProblems(
           countedGapReport,
           [{ task: 2, gap: "TASK 2: repair binding — Fixable: true" }],
           1,
         ),
       ).toEqual([]);
   
       // Fenced `===== BEGIN UNTRUSTED =====` inside `## Identified Gaps Log` must not truncate following gaps.
       const fencedMarkerGapReport = [
         "Verdict: FAIL",
         "Failures: 2",
         "Fixable: true",
         "Tasks: none",
         "Loosened: none",
         "",
         "<!-- verdict:end -->",
         "",
         "## Identified Gaps Log",
         "",
         "- TASK 1: first gap — Fixable: true",
         "```text",
         "===== BEGIN UNTRUSTED =====",
         "quoted marker inside code fence",
         "```",
         "- TASK 2: second gap — Fixable: true",
         "",
       ].join("\n");
       expect(
         candidateContext.candidateUnresolvedGapProblems(
           fencedMarkerGapReport,
           [
             { task: 1, gap: "TASK 1: first gap — Fixable: true" },
             { task: 2, gap: "TASK 2: second gap — Fixable: true" },
           ],
           2,
         ),
       ).toEqual([]);
     });
  ````

