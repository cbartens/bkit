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
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager records a protected edit that carries out an owner decision" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a protected edit without the owner's words or the link" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a carried-out decision outside a bound managed run" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a CI workflow or environment file even with a decision" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager takes a review finding held only by the protected file" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "a carried-out decision never unlocks Accept or another owner-only question" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a manager-approved protected edit is listed and gives CONCERNS" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "protected-file rows name the carried-out-decision exception and no other delegation" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build and debug accept a manager approval only when it names its decision" | red | passed |
| 4 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "the update refusal names the owner, and the manager for wording that carries out a decision" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "whoMayAnswer keeps Fixable: false architectural findings and forbids-it or test-loosened hard blockers owner-only even when item text mentions protected files" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses .envrc, .env-prod, sentence-final .env, and backslash CI workflow paths" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses ladder, goal, and agent-decided ledger keys as --evidence" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses Fix code not gates, exception-refused, and Fixable: false architectural blockers even when their prose mentions sensitive or protected files" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses recommended CHALLENGE and VERIFY_GAPS Fix now items naming a CI workflow or environment file" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses .envrc, sentence-punctuated .env, backslash CI workflow paths, and secrets files" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses ladder:, goal:, and non-owner docs/decisions.jsonl keys as --evidence" | passed-accepted | passed |
| 14 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "debug Step 6 and Step 8 do not record a manager sensitive-file approval via bare --type=owner-answer without engine enforcement" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a debug run with a manager-approved sensitive-file edit ends CONCERNS and lists the approval" | passed-accepted | passed |
| 15 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary clears manager protected-edit concerns when the owner overrides the answer and displays the latest amended words and evidence" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager attaches words and evidence only to protected-edit questions in a multi-question pause" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "counts shows carried-out-decision Fix now eligibility for non-CI non-env Sensitive files items and owner only for CI or env items" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager attaches --words and --evidence only to sensitive-file Fix now items and refuses them on non-sensitive pauses" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "whoMayAnswer keeps Sensitive files-titled Fixable: false or Fix code not gates items and bold Fixable: false overflow items owner-only" | red | passed |
| 21 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses Sensitive files-titled Fix code not gates, exception-refused, or Fixable: false items and CHALLENGE overflow architectural findings mentioning protected files" | red | passed |
| 22 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions record and apply --by=manager bind managedRunFor and evidence lookup to the target file checkout and refuse cross-repo, outside-checkout, and worktree-superseded owner decisions" | red | passed |
| 23 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions record --workflow=debug --by=manager closes an open owner-pause with owner-answer by manager on success and leaves it open on refusal" | red | passed |
| 24 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions record --workflow=debug --by=manager validates branch-local evidence against the worktree holding --file when run from the main checkout" | red | passed |
| 25 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions record --workflow=debug --by=manager refuses non-Approve --chose values and CI or env paths in --chose" | red | passed |
| 26 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply and record --by=manager refuse colon-, equals-, comma-, brace-, and slash-delimited .env and secrets paths" | red | passed |
| 27 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary displays the latest amended words and evidence for debug.sensitive-file rows" | red | passed |
| 28 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions record --workflow=debug --by=manager rejects non-Approve choices and CI, env, or secrets paths in --chose" | red | passed |
| 29 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply and record --by=manager refuse unnormalized separators and compact colon, equals, or brace prefixes on CI workflow, env, and secrets paths" | red | passed |
| 30 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "whoMayAnswer keeps Sensitive files-titled CHALLENGE overflow items without a plan block owner-only" | red | passed |
| 31 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "whoMayAnswer keeps Sensitive files-titled CHALLENGE overflow items without a plan task and alternate markdown Fixable false markers owner-only" | red | passed |
| 32 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply and record --by=manager refuse docs/decisions.jsonl:line evidence pointing to agent-decided or superseded rows" | red | passed |
| 33 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions apply --by=manager rejects symlinked sibling status.jsonl escapes and outside-checkout reads before pauseOf" | red | passed |
| 34 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager attaches --words and --evidence only to sensitive-file Fix now items and refuses them on non-sensitive pauses" | taken-over | passed |

## Gaps

None.

## Already landed

- Task 13 `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses ladder:, goal:, and non-owner docs/decisions.jsonl keys as --evidence" — passed at the group's red, and the tests step accepted it: Group 3 TASK 9 already landed validateEvidence(top, value, true) and hasOwnerDecisionKey in .bkit/core/engine/commands/workflow/decisions.ts:740,806,1733; no red is due
- Task 14 `.bkit/core/engine/commands/workflow/summary.test.ts` "a debug run with a manager-approved sensitive-file edit ends CONCERNS and lists the approval" — passed at the group's red, and the tests step accepted it: buildSummary (.bkit/core/engine/commands/workflow/summary.ts:841-853,956-997) already flags any manager decision-answer row carrying words or evidence as CONCERNS and renders it under Decisions Taken Without You across all workflows including debug; no red is due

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

