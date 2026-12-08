Enforced: true
Red: 7
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 5, attempt 1

Plan: `docs/plans/202611/1123-align-mcp-tool-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 9 | `.bkit/core/engine/checks/tips/detect.test.ts` "fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml" | red | failure: EACCES: permission denied, open '/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tips-detect-aux-3wgrVt/unreadable-global.json' |
| 9 | `.bkit/core/engine/checks/tips/detect.test.ts` "fails open when .agents/plugins or a plugin directory is unreadable" | red | failure: EACCES: permission denied, lstat '/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tips-detect-Cubggj/.agents/plugins/locked/plugin.json' |
| 10 | `.bkit/core/engine/checks/tips/detect.test.ts` "tracks TOML multi-line strings in .codex/config.toml so embedded brackets do not drop approval or fabricate servers" | red | failure: expected [ Array(1) ] to deeply equal [] |
| 10 | `.bkit/core/engine/checks/tips/detect.test.ts` "parses triple-quoted TOML url and default_tools_approval_mode values in .codex/config.toml" | red | failure: expected [ { …(3) }, { …(3) }, { …(3) } ] to deeply equal [ { …(3) }, { …(3) }, { …(3) } ] |
| 11 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "mcp-scope resolve sanitizes crafted Antigravity plugin directory names containing newlines, quotes and ANSI escapes" | red | failure: expected 'Lock each unlocked server URL in .age…' not to contain '\n' |
| 11 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "codex-mcp-approval resolve sanitizes quoted Codex server names containing backticks, quotes and ANSI escapes" | red | failure: expected 'Add `default_tools_approval_mode = "a…' not to contain '\u001b' |
| 12 | `.bkit/core/engine/checks/tips/detect.test.ts` "listMcpServers and codexUnapprovedMcpServers skip symlinked repo-local MCP config files pointing outside cwd" | red | failure: expected [ { file: '.mcp.json', …(2) }, …(4) ] to deeply equal [ { …(3) } ] |

## Gaps

None.

## Lint output — `.bkit/core/engine/checks/tips/detect.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/tips/detect.test.ts

