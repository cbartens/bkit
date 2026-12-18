Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1238-plan-design-reviews-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "parses plan and design section items with tagged bold leads, None sections, optional location, and first-line or indented fields" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "refuses a level-3 heading or out-of-set confidence under CRITICAL or OPTIONAL" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "defaults missing confidence to unmarked likely and emits all-unmarked warning" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "merges section findings keeping stronger confidence, assigns P and D ids, and preserves Prior across rounds" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "floors plan and design reviewVerdict below PASS on missing report, unchecked possible CRITICAL, or unsettled CRITICAL without upgrading CONCERNS" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish writes reviewFindings snapshot with P ids for plan-review and prints unmarkedConfidence" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish refuses plan or design report with level-3 finding heading or invalid confidence via reask report repair" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.test.ts` "review open for plan-review round 2 omits git diff and renders open, unsettled, and rejected findings with reasons" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.test.ts` "review open for plan-review round 2 uses latestStepSnapshot and does not resurrect fixed round-1 findings" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.test.ts` "review open for design-review handles findings with omitted location and exposes needsValidation items" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.test.ts` "review check records finding-check row against plan-review attempt-2 row lacking round and design-review snapshots" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` "design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "plan summary floors overall verdict and Steps and Assessment History tables below PASS when plan-review has reviewFindings null or an unchecked possible CRITICAL" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "design summary keeps CONCERNS in overall verdict and tables when an unsettled CRITICAL finding was applied for Risks and Open Questions" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "plan summary floors unchecked possible CRITICAL below PASS before check and reads PASS once rejected by finding-check with passing apply step" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/status.test.ts` "status route floors raw PASS plan-review row with reviewFindings null or unchecked or stale possible CRITICAL below PASS" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/status.test.ts` "status route floors raw PASS plan-review with checked unsettled CRITICAL to CONCERNS while preserving CONCERNS without upgrading to FAIL" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "plan and design review prompts declare shared confidence, evidence, and list-item shape without adding Failures to design review" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "plan and design update prompts read the open-findings artifact, skip rejected items with reasons without Verdict FAIL, and surface unsettled CRITICAL items" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-plan.md binds RUNTIME_HEADLESS in Step 2, carries round-1 open findings into round 2, bypasses checks on round-2 FAIL, and runs resume-safe validation in Step 6" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-design.md binds RUNTIME_HEADLESS in Step 2 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "parseSectionFindings ignores backticked field markers inside finding titles and Evidence sub-lines" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/status.test.ts` "status route preserves PASS when a stale rejected plan-review check is superseded by a fresh re-check" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/review.test.ts` "review open omits stale findings from needsValidation once current-round checks exhaust maxPerGroup" | red | passed |
| 11 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "plan and design review check commands single-quote FINDING_KEY, CHECK_WHY, and CHECK_RUN to prevent shell expansion" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/review.test.ts` "review check scrubs env secrets and credentials from EXIT_KEY_MISMATCH error messages" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "parseSectionFindings preserves distinct titles when sentence punctuation sits outside a bold lead" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/status.test.ts` "status route uses folded last step reviewFindings on union-merged out-of-order status rows" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "parseSectionFindings normalises trailing punctuation on Prior and avoids unbalanced backticks in prose Location" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "parseSectionFindings normalizes absolute checkout paths and redacts home paths when line number is omitted" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish scrubs secrets, credentialed URLs, and home paths from reviewFindings written to status.jsonl" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/summary.test.ts` "plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha" | red | passed |
| 17 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Step 11 review check single-quotes FINDING_KEY, CHECK_WHY and CHECK_RUN to prevent shell expansion" | red | passed |
| 18 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "build review check command single-quotes FINDING_KEY, CHECK_WHY, CHECK_RUN and EVIDENCE_FILE to prevent shell expansion" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish plan-review keeps finding title and location words that only match a non-secret session env value" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "metaFields keeps a backticked Prior after an Evidence code span that ends in a backslash" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/review-findings.test.ts` "parseSectionFindings keeps an inline Location after a title code span that ends in a backslash" | red | passed |
| 21 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "plan and design review check commands single-quote EVIDENCE_FILE so a dollar sign in a file name is not expanded" | red | passed |
| 22 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-design.md binds RUNTIME_HEADLESS in Step 2 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings" | taken-over | passed |
| 23 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 22 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-design.md binds RUNTIME_HEADLESS in Step 2 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings" — taken over from Task 6; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("bkit-design.md binds RUNTIME_HEADLESS in Step 2 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings", () => {
       const source = workflow("design");
   
       const step2 = stepBody(source, /Step 2 — Worktree Setup/);
       const runtimeAssertLines = commandLines(step2, "runtime assert");
       expect(runtimeAssertLines, "Step 2 needs runtime assert").toHaveLength(1);
       expect(runtimeAssertLines[0], "Step 2 runtime assert must not silence stdout").not.toContain(
         ">/dev/null",
       );
       expect(step2, "Step 2 must hold runtimeHeadless as RUNTIME_HEADLESS").toMatch(
         /`runtimeHeadless` as `RUNTIME_HEADLESS`/,
       );
   
       const step7 = stepBody(source, /Step 7 — Spike/);
       const step7Finish = commandLines(step7, "steps finish");
       expect(step7Finish).toHaveLength(1);
       expect(step7Finish[0]).toContain("--step=design-spike");
       expect(step7Finish[0]).toContain("design-spike.md");
       expect(commandLines(step7, "review check")).toEqual([]);
   
       const step8 = stepBody(source, /Step 8 — Apply Review/);
       const updateIdx = step8.indexOf("Invoke `@bkit-design-update`");
       expect(updateIdx, "Step 8 needs @bkit-design-update").toBeGreaterThan(-1);
   
       const validationBlock = step8.slice(0, updateIdx);
       const step8Open = commandLines(validationBlock, "review open");
       expect(
         step8Open.length,
         "Step 8 needs initial and refresh review open calls",
       ).toBeGreaterThanOrEqual(2);
       for (const line of step8Open) {
         expect(line).toContain("--step=design-review");
         expect(line).toContain("--round=1");
         expect(line).toContain('--file="{STATUS}"');
         expect(line).toContain('--artifact="docs/plans/{YYYYMM}/logs/{FID}/design-review-open.md"');
       }
   
       const step8Check = commandLines(validationBlock, "review check");
       expect(
         step8Check.length,
         "Step 8 needs spike and remaining review check calls",
       ).toBeGreaterThanOrEqual(2);
  +    expect(
  +      validationBlock,
  +      "Step 8 sets EVIDENCE_FILE to the committed design-spike.md path",
  +    ).toContain("`EVIDENCE_FILE` = `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md`");
       const spikeCheckIdx = step8Check.findIndex((line) =>
  -      line.includes('--evidence-file="docs/plans/{YYYYMM}/logs/{FID}/design-spike.md"'),
  -    );
  -    expect(spikeCheckIdx, "Step 8 needs spike review check with design-spike.md").toBeGreaterThan(
  -      -1,
  +      line.includes("--evidence-file='{EVIDENCE_FILE}'"),
       );
  +    expect(spikeCheckIdx, "Step 8 needs spike review check with EVIDENCE_FILE").toBeGreaterThan(-1);
  +    expect(
  +      step8Check[spikeCheckIdx],
  +      "the spike check must not carry a literal design-spike.md path",
  +    ).not.toContain("design-spike.md");
       const remainingCheckIdx = nextIndexMatching(step8Check, spikeCheckIdx, (line) =>
         line.includes("--step=design-review"),
       );
       expect(
         remainingCheckIdx,
         "Step 8 needs remaining review check after spike check",
       ).toBeGreaterThan(spikeCheckIdx);
       for (const line of step8Check) {
         expect(line).toContain("--step=design-review");
         expect(line).toContain("--round=1");
         expect(line).toContain("--attempt=1");
       }
   
       expect(validationBlock).toContain("needsValidation");
       expect(validationBlock).toContain("bkit:test:file");
       expect(validationBlock).toMatch(/exit 81|lock/i);
       expect(validationBlock).toContain("unsettled");
       expect(validationBlock).toContain("RUNTIME_HEADLESS");
       expect(validationBlock).toContain("Recommended:");
       expect(validationBlock).toContain("Default if unanswered:");
       expect(validationBlock).toContain(LETTER_REPLY_CLAUSE);
       expect(validationBlock).toContain("--type=owner-pause");
       expect(validationBlock).toContain("--field=reason=decision");
       expect(validationBlock).toContain("--type=owner-answer");
   
       expect(agentsReading(step8, "design-review-open.md")).toContain("bkit-design-update");
     });
  ```

- Task 23 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts" — taken over from Task 6; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts", () => {
       const renderAllHosts = (phase: "plan" | "design") => {
         const source = workflow(phase);
         const skill = `bkit-${phase}`;
         return (["github", "linear", "jira", "none"] as const).flatMap((tracker) => {
           const resolved = substituteWorkflow(source, tracker);
           expect(resolved.orphans, `${phase}/${tracker}`).toEqual([]);
           return [
             { host: "claude", body: resolved.output },
             { host: "cursor", body: applyT2(applyT1(resolved.output)) },
             { host: "codex", body: applyCodexSkill(source, skill, tracker) },
             { host: "antigravity", body: applyAntigravitySkill(resolved.output, skill) },
             { host: "opencode", body: applyOpencodeCommand(resolved.output) },
           ].map(({ host, body }) => ({ label: `${phase}/${tracker}/${host}`, body }));
         });
       };
   
       const planRenders = renderAllHosts("plan");
       expect(planRenders).toHaveLength(4 * 5);
       for (const { label, body } of planRenders) {
         const step5 = stepBody(body, /Step 5 — Review Plan/);
         const step6 = stepBody(body, /Step 6 — Apply Review/);
         const step5Open = commandLines(step5, "review open");
         expect(step5Open, `${label}: Step 5 review open`).toHaveLength(1);
         expect(step5Open[0], label).toContain("--step=plan-review");
         expect(step5Open[0], label).toContain("plan-review-open.md");
   
         const step6Open = commandLines(step6, "review open");
         expect(step6Open.length, `${label}: Step 6 review open`).toBeGreaterThanOrEqual(2);
         for (const line of step6Open) {
           expect(line, label).toContain("--step=plan-review");
           expect(line, label).toContain("plan-review-open.md");
         }
         const step6Check = commandLines(step6, "review check");
         expect(step6Check.length, `${label}: Step 6 review check`).toBeGreaterThanOrEqual(1);
         expect(step6Check[0], label).toContain("--step=plan-review");
       }
   
       const designRenders = renderAllHosts("design");
       expect(designRenders).toHaveLength(4 * 5);
       for (const { label, body } of designRenders) {
         const step8 = stepBody(body, /Step 8 — Apply Review/);
         const step8Open = commandLines(step8, "review open");
         expect(step8Open.length, `${label}: Step 8 review open`).toBeGreaterThanOrEqual(2);
         for (const line of step8Open) {
           expect(line, label).toContain("--step=design-review");
           expect(line, label).toContain("design-review-open.md");
         }
         const step8Check = commandLines(step8, "review check");
         expect(step8Check.length, `${label}: Step 8 review check`).toBeGreaterThanOrEqual(2);
         expect(
  -        step8Check.some((line) => line.includes("design-spike.md")),
  +        step8Check.some((line) => line.includes("--evidence-file='{EVIDENCE_FILE}'")),
           `${label}: Step 8 spike review check`,
         ).toBe(true);
  +      expect(step8, `${label}: Step 8 sets EVIDENCE_FILE to design-spike.md`).toContain(
  +        "`EVIDENCE_FILE` = `docs/plans/{YYYYMM}/logs/{FID}/design-spike.md`",
  +      );
       }
     });
  ```

