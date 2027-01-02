Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1282-smooth-run-settings-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 17 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "codex-mcp-approval fires for a missing tracker table and stays quiet once it is approved" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 17 `.bkit/core/engine/checks/tips/catalogue.test.ts` "codex-mcp-approval fires for a missing tracker table and stays quiet once it is approved" — taken over from Task 3; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("codex-mcp-approval fires for a missing tracker table and stays quiet once it is approved", () => {
       const approvalTip = tip("codex-mcp-approval");
       pkg({ tracker: { default: "github" } });
  -    write(".codex/agents/x.toml");
  +    write(".codex/agents/bkit-x.toml");
       write(
         ".agents/context.md",
         "<!-- bkit:end -->\n<!-- mcp-servers:start -->\n<!-- mcp-servers:end -->\n",
       );
       write(".codex/config.toml", 'model = "x"\n');
   
       expect(approvalTip.fires(cwd)).toBe(true);
       expect(approvalTip.resolve!(cwd).ask).toContain("[mcp_servers.github]");
   
       write(
         ".codex/config.toml",
         [
           "[mcp_servers.github]",
           'url = "https://api.githubcopilot.com/mcp/"',
           'default_tools_approval_mode = "approve"',
           "",
         ].join("\n"),
       );
       expect(approvalTip.fires(cwd)).toBe(false);
     });
  ```

