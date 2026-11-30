Enforced: true
Red: 9
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202611/1123-align-mcp-tool-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 5 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "serena fires when an installed secondary host lacks serena even though .mcp.json has it, and goes quiet once every installed host configures serena" | red | failure: expected false to be true // Object.is equality |
| 5 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "serena resolve names only the installed hosts still missing serena with per-host targets including Cursor and Antigravity" | red | failure: expected undefined to be defined |
| 5 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "serena on an Antigravity-only install resolves agy mcp add instructions and goes quiet once global mcp_config.json declares serena" | red | failure: expected undefined to be defined |
| 5 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "serena resolve prompts only for .serena/project.yml when every installed host already configures serena" | red | failure: expected undefined to be defined |
| 6 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "codex-mcp-approval fires on a Codex install with unapproved mcp-servers entries and stays quiet without Codex or for unlisted servers" | red | failure: codex-mcp-approval tip is in the catalogue: expected undefined to be defined |
| 6 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "codex-mcp-approval stays quiet once every listed Codex MCP server sets default_tools_approval_mode = "approve"" | red | failure: codex-mcp-approval tip is in the catalogue: expected undefined to be defined |
| 6 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "codex-mcp-approval resolve names the unapproved Codex servers" | red | failure: codex-mcp-approval tip is in the catalogue: expected undefined to be defined |
| 6 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "mcp-scope fires on an unlocked remote URL in Antigravity plugin mcp_config.json, ask names all five repo-local MCP shapes, and resolve names only the offending file" | red | failure: expected 'Lock each server URL in .mcp.json, .c…' to contain '.codex/config.toml' |
| 6 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "launchd tip fires on claude-only and codex-only macOS installs" | red | failure: expected false to be true // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/checks/tips/catalogue.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/tips/catalogue.test.ts

Found 0 warnings and 0 errors.
Finished in 122ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/checks/tips/catalogue.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/tips/catalogue.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1123-align-mcp-tool

 ❯ .bkit/core/engine/checks/tips/catalogue.test.ts (92 tests | 9 failed) 301ms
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
   ❯ SETUP_TIPS — detection (76)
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
     ✓ ignoring context-fetch-missing does not drop a context-fetch-unbounded finding 10ms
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
     ✓ test-lint goes quiet when oxlint is a dependency 1ms
     ✓ test-lint still fires when the ESLint config names no test plugin 1ms
     ✓ cloud fires only once cloud agents are chosen 1ms
     ✓ cloud tip names the Claude GitHub App and BKIT_ANTHROPIC_API_KEY only for cloud.agent claude 53ms
     ✓ cloud tip for codex names --codex and BKIT_OPENAI_API_KEY 13ms
     ✓ ci-workflow follows a renamed bkit.testing.ciWorkflow 1ms
     ✓ ci-workflow asks for the copy at the file bkit.testing.ciWorkflow names 0ms
     ✓ serena needs both the project file and an MCP entry 1ms
     × serena fires when an installed secondary host lacks serena even though .mcp.json has it, and goes quiet once every installed host configures serena 4ms
     × serena resolve names only the installed hosts still missing serena with per-host targets including Cursor and Antigravity 2ms
     × serena on an Antigravity-only install resolves agy mcp add instructions and goes quiet once global mcp_config.json declares serena 1ms
     × serena resolve prompts only for .serena/project.yml when every installed host already configures serena 1ms
     ✓ compaction-window and claude-connectors fire per Claude Code setting 1ms
     ✓ host-specific tips stay quiet without their host 1ms
     ✓ launchd tip fires on antigravity-only install 1ms
     × launchd tip fires on claude-only and codex-only macOS installs 1ms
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
     × codex-mcp-approval fires on a Codex install with unapproved mcp-servers entries and stays quiet without Codex or for unlisted servers 0ms
     × codex-mcp-approval stays quiet once every listed Codex MCP server sets default_tools_approval_mode = "approve" 0ms
     × codex-mcp-approval resolve names the unapproved Codex servers 0ms
     × mcp-scope fires on an unlocked remote URL in Antigravity plugin mcp_config.json, ask names all five repo-local MCP shapes, and resolve names only the offending file 1ms
     ✓ bkit-output-json fires while a copied script reads bkit output without --json 1ms
     ✓ project-docs (9)
       ✓ project-docs tip fires when a project doc is missing 15ms
       ✓ project-docs tip fires when docs/components.md is missing 9ms
       ✓ project-docs tip stays silent when every project doc is populated and indexed 9ms
       ✓ project-docs tip names the two project-docs advisory ids 0ms
       ✓ project-docs tip stays silent for a Not applicable data-schema and a header-only noise 10ms
       ✓ project-docs tip fires when a project doc is an unchanged starter copy 9ms
       ✓ project-docs tip fires when a project doc is empty 6ms
       ✓ project-docs tip stays silent when project-docs-missing is ignored 23ms
       ✓ ignoring project-docs-missing drops the unpopulated advisory and keeps project-docs-index-missing 10ms
     ✓ bkit-upgrade (3)
       ✓ fires when the cached release is newer than the pin, however old the cache 30ms
       ✓ stays quiet on a remembered lookup failure or a missing pin 17ms
       ✓ the lookup opt-out does not hide a release already seen 13ms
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

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 9 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/tips/catalogue.test.ts > SETUP_TIPS — detection > serena fires when an installed secondary host lacks serena even though .mcp.json has it, and goes quiet once every installed host configures serena
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/checks/tips/catalogue.test.ts:427:38
    425|
    426|     write(".codex/agents/x.toml");
    427|     expect(tip("serena").fires(cwd)).toBe(true);
       |                                      ^
    428|     write(".codex/config.toml", '[mcp_servers.serena]\ncommand = "/bin…
    429|     expect(tip("serena").fires(cwd)).toBe(false);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/9]⎯

 FAIL  .bkit/core/engine/checks/tips/catalogue.test.ts > SETUP_TIPS — detection > serena resolve names only the installed hosts still missing serena with per-host targets including Cursor and Antigravity
