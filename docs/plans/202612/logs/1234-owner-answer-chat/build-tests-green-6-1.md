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
| 14 | `.bkit/core/engine/install/shell-permissions.test.ts` "writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 14 `.bkit/core/engine/install/shell-permissions.test.ts` "writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner", async () => {
     const perms = await loadShellPerms();
     const text = perms.buildCodexRules();
     const prompts = codexPromptRules(text);
     expect(prompts.length).toBeGreaterThan(0);
     const patterns = prompts.map((rule) => rule.pattern);
     expect(patterns).toContainEqual(["bkit", "decisions", "apply", "--by=owner"]);
     expect(patterns).toContainEqual(["bkit", "decisions", "apply", "--by", "owner"]);
     for (const rule of prompts) {
       const label = JSON.stringify(rule.pattern);
       expect(rule.justification, label).toEqual(expect.stringMatching(/\S/));
       expect(examplesOf(rule, "match").length, `${label}: match examples`).toBeGreaterThan(0);
       expect(examplesOf(rule, "not_match").length, `${label}: not_match examples`).toBeGreaterThan(0);
       for (const cmd of examplesOf(rule, "match")) {
         expect(perms.evaluateCodexShellVerdict(text, cmd), `${label} match: ${cmd}`).toBe("ask");
       }
       for (const cmd of examplesOf(rule, "not_match")) {
         expect(perms.evaluateCodexShellVerdict(text, cmd), `${label} not_match: ${cmd}`).toBe(
           "allow",
         );
       }
     }
     // flag-first: a prefix rule matches from the first word
     for (const cmd of [
       "bkit decisions apply --by=owner",
       "bkit decisions apply --by=owner --file=d.md --answer=Q1=A",
       "bkit decisions apply --by owner --file=d.md --answer=Q1=A",
     ]) {
       expect(perms.evaluateCodexShellVerdict(text, cmd), `codex: ${cmd}`).toBe("ask");
     }
     for (const cmd of NON_OWNER_APPLY_COMMANDS) {
       expect(perms.evaluateCodexShellVerdict(text, cmd), `codex: ${cmd}`).toBe("allow");
     }
     // a forbidden rule still denies
     expect(perms.evaluateCodexShellVerdict(text, "git push --force origin HEAD")).toBe("deny");
   
     const opencodeBash = perms.buildOpencodeShellPermissions();
  -  for (const cmd of OWNER_APPLY_COMMANDS) {
  +  // the ask globs start with a bkit program form; the `"$B"` variable form is left to the guard hook
  +  for (const cmd of OWNER_APPLY_COMMANDS.filter((c) => !c.startsWith('"$B"'))) {
       expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("ask");
     }
  +  for (const cmd of OWNER_APPLY_COMMANDS.filter((c) => c.startsWith('"$B"'))) {
  +    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
  +  }
     for (const cmd of NON_OWNER_APPLY_COMMANDS) {
       expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode: ${cmd}`).toBe("allow");
     }
     expect(evaluateOpencodeBash(opencodeBash, "git push --force origin dev")).toBe("deny");
  +
  +  // a command that only quotes the owner-answer phrase gets no prompt rule and no ask glob
  +  for (const cmd of QUOTE_ONLY_COMMANDS) {
  +    expect(perms.evaluateCodexShellVerdict(text, cmd), `codex quote-only: ${cmd}`).toBe("allow");
  +    expect(evaluateOpencodeBash(opencodeBash, cmd), `opencode quote-only: ${cmd}`).toBe("allow");
  +  }
  +  // the parity check holds the generated OpenCode ask globs to that: they report nothing, and a
  +  // leading-`*` ask glob that also asks for a quote-only command is reported for OpenCode
  +  expect(perms.verifyShellPermissionParity()).toEqual([]);
  +  const findings = perms.verifyShellPermissionParity({
  +    extraAsk: { opencode: ["*decisions apply --by=owner *"] },
  +  });
  +  expect(findings.length).toBeGreaterThan(0);
  +  expect(findings.every((line) => line.startsWith("opencode"))).toBe(true);
  +  expect(findings.join("\n")).toMatch(/opencode ask: .*(echo|git commit|gh issue comment|printf)/);
   });
  ```

