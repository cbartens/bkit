Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1155-ask-owner-change-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 20 | `.bkit/core/engine/tools/instructions.test.ts` "the eight carrier prompts hold the Sensitive files rule and no prompt keeps the retired CI edits wording" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 20 `.bkit/core/engine/tools/instructions.test.ts` "the eight carrier prompts hold the Sensitive files rule and no prompt keeps the retired CI edits wording" — taken over from Task 1; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("the eight carrier prompts hold the Sensitive files rule and no prompt keeps the retired CI edits wording", () => {
       const masterRules = fs.readFileSync(
         path.join(REPO_ROOT, ".bkit/core/.agents/rules.md"),
         "utf-8",
       );
       const bullet = masterRules
         .split("\n")
         .find((line) => line.startsWith("- **Sensitive files:**"));
       expect(bullet, "Sensitive files bullet in .bkit/core/.agents/rules.md").toBeDefined();
       expect(masterRules).not.toContain("**CI edits:**");
       const text = bullet!.replace(/^- /, "");
       const entry = parseRuleEntries(STORE, "Rules").find((e) => e.name === "sensitive-files");
       expect(entry, "sensitive-files entry in .bkit/instructions.md").toBeDefined();
       expect(parseRuleEntries(STORE, "Rules").some((e) => e.name === "ci-edits")).toBe(false);
       const carriers = [...String(entry?.carry).matchAll(/`([^`]+)`/g)].map((m) => m[1]!).sort();
       expect(carriers).toEqual(CARRIERS);
       for (const name of CARRIERS) {
         const prompt = fs.readFileSync(
           path.join(REPO_ROOT, `.bkit/core/prompts/${name}.md`),
           "utf-8",
         );
         expect(prompt, `${name} carries Sensitive files word for word`).toContain(text);
       }
       for (const f of CORPUS.filter((c) => c.surface === "prompt")) {
         expect(f.content, `${f.id} must not hold CI edits`).not.toContain("**CI edits:**");
       }
     });
  ```