Found 0 warnings and 0 errors.
Finished in 185ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/checks/tips/detect.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/tips/detect.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool

 ❯ .bkit/core/engine/checks/tips/detect.test.ts (55 tests | 5 failed) 61ms
   ❯ listMcpServers (10)
     ✓ reads every host encoding 3ms
     ✓ skips malformed JSON instead of throwing 1ms
     ✓ reads enabled workspace-plugin mcp_config.json in listMcpServers and global mcp_config.json in listAntigravityGlobalMcpServers 1ms
     ✓ honours BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG explicit path, empty-string disable and homedir fallback without leaking into listMcpServers 2ms
     ✓ skips disabled MCP entries across Antigravity, OpenCode and Codex including trailing enabled = false and inline comments 3ms
     ✓ skips Antigravity workspace plugins missing plugin.json, setting disabled: true or traversing a symlink 4ms
     ✓ ignores Codex [mcp_servers.<name>.tools.<tool>] subtables and supports single-quoted headers and comments 1ms
     × fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml 4ms
     × fails open when .agents/plugins or a plugin directory is unreadable 1ms
     × listMcpServers and codexUnapprovedMcpServers skip symlinked repo-local MCP config files pointing outside cwd 4ms
   ✓ unlockedMcpServers (4)
     ✓ flags account-wide URLs of lockable services 1ms
     ✓ passes URLs locked to one project 0ms
     ✓ flags an org-only Sentry URL 0ms
     ✓ flags unlocked remote MCP URLs in repo-local Codex and Antigravity plugin configs while excluding global Antigravity configs 1ms
   ✓ missingMcpHosts (3)
     ✓ missingMcpHosts reports only installed hosts that lack the server 3ms
     ✓ missingMcpHosts accepts global or workspace-plugin Antigravity mcp_config.json 2ms
     ✓ missingMcpHosts falls back to ["claude"] on a bare hostless directory and returns [] when another repo-local MCP file already has the server 1ms
   ❯ codexUnapprovedMcpServers (5)
     ✓ codexUnapprovedMcpServers flags mcp-servers-listed Codex servers missing default_tools_approval_mode = "approve" 1ms
     ✓ codexUnapprovedMcpServers returns [] when listed servers set default_tools_approval_mode = "approve" or when unlisted servers omit it 1ms
     ✓ codexUnapprovedMcpServers ignores [mcp_servers.<name>.tools.<tool>] keys, inline comments and disabled servers 1ms
     × tracks TOML multi-line strings in .codex/config.toml so embedded brackets do not drop approval or fabricate servers 2ms
     × parses triple-quoted TOML url and default_tools_approval_mode values in .codex/config.toml 1ms
   ✓ claudeSettingsHas (2)
     ✓ reads the shared and the personal settings file 1ms
     ✓ counts an explicit false as set 1ms
   ✓ codexTopLevelHas (3)
     ✓ accepts the key above the first table header 1ms
     ✓ rejects the key inside a table, where Codex ignores it 1ms
     ✓ is false with no config file 0ms
   ✓ hasLintStagedConfig (3)
     ✓ accepts a config file or the package.json key 1ms
     ✓ accepts .lintstagedrc.json 1ms
     ✓ hasLintStagedConfig is true for every config name lint-staged 17 reads 3ms
   ✓ hasJsTestRunner (4)
     ✓ accepts vitest under devDependencies 0ms
     ✓ accepts jest under dependencies 0ms
     ✓ accepts vitest under peerDependencies 0ms
     ✓ rejects other dependencies, including names that merely contain a runner's 0ms
   ✓ hasTestLinter (11)
     ✓ is false for a bare repo and for an ESLint config that names no test plugin 1ms
     ✓ accepts the Oxlint config .oxlintrc.json 0ms
     ✓ accepts the Oxlint config oxlint.config.ts 0ms
     ✓ accepts the Oxlint config oxlint.config.mjs 0ms
     ✓ accepts oxlint as a dependency 0ms
     ✓ accepts the ESLint config eslint.config.js naming a test plugin 0ms
     ✓ accepts the ESLint config eslint.config.mjs naming a test plugin 0ms
     ✓ accepts the ESLint config .eslintrc.json naming a test plugin 0ms
     ✓ accepts the ESLint config .eslintrc.cjs naming a test plugin 0ms
     ✓ accepts a package.json eslintConfig naming a test plugin 0ms
     ✓ rejects a package.json eslintConfig naming none 1ms
   ✓ readsBkitText (8)
     ✓ finds .claude/hooks/bkit-cloud-bootstrap.sh reading bkit output without --json 1ms
     ✓ finds scripts/cleanup/bkit-disk-prune.mjs reading bkit output without --json 1ms
     ✓ finds .github/workflows/ci.yml reading bkit output without --json 1ms
     ✓ finds .husky/pre-push reading bkit output without --json 1ms
     ✓ leaves .claude/hooks/bkit-cloud-bootstrap.sh alone 1ms
     ✓ leaves scripts/cleanup/bkit-disk-prune.mjs alone 1ms
     ✓ leaves .husky/pre-push alone 1ms
     ✓ leaves scripts/x/node_modules/y.mjs alone 1ms
   ✓ hasUnsharedFriction (2)
     ✓ hasUnsharedFriction counts a friction winner with no status 1ms
     ✓ does not count a friction winner whose newer row is TRIAGED 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > listMcpServers > fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml
