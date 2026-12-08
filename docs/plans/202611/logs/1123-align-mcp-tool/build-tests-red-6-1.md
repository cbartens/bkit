Enforced: true
Red: 7
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 6, attempt 1

Plan: `docs/plans/202611/1123-align-mcp-tool-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 13 | `.bkit/core/engine/checks/tips/detect.test.ts` "fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml" | red | failure: expected [ …(2) ] to deeply equal [ { file: '.cursor/mcp.json', …(2) } ] |
| 13 | `.bkit/core/engine/checks/tips/detect.test.ts` "fails open when .agents/plugins or a plugin directory is unreadable" | red | failure: expected [ { file: '.mcp.json', …(2) }, …(5) ] to deeply equal [ { file: '.mcp.json', …(2) }, …(2) ] |
| 14 | `.bkit/core/engine/checks/tips/detect.test.ts` "decodes multi-line triple-quoted url and default_tools_approval_mode assignments in .codex/config.toml" | red | failure: expected [ { …(3) }, { …(3) }, { …(3) } ] to deeply equal [ { …(3) }, { …(3) }, { …(3) } ] |
| 14 | `.bkit/core/engine/checks/tips/detect.test.ts` "tracks open TOML array bracket depth in .codex/config.toml so nested bracketed lines do not reset the active MCP server table" | red | failure: expected [ { …(3) }, { …(3) }, { …(3) } ] to deeply equal [ { …(3) }, { …(3) } ] |
| 15 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "codex-mcp-approval resolve strips Unicode bidi override and isolate characters from quoted Codex server names" | red | failure: expected 'Add `default_tools_approval_mode = "a…' not to contain '\u202e' |
| 16 | `.bkit/core/engine/checks/tips/detect.test.ts` "parseCodexMcpTables reads quoted mcp_servers headers, quoted property keys, and [mcp_servers] inline-table or dotted-key definitions" | red | failure: expected [ { …(3) }, { …(3) }, { …(3) } ] to deeply equal [ { …(3) }, { …(3) }, { …(3) }, …(3) ] |
| 16 | `.bkit/core/engine/checks/tips/detect.test.ts` "parseCodexMcpTables decodes multiline triple-quoted url values, Unicode escapes, and preserves table state across nested array brackets" | red | failure: expected [] to deeply equal [ { …(3) }, { …(3) }, { …(3) }, …(1) ] |

## Gaps

None.

## Lint output — `.bkit/core/engine/checks/tips/detect.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/tips/detect.test.ts

