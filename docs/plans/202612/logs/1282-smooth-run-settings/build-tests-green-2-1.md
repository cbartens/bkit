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
| 6 | `.bkit/core/engine/install/cloud-env.test.ts` "cursor cli.json pre-approves the configured tracker once and skips tracker none" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 6 `.bkit/core/engine/install/cloud-env.test.ts` "cursor cli.json pre-approves the configured tracker once and skips tracker none" — taken over from Task 4; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("cursor cli.json pre-approves the configured tracker once and skips tracker none", () => {
       const permissions = (tracker: string) => {
         write("package.json", JSON.stringify({ bkit: { tracker: { default: tracker } } }));
         writeCursorCliPermissionsArtifact(tmpDir, false);
         return JSON.parse(fs.readFileSync(path.join(tmpDir, rel), "utf-8")).permissions as {
           allow: string[];
           deny: string[];
         };
       };
   
       expect(permissions("github")).toEqual({
         allow: ["Mcp(github:*)"],
         deny: buildCursorShellDeny(),
       });
       expect(permissions("linear").allow).toEqual(["Mcp(linear:*)"]);
       expect(permissions("none").allow).toEqual([]);
   
       write(
         ".agents/context.md",
         "<!-- bkit:end -->\n<!-- mcp-servers:start -->\ngithub\nsentry\n<!-- mcp-servers:end -->\n",
       );
  -    expect(permissions("github").allow.toSorted()).toEqual(["Mcp(github:*)", "Mcp(sentry:*)"]);
  -    expect(permissions("jira").allow.toSorted()).toEqual([
  +    expect([...permissions("github").allow].sort()).toEqual(["Mcp(github:*)", "Mcp(sentry:*)"]);
  +    expect([...permissions("jira").allow].sort()).toEqual([
         "Mcp(github:*)",
         "Mcp(jira:*)",
         "Mcp(sentry:*)",
       ]);
  -    expect(permissions("none").allow.toSorted()).toEqual(["Mcp(github:*)", "Mcp(sentry:*)"]);
  +    expect([...permissions("none").allow].sort()).toEqual(["Mcp(github:*)", "Mcp(sentry:*)"]);
     });
  ```

