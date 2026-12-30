Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1376-manager-answers-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 28 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager compares the cases when only the plan task of the question names a guard file" | red | passed |
| 28 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager compares the cases when the question names a hook test without its folder" | red | passed |
| 28 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager compares the cases when the question names a hook source that no list names" | red | passed |
| 28 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager keeps an unrelated question when a case of the branch changed, and refuses the guard task's" | red | passed |
| 28 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "record --by=manager compares the cases for a hook source by any name and stores the guard files" | red | passed |
| 28 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=owner stores the guard files that the question names" | red | passed |
| 28 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a guard fix gives FAIL when only the plan task of the question names the guard file and a case went" | red | passed |
| 28 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a guard fix that names a hook test without its folder gives FAIL when a case went" | red | passed |
| 28 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a guard fix that names a hook source no list names gives FAIL when a case went" | red | passed |
| 28 | `.bkit/core/engine/commands/workflow/summary.test.ts` "the summary takes the guard files from the answer's row and not from the question's words" | red | passed |
| 31 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "an edit of the mcp-servers block stays with the owner" | red | passed |
| 31 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "an edit of the network allowlist stays with the owner" | red | passed |
| 31 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "record --by=manager refuses an edit of the network allowlist" | red | passed |
| 31 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "record --by=manager refuses an edit of the mcp-servers block" | red | passed |
| 31 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=manager refuses a question or a reason that names .agents/context.md" | red | passed |

## Gaps

None.

## Taken over

- Task 31 `.bkit/core/engine/commands/workflow/open-decision.test.ts` "an edit of the network allowlist stays with the owner" — taken over from Task 27; recorded `red` after the rewrite

  ```diff
     it("an edit of the network allowlist stays with the owner", () => {
       expectOwnerOnly([
         ".bkit/allowlist.json",
         ".bkit\\allowlist.json",
         "the allowed-domains block in .agents/context.md",
  +      // The file that declares the hosts, named without its block.
  +      ".agents/context.md",
       ]);
  -
  -    const context = ".agents/context.md";
  -    const d = whoPause({
  -      question: "VERIFY_GAPS",
  -      from: "verify",
  -      items: [protectedItem(2, context)],
  -    });
  -    expect.soft(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now").by).toBe("manager");
  -    const review = listingReview(`\`${context}\` — change it`);
  -    expect.soft(whoMayAnswer(review.read, review.rel, review.item(1), "Accept").by).toBe("manager");
  +    // Only that file: its neighbours stay with the manager.
  +    expect.soft(OWNER_ONLY_PROTECTED_PATH.test(".agents/rules.md")).toBe(false);
     });
  ```

- Task 31 `.bkit/core/engine/commands/workflow/decisions.test.ts` "record --by=manager refuses an edit of the network allowlist" — taken over from Task 27; recorded `red` after the rewrite

  ```diff
     it("record --by=manager refuses an edit of the network allowlist", async () => {
       const { root, logs } = checkout();
       const status = seedStatus(logs);
       bindManagedRun(root);
       const ordinary = "scripts/gate/bkit-text-ceiling.mjs";
       const approve = (question: string, reason: string, ...extra: string[]) =>
         run(
           [
             "decisions",
             "record",
             `--file=${status}`,
             "--workflow=debug",
             "--by=manager",
             `--question=Q1 — Sensitive file: ${question}`,
             "--chose=A) Approve",
             "--step=5",
             `--reason=${reason}`,
             ...extra,
           ],
           root,
         );
       const inside = "the edit is inside the approved issue";
   
       for (const [name, question, reason, ...extra] of [
         ["the file as question", ".bkit/allowlist.json", inside],
         ["the file as artifact", ordinary, inside, "--artifact=.bkit/allowlist.json"],
         ["the block in the question", "the allowed-domains block of .agents/context.md", inside],
         ["the block in the reason", ".agents/context.md", "adds a host to allowed-domains"],
  +      ["the file that declares the hosts", ".agents/context.md", inside],
       ] as const) {
         const denied = await approve(question!, reason!, ...extra);
         expect.soft(denied.code, `${name}: ${denied.err}`).toBe(EXIT_OWNER_ONLY);
         expect.soft(answerRows(status), name).toEqual([]);
       }
   
  -    // The control: the same file without the block stays with the manager.
  +    // The control: the same approval of another protected file is recorded.
       const before = answerRows(status).length;
  -    const ok = await approve(".agents/context.md", inside);
  +    const ok = await approve(ordinary, inside);
       expect(ok.code, ok.err).toBe(0);
       expect(answerRows(status)).toHaveLength(before + 1);
     });
  ```

