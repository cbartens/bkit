Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1358-record-owner-answers-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/install/shell-permissions.test.ts` "no generated permission file holds an owner-answer row" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 6 `.bkit/core/engine/install/shell-permissions.test.ts` "no generated permission file holds an owner-answer row" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("no generated permission file holds an owner-answer row", async () => {
     const perms = await loadShellPerms();
     const claude = perms.buildClaudeShellPermissions();
     expect(askList(claude.ask)).toEqual([]);
     for (const entry of claude.deny) {
       expect(entry, "claude deny").not.toMatch(/decisions\s+apply|--by/);
     }
   
     const renderedClaude = JSON.parse(perms.renderClaudeSettingsJson()) as {
       permissions: { deny: string[]; ask?: string[] };
     };
     expect(askList(renderedClaude.permissions.ask)).toEqual([]);
   
     const opencodeBash = perms.buildOpencodeShellPermissions();
     for (const [pattern, effect] of Object.entries(opencodeBash)) {
       expect(effect, `opencode ${pattern}`).not.toBe("ask");
       expect(pattern, `opencode ${pattern}`).not.toMatch(/decisions\s+apply|--by/);
     }
   
     const codexRules = perms.buildCodexRules();
     expect(codexRules).not.toMatch(/decision\s*=\s*"prompt"/);
  -  expect(codexRules).not.toMatch(/decisions|owner/);
  +  expect(codexRules).not.toMatch(/decisions\s+apply|--by/);
   
     const cursorDeny = perms.buildCursorShellDeny();
     for (const entry of cursorDeny) {
       expect(entry, "cursor deny").not.toMatch(/decisions\s+apply|--by/);
     }
   
     expect(perms.verifyShellPermissionParity()).toEqual([]);
   });
  ```

