Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1143-guard-refuse-instead-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 23 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › single-file restore of a modified path is a hard deny" | taken-over | passed |
| 24 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › a forced git clean -x or -X counts as at risk on a clean tree" | taken-over | passed |
| 25 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "main checkout › a branch switch, stash push and plain reset, restore and clean are refused once" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 23 `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › single-file restore of a modified path is a hard deny" — taken over from Task 7; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("lost work › single-file restore of a modified path is a hard deny", () => {
     modify(worktree);
     expect(verdictAt(worktree, RESTORE_ONE)).toMatchObject({ tier: "deny", table: "hard" });
  -  expect(verdictAt(worktree, "git checkout -- a.txt")).toMatchObject({
  +  expect(verdictAt(worktree, CHECKOUT_ONE)).toMatchObject({
       tier: "deny",
       table: "hard",
     });
   });
  ```

- Task 24 `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › a forced git clean -x or -X counts as at risk on a clean tree" — taken over from Task 7; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("lost work › a forced git clean -x or -X counts as at risk on a clean tree", () => {
     expect(git(worktree, ["status", "--porcelain"])).toBe("");
  -  for (const command of ["git clean -fdx", "git clean -fX"]) {
  +  for (const command of [
  +    probe(LOST_WORK.lostWork, "git clean -fdx"),
  +    probe(LOST_WORK.lostWork, "git clean -fX"),
  +  ]) {
       expect({ command, verdict: verdictAt(worktree, command) }).toMatchObject({
         command,
         verdict: { tier: "deny", table: "hard" },
       });
     }
     // without -x the same clean tree lets a forced clean run
     expect(RUNS).toContain(tierAt(worktree, CLEAN_FORCED));
   });
  ```

- Task 25 `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "main checkout › a branch switch, stash push and plain reset, restore and clean are refused once" — taken over from Task 8; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("main checkout › a branch switch, stash push and plain reset, restore and clean are refused once", () => {
     git(repo, ["branch", "side"]);
     for (const command of [
  -    "git switch side",
  -    "git checkout side",
  +    probe(LOST_WORK.mainCheckout, "git switch"),
  +    probe(LOST_WORK.mainCheckout, "git checkout"),
       STASH_PUSH,
       RESET_PLAIN,
       RESTORE_ONE,
       CLEAN_FORCED,
     ]) {
       expect({ command, tier: verdictAt(repo, command)?.tier }).toEqual({
         command,
         tier: "refuse-once",
       });
     }
   });
  ```