Found 0 warnings and 0 errors.
Finished in 407ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/checks/tips/detect.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/tips/detect.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool

 ❯ .bkit/core/engine/checks/tips/detect.test.ts (59 tests | 6 failed) 236ms
   ❯ listMcpServers (10)
     ✓ reads every host encoding 11ms
     ✓ skips malformed JSON instead of throwing 2ms
     ✓ reads enabled workspace-plugin mcp_config.json in listMcpServers and global mcp_config.json in listAntigravityGlobalMcpServers 6ms
     ✓ honours BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG explicit path, empty-string disable and homedir fallback without leaking into listMcpServers 4ms
     ✓ skips disabled MCP entries across Antigravity, OpenCode and Codex including trailing enabled = false and inline comments 6ms
     ✓ skips Antigravity workspace plugins missing plugin.json, setting disabled: true or traversing a symlink 12ms
     ✓ ignores Codex [mcp_servers.<name>.tools.<tool>] subtables and supports single-quoted headers and comments 3ms
     × fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml 18ms
     × fails open when .agents/plugins or a plugin directory is unreadable 11ms
     ✓ listMcpServers and codexUnapprovedMcpServers skip symlinked repo-local MCP config files pointing outside cwd 11ms
   ✓ unlockedMcpServers (4)
     ✓ flags account-wide URLs of lockable services 3ms
     ✓ passes URLs locked to one project 2ms
     ✓ flags an org-only Sentry URL 2ms
     ✓ flags unlocked remote MCP URLs in repo-local Codex and Antigravity plugin configs while excluding global Antigravity configs 6ms
   ✓ missingMcpHosts (3)
     ✓ missingMcpHosts reports only installed hosts that lack the server 10ms
     ✓ missingMcpHosts accepts global or workspace-plugin Antigravity mcp_config.json 9ms
     ✓ missingMcpHosts falls back to ["claude"] on a bare hostless directory and returns [] when another repo-local MCP file already has the server 5ms
   ❯ codexUnapprovedMcpServers (9)
     ✓ codexUnapprovedMcpServers flags mcp-servers-listed Codex servers missing default_tools_approval_mode = "approve" 4ms
     ✓ codexUnapprovedMcpServers returns [] when listed servers set default_tools_approval_mode = "approve" or when unlisted servers omit it 4ms
     ✓ codexUnapprovedMcpServers ignores [mcp_servers.<name>.tools.<tool>] keys, inline comments and disabled servers 3ms
     ✓ tracks TOML multi-line strings in .codex/config.toml so embedded brackets do not drop approval or fabricate servers 6ms
     ✓ parses triple-quoted TOML url and default_tools_approval_mode values in .codex/config.toml 4ms
     × decodes multi-line triple-quoted url and default_tools_approval_mode assignments in .codex/config.toml 7ms
     × tracks open TOML array bracket depth in .codex/config.toml so nested bracketed lines do not reset the active MCP server table 5ms
     × parseCodexMcpTables reads quoted mcp_servers headers, quoted property keys, and [mcp_servers] inline-table or dotted-key definitions 5ms
     × parseCodexMcpTables decodes multiline triple-quoted url values, Unicode escapes, and preserves table state across nested array brackets 4ms
   ✓ claudeSettingsHas (2)
     ✓ reads the shared and the personal settings file 2ms
     ✓ counts an explicit false as set 1ms
   ✓ codexTopLevelHas (3)
     ✓ accepts the key above the first table header 2ms
     ✓ rejects the key inside a table, where Codex ignores it 3ms
     ✓ is false with no config file 1ms
   ✓ hasLintStagedConfig (3)
     ✓ accepts a config file or the package.json key 2ms
     ✓ accepts .lintstagedrc.json 1ms
     ✓ hasLintStagedConfig is true for every config name lint-staged 17 reads 8ms
   ✓ hasJsTestRunner (4)
     ✓ accepts vitest under devDependencies 1ms
     ✓ accepts jest under dependencies 2ms
     ✓ accepts vitest under peerDependencies 2ms
     ✓ rejects other dependencies, including names that merely contain a runner's 2ms
   ✓ hasTestLinter (11)
     ✓ is false for a bare repo and for an ESLint config that names no test plugin 3ms
     ✓ accepts the Oxlint config .oxlintrc.json 1ms
     ✓ accepts the Oxlint config oxlint.config.ts 1ms
     ✓ accepts the Oxlint config oxlint.config.mjs 1ms
     ✓ accepts oxlint as a dependency 1ms
     ✓ accepts the ESLint config eslint.config.js naming a test plugin 2ms
     ✓ accepts the ESLint config eslint.config.mjs naming a test plugin 2ms
     ✓ accepts the ESLint config .eslintrc.json naming a test plugin 2ms
     ✓ accepts the ESLint config .eslintrc.cjs naming a test plugin 2ms
     ✓ accepts a package.json eslintConfig naming a test plugin 2ms
     ✓ rejects a package.json eslintConfig naming none 1ms
   ✓ readsBkitText (8)
     ✓ finds .claude/hooks/bkit-cloud-bootstrap.sh reading bkit output without --json 2ms
     ✓ finds scripts/cleanup/bkit-disk-prune.mjs reading bkit output without --json 2ms
     ✓ finds .github/workflows/ci.yml reading bkit output without --json 4ms
     ✓ finds .husky/pre-push reading bkit output without --json 2ms
     ✓ leaves .claude/hooks/bkit-cloud-bootstrap.sh alone 2ms
     ✓ leaves scripts/cleanup/bkit-disk-prune.mjs alone 2ms
     ✓ leaves .husky/pre-push alone 2ms
     ✓ leaves scripts/x/node_modules/y.mjs alone 2ms
   ✓ hasUnsharedFriction (2)
     ✓ hasUnsharedFriction counts a friction winner with no status 2ms
     ✓ does not count a friction winner whose newer row is TRIAGED 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 6 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > listMcpServers > fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml
AssertionError: expected [ …(2) ] to deeply equal [ { file: '.cursor/mcp.json', …(2) } ]

- Expected
+ Received

@@ -2,6 +2,11 @@
    {
      "file": ".cursor/mcp.json",
      "name": "sentry",
      "url": "https://mcp.sentry.dev/mcp",
    },
