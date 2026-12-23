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
| 24 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory" | taken-over | passed |
| 25 | `.bkit/core/engine/install/shell-permissions.test.ts` "the rendered OpenCode config denies sudo bkit decisions apply --by=owner" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 24 `.bkit/core/engine/checks/after/host-permissions.test.ts` "bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory" — taken over from Task 10; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory", () => {
  +    // the rows bkit install generates today: the standard form only (a quoted absolute path to bkit)
  +    const generatedAsk = buildClaudeShellPermissions().ask;
  +    expect(generatedAsk).toContain('Bash("/*/bkit" decisions apply --by=owner)');
  +    expect(generatedAsk).toContain('Bash("/*/bkit" decisions apply --by=owner *)');
       fs.mkdirSync(path.join(tmpDir, ".cursor"), { recursive: true });
       fs.writeFileSync(
         path.join(tmpDir, ".cursor", "cli.json"),
         JSON.stringify({
           permissions: {
             deny: ["Shell(sudo)"],
  -          ask: [
  -            "Bash(bkit decisions apply --by=owner)",
  -            "Bash(bkit decisions apply --by=owner *)",
  -            "Bash(bkit decisions apply * --by=owner)",
  -            "Bash(bkit decisions apply * --by=owner *)",
  -            "Bash(bkit decisions apply --by owner)",
  -            "Bash(bkit decisions apply --by owner *)",
  -            "Bash(bkit decisions apply * --by owner)",
  -            "Bash(bkit decisions apply * --by owner *)",
  -            "Bash(./node_modules/.bin/bkit decisions apply --by=owner)",
  -            "Bash(./node_modules/.bin/bkit decisions apply * --by owner *)",
  -            'Bash("/repo/node_modules/.bin/bkit" decisions apply --by=owner)',
  -            'Bash("/repo/node_modules/.bin/bkit" decisions apply * --by owner *)',
  -            "Bash(node */dist/cli.js decisions apply --by=owner)",
  -            "Bash(node */dist/cli.js decisions apply * --by owner *)",
  -            "Bash(pnpm exec bkit decisions apply --by=owner)",
  -            "Bash(pnpm exec bkit decisions apply * --by owner *)",
  -            "Bash(cd * && bkit decisions apply --by=owner)",
  -            "Bash(cd * && bkit decisions apply * --by owner *)",
  -          ],
  +          ask: generatedAsk,
           },
         }),
       );
   
       const findings = detectHostPermissionAsks(tmpDir);
   
       expect(findings.map((f) => f.id)).not.toContain("host-local-ask-cursor-cli-json");
       expect(findings).toEqual([]);
     });
  ```

- Task 25 `.bkit/core/engine/install/shell-permissions.test.ts` "the rendered OpenCode config denies sudo bkit decisions apply --by=owner" — taken over from Task 22; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("the rendered OpenCode config denies sudo bkit decisions apply --by=owner", async () => {
       const perms = await loadShellPerms();
       const opencodeBash = perms.buildOpencodeShellPermissions();
   
       const standard = '"/repo/node_modules/.bin/bkit" decisions apply --by=owner --file=d.md';
  -    // the generated globs and the rendered shared OpenCode config agree
  +    // the rendered map is what install writes: the shared source's base keys, then the generated ask and deny globs
  +    const sharedBash = readSharedOpencodeBash() as Record<string, "deny" | "ask" | "allow">;
  +    const renderedBash = perms.buildOpencodeShellPermissions(sharedBash);
  +    expect(Object.keys(renderedBash)[0]).toBe("*");
  +    expect(renderedBash["*"]).toBe("allow");
  +    // the generated globs and the rendered OpenCode config agree
       for (const [label, bash] of [
         ["generated", opencodeBash],
  -      ["rendered", readSharedOpencodeBash() as Record<string, "deny" | "ask" | "allow">],
  +      ["rendered", renderedBash],
       ] as const) {
         expect(evaluateOpencodeBash(bash, "sudo bkit decisions apply --by=owner"), label).toBe(
           "deny",
         );
         expect(
           evaluateOpencodeBash(bash, "sudo bkit decisions apply --by owner --file=d.md"),
           label,
         ).toBe("deny");
         expect(evaluateOpencodeBash(bash, `sudo ${standard}`), label).toBe("deny");
         // only the standard form asks; the bare form is left to the guard, which refuses it
         expect(evaluateOpencodeBash(bash, standard), label).toBe("ask");
         expect(evaluateOpencodeBash(bash, "bkit decisions apply --by=owner"), label).toBe("allow");
       }
       expect(perms.verifyShellPermissionParity()).toEqual([]);
     });
  ```

