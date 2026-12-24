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
| 28 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 28 `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool" — taken over from Task 14; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool", async () => {
     const perms = await loadShellPerms();
     const claude = perms.buildClaudeShellPermissions();
     const nonBash = claude.deny.filter((entry) => !entry.startsWith("Bash("));
     expect(nonBash.length).toBeLessThanOrEqual(1);
     for (const entry of nonBash) expect(entry).toMatch(/^[A-Z][A-Za-z]+(\(.*\))?$/);
   
     const refusedOnce = [
       "git reset --hard",
       "git stash drop",
       "git stash clear",
       "git rebase -i HEAD~2",
       "git filter-branch --all",
       "git push origin dev",
       "gh pr close 12",
       "gh release delete v1.0.0",
       "brew install jq",
  -    "npm publish",
     ];
     for (const cmd of refusedOnce) {
       expect(evaluateClaudeBash(claude, cmd), `refused-once command: ${cmd}`).toBe("allow");
     }
     const hard = [
       "git commit --no-verify -m x",
       "git push --force origin dev",
       "sudo ls",
       "rm -rf ~",
  +    "npm publish",
     ];
     for (const cmd of hard) {
       expect(evaluateClaudeBash(claude, cmd), `hard-tier command: ${cmd}`).toBe("deny");
     }
   });
  ```

