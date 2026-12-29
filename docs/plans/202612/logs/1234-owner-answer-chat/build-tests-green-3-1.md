Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1234-owner-answer-chat-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 8 | `.bkit/core/engine/install/shell-permissions.test.ts` "the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 8 `.bkit/core/engine/install/shell-permissions.test.ts` "the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs", async () => {
     const perms = await loadShellPerms();
     const claude = perms.buildClaudeShellPermissions();
     expect([...rowsOf(claude.ask)].sort()).toEqual([...OWNER_ASK_ROWS].sort());
     const rendered = JSON.parse(perms.renderClaudeSettingsJson()) as {
       permissions: { ask?: string[] };
     };
     expect([...rowsOf(rendered.permissions.ask)].sort()).toEqual([...OWNER_ASK_ROWS].sort());
   
     const opencodeBash = perms.buildOpencodeShellPermissions();
     expect(Object.keys(opencodeBash)).not.toContain("curl *");
     expect(Object.keys(opencodeBash)).not.toContain("wget *");
     const effects = Object.entries(opencodeBash);
     const askGlobs = effects.filter(([, effect]) => effect === "ask").map(([glob]) => glob);
     expect(askGlobs.length).toBeGreaterThan(0);
     for (const glob of askGlobs) {
       expect(glob, `OpenCode ask glob ${glob}`).toMatch(/decisions apply .*--by[= ]owner/);
     }
     expect(
       effects.filter(([, effect]) => effect !== "ask").every(([, effect]) => effect === "deny"),
     ).toBe(true);
  -  // the ask globs come after the deny globs
  -  const keys = Object.keys(opencodeBash);
  -  const lastDeny = keys.map((k) => opencodeBash[k]).lastIndexOf("deny");
  -  const firstAsk = keys.map((k) => opencodeBash[k]).indexOf("ask");
  -  expect(firstAsk).toBeGreaterThan(lastDeny);
  +  // OpenCode takes the last matching glob, so every ask glob comes before the first deny glob
  +  const effectOrder = Object.values(opencodeBash);
  +  const lastAsk = effectOrder.lastIndexOf("ask");
  +  const firstDeny = effectOrder.indexOf("deny");
  +  expect(firstDeny).toBeGreaterThanOrEqual(0);
  +  expect(lastAsk).toBeLessThan(firstDeny);
  +  expect(evaluateOpencodeBash(opencodeBash, "bkit decisions apply --by=owner")).toBe("ask");
  +  expect(evaluateOpencodeBash(opencodeBash, "sudo bkit decisions apply --by=owner")).toBe("deny");
  +  // bkit's own Claude ask rows keep the shape `bkit check` leaves out of the repo's ask rules
  +  for (const row of rowsOf(claude.ask)) {
  +    expect(row, `own ask row ${row}`).toMatch(
  +      /^Bash\(\*decisions apply (?:\* )?--by[= ]owner(?: \*)?\)$/,
  +    );
  +  }
     expect(perms.verifyShellPermissionParity()).toEqual([]);
   });
  ```

