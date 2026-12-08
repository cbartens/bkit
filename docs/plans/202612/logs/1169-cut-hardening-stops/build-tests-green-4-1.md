Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1169-cut-hardening-stops-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 12 | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 12 `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` "lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in" — taken over from Task 7; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in", () => {
     modify(repo);
     expect(git(worktree, ["status", "--porcelain"])).toBe("");
     for (const command of [
       "export GIT_DIR={main}/.git; git reset --hard",
       "export GIT_WORK_TREE={main}; git reset --hard",
       "GIT_DIR={main}/.git; export GIT_DIR; git reset --hard",
  +    "GIT_DIR={main}/.git; git reset --hard",
  +    "GIT_WORK_TREE={main}; git reset --hard",
     ].map(fill)) {
       expect({ command, tier: tierAt(worktree, command) }).toMatchObject({
         command,
         tier: expect.not.stringMatching(/^deny$/),
       });
       expect(RUNS).toContain(tierAt(worktree, command));
     }
     // the kept forms: a GIT_DIR on the git command's own prefix and a cd still follow
     expect(verdictAt(worktree, fill("GIT_DIR={main}/.git git reset --hard"))).toMatchObject({
       tier: "deny",
       table: "hard",
     });
     expect(verdictAt(worktree, fill("cd {main} && git reset --hard"))).toMatchObject({
       tier: "deny",
       table: "hard",
     });
   });
  ```

