Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1360-manager-approve-edits-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 34 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager attaches --words and --evidence only to sensitive-file Fix now items and refuses them on non-sensitive pauses" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 34 `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager attaches --words and --evidence only to sensitive-file Fix now items and refuses them on non-sensitive pauses" — taken over from Task 18; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("apply --by=manager attaches --words and --evidence only to sensitive-file Fix now items and refuses them on non-sensitive pauses", async () => {
       const { root, logs } = checkout();
       bind(root);
  -    writePlan(root, [[3, "MEDIUM"]]);
  +    writePlan(root, [
  +      [3, "MEDIUM"],
  +      [4, "MEDIUM"],
  +    ]);
       const mixed = pauseFile(
         logs,
         ["Question: CHALLENGE", "From: verify", `Plan: ${PLAN}`, "Group: 1"],
         [
           ...gap(1, "Task 3 [src/a.ts:10]", "A) Accept — step 5: the caller already caps it"),
  -        ...sensitiveItem("scripts/gate/bkit-text-ceiling.mjs", 2),
  +        "**Q2 — Task 4 — `scripts/gate/bkit-text-ceiling.mjs` (Sensitive files):** Task needs to edit `scripts/gate/bkit-text-ceiling.mjs`. Approve this sensitive-file change?",
  +        "A) Accept — the item is recorded as accepted and the build moves on",
  +        "B) Fix now — a fix task is added to the plan",
  +        "Recommended: none — only you can approve a sensitive-file change",
  +        "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
  +        "",
         ],
       );
       const mixedRes = await manager(
         root,
         mixed,
         "--answer=Q1=A",
         "--answer=Q2=B",
         "--step=2",
         "--reason=carries out owner decision",
         `--words=${OWNER_WORDS}`,
         `--evidence=${OWNER_EVIDENCE}`,
       );
       expect(mixedRes.code, mixedRes.err).toBe(0);
       const mixedRows = answerRows(mixed);
       expect(mixedRows).toHaveLength(2);
       const rowByQ = new Map(mixedRows.map((row) => [row.q as number, row]));
       expect(rowByQ.get(1)?.words).toBeUndefined();
       expect(rowByQ.get(1)?.evidence).toBeUndefined();
       expect(rowByQ.get(2)).toMatchObject({
         words: OWNER_WORDS,
         evidence: OWNER_EVIDENCE,
       });
       const mixedRead = await run(["decisions", "answers", `--file=${mixed}`], root);
       expect(mixedRead.code, mixedRead.err).toBe(0);
       const mixedItems = mixedRead.json.items as Array<{
         q: number;
         words?: string;
         evidence?: string;
       }>;
       const itemByQ = new Map(mixedItems.map((item) => [item.q, item]));
       expect(itemByQ.get(1)?.words).toBeUndefined();
       expect(itemByQ.get(1)?.evidence).toBeUndefined();
       expect(itemByQ.get(2)).toMatchObject({
         words: OWNER_WORDS,
         evidence: OWNER_EVIDENCE,
       });
   
       const { root: planRoot, logs: planLogs } = checkout();
       bind(planRoot);
       const planPause = pauseFile(
         planLogs,
         ["Question: PLAN_REVIEW", "From: plan"],
         [
           "**Q1 — Plan review:** the plan is ready to build. Accept it?",
           "A) Accept — the plan is built",
           "B) Stop — the run ends here",
           "Recommended: A) Accept — step 5: the plan is ready to build and stays unblocked",
           "Default if unanswered: the run waits for you",
           "",
         ],
       );
       const planRes = await manager(
         planRoot,
         planPause,
         "--answer=Q1=A",
         "--step=5",
         "--reason=ready",
         `--words=${OWNER_WORDS}`,
         `--evidence=${OWNER_EVIDENCE}`,
       );
       expect(planRes.code, said(planRes)).toBe(2);
       expect(answerRows(planPause)).toEqual([]);
   
       const { root: gapRoot, logs: gapLogs } = checkout();
       bind(gapRoot);
       const nonSensitive = pauseFile(
         gapLogs,
         ["Question: VERIFY_GAPS", "From: verify", "Group: 1"],
         gap(1, "Task 3 [src/a.ts:10]", "B) Fix now — step 1: the retry has no cap"),
       );
       const gapRes = await manager(
         gapRoot,
         nonSensitive,
         "--answer=Q1=B",
         "--step=1",
         "--reason=the retry has no cap",
         `--words=${OWNER_WORDS}`,
         `--evidence=${OWNER_EVIDENCE}`,
       );
       expect(gapRes.code, said(gapRes)).toBe(2);
       expect(answerRows(nonSensitive)).toEqual([]);
     });
  ```

