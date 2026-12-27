Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 1

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1335-plan-review-ignores-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 9 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "a failed deferral keeps every item listed for the retry" | vacuous | passed |
| 10 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "local landing claims a deferral only where a command writes it" | red | passed |
| 14 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "a failed deferral keeps every item listed for the retry" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 14 `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "a failed deferral keeps every item listed for the retry" — taken over from Task 9; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("a failed deferral keeps every item listed for the retry", () => {
       buildThenSessionShip(DECISION_MD, "build.challenge");
       const step = assumedItemsStep();
       const defer = step.lines.find((l) => l.endsWith("--defer"));
       expect(defer, "no --defer line in the assumed-items step").toBeDefined();
       const listing = `${defer!.replace(/\s+--defer$/, "")} --json`;
       const countOf = (out: string) => (JSON.parse(out) as { count: number }).count;
   
       // The ledger cannot take the deferral, so the first --defer fails.
       const ledger = path.join(repo, "docs", "deferrals.jsonl");
       fs.mkdirSync(ledger, { recursive: true });
       const failed = sh(fillLine(defer!));
       expect(failed.status, `${failed.stdout}\n${failed.stderr}`).not.toBe(0);
       expect(statusRowsOf().filter((r) => "deferred" in r)).toEqual([]);
   
       // The ledger is writable again: the retry still lists the item and defers it.
       fs.rmSync(ledger, { recursive: true, force: true });
       expect(countOf(runLine(listing))).toBe(1);
       runLine(defer!);
       expect(needsDecision()).toHaveLength(1);
       expect(String(needsDecision()[0]!.key)).toMatch(/^412-export-csv-assumed-/);
     });
  ```


## Unproven

- Task 9 `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "a failed deferral keeps every item listed for the retry" — the tests step left it as `vacuous`, not red; the owner answers it at the end of the build