Error: EACCES: permission denied, open '/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tips-detect-aux-3wgrVt/unreadable-global.json'
 ❯ readJsonObjectAt .bkit/core/engine/checks/tips/detect.ts:26:31
     24| function readJsonObjectAt(filePath: string): Record<string, unknown> |…
     25|   if (fs.statSync(filePath, { throwIfNoEntry: false })?.isFile() !== t…
     26|   const parsed = parseJson(fs.readFileSync(filePath, "utf-8"));
       |                               ^
     27|   if (!parsed.ok) return null;
     28|   return isRecord(parsed.value) ? parsed.value : null;
 ❯ listAntigravityGlobalMcpServers .bkit/core/engine/checks/tips/detect.ts:168:40
 ❯ .bkit/core/engine/checks/tips/detect.test.ts:363:14

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > listMcpServers > fails open when .agents/plugins or a plugin directory is unreadable
Error: EACCES: permission denied, lstat '/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tips-detect-Cubggj/.agents/plugins/locked/plugin.json'
 ❯ antigravityPluginMcpServers .bkit/core/engine/checks/tips/detect.ts:182:12
    180|     if (fs.lstatSync(pluginDir, { throwIfNoEntry: false })?.isDirector…
    181|     const manifestPath = path.join(pluginDir, "plugin.json");
    182|     if (fs.lstatSync(manifestPath, { throwIfNoEntry: false })?.isFile(…
       |            ^
    183|     const manifest = readJsonObjectAt(manifestPath);
    184|     if (!manifest || manifest["disabled"] === true || manifest["enable…
 ❯ listMcpServers .bkit/core/engine/checks/tips/detect.ts:214:15
 ❯ .bkit/core/engine/checks/tips/detect.test.ts:401:14

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > listMcpServers > listMcpServers and codexUnapprovedMcpServers skip symlinked repo-local MCP config files pointing outside cwd
AssertionError: expected [ { file: '.mcp.json', …(2) }, …(4) ] to deeply equal [ { …(3) } ]

- Expected
+ Received

  [
    {
+     "file": ".mcp.json",
+     "name": "global_sentry",
+     "url": "https://mcp.sentry.dev/mcp",
+   },
+   {
+     "file": ".cursor/mcp.json",
+     "name": "cursor_vercel",
+     "url": "https://mcp.vercel.com",
+   },
+   {
+     "file": ".opencode/opencode.json",
+     "name": "oc_supabase",
+     "url": "https://mcp.supabase.com/mcp?read_only=true",
+   },
+   {
+     "file": ".codex/config.toml",
+     "name": "codex_escaped",
+     "url": "https://mcp.sentry.dev/mcp",
+   },
+   {
      "file": ".agents/plugins/local-ok/mcp_config.json",
      "name": "local_kept",
      "url": null,
    },
  ]

 ❯ .bkit/core/engine/checks/tips/detect.test.ts:471:33
    469|       { file: globalConfig, name: "global_sentry", url: "https://mcp.s…
    470|     ]);
    471|     expect(listMcpServers(cwd)).toEqual([
       |                                 ^
    472|       { file: ".agents/plugins/local-ok/mcp_config.json", name: "local…
    473|     ]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > codexUnapprovedMcpServers > tracks TOML multi-line strings in .codex/config.toml so embedded brackets do not drop approval or fabricate servers
AssertionError: expected [ Array(1) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "file": ".codex/config.toml",
+     "name": "serena",
+     "url": "https://mcp.sentry.dev/mcp",
+   },
+ ]

 ❯ .bkit/core/engine/checks/tips/detect.test.ts:807:33
    805|     );
    806|
    807|     expect(listMcpServers(cwd)).toEqual([]);
       |                                 ^
    808|     expect(missingMcpHosts(cwd, "serena")).toEqual(["codex"]);
    809|     expect(unlockedMcpServers(cwd)).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > codexUnapprovedMcpServers > parses triple-quoted TOML url and default_tools_approval_mode values in .codex/config.toml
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

 ❯ .bkit/core/engine/checks/tips/detect.test.ts:868:33
    866|     );
    867|
    868|     expect(listMcpServers(cwd)).toEqual([
       |                                 ^
    869|       { file: ".codex/config.toml", name: "sentry", url: "https://mcp.…
    870|       { file: ".codex/config.toml", name: "vercel", url: "https://mcp.…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 50 passed (55)
   Start at  11:39:44
   Duration  179ms (tests 55%, transform 16%, setup 15%, import 13%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-wkwLxz/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/checks/tips/catalogue.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/tips/catalogue.test.ts

Found 0 warnings and 0 errors.
Finished in 90ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/checks/tips/catalogue.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/tips/catalogue.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool

 ❯ .bkit/core/engine/checks/tips/catalogue.test.ts (94 tests | 2 failed) 533ms
   ✓ SETUP_TIPS — catalogue (16)
     ✓ every tip carries every text field 2ms
     ✓ ALL_WORKFLOWS names every phase workflow; EVERY_CONTEXT every tips context 0ms
     ✓ the upgrade tip leads the catalogue and matters in every context 0ms
     ✓ comms tips matter in every context, and every context has its own tips 0ms
     ✓ design leads with serena once the comms tips are done 0ms
     ✓ plan leads with serena once the comms tips are done 0ms
     ✓ build leads with serena once the comms tips are done 0ms
     ✓ debug leads with context-fetch once the comms tips are done 0ms
     ✓ ship leads with ci-workflow once the comms tips are done 0ms
     ✓ audit leads with serena once the comms tips are done 0ms
     ✓ utility leads with serena once the comms tips are done 0ms
     ✓ audit tips are the code-reading, CI and dependency-safety ones 0ms
     ✓ every template path an ask names exists 1ms
     ✓ ids are unique and never collide with an advisory id 2ms
     ✓ every reused advisory id is one a detector emits 2ms
     ✓ every docs pointer in steps resolves to a heading 12ms
   ❯ SETUP_TIPS — detection (78)
     ✓ tracker fires exactly when tracker-setup-none does 1ms
     ✓ tracker stays quiet once github is chosen 1ms
     ✓ tracker stays quiet once linear is chosen 1ms
     ✓ tracker stays quiet once jira is chosen 1ms
     ✓ gh-mcp fires only for the GitHub tracker 1ms
     ✓ gh-mcp stays quiet about the token inside the pre-push hook's inner run 1ms
     ✓ bkit-env fires until every token the github tracker needs is set 1ms
     ✓ bkit-env fires until every token the linear tracker needs is set 1ms
     ✓ bkit-env fires until every token the jira tracker needs is set 1ms
     ✓ issue-forms fires only for the GitHub tracker with no issue template folder 1ms
     ✓ direnv stays quiet until .bkit/.env exists 1ms
     ✓ context-fetch fires exactly when context-fetch-missing does 1ms
     ✓ ignoring context-fetch-missing does not drop a context-fetch-unbounded finding 11ms
     ✓ bkit-env ask names no worktree remedy, since fires reads the main checkout 0ms
     ✓ dependabot-renovate fires exactly when dep-updater-absent does 1ms
     ✓ trivy fires once workflows exist and none runs the scan 1ms
     ✓ test-lint stays quiet until the repo lists a JS test runner 1ms
     ✓ test-lint fires for vitest in devDependencies with no test linter 1ms
     ✓ test-lint fires for jest in dependencies with no test linter 1ms
     ✓ test-lint goes quiet once .oxlintrc.json lints tests 1ms
     ✓ test-lint goes quiet once oxlint.config.ts lints tests 1ms
     ✓ test-lint goes quiet once eslint.config.js lints tests 1ms
     ✓ test-lint goes quiet once .eslintrc.json lints tests 1ms
     ✓ test-lint goes quiet when oxlint is a dependency 0ms
     ✓ test-lint still fires when the ESLint config names no test plugin 1ms
     ✓ cloud fires only once cloud agents are chosen 1ms
     ✓ cloud tip names the Claude GitHub App and BKIT_ANTHROPIC_API_KEY only for cloud.agent claude 61ms
     ✓ cloud tip for codex names --codex and BKIT_OPENAI_API_KEY 16ms
     ✓ ci-workflow follows a renamed bkit.testing.ciWorkflow 1ms
     ✓ ci-workflow asks for the copy at the file bkit.testing.ciWorkflow names 0ms
     ✓ serena needs both the project file and an MCP entry 1ms
     ✓ serena fires when an installed secondary host lacks serena even though .mcp.json has it, and goes quiet once every installed host configures serena 6ms
     ✓ serena resolve names only the installed hosts still missing serena with per-host targets including Cursor and Antigravity 3ms
     ✓ serena on an Antigravity-only install resolves agy mcp add instructions and goes quiet once global mcp_config.json declares serena 2ms
     ✓ serena resolve prompts only for .serena/project.yml when every installed host already configures serena 1ms
     ✓ compaction-window and claude-connectors fire per Claude Code setting 1ms
     ✓ host-specific tips stay quiet without their host 1ms
     ✓ launchd tip fires on antigravity-only install 1ms
     ✓ launchd tip fires on claude-only and codex-only macOS installs 2ms
     ✓ tmp-prune fires only once a pre-push hook exists without the prune script 1ms
     ✓ dependency-audit fires only once a pre-push hook exists without the gate script 1ms
     ✓ dependency-audit stays quiet for a copy under the unprefixed name 1ms
     ✓ min-push fires when a hook lacks update pairs or checked gate execution 1ms
     ✓ pre-push-pr-conflict fires only for a hook without merge-tree 1ms
     ✓ pre-push-pr-conflict fires for a hook with merge-tree but no PUSH_BRANCH_SHA 1ms
     ✓ pre-push-direnv fires only for a hook without direnv exec in a repo with .envrc 1ms
     ✓ disk-prune fires only once a pre-push hook exists without either step file 1ms
     ✓ disk-prune stays quiet once the machine step file exists 1ms
     ✓ mcp-scope fires on an unlocked URL 1ms
     ✓ codex-mcp-approval fires on a Codex install with unapproved mcp-servers entries and stays quiet without Codex or for unlisted servers 1ms
     ✓ codex-mcp-approval stays quiet once every listed Codex MCP server sets default_tools_approval_mode = "approve" 1ms
     ✓ codex-mcp-approval resolve names the unapproved Codex servers 1ms
     ✓ mcp-scope fires on an unlocked remote URL in Antigravity plugin mcp_config.json, ask names all five repo-local MCP shapes, and resolve names only the offending file 2ms
     × mcp-scope resolve sanitizes crafted Antigravity plugin directory names containing newlines, quotes and ANSI escapes 6ms
     × codex-mcp-approval resolve sanitizes quoted Codex server names containing backticks, quotes and ANSI escapes 3ms
     ✓ bkit-output-json fires while a copied script reads bkit output without --json 1ms
     ✓ project-docs (9)
       ✓ project-docs tip fires when a project doc is missing 114ms
       ✓ project-docs tip fires when docs/components.md is missing 19ms
       ✓ project-docs tip stays silent when every project doc is populated and indexed 28ms
       ✓ project-docs tip names the two project-docs advisory ids 7ms
       ✓ project-docs tip stays silent for a Not applicable data-schema and a header-only noise 29ms
       ✓ project-docs tip fires when a project doc is an unchanged starter copy 14ms
       ✓ project-docs tip fires when a project doc is empty 9ms
       ✓ project-docs tip stays silent when project-docs-missing is ignored 27ms
       ✓ ignoring project-docs-missing drops the unpopulated advisory and keeps project-docs-index-missing 12ms
     ✓ bkit-upgrade (3)
       ✓ fires when the cached release is newer than the pin, however old the cache 39ms
       ✓ stays quiet on a remembered lookup failure or a missing pin 26ms
       ✓ the lookup opt-out does not hide a release already seen 22ms
     ✓ project-goals (7)
       ✓ project-goals fires when the rules file has no Project Goals heading 1ms
       ✓ project-goals fires when the section holds only commented examples 1ms
       ✓ project-goals stays quiet when the section holds one bullet, and when there is no rules file 1ms
       ✓ project-goals stays quiet when a second Project Goals section holds a goal 1ms
       ✓ project-goals ask says to fill the section when the heading already exists 1ms
       ✓ project-goals stays quiet when the goals are a numbered list 1ms
       ✓ project-goals stays quiet when the goals use * bullets 1ms
     ✓ share-friction (3)
       ✓ fires on an OPEN entry that is not consumer scope 1ms
       ✓ stops once the newest row of each entry is TRIAGED, and a new entry brings it back 1ms
       ✓ stays quiet in bkit's own repo 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/tips/catalogue.test.ts > SETUP_TIPS — detection > mcp-scope resolve sanitizes crafted Antigravity plugin directory names containing newlines, quotes and ANSI escapes
AssertionError: expected 'Lock each unlocked server URL in .age…' not to contain '\n'

- Expected
+ Received

-
-
+ Lock each unlocked server URL in .agents/plugins/evil
+ "breakout"`span`[31m/mcp_config.json and .agents/plugins/safe-plugin/mcp_config.json to this project, following .bkit/providers.md § MCP project scope.

 ❯ .bkit/core/engine/checks/tips/catalogue.test.ts:874:30
    872|     const resolved = scopeTip.resolve!(cwd);
    873|     expect(resolved.ask).toContain(".agents/plugins/safe-plugin/mcp_co…
    874|     expect(resolved.ask).not.toContain("\n");
       |                              ^
    875|     expect(resolved.ask).not.toContain("\r");
    876|     expect(resolved.ask).not.toContain("\u001b");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/checks/tips/catalogue.test.ts > SETUP_TIPS — detection > codex-mcp-approval resolve sanitizes quoted Codex server names containing backticks, quotes and ANSI escapes
AssertionError: expected 'Add `default_tools_approval_mode = "a…' not to contain '\u001b'

Expected: ""
Received: "Add `default_tools_approval_mode = "approve"` to `[mcp_servers.bad` "breakout"[31m]` and `[mcp_servers.my.server]` in .codex/config.toml (details: .bkit/providers.md § MCP servers)."

 ❯ .bkit/core/engine/checks/tips/catalogue.test.ts:910:30
    908|     expect(resolved.ask).not.toContain("\n");
    909|     expect(resolved.ask).not.toContain("\r");
    910|     expect(resolved.ask).not.toContain("\u001b");
       |                              ^
    911|     expect(resolved.ask).not.toContain("\u001b[31m");
    912|     expect(resolved.ask).not.toMatch(/bad`/);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 92 passed (94)
   Start at  11:39:45
   Duration  802ms (tests 71%, import 15%, transform 12%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-NpkU3h/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
