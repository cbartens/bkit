Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 1

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1236-build-verify-narrower-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "first reviews and ordinary production repeats stay full" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "local fix retains unchanged evidence at its original revision" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "changed earlier obligation forces full even when later reverted" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "validated challenge additions receive fresh coverage" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "tick without matching active-run evidence cannot preserve eligibility" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "missing stale nonancestor merged or partial evidence selects full" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "complete revision-bound coverage union is observational only" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "missing duplicate conflicting or wrong-revision coverage is refused" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "incomplete CONCERNS baseline is not reusable" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "unresolved gaps survive multiple fix rounds" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "candidate report cannot tick tasks or complete production holistic verify" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "full obligation is durable before expansion begins" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "interrupted expansion resumes full within existing allowance" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "only applicable completed full report clears pending expansion" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "uncertain handover restarts full without extra allowance" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "selected logs preserve decisions and original evidence access" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "unchanged callers and documentation remain reachable for expansion" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "missing routing proof cannot enable holistic narrowing" | red | passed |
| 4 | `.bkit/core/engine/install/modules/index.integration.test.ts` "disabled candidate lifecycle survives all five host renders" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "headers gaps loosened handling and decision pauses remain compatible" | red | passed |
| 4 | `.bkit/core/engine/render/hosts.test.ts` "production full contract remains in every rendered verifier" | red | passed |
| 4 | `.bkit/core/engine/render/hosts.test.ts` "candidate instructions retain exact source-revision evidence" | red | passed |
| 4 | `.bkit/core/engine/render/hosts.test.ts` "generated candidate instructions retain mandatory full recovery" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "only applicable completed full report clears pending expansion" | taken-over | passed |
| 7 | `.bkit/core/engine/render/hosts.test.ts` "production full contract remains in every rendered verifier" | taken-over | passed |
| 10 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "completed full report with commit=auto commits cleared handover and leaves working tree clean" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "restarted full review clears uncertain handover and survives build-decision commit" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "fenced headings in production reports and untrusted diffs do not trigger candidate guards" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "steps-finish tick is accepted while unbacked untick forces full" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full" | red | passed |
| 27 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "restarted full review clears uncertain handover and survives build-decision commit" | taken-over | passed |
| 28 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full" | taken-over | passed |
| 15 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "contradictory unresolved gaps between Review Coverage and Identified Gaps Log are rejected" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "candidate selection and handover persistence reject escaping or symlinked paths" | changed | passed |
| 16 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "steps finish refuses to read or overwrite escaping handover artifact paths" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "candidate selection rejects non-SHA revision flags before invoking git" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "candidate context keeps untrusted data inside the fence and ends at END UNTRUSTED after handover persistence" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "quoted review coverage or handover headings inside code fences do not block production finish" | passed-accepted | passed |
| 19 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "completed full review clears an uncertain-provenance pending handover" | passed-accepted | passed |
| 20 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "challenge addition requires folded Fix now answer on its own question block" | red | passed |
| 21 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "persistCandidateFullReview preserves handover when artifact equals sourceReport, omits cwd, and rejects destination retargeting" | red | passed |
| 22 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "candidate coverage and handover sections handle CRLF and preserve subsequent headings when cleared" | passed-accepted | passed |
| 23 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "pending full review persistence omits local cwd path from tracked reports" | red | passed |
| 24 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "production verification and task ticking refuse partial or empty review coverage blocks" | red | passed |
| 29 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "validated challenge additions receive fresh coverage" | taken-over | passed |
| 25 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "challenge task addition requires an active owner Fix now answer for that exact question and task" | passed-accepted | passed |
| 26 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "pending full review diagnostics scrub secrets and collapse newlines within bounded length" | red | passed |
| 30 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "challenge addition accepts real owner decisions-apply rows with fixTask and rejects pre-counts or non-challenge answers" | red | passed |
| 31 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "open takeover group finishes verify and gate without clearing unrelated pending full review" | red | passed |
| 32 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching" | red | passed |
| 33 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "uncertain handover full review binds active plan and run, checks unresolved gaps, and ignores non-positive link group" | red | passed |
| 34 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "unclosed code fences or stray untrusted markers cannot hide candidate coverage or pending handovers" | red | passed |
| 41 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching" | taken-over | passed |
| 35 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "candidate path containment rejects case-varied secret files, envrc, and harvest paths" | red | passed |
| 36 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "uncertain handover preserves holistic or group scope and requires active-run plan and run match" | red | passed |
| 37 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "production verification and task ticking refuse stale or non-SHA fresh revisions and empty plan in review coverage" | red | passed |
| 38 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "selectCandidateReview rejects an intermediate tick followed by an unbacked untick in chronological order" | red | passed |
| 39 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "steps finish enforces pending full review when invoked from a checkout subdirectory" | red | passed |
| 40 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "selectCandidateReview and validateCandidateCoverage do not overwrite aliased sourceReport or input artifacts" | red | passed |

## Gaps

None.

## Already landed

