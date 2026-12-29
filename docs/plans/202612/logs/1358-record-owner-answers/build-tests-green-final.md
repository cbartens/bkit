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
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "the owner answer gets no ask and no refusal on any host, mode or spelling" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "a guarded command chained with an owner answer keeps its own verdict" | red | passed |
| 1 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "every host hook runs the owner answer without a prompt" | red | passed |
| 2 | `.bkit/core/engine/install/shell-permissions.test.ts` "no generated permission file holds an owner-answer row" | red | passed |
| 2 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "writes no owner-answer policy and keeps consumer policies" | red | passed |
| 2 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "a missing Grok owner-answer row raises no advisory" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "build and ship show the owner's words beside each recorded answer" | red | passed |
| 6 | `.bkit/core/engine/install/shell-permissions.test.ts` "no generated permission file holds an owner-answer row" | taken-over | passed |
| 7 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "ship Confirm Assumed Items runs decisions answers against WORKTREE_PATH/FILE for each updated file" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "build Decision Pause guards the Owner quote and decisions answers echo on an owner answer" | red | passed |
| 9 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "manage prompts do not reference an undefined BKIT placeholder in Owner answers" | red | passed |
| 10 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "ship Confirm Assumed Items echoes updated files before ending turn on partial Else replies" | red | passed |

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