AssertionError: expected undefined to be defined
 ❯ .bkit/core/engine/checks/tips/catalogue.test.ts:464:31
    462|
    463|     const serenaTip = tip("serena");
    464|     expect(serenaTip.resolve).toBeDefined();
       |                               ^
    465|     const secondary = serenaTip.resolve!(cwd);
    466|     expect(secondary.ask).not.toContain("bkit-serena.mcp.json");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/9]⎯

 FAIL  .bkit/core/engine/checks/tips/catalogue.test.ts > SETUP_TIPS — detection > serena on an Antigravity-only install resolves agy mcp add instructions and goes quiet once global mcp_config.json declares serena
AssertionError: expected undefined to be defined
 ❯ .bkit/core/engine/checks/tips/catalogue.test.ts:503:31
    501|     const serenaTip = tip("serena");
    502|     expect(serenaTip.fires(cwd)).toBe(true);
    503|     expect(serenaTip.resolve).toBeDefined();
       |                               ^
    504|     const resolved = serenaTip.resolve!(cwd);
    505|     expect(resolved.ask).toContain("agy mcp add");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/9]⎯

 FAIL  .bkit/core/engine/checks/tips/catalogue.test.ts > SETUP_TIPS — detection > serena resolve prompts only for .serena/project.yml when every installed host already configures serena
