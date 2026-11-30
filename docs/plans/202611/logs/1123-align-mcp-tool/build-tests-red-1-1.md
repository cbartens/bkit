Enforced: true
Red: 12
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202611/1123-align-mcp-tool-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/checks/tips/detect.test.ts` "reads enabled workspace-plugin mcp_config.json in listMcpServers and global mcp_config.json in listAntigravityGlobalMcpServers" | red | failure: expected [] to deeply equal [ { …(3) }, { …(3) }, { …(3) } ] |
| 1 | `.bkit/core/engine/checks/tips/detect.test.ts` "honours BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG explicit path, empty-string disable and homedir fallback without leaking into listMcpServers" | red | failure: listAntigravityGlobalMcpServers is not a function |
| 1 | `.bkit/core/engine/checks/tips/detect.test.ts` "skips disabled MCP entries across Antigravity, OpenCode and Codex including trailing enabled = false and inline comments" | red | failure: expected [ { …(3) }, { …(3) }, { …(3) }, …(2) ] to have a length of 3 but got 5 |
| 1 | `.bkit/core/engine/checks/tips/detect.test.ts` "skips Antigravity workspace plugins missing plugin.json, setting disabled: true or traversing a symlink" | red | failure: expected [] to deeply equal [ { …(3) } ] |
| 1 | `.bkit/core/engine/checks/tips/detect.test.ts` "ignores Codex [mcp_servers.<name>.tools.<tool>] subtables and supports single-quoted headers and comments" | red | failure: expected [ { …(3) }, { …(3) } ] to deeply equal [ { …(3) }, { …(3) }, { …(3) } ] |
| 1 | `.bkit/core/engine/checks/tips/detect.test.ts` "flags unlocked remote MCP URLs in repo-local Codex and Antigravity plugin configs while excluding global Antigravity configs" | red | failure: expected [ Array(1) ] to have a length of 3 but got 1 |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "missingMcpHosts reports only installed hosts that lack the server" | red | failure: missingMcpHosts is not a function |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "missingMcpHosts accepts global or workspace-plugin Antigravity mcp_config.json" | red | failure: missingMcpHosts is not a function |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "missingMcpHosts falls back to ["claude"] on a bare hostless directory and returns [] when another repo-local MCP file already has the server" | red | failure: missingMcpHosts is not a function |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "codexUnapprovedMcpServers flags mcp-servers-listed Codex servers missing default_tools_approval_mode = "approve"" | red | failure: codexUnapprovedMcpServers is not a function |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "codexUnapprovedMcpServers returns [] when listed servers set default_tools_approval_mode = "approve" or when unlisted servers omit it" | red | failure: codexUnapprovedMcpServers is not a function |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "codexUnapprovedMcpServers ignores [mcp_servers.<name>.tools.<tool>] keys, inline comments and disabled servers" | red | failure: codexUnapprovedMcpServers is not a function |

## Gaps

None.

## Lint output — `.bkit/core/engine/checks/tips/detect.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/tips/detect.test.ts