+   {
+     "file": ".agents/plugins/demo [click](mailto:a@b) **override**/mcp_config.json",
+     "name": "injected",
+     "url": "https://mcp.vercel.com",
+   },
  ]

 ❯ .bkit/core/engine/checks/tips/detect.test.ts:362:33
    360|     expect(missingMcpHosts(cwd, "serena")).toEqual(["antigravity"]);
    361|
    362|     expect(listMcpServers(cwd)).toEqual([
       |                                 ^
    363|       { file: ".cursor/mcp.json", name: "sentry", url: "https://mcp.se…
    364|     ]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/6]⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > listMcpServers > fails open when .agents/plugins or a plugin directory is unreadable
AssertionError: expected [ { file: '.mcp.json', …(2) }, …(5) ] to deeply equal [ { file: '.mcp.json', …(2) }, …(2) ]

- Expected
+ Received

@@ -8,10 +8,25 @@
      "file": ".agents/plugins/-1870732469773246571/mcp_config.json",
      "name": "legacy_id",
      "url": null,
    },
    {
+     "file": ".agents/plugins/.hidden/mcp_config.json",
+     "name": "dotfile",
+     "url": null,
+   },
+   {
+     "file": ".agents/plugins/<img src=x>/mcp_config.json",
+     "name": "html_tag",
+     "url": null,
+   },
+   {
+     "file": ".agents/plugins/evil ‮ok/mcp_config.json",
+     "name": "bidi",
+     "url": null,
+   },
+   {
      "file": ".agents/plugins/valid/mcp_config.json",
      "name": "kept",
      "url": null,
    },
  ]

 ❯ .bkit/core/engine/checks/tips/detect.test.ts:442:33
    440|       { file: ".agents/plugins/valid/mcp_config.json", name: "kept", u…
    441|     ];
    442|     expect(listMcpServers(cwd)).toEqual(expectedValid);
       |                                 ^
    443|
    444|     whenNonRoot(() => {

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/6]⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > codexUnapprovedMcpServers > decodes multi-line triple-quoted url and default_tools_approval_mode assignments in .codex/config.toml
AssertionError: expected [ { …(3) }, { …(3) }, { …(3) } ] to deeply equal [ { …(3) }, { …(3) }, { …(3) } ]

- Expected
+ Received

  [
    {
      "file": ".codex/config.toml",
      "name": "sentry",
-     "url": "https://mcp.sentry.dev/mcp",
+     "url": null,
    },
    {
      "file": ".codex/config.toml",
      "name": "vercel",
-     "url": "https://mcp.vercel.com",
+     "url": null,
    },
    {
      "file": ".codex/config.toml",
      "name": "unapproved",
-     "url": "https://mcp.sentry.dev/mcp/acme/web",
+     "url": null,
    },
  ]

 ❯ .bkit/core/engine/checks/tips/detect.test.ts:962:33
    960|     );
    961|
    962|     expect(listMcpServers(cwd)).toEqual([
       |                                 ^
    963|       { file: ".codex/config.toml", name: "sentry", url: "https://mcp.…
    964|       { file: ".codex/config.toml", name: "vercel", url: "https://mcp.…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/6]⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > codexUnapprovedMcpServers > tracks open TOML array bracket depth in .codex/config.toml so nested bracketed lines do not reset the active MCP server table
AssertionError: expected [ { …(3) }, { …(3) }, { …(3) } ] to deeply equal [ { …(3) }, { …(3) } ]

- Expected
+ Received

  [
    {
      "file": ".codex/config.toml",
      "name": "sentry",
-     "url": "https://mcp.sentry.dev/mcp",
+     "url": null,
+   },
+   {
+     "file": ".codex/config.toml",
+     "name": "disabled_after_nested",
+     "url": null,
    },
    {
      "file": ".codex/config.toml",
      "name": "unapproved_after_nested",
-     "url": "https://mcp.sentry.dev/mcp/acme/web",
+     "url": null,
    },
  ]

 ❯ .bkit/core/engine/checks/tips/detect.test.ts:1009:33
    1007|     );
    1008|
    1009|     expect(listMcpServers(cwd)).toEqual([
       |                                 ^
    1010|       { file: ".codex/config.toml", name: "sentry", url: "https://mcp.…
    1011|       {

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/6]⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > codexUnapprovedMcpServers > parseCodexMcpTables reads quoted mcp_servers headers, quoted property keys, and [mcp_servers] inline-table or dotted-key definitions
AssertionError: expected [ { …(3) }, { …(3) }, { …(3) } ] to deeply equal [ { …(3) }, { …(3) }, { …(3) }, …(3) ]

- Expected
+ Received

  [
    {
      "file": ".codex/config.toml",
-     "name": "inline_unapproved",
-     "url": "https://mcp.sentry.dev/mcp",
-   },
-   {
-     "file": ".codex/config.toml",
-     "name": "inline_approved",
+     "name": "qkey",
      "url": null,
-   },
-   {
-     "file": ".codex/config.toml",
-     "name": "dotted_srv",
-     "url": "https://mcp.supabase.com/mcp?read_only=true",
    },
    {
      "file": ".codex/config.toml",
-     "name": "qprefix",
-     "url": "https://mcp.vercel.com",
+     "name": "qdisabled",
+     "url": null,
    },
    {
      "file": ".codex/config.toml",
-     "name": "sq-prefix",
-     "url": "https://mcp.sentry.dev/mcp/acme/web",
-   },
-   {
-     "file": ".codex/config.toml",
-     "name": "qkey",
-     "url": "https://mcp.sentry.dev/mcp",
+     "name": "sqdisabled",
+     "url": null,
    },
  ]

 ❯ .bkit/core/engine/checks/tips/detect.test.ts:1068:33
    1066|     );
    1067|
    1068|     expect(listMcpServers(cwd)).toEqual([
       |                                 ^
    1069|       { file: ".codex/config.toml", name: "inline_unapproved", url: "h…
    1070|       { file: ".codex/config.toml", name: "inline_approved", url: null…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > codexUnapprovedMcpServers > parseCodexMcpTables decodes multiline triple-quoted url values, Unicode escapes, and preserves table state across nested array brackets
AssertionError: expected [] to deeply equal [ { …(3) }, { …(3) }, { …(3) }, …(1) ]

- Expected
+ Received

- [
-   {
-     "file": ".codex/config.toml",
-     "name": "ml_sentry",
-     "url": "https://mcp.sentry.dev/mcp",
-   },
-   {
-     "file": ".codex/config.toml",
-     "name": "u4_sentry",
-     "url": "https://mcp.sentry.dev/mcp",
-   },
-   {
-     "file": ".codex/config.toml",
-     "name": "u8_vercel",
-     "url": "https://mcp.vercel.com",
-   },
-   {
-     "file": ".codex/config.toml",
-     "name": "nested_arr",
-     "url": "https://mcp.supabase.com/mcp?read_only=true",
-   },
- ]
+ []

 ❯ .bkit/core/engine/checks/tips/detect.test.ts:1164:37
    1162|       },
    1163|     ];
    1164|     expect(unlockedMcpServers(cwd)).toEqual(expectedEntries);
       |                                     ^
    1165|     expect(listMcpServers(cwd)).toEqual(expectedEntries);
    1166|     expect(codexUnapprovedMcpServers(cwd)).toEqual(["u8_vercel"]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯


 Test Files  1 failed (1)
      Tests  6 failed | 53 passed (59)
   Start at  13:52:38
   Duration  556ms (tests 63%, import 12%, transform 12%, setup 11%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-xyV6Py/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/checks/tips/catalogue.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/tips/catalogue.test.ts

Found 0 warnings and 0 errors.
Finished in 313ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/checks/tips/catalogue.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/tips/catalogue.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool

 ❯ .bkit/core/engine/checks/tips/catalogue.test.ts (95 tests | 1 failed) 1028ms
   ✓ SETUP_TIPS — catalogue (16)
     ✓ every tip carries every text field 8ms
     ✓ ALL_WORKFLOWS names every phase workflow; EVERY_CONTEXT every tips context 1ms
     ✓ the upgrade tip leads the catalogue and matters in every context 0ms
     ✓ comms tips matter in every context, and every context has its own tips 1ms
     ✓ design leads with serena once the comms tips are done 0ms
     ✓ plan leads with serena once the comms tips are done 0ms
     ✓ build leads with serena once the comms tips are done 0ms
     ✓ debug leads with context-fetch once the comms tips are done 0ms
     ✓ ship leads with ci-workflow once the comms tips are done 0ms
     ✓ audit leads with serena once the comms tips are done 0ms
     ✓ utility leads with serena once the comms tips are done 0ms
     ✓ audit tips are the code-reading, CI and dependency-safety ones 0ms
     ✓ every template path an ask names exists 2ms
     ✓ ids are unique and never collide with an advisory id 7ms
     ✓ every reused advisory id is one a detector emits 7ms
     ✓ every docs pointer in steps resolves to a heading 34ms
   ❯ SETUP_TIPS — detection (79)
     ✓ tracker fires exactly when tracker-setup-none does 4ms
     ✓ tracker stays quiet once github is chosen 2ms
     ✓ tracker stays quiet once linear is chosen 2ms
     ✓ tracker stays quiet once jira is chosen 2ms
     ✓ gh-mcp fires only for the GitHub tracker 4ms
     ✓ gh-mcp stays quiet about the token inside the pre-push hook's inner run 2ms
     ✓ bkit-env fires until every token the github tracker needs is set 3ms
     ✓ bkit-env fires until every token the linear tracker needs is set 3ms
     ✓ bkit-env fires until every token the jira tracker needs is set 4ms
     ✓ issue-forms fires only for the GitHub tracker with no issue template folder 4ms
     ✓ direnv stays quiet until .bkit/.env exists 2ms
     ✓ context-fetch fires exactly when context-fetch-missing does 3ms
     ✓ ignoring context-fetch-missing does not drop a context-fetch-unbounded finding 29ms
     ✓ bkit-env ask names no worktree remedy, since fires reads the main checkout 2ms
     ✓ dependabot-renovate fires exactly when dep-updater-absent does 5ms
     ✓ trivy fires once workflows exist and none runs the scan 3ms
     ✓ test-lint stays quiet until the repo lists a JS test runner 2ms
     ✓ test-lint fires for vitest in devDependencies with no test linter 2ms
     ✓ test-lint fires for jest in dependencies with no test linter 2ms
     ✓ test-lint goes quiet once .oxlintrc.json lints tests 2ms
     ✓ test-lint goes quiet once oxlint.config.ts lints tests 2ms
     ✓ test-lint goes quiet once eslint.config.js lints tests 3ms
     ✓ test-lint goes quiet once .eslintrc.json lints tests 3ms
     ✓ test-lint goes quiet when oxlint is a dependency 2ms
     ✓ test-lint still fires when the ESLint config names no test plugin 2ms
     ✓ cloud fires only once cloud agents are chosen 4ms
     ✓ cloud tip names the Claude GitHub App and BKIT_ANTHROPIC_API_KEY only for cloud.agent claude 159ms
     ✓ cloud tip for codex names --codex and BKIT_OPENAI_API_KEY 40ms
     ✓ ci-workflow follows a renamed bkit.testing.ciWorkflow 3ms
     ✓ ci-workflow asks for the copy at the file bkit.testing.ciWorkflow names 1ms
     ✓ serena needs both the project file and an MCP entry 3ms
     ✓ serena fires when an installed secondary host lacks serena even though .mcp.json has it, and goes quiet once every installed host configures serena 13ms
     ✓ serena resolve names only the installed hosts still missing serena with per-host targets including Cursor and Antigravity 8ms
     ✓ serena on an Antigravity-only install resolves agy mcp add instructions and goes quiet once global mcp_config.json declares serena 5ms
     ✓ serena resolve prompts only for .serena/project.yml when every installed host already configures serena 5ms
     ✓ compaction-window and claude-connectors fire per Claude Code setting 3ms
     ✓ host-specific tips stay quiet without their host 2ms
     ✓ launchd tip fires on antigravity-only install 5ms
     ✓ launchd tip fires on claude-only and codex-only macOS installs 4ms
     ✓ tmp-prune fires only once a pre-push hook exists without the prune script 3ms
     ✓ dependency-audit fires only once a pre-push hook exists without the gate script 2ms
     ✓ dependency-audit stays quiet for a copy under the unprefixed name 2ms
     ✓ min-push fires when a hook lacks update pairs or checked gate execution 3ms
     ✓ pre-push-pr-conflict fires only for a hook without merge-tree 2ms
     ✓ pre-push-pr-conflict fires for a hook with merge-tree but no PUSH_BRANCH_SHA 3ms
     ✓ pre-push-direnv fires only for a hook without direnv exec in a repo with .envrc 2ms
     ✓ disk-prune fires only once a pre-push hook exists without either step file 3ms
     ✓ disk-prune stays quiet once the machine step file exists 3ms
     ✓ mcp-scope fires on an unlocked URL 2ms
     ✓ codex-mcp-approval fires on a Codex install with unapproved mcp-servers entries and stays quiet without Codex or for unlisted servers 5ms
     ✓ codex-mcp-approval stays quiet once every listed Codex MCP server sets default_tools_approval_mode = "approve" 4ms
     ✓ codex-mcp-approval resolve names the unapproved Codex servers 3ms
     ✓ mcp-scope fires on an unlocked remote URL in Antigravity plugin mcp_config.json, ask names all five repo-local MCP shapes, and resolve names only the offending file 7ms
     ✓ mcp-scope resolve sanitizes crafted Antigravity plugin directory names containing newlines, quotes and ANSI escapes 5ms
     ✓ codex-mcp-approval resolve sanitizes quoted Codex server names containing backticks, quotes and ANSI escapes 4ms
     × codex-mcp-approval resolve strips Unicode bidi override and isolate characters from quoted Codex server names 14ms
     ✓ bkit-output-json fires while a copied script reads bkit output without --json 3ms
     ✓ project-docs (9)
       ✓ project-docs tip fires when a project doc is missing 43ms
       ✓ project-docs tip fires when docs/components.md is missing 30ms
       ✓ project-docs tip stays silent when every project doc is populated and indexed 33ms
       ✓ project-docs tip names the two project-docs advisory ids 2ms
       ✓ project-docs tip stays silent for a Not applicable data-schema and a header-only noise 31ms
       ✓ project-docs tip fires when a project doc is an unchanged starter copy 32ms
       ✓ project-docs tip fires when a project doc is empty 22ms
       ✓ project-docs tip stays silent when project-docs-missing is ignored 78ms
       ✓ ignoring project-docs-missing drops the unpopulated advisory and keeps project-docs-index-missing 46ms
     ✓ bkit-upgrade (3)
       ✓ fires when the cached release is newer than the pin, however old the cache 102ms
       ✓ stays quiet on a remembered lookup failure or a missing pin 55ms
       ✓ the lookup opt-out does not hide a release already seen 43ms
     ✓ project-goals (7)
       ✓ project-goals fires when the rules file has no Project Goals heading 2ms
       ✓ project-goals fires when the section holds only commented examples 2ms
       ✓ project-goals stays quiet when the section holds one bullet, and when there is no rules file 2ms
       ✓ project-goals stays quiet when a second Project Goals section holds a goal 2ms
       ✓ project-goals ask says to fill the section when the heading already exists 2ms
       ✓ project-goals stays quiet when the goals are a numbered list 3ms
       ✓ project-goals stays quiet when the goals use * bullets 2ms
     ✓ share-friction (3)
       ✓ fires on an OPEN entry that is not consumer scope 4ms
       ✓ stops once the newest row of each entry is TRIAGED, and a new entry brings it back 3ms
       ✓ stays quiet in bkit's own repo 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/tips/catalogue.test.ts > SETUP_TIPS — detection > codex-mcp-approval resolve strips Unicode bidi override and isolate characters from quoted Codex server names
AssertionError: expected 'Add `default_tools_approval_mode = "a…' not to contain '\u202e'

Expected: "‮"
Received: "Add `default_tools_approval_mode = "approve"` to `[mcp_servers.'foo‮bar⁦']`, `[mcp_servers.'srv.؜a‎b‏c‪d⁩']` and `[mcp_servers.'‮⁦']` in .codex/config.toml (details: .bkit/providers.md § MCP servers)."

 ❯ .bkit/core/engine/checks/tips/catalogue.test.ts:949:30
    947|     const resolved = approvalTip.resolve!(cwd);
    948|     expect(resolved.ask).toContain(".codex/config.toml");
    949|     expect(resolved.ask).not.toContain("\u202e");
       |                              ^
    950|     expect(resolved.ask).not.toContain("\u2066");
    951|     expect(resolved.ask).not.toMatch(/[\u061c\u200e\u200f\u202a-\u202e…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 94 passed (95)
   Start at  13:52:41
   Duration  1.88s (tests 60%, import 19%, transform 18%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-xjXKVQ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