AssertionError: expected undefined to be defined
 ❯ .bkit/core/engine/checks/tips/catalogue.test.ts:525:31
    523|     const serenaTip = tip("serena");
    524|     expect(serenaTip.fires(cwd)).toBe(true);
    525|     expect(serenaTip.resolve).toBeDefined();
       |                               ^
    526|     const resolved = serenaTip.resolve!(cwd);
    527|     expect(resolved.ask).toContain(".serena/project.yml");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/9]⎯

 FAIL  .bkit/core/engine/checks/tips/catalogue.test.ts > SETUP_TIPS — detection > launchd tip fires on claude-only and codex-only macOS installs
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/checks/tips/catalogue.test.ts:584:41
    582|     Object.defineProperty(process, "platform", { ...origPlatform, valu…
    583|     try {
    584|       expect(tip("launchd").fires(cwd)).toBe(true);
       |                                         ^
    585|       write("scripts/launchd/bkit-launchd-env.sh");
    586|       expect(tip("launchd").fires(cwd)).toBe(false);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/9]⎯

 FAIL  .bkit/core/engine/checks/tips/catalogue.test.ts > SETUP_TIPS — detection > codex-mcp-approval fires on a Codex install with unapproved mcp-servers entries and stays quiet without Codex or for unlisted servers
AssertionError: codex-mcp-approval tip is in the catalogue: expected undefined to be defined
 ❯ .bkit/core/engine/checks/tips/catalogue.test.ts:699:71
    697|   it("codex-mcp-approval fires on a Codex install with unapproved mcp-…
    698|     const approvalTip = SETUP_TIPS.find((t) => t.id === "codex-mcp-app…
    699|     expect(approvalTip, "codex-mcp-approval tip is in the catalogue").…
       |                                                                       ^
    700|     const contextFetchIdx = SETUP_TIPS.findIndex((t) => t.id === "cont…
    701|     const optionalIdx = SETUP_TIPS.findIndex((t) => t.id === "issue-fo…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/9]⎯

 FAIL  .bkit/core/engine/checks/tips/catalogue.test.ts > SETUP_TIPS — detection > codex-mcp-approval stays quiet once every listed Codex MCP server sets default_tools_approval_mode = "approve"
AssertionError: codex-mcp-approval tip is in the catalogue: expected undefined to be defined
 ❯ .bkit/core/engine/checks/tips/catalogue.test.ts:728:71
    726|   it('codex-mcp-approval stays quiet once every listed Codex MCP serve…
    727|     const approvalTip = SETUP_TIPS.find((t) => t.id === "codex-mcp-app…
    728|     expect(approvalTip, "codex-mcp-approval tip is in the catalogue").…
       |                                                                       ^
    729|
    730|     write(".codex/agents/x.toml");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/9]⎯

 FAIL  .bkit/core/engine/checks/tips/catalogue.test.ts > SETUP_TIPS — detection > codex-mcp-approval resolve names the unapproved Codex servers
AssertionError: codex-mcp-approval tip is in the catalogue: expected undefined to be defined
 ❯ .bkit/core/engine/checks/tips/catalogue.test.ts:770:71
    768|   it("codex-mcp-approval resolve names the unapproved Codex servers", …
    769|     const approvalTip = SETUP_TIPS.find((t) => t.id === "codex-mcp-app…
    770|     expect(approvalTip, "codex-mcp-approval tip is in the catalogue").…
       |                                                                       ^
    771|     expect(approvalTip!.resolve).toBeDefined();
    772|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/9]⎯

 FAIL  .bkit/core/engine/checks/tips/catalogue.test.ts > SETUP_TIPS — detection > mcp-scope fires on an unlocked remote URL in Antigravity plugin mcp_config.json, ask names all five repo-local MCP shapes, and resolve names only the offending file
AssertionError: expected 'Lock each server URL in .mcp.json, .c…' to contain '.codex/config.toml'

Expected: ".codex/config.toml"
Received: "Lock each server URL in .mcp.json, .cursor/mcp.json and .opencode/opencode.json to this project, following .bkit/providers.md § MCP project scope."

 ❯ .bkit/core/engine/checks/tips/catalogue.test.ts:812:26
    810|     expect(scopeTip.ask).toContain(".cursor/mcp.json");
    811|     expect(scopeTip.ask).toContain(".opencode/opencode.json");
    812|     expect(scopeTip.ask).toContain(".codex/config.toml");
       |                          ^
    813|     expect(scopeTip.ask).toContain(".agents/plugins/<name>/mcp_config.…
    814|     expect(`${scopeTip.ask} ${scopeTip.steps}`).toContain("~/.gemini/c…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/9]⎯


 Test Files  1 failed (1)
      Tests  9 failed | 83 passed (92)
   Start at  08:38:31
   Duration  549ms (tests 61%, import 20%, transform 16%, setup 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-gZpldP/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