Found 0 warnings and 0 errors.
Finished in 163ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/checks/tips/detect.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/tips/detect.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool

 ❯ .bkit/core/engine/checks/tips/detect.test.ts (50 tests | 12 failed) 59ms
   ❯ listMcpServers (7)
     ✓ reads every host encoding 3ms
     ✓ skips malformed JSON instead of throwing 2ms
     × reads enabled workspace-plugin mcp_config.json in listMcpServers and global mcp_config.json in listAntigravityGlobalMcpServers 5ms
     × honours BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG explicit path, empty-string disable and homedir fallback without leaking into listMcpServers 2ms
     × skips disabled MCP entries across Antigravity, OpenCode and Codex including trailing enabled = false and inline comments 3ms
     × skips Antigravity workspace plugins missing plugin.json, setting disabled: true or traversing a symlink 3ms
     × ignores Codex [mcp_servers.<name>.tools.<tool>] subtables and supports single-quoted headers and comments 1ms
   ❯ unlockedMcpServers (4)
     ✓ flags account-wide URLs of lockable services 1ms
     ✓ passes URLs locked to one project 1ms
     ✓ flags an org-only Sentry URL 1ms
     × flags unlocked remote MCP URLs in repo-local Codex and Antigravity plugin configs while excluding global Antigravity configs 2ms
   ❯ missingMcpHosts (3)
     × missingMcpHosts reports only installed hosts that lack the server 2ms
     × missingMcpHosts accepts global or workspace-plugin Antigravity mcp_config.json 1ms
     × missingMcpHosts falls back to ["claude"] on a bare hostless directory and returns [] when another repo-local MCP file already has the server 1ms
   ❯ codexUnapprovedMcpServers (3)
     × codexUnapprovedMcpServers flags mcp-servers-listed Codex servers missing default_tools_approval_mode = "approve" 1ms
     × codexUnapprovedMcpServers returns [] when listed servers set default_tools_approval_mode = "approve" or when unlisted servers omit it 1ms
     × codexUnapprovedMcpServers ignores [mcp_servers.<name>.tools.<tool>] keys, inline comments and disabled servers 1ms
   ✓ claudeSettingsHas (2)
     ✓ reads the shared and the personal settings file 1ms
     ✓ counts an explicit false as set 1ms
   ✓ codexTopLevelHas (3)
     ✓ accepts the key above the first table header 1ms
     ✓ rejects the key inside a table, where Codex ignores it 1ms
     ✓ is false with no config file 0ms
   ✓ hasLintStagedConfig (3)
     ✓ accepts a config file or the package.json key 1ms
     ✓ accepts .lintstagedrc.json 0ms
     ✓ hasLintStagedConfig is true for every config name lint-staged 17 reads 4ms
   ✓ hasJsTestRunner (4)
     ✓ accepts vitest under devDependencies 1ms
     ✓ accepts jest under dependencies 1ms
     ✓ accepts vitest under peerDependencies 1ms
     ✓ rejects other dependencies, including names that merely contain a runner's 1ms
   ✓ hasTestLinter (11)
     ✓ is false for a bare repo and for an ESLint config that names no test plugin 1ms
     ✓ accepts the Oxlint config .oxlintrc.json 0ms
     ✓ accepts the Oxlint config oxlint.config.ts 0ms
     ✓ accepts the Oxlint config oxlint.config.mjs 1ms
     ✓ accepts oxlint as a dependency 0ms
     ✓ accepts the ESLint config eslint.config.js naming a test plugin 1ms
     ✓ accepts the ESLint config eslint.config.mjs naming a test plugin 1ms
     ✓ accepts the ESLint config .eslintrc.json naming a test plugin 1ms
     ✓ accepts the ESLint config .eslintrc.cjs naming a test plugin 1ms
     ✓ accepts a package.json eslintConfig naming a test plugin 1ms
     ✓ rejects a package.json eslintConfig naming none 1ms
   ✓ readsBkitText (8)
     ✓ finds .claude/hooks/bkit-cloud-bootstrap.sh reading bkit output without --json 1ms
     ✓ finds scripts/cleanup/bkit-disk-prune.mjs reading bkit output without --json 1ms
     ✓ finds .github/workflows/ci.yml reading bkit output without --json 1ms
     ✓ finds .husky/pre-push reading bkit output without --json 1ms
     ✓ leaves .claude/hooks/bkit-cloud-bootstrap.sh alone 1ms
     ✓ leaves scripts/cleanup/bkit-disk-prune.mjs alone 2ms
     ✓ leaves .husky/pre-push alone 1ms
     ✓ leaves scripts/x/node_modules/y.mjs alone 1ms
   ✓ hasUnsharedFriction (2)
     ✓ hasUnsharedFriction counts a friction winner with no status 1ms
     ✓ does not count a friction winner whose newer row is TRIAGED 1ms

