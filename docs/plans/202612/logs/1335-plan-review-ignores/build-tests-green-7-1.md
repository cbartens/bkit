Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1335-plan-review-ignores-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 19 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "empty pending items skip writes and deferral errors retain the failure route" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 19 `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "empty pending items skip writes and deferral errors retain the failure route" — taken over from Task 3; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("empty pending items skip writes and deferral errors retain the failure route", () => {
       env = { ...env, BKIT_RUNTIME: "LOCAL" };
       startRun("ship");
       const step = assumedItemsStep();
       for (const line of step.lines) runLine(line);
       expect(deferralRowsOf()).toEqual([]);
       expect(assumedPauses()).toEqual([]);
   
       // A deferral the ledger cannot take stops the step instead of reading as success.
       expect(step.text).toMatch(/non-zero[\s\S]*Failure Path/);
       fs.mkdirSync(path.join(repo, "docs", "deferrals.jsonl"), { recursive: true });
       write(`${LOG_REL}/build-decision-1-1.md`, DECISION_MD);
       runLine(`"{BKIT}" decisions counts --decision=${LOG_REL}/build-decision-1-1.md`);
  -    runLine(lineStarting(wfFile("bkit-build.md"), '"{BKIT}" decisions apply --by=headless'));
  +    runLine(lineStarting(wfFile("bkit-build.md"), '"{BKIT}" decisions apply --by=worker'));
       const defer = step.lines.find((l) => l.endsWith("--defer"));
       expect(defer, "no --defer line in the assumed-items step").toBeDefined();
       const failed = sh(fillLine(defer!));
       expect(failed.status, `${failed.stdout}\n${failed.stderr}`).not.toBe(0);
     });
  ```

