Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1370-managed-run-history-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "newPauseProblem and itemProblem (provenance 2) reject non-canonical UNPROVEN titles and accept Task N — test :: testName" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "checkProblem and foldDecision preserve historical provenance 1 non-canonical UNPROVEN pauses with folded answers" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "whoMayAnswer returns workflow:build.test-proof-equivalent for UNPROVEN Accept with live block-matched history-equivalent proof" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "whoMayAnswer falls back to candidateFileSha256 when candidateBlock is null and preserves proof across sibling edits" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "whoMayAnswer fails closed to workflow:build.test-exception on block-drift, file-hash-drift, missing-proof, red-replayed-only, unreadable files, or Recommended: none" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "whoMayAnswer grants workflow:build.test-proof-equivalent for Accept while keeping Stop and non-Accept options owner-only" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "unprovenProofCheck ignores test-proof rows from earlier build runs and rejects path traversal" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)" | red-replayed | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager closes live-verified history-equivalent UNPROVEN item with verified true, assumed false, proofRef, and Accept (verified)" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses UNPROVEN Accept on missing-proof, verdict-not-equivalent, blob-drift, block-drift, file-hash-drift, and title-unparseable with exit 7 and canonical [bkit-decisions] diagnostics" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions counts Who may answer shows verified proofId for eligible UNPROVEN items and refusal cause for owner-only items" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "mixed-batch UNPROVEN pause lets manager close provable item while refusing weakened or unprovable item atomically, keeping standalone runs owner-only, and counting managerVerifiedClosures" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions pending skips verified manager UNPROVEN closure applied via apply --by=manager while surfacing ordinary Accept (assumed) items for /bkit-ship" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions answers emits verified and proofRef when bound, flags verified manager UNPROVEN closure after marker removal, and keeps --by=owner available" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager verifies live UNPROVEN proof hashes from the decision file's linked-worktree root rather than ctx.cwd" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary treats a verified manager UNPROVEN closure superseding a prior headless Accept (assumed) row as confirmed" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "workflow:build.test-proof-equivalent is classified in Group 2 across core and rendered workflows.md while workflow:build.test-exception stays Group 4" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "bkit-build.md formats UNPROVEN items with canonical titles, branches attended UNPROVEN pauses past worker auto-apply, and separates Accept (verified) from owner-only TEST EXCEPTION waivers" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "Group 4 non-delegation audit allows Accept (verified) no-TEST-EXCEPTION line in bkit-build.md while still rejecting manager delegation of TEST EXCEPTION" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)" | taken-over | passed |
| 5 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "verifyUnprovenProofOnDisk fails closed on unreadable EACCES test file across decisions apply --by=manager and decisions check" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager reports blob-drift when a candidateBlock null test file is edited on disk" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager accepts an unmodified candidateBlock null test file containing non-UTF-8 bytes" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary build workflow reports Verified by manager when a verified UNPROVEN closure supersedes a prior headless Accept (assumed) row" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "Group 4 non-delegation audit rejects manager delegation of TEST EXCEPTION or --by=manager on Accept (verified) and attended UNPROVEN lines" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses double-prefixed UNPROVEN Accept option without bypassing verifyUnprovenProofOnDisk containment or blob-drift checks" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "whoMayAnswer keeps double-prefixed UNPROVEN Accept option owner-only" | red | passed |
| 10 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "Group 4 non-delegation audit rejects manager delegation of TEST EXCEPTION waivers or hard blockers even on Accept (verified) or attended UNPROVEN branch lines" | red | passed |
| 11 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "Group 4 non-delegation audit rejects manager writes of TEST EXCEPTION after write-no clauses and plural waivers on Accept (verified) and attended UNPROVEN lines" | red | passed |
| 12 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "Group 4 non-delegation audit rejects manager delegation of unproven tests or secondary TEST EXCEPTION writes on Accept (verified) and attended UNPROVEN lines" | red | passed |

## Gaps

None.

## Taken over

- Task 4 `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)", async () => {
       const { root, logs } = checkout();
       const status = seedStatus(logs);
       const file = makeUnprovenFile(logs, [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }]);
       expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
   
       process.env.BKIT_RUNTIME = "LOCAL";
       const refused = await run(
         ["decisions", "apply", "--by=worker", `--file=${file}`, "--point=build.verify"],
         root,
       );
       expect(refused.code, refused.err).toBe(EXIT_HARD_BLOCKERS);
       expect(refused.json).toMatchObject({ hardBlockers: [1], recorded: 0 });
       expect(answerRows(status)).toHaveLength(0);
   
       const owned = await run(
         ["decisions", "apply", "--by=owner", `--file=${file}`, "--answer=Q1=A"],
         root,
       );
       expect(owned.code, owned.err).toBe(0);
       const afterSettled = await run(
         ["decisions", "apply", "--by=worker", `--file=${file}`, "--point=build.verify"],
         root,
       );
       expect(afterSettled.code, afterSettled.err).toBe(0);
       expect(afterSettled.json).toMatchObject({ recorded: 0 });
       expect(answerRows(status)).toHaveLength(1);
   
       // Attended PLAN_REVIEW under build.plan.ask: false still auto-applies Accept (assumed).
       fs.writeFileSync(
         path.join(root, "package.json"),
         JSON.stringify({ bkit: { workflows: { build: { plan: { ask: false } } } } }),
       );
       const planFile = path.join(logs, "build-decision-1-2.md");
       fs.writeFileSync(
         planFile,
         [
           "Question: PLAN_REVIEW",
           "From: plan",
           "Pause step: 4",
           "",
           "**Q1 — Plan review:** Accept this plan?",
           "A) Accept — proceed to build",
           "B) Stop — stop here",
           "Recommended: A) Accept — step 5: plan is ready",
           "Default if unanswered: the run waits for you",
           "",
         ].join("\n"),
       );
       expect((await run(["decisions", "counts", `--decision=${planFile}`], root)).code).toBe(0);
       const planApplied = await run(
         ["decisions", "apply", "--by=worker", `--file=${planFile}`, "--point=build.plan"],
         root,
       );
       expect(planApplied.code, planApplied.err).toBe(0);
       expect(
         answerRows(status).find((r) => path.basename(String(r.file)) === "build-decision-1-2.md"),
       ).toMatchObject({ assumed: true, by: "worker" });
   
       // Headless UNPROVEN keeps Accept (assumed).
       const headlessFile = makeUnprovenFile(
         logs,
         [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }],
         "build-decision-1-3.md",
       );
       expect((await run(["decisions", "counts", `--decision=${headlessFile}`], root)).code).toBe(0);
       process.env.BKIT_RUNTIME = "GITHUB_ACTION";
       const headlessApplied = await run(
         ["decisions", "apply", "--by=worker", `--file=${headlessFile}`, "--point=build.verify"],
         root,
       );
       expect(headlessApplied.code, headlessApplied.err).toBe(0);
       expect(
         answerRows(status).find((r) => path.basename(String(r.file)) === "build-decision-1-3.md"),
       ).toMatchObject({ assumed: true, by: "worker", why: "headless" });
     });
  ```