⎯⎯⎯⎯⎯⎯ Failed Tests 12 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > listMcpServers > reads enabled workspace-plugin mcp_config.json in listMcpServers and global mcp_config.json in listAntigravityGlobalMcpServers
AssertionError: expected [] to deeply equal [ { …(3) }, { …(3) }, { …(3) } ]

- Expected
+ Received

- [
-   {
-     "file": ".agents/plugins/custom/mcp_config.json",
-     "name": "serena",
-     "url": null,
-   },
-   {
-     "file": ".agents/plugins/custom/mcp_config.json",
-     "name": "github",
-     "url": "https://api.githubcopilot.com/mcp/",
-   },
-   {
-     "file": ".agents/plugins/custom/mcp_config.json",
-     "name": "linear",
-     "url": "https://mcp.linear.app/mcp",
-   },
- ]
+ []

 ❯ .bkit/core/engine/checks/tips/detect.test.ts:92:33
     90|     );
     91|
     92|     expect(listMcpServers(cwd)).toEqual([
       |                                 ^
     93|       { file: ".agents/plugins/custom/mcp_config.json", name: "serena"…
     94|       {

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/12]⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > listMcpServers > honours BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG explicit path, empty-string disable and homedir fallback without leaking into listMcpServers
TypeError: listAntigravityGlobalMcpServers is not a function
 ❯ .bkit/core/engine/checks/tips/detect.test.ts:132:12
    130|
    131|     vi.stubEnv("BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG", explicitPath);
    132|     expect(listAntigravityGlobalMcpServers()).toMatchObject([
       |            ^
    133|       { name: "custom", url: "https://example.com/mcp" },
    134|     ]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/12]⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > listMcpServers > skips disabled MCP entries across Antigravity, OpenCode and Codex including trailing enabled = false and inline comments
AssertionError: expected [ { …(3) }, { …(3) }, { …(3) }, …(2) ] to have a length of 3 but got 5

- Expected
+ Received

- 3
+ 5

 ❯ .bkit/core/engine/checks/tips/detect.test.ts:200:25
    198|
    199|     const repoEntries = listMcpServers(cwd);
    200|     expect(repoEntries).toHaveLength(3);
       |                         ^
    201|     expect(repoEntries).toEqual(
    202|       expect.arrayContaining([

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/12]⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > listMcpServers > skips Antigravity workspace plugins missing plugin.json, setting disabled: true or traversing a symlink
AssertionError: expected [] to deeply equal [ { …(3) } ]

- Expected
+ Received

- [
-   {
-     "file": ".agents/plugins/valid/mcp_config.json",
-     "name": "kept",
-     "url": null,
-   },
- ]
+ []

 ❯ .bkit/core/engine/checks/tips/detect.test.ts:278:33
    276|     );
    277|
    278|     expect(listMcpServers(cwd)).toEqual([
       |                                 ^
    279|       { file: ".agents/plugins/valid/mcp_config.json", name: "kept", u…
    280|     ]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/12]⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > listMcpServers > ignores Codex [mcp_servers.<name>.tools.<tool>] subtables and supports single-quoted headers and comments
AssertionError: expected [ { …(3) }, { …(3) } ] to deeply equal [ { …(3) }, { …(3) }, { …(3) } ]

- Expected
+ Received

  [
    {
      "file": ".codex/config.toml",
-     "name": "serena",
-     "url": null,
-   },
-   {
-     "file": ".codex/config.toml",
-     "name": "my-single-quoted",
-     "url": "https://mcp.example.com/single#frag",
+     "name": "serena.tools.find_symbol",
+     "url": "https://mcp.example.com/double#frag",
    },
    {
      "file": ".codex/config.toml",
-     "name": "my-double-quoted",
-     "url": "https://mcp.example.com/double#frag",
+     "name": "'my-single-quoted'.tools.'run-query'",
+     "url": null,
    },
  ]

 ❯ .bkit/core/engine/checks/tips/detect.test.ts:311:33
    309|     );
    310|
    311|     expect(listMcpServers(cwd)).toEqual([
       |                                 ^
    312|       { file: ".codex/config.toml", name: "serena", url: null },
    313|       {

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/12]⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > unlockedMcpServers > flags unlocked remote MCP URLs in repo-local Codex and Antigravity plugin configs while excluding global Antigravity configs
AssertionError: expected [ Array(1) ] to have a length of 3 but got 1

- Expected
+ Received

- 3
+ 1

 ❯ .bkit/core/engine/checks/tips/detect.test.ts:398:22
    396|
    397|     const unlocked = unlockedMcpServers(cwd);
    398|     expect(unlocked).toHaveLength(3);
       |                      ^
    399|     expect(unlocked).toEqual(
    400|       expect.arrayContaining([

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/12]⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > missingMcpHosts > missingMcpHosts reports only installed hosts that lack the server
TypeError: missingMcpHosts is not a function
 ❯ .bkit/core/engine/checks/tips/detect.test.ts:432:19
    430|     );
    431|
    432|     const first = missingMcpHosts(cwd, "serena");
       |                   ^
    433|     expect(first).toHaveLength(3);
    434|     expect([...first].sort()).toEqual(["antigravity", "codex", "openco…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/12]⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > missingMcpHosts > missingMcpHosts accepts global or workspace-plugin Antigravity mcp_config.json
TypeError: missingMcpHosts is not a function
 ❯ .bkit/core/engine/checks/tips/detect.test.ts:456:12
    454|     write(".mcp.json", JSON.stringify({ mcpServers: { serena: { comman…
    455|
    456|     expect(missingMcpHosts(cwd, "serena")).toEqual(["antigravity"]);
       |            ^
    457|
    458|     writeAt(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/12]⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > missingMcpHosts > missingMcpHosts falls back to ["claude"] on a bare hostless directory and returns [] when another repo-local MCP file already has the server
TypeError: missingMcpHosts is not a function
 ❯ .bkit/core/engine/checks/tips/detect.test.ts:489:12
    487|     );
    488|
    489|     expect(missingMcpHosts(cwd, "serena")).toEqual(["claude"]);
       |            ^
    490|
    491|     write(".codex/config.toml", '[mcp_servers.serena]\ncommand = "/bin…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/12]⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > codexUnapprovedMcpServers > codexUnapprovedMcpServers flags mcp-servers-listed Codex servers missing default_tools_approval_mode = "approve"
TypeError: codexUnapprovedMcpServers is not a function
 ❯ .bkit/core/engine/checks/tips/detect.test.ts:538:12
    536|     );
    537|
    538|     expect(codexUnapprovedMcpServers(cwd)).toEqual([
       |            ^
    539|       "omitted",
    540|       "auto_mode",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/12]⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > codexUnapprovedMcpServers > codexUnapprovedMcpServers returns [] when listed servers set default_tools_approval_mode = "approve" or when unlisted servers omit it
TypeError: codexUnapprovedMcpServers is not a function
 ❯ .bkit/core/engine/checks/tips/detect.test.ts:565:12
    563|     );
    564|
    565|     expect(codexUnapprovedMcpServers(cwd)).toEqual([]);
       |            ^
    566|
    567|     const noContextDir = path.join(auxDir, "no-context");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/12]⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > codexUnapprovedMcpServers > codexUnapprovedMcpServers ignores [mcp_servers.<name>.tools.<tool>] keys, inline comments and disabled servers
TypeError: codexUnapprovedMcpServers is not a function
 ❯ .bkit/core/engine/checks/tips/detect.test.ts:612:12
    610|     );
    611|
    612|     expect(codexUnapprovedMcpServers(cwd)).toEqual([
       |            ^
    613|       "subtable_only",
    614|       "commented_out",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[12/12]⎯


 Test Files  1 failed (1)
      Tests  12 failed | 38 passed (50)
   Start at  07:08:48
   Duration  235ms (tests 42%, transform 25%, import 17%, setup 14%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-WI4n71/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