- Task 19 `.bkit/core/engine/commands/workflow/review.integration.test.ts` "quoted review coverage or handover headings inside code fences do not block production finish" — passed at the group's red, and the tests step accepted it: Group 3 Task 12 already implemented code-fence-aware and untrusted-fence-aware heading parsing in ignoredCandidateLines and candidateHeadingSections (.bkit/core/engine/commands/workflow/context.ts:169-227), used by candidateCompletionProblem and pendingCandidateFullReviews; no red is due
- Task 19 `.bkit/core/engine/commands/workflow/review.integration.test.ts` "completed full review clears an uncertain-provenance pending handover" — passed at the group's red, and the tests step accepted it: Group 3 Task 11 already implemented uncertain-provenance (pending.input === null) full-report validation and clearing in candidateFullCompletionProblem (.bkit/core/engine/commands/workflow/context.ts:471-521); no red is due
- Task 22 `.bkit/core/engine/commands/workflow/review.integration.test.ts` "candidate coverage and handover sections handle CRLF and preserve subsequent headings when cleared" — passed at the group's red, and the tests step accepted it: candidateHeadingSections, withoutCandidateSection, and readCandidateCoverage in .bkit/core/engine/commands/workflow/context.ts:191-262 already split on /\r?\n/ and insert a blank-line boundary before following ## headings; no red is due
- Task 25 `.bkit/core/engine/commands/workflow/review.integration.test.ts` "challenge task addition requires an active owner Fix now answer for that exact question and task" — passed at the group's red, and the tests step accepted it: Task 20 already landed positive-safe-integer `row.q` validation, `(file, q)` answer folding, and exact `**Q{q}\b` section matching in `candidateAdditionBacked` at `.bkit/core/engine/commands/workflow/context.ts:985`.; no red is due

## Taken over

- Task 6 `.bkit/core/engine/commands/workflow/review.integration.test.ts` "only applicable completed full report clears pending expansion" — taken over from Task 3; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("only applicable completed full report clears pending expansion", () => {
       const { input, coverage, current } = candidateFixture();
       persistCandidateFullReview({ ...input, reason: "coverage uncertainty", requiredScope: "full" });
       const full = {
         ...coverage,
         scope: "full",
         observational: false,
         retained: [],
         fresh: [1, 2].map((task) => ({ task, revision: current, source: CANDIDATE_DEST })),
       };
       const before = fs.readFileSync(path.join(cwd, STATUS), "utf-8");
       for (const invalid of [
         coverage,
         { ...full, run: 9 },
         { ...full, invocation: "another-invocation" },
         { ...full, currentRevision: input.reviewedRevision },
         { ...full, fresh: [full.fresh[0]] },
       ]) {
         write(CANDIDATE_DEST, reviewBody(invalid));
         const rejected = candidateFinish();
         expect(rejected.status).not.toBe(0);
         expect(rejected.stderr + rejected.stdout).toMatch(
           /full|pending|candidate|coverage|identity|revision/i,
         );
         expect(fs.readFileSync(path.join(cwd, CANDIDATE_CONTEXT), "utf-8")).toContain(
           "## Pending Full Review",
         );
         expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8")).toBe(before);
       }
       write(CANDIDATE_DEST, reviewBody(full));
       expect(bkit("status", "resume", `--file=${STATUS}`, "--workflow=build").json).toMatchObject({
         step: "build-plan-verify",
       });
       const completed = candidateFinish();
       expect(completed.status, completed.stderr).toBe(0);
       expect(fs.readFileSync(path.join(cwd, CANDIDATE_CONTEXT), "utf-8")).not.toContain(
         "## Pending Full Review",
       );
  +    const beforeGate = bkit("status", "resume", `--file=${STATUS}`, "--workflow=build");
  +    expect(beforeGate.status, beforeGate.stderr).toBe(0);
  +    expect(beforeGate.json).toMatchObject({ step: "build-plan-verify", group: 1 });
  +    writeStatusRows([
  +      ...readStatusRows(),
  +      {
  +        type: "step-done",
  +        workflow: "build",
  +        step: "build-group-gate",
  +        status: "DONE",
  +        at: new Date(Date.now() + 1000).toISOString(),
  +        group: 1,
  +        attempt: 2,
  +        parentSha: current,
  +        verdict: "PASS",
  +        artifacts: [],
  +      },
  +    ]);
       const resumed = bkit("status", "resume", `--file=${STATUS}`, "--workflow=build");
       expect(resumed.status, resumed.stderr).toBe(0);
       expect(resumed.json?.step).not.toBe("build-plan-verify");
  +    expect(resumed.json).toMatchObject({ step: "build-plan-tasks" });
       expect(
         readStatusRows()
           .filter((row) => row.type === "step-done")
           .filter((row) => row.step === "build-plan-verify"),
       ).toHaveLength(2);
     });
  ```

- Task 7 `.bkit/core/engine/render/hosts.test.ts` "production full contract remains in every rendered verifier" — taken over from Task 4; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("production full contract remains in every rendered verifier", () => {
       const { source, rendered } = disabledCandidateVerifiers();
  -    expect(source).toContain("model: claude-opus-5-5");
  +    expect(source).toContain("model: claude-opus-5-6");
       expect(source).toContain("effort: high");
       expect(source).toContain("maxTurns: 100");
       for (const { host, text, body, pin } of rendered) {
         expect(pin, host).toBeDefined();
         expect(text, host).toContain(verifierModelPin(pin, host));
         expect(body, host).toMatch(/production[^.\n]{0,180}full/i);
         expect(body, host).toMatch(/first[^.\n]{0,180}full/i);
         expect(body, host).toMatch(
           /candidate[^.\n]{0,180}(?:cannot|never|must not|does not)[^.\n]{0,180}(?:tick|complet)/i,
         );
         expect(body, host).toContain("Group");
         expect(body, host).toContain("Holistic");
         expect(body, host).toContain("Loosened");
         expect(body, host).toContain("## Identified Gaps Log");
       }
     });
  ```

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


## Unproven

- Task 16 `.bkit/core/engine/commands/workflow/review.integration.test.ts` "candidate selection and handover persistence reject escaping or symlinked paths" — the test's lines changed after its recorded red without an approved takeover or TEST EXCEPTION; the owner answers it at the end of the build
