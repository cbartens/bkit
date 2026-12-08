Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1171-use-each-host-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 10 | `.bkit/core/engine/install/shell-permissions.test.ts` "codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 10 `.bkit/core/engine/install/shell-permissions.test.ts` "codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples" — taken over from Task 3; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples", async () => {
       const perms = await loadShellPerms();
       const text = perms.buildCodexRules();
       const rules = parseCodexRules(text);
       expect(rules.length).toBeGreaterThan(0);
   
       for (const rule of rules) {
         const label = JSON.stringify(rule.pattern);
         expect(rule.decision, label).toBe("forbidden");
         expect(rule.justification, label).toEqual(expect.stringMatching(/\S/));
         expect(examplesOf(rule, "match").length, `${label}: match examples`).toBeGreaterThan(0);
         expect(examplesOf(rule, "not_match").length, `${label}: not_match examples`).toBeGreaterThan(
           0,
         );
       }
   
       const patterns = rules.map((rule) => rule.pattern);
       expect(patterns).toContainEqual([
         "git",
         "push",
         [
           "--force",
           "--force-with-lease",
           "--force-if-includes",
           "-f",
           "-uf",
           "-vf",
           "-qf",
           "-nf",
           "-df",
           "-4f",
           "-6f",
         ],
       ]);
       expect(patterns).toContainEqual([
         "git",
         ["commit", "push", "merge", "rebase", "am"],
         "--no-verify",
       ]);
       expect(patterns).toContainEqual(["git", "commit", "-n"]);
       expect(patterns).toContainEqual([["sudo", "doas"]]);
       expect(patterns).toContainEqual([["pnpm", "npm", "bun"], "publish"]);
       expect(patterns).toContainEqual(["git", "stash", ["drop", "clear"]]);
       const rmRoots = patterns.filter((pattern) => JSON.stringify(pattern).startsWith('["rm"'));
       expect(rmRoots).toHaveLength(1);
       expect(rmRoots[0]).toEqual([
         "rm",
         ["-rf", "-fr"],
         expect.arrayContaining(["/", "~", "~/", "$HOME", "${HOME}"]),
       ]);
  -    expect(JSON.stringify(rmRoots[0])).not.toContain("/*");
   
       expect(perms.evaluateCodexShellVerdict(text, "git push --force origin HEAD")).toBe("deny");
       expect(perms.evaluateCodexShellVerdict(text, "git commit --no-verify --allow-empty -m x")).toBe(
         "deny",
       );
       expect(perms.evaluateCodexShellVerdict(text, "git push origin HEAD")).toBe("allow");
       expect(perms.evaluateCodexShellVerdict(text, "rm -rf /tmp/x")).toBe("allow");
       expect(perms.evaluateCodexShellVerdict(text, "git stash list")).toBe("allow");
     });
  ```

