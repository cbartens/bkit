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
| 1 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions — delimited home-root globs › generated Claude and OpenCode rows allow rm -rf and chmod -R 777 below the root or home folder" | red | passed |
| 2 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions › generated Claude and OpenCode rows deny git stash drop and git stash clear, with and without global git options" | red | passed |
| 3 | `.bkit/core/engine/install/shell-permissions.test.ts` "codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples" | red | passed |
| 3 | `.bkit/core/engine/install/shell-permissions.test.ts` "codex rules › every match example is denied by classifyShell and every not_match example is not" | red | passed |
| 3 | `.bkit/core/engine/install/modules/index.integration.test.ts` "codex rules › install writes .codex/rules/bkit.rules, bkit check reports a hand edit as drift, and uninstall removes it while keeping another file in .codex/rules/" | red | passed |
| 4 | `.bkit/core/engine/install/cloud-env.test.ts` "writeCursorCliPermissionsArtifact — .cursor/cli.json writer › writes the generated Shell deny entries, with and without MCP servers" | red | passed |
| 4 | `.bkit/core/engine/install/shell-permissions.test.ts` "cursor deny › every entry denies its own sample, and classifyShell denies that sample too" | red | passed |
| 4 | `.bkit/core/engine/install/shell-permissions.test.ts` "cursor deny › the entries leave rm -rf /tmp/x, git push origin HEAD and git stash list alone" | red | passed |
| 5 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list" | red | passed |
| 5 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions › generated host patterns match classifyShell on every host and fail on table drift" | red | passed |
| 5 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions › the four host surfaces agree with classifyShell on every canonical command, with each host's gaps declared" | red | passed |
| 10 | `.bkit/core/engine/install/shell-permissions.test.ts` "codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples" | taken-over | passed |
| 7 | `.bkit/core/engine/install/write.test.ts` "retired settings entries — find and prune › upgrade prunes the over-broad Claude root rows and keeps the bare root rows" | red | passed |
| 7 | `.bkit/core/engine/install/modules/opencode.integration.test.ts` "reconcileOpencodeJson — retired permission.bash keys › prunes the over-broad root and chmod deny keys and keeps consumer keys" | red | passed |
| 11 | `.bkit/core/engine/install/shell-permissions.test.ts` "cursor deny › every entry denies its own sample under Cursor's matcher, where * is any text and a backslash is literal" | red | passed |
| 12 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions — delimited home-root globs › generated Claude and OpenCode rows deny rm -rf on the root followed by another operand" | red | passed |
| 13 | `.bkit/core/engine/install/shell-permissions.test.ts` "cursor deny › the entries leave a commit whose quoted message ends in -n or --no-verify alone" | red | passed |
| 14 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions › codex rules forbid a force cluster that starts with -f, as the hook and the Claude rules do" | red | passed |
| 15 | `.bkit/core/engine/install/shell-permissions.test.ts` "shell-permissions › codex rules forbid git commit -n clustered with a following short flag" | red | passed |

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

