Enforced: true
Red: 25
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1041-host-neutral-install-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/checks/after/auth.test.ts` "hasGithubMcpServer > returns true for a github server only in .opencode/opencode.json" | red | failure: expected false to be true // Object.is equality |
| 1 | `.bkit/core/engine/checks/after/auth.test.ts` "hasGithubMcpServer > returns true for a github server only in .codex/config.toml" | red | failure: expected false to be true // Object.is equality |
| 1 | `.bkit/core/engine/checks/after/auth.test.ts` "hasGithubMcpServer > returns false when the only github entry is disabled" | red | failure: expected true to be false // Object.is equality |
| 1 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "gh-mcp tip stays quiet for an OpenCode-only github server with the token set" | red | failure: expected true to be false // Object.is equality |
| 1 | `.bkit/core/engine/commands/install/check.integration.test.ts` "#1041 — host-neutral MCP and drift checks > opencode-only github install with BKIT_GH_TOKEN unset reports gh-mcp-token-unset-shell" | red | failure: expected '[bkit-check] Running in check (dry-ru…' to contain 'gh-mcp-token-unset-shell' |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "listMcpServerHeaders > reads the header from .cursor/mcp.json" | red | failure: listMcpServerHeaders is not a function |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "listMcpServerHeaders > reads the header from .opencode/opencode.json" | red | failure: listMcpServerHeaders is not a function |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "listMcpServerHeaders > reads an inline Codex http_headers table" | red | failure: listMcpServerHeaders is not a function |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "listMcpServerHeaders > reads a Codex http_headers sub-table" | red | failure: listMcpServerHeaders is not a function |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "listMcpServerHeaders > reads an enabled Antigravity plugin and skips a disabled one" | red | failure: listMcpServerHeaders is not a function |
| 2 | `.bkit/core/engine/checks/tips/detect.test.ts` "listMcpServerHeaders > skips disabled JSON and TOML entries" | red | failure: listMcpServerHeaders is not a function |
| 3 | `.bkit/core/engine/checks/after/github.test.ts` "detectProjectsToolset > is missing when only .cursor/mcp.json omits projects" | red | failure: expected 'unknown' to be 'missing' // Object.is equality |
| 3 | `.bkit/core/engine/checks/after/github.test.ts` "detectProjectsToolset > is present when only .opencode/opencode.json lists projects" | red | failure: expected 'unknown' to be 'present' // Object.is equality |
| 3 | `.bkit/core/engine/checks/after/github.test.ts` "detectProjectsToolset > is missing when .mcp.json lists projects and .cursor/mcp.json does not" | red | failure: expected 'present' to be 'missing' // Object.is equality |
| 3 | `.bkit/core/engine/checks/after/github.test.ts` "detectProjectsToolset > is missing when Codex http_headers omit projects" | red | failure: expected 'unknown' to be 'missing' // Object.is equality |
| 3 | `.bkit/core/engine/checks/after/github.test.ts` "buildGithubProjectAdvisory > names .cursor/mcp.json on a cursor-only install whose header lacks projects" | red | failure: expected null not to be null |
| 3 | `.bkit/core/engine/checks/after/github.test.ts` "buildGithubProjectAdvisory > action names every host's MCP config" | red | failure: expected 'Board status sync is optional (workfl…' to contain '.cursor/mcp.json' |
| 3 | `.bkit/core/engine/checks/after/github.test.ts` "buildTrackerSetupAdvisory > tracker-setup-github action names every host's MCP config" | red | failure: expected 'GitHub tracker: the GitHub MCP server…' to contain '.opencode/opencode.json' |
| 3 | `.bkit/core/engine/commands/install/check.integration.test.ts` "#1041 — host-neutral MCP and drift checks > cursor-only board install without the projects toolset names .cursor/mcp.json" | red | failure: expected '[bkit-check] Running in check (dry-ru…' to contain 'github-project-board-sync-unconfigured' |
| 4 | `.bkit/core/engine/checks/before/files.test.ts` "runPreflight reports tier2-json-drift for .codex/hooks.json" | red | failure: expected [] to deeply equal ArrayContaining{…} |
| 4 | `.bkit/core/engine/checks/before/files.test.ts` "runPreflight reports tier2-json-drift for the Antigravity plugin hooks.json" | red | failure: expected [] to deeply equal ArrayContaining{…} |
| 4 | `.bkit/core/engine/checks/before/files.test.ts` "runPreflight reports tier2-json-drift for the Antigravity plugin.json" | red | failure: expected [] to deeply equal ArrayContaining{…} |
| 4 | `.bkit/core/engine/checks/before/files.test.ts` "runPreflight reports tier2-text-drift for GEMINI.md" | red | failure: expected [] to deeply equal ArrayContaining{…} |
| 4 | `.bkit/core/engine/commands/install/check.integration.test.ts` "#1041 — host-neutral MCP and drift checks > codex hooks.json drift names the file and missing keys" | red | failure: expected '[bkit-check] Running in check (dry-ru…' to contain '.codex/hooks.json is missing bkit-own…' |
| 4 | `.bkit/core/engine/commands/install/check.integration.test.ts` "#1041 — host-neutral MCP and drift checks > antigravity hooks.json and GEMINI.md drift are both explained" | red | failure: expected '[bkit-check] Running in check (dry-ru…' to contain '.agents/plugins/bkit/hooks.json is mi…' |

## Gaps

None.

## Lint output — `.bkit/core/engine/checks/after/auth.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1041-host-neutral-install
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/after/auth.test.ts

```

## Runner output — `.bkit/core/engine/checks/after/auth.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1041-host-neutral-install
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/after/auth.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1041-host-neutral-install

 ❯ .bkit/core/engine/checks/after/auth.test.ts (47 tests | 3 failed) 104ms
   ✓ detectShellGhMcpToken (4)
     ✓ returns 'present' when BKIT_GH_TOKEN is set and non-empty 4ms
     ✓ returns 'missing' when BKIT_GH_TOKEN is not set 1ms
     ✓ returns 'empty' when BKIT_GH_TOKEN is set to empty string 1ms
     ✓ 'empty' and 'missing' are distinct values (not equal) 1ms
   ❯ hasGithubMcpServer (9)
     ✓ true when root .mcp.json declares a github server 1ms
     ✓ true when only .cursor/mcp.json declares a github server 1ms
     ✓ false when no mcp config exists 1ms
     ✓ false when mcp config has only the linear server 2ms
     ✓ false when mcp config has only the jira server 1ms
     ✓ false (does not throw) on malformed JSON 1ms
     × returns true for a github server only in .opencode/opencode.json 8ms
     × returns true for a github server only in .codex/config.toml 3ms
     × returns false when the only github entry is disabled 2ms
   ✓ detectGhSecret (3)
     ✓ returns 'present' when gh CLI reports the named secret exists 2ms
     ✓ returns 'missing' when gh CLI reports no such secret 1ms
     ✓ returns 'unknown' when gh CLI fails (absent / unauthenticated) 1ms
   ✓ detectCiRouterSecrets (12)
     ✓ returns empty when bkit-cloud.yml is absent 1ms
     ✓ linear tracker, no claude credential: ONE finding naming the key and the federation variables (no tracker token) 3ms
     ✓ github tracker, no claude credential: ONE finding naming the key and the federation variables (no tracker token) 2ms
     ✓ jira tracker, no claude credential: ONE finding naming the key and the federation variables (no tracker token) 3ms
     ✓ returns empty when the ANTHROPIC_API_KEY secret is present 3ms
     ✓ no finding when federation variables are set and the adopted copy passes them 3ms
     ✓ one federation variable only: missing-credential finding 3ms
     ✓ federation variables set but the adopted copy predates the federation inputs: stale-copy finding 2ms
     ✓ key secret AND federation variables: the key shadows federation — finding says to delete the secret 2ms
     ✓ silent when gh cannot list secrets 2ms
     ✓ key secret present, variables unlistable: no finding (the key works) 2ms
     ✓ key secret missing, variables unlistable: missing-credential finding says the variables went unchecked 3ms
   ✓ detectCiRouterSecrets per variant (7)
     ✓ %s tracker without its BKIT_ secret gives cloud-router-tracker-secret-missing naming it 4ms
     ✓ cloud.agent codex without BKIT_OPENAI_API_KEY gives codex-api-key-secret-missing 3ms
     ✓ anthropic findings fire only for cloud.agent claude, under BKIT_ANTHROPIC_API_KEY 3ms
     ✓ legacy ANTHROPIC_API_KEY without BKIT_ANTHROPIC_API_KEY gives cloud-router-secret-renamed 2ms
     ✓ legacy OPENCODE_PROVIDER_KEY without the provider key gives cloud-router-secret-renamed naming that key 2ms
     ✓ adopted copy still reading legacy secret names gets legacy-name findings and no cloud-router-secret-renamed 3ms
     ✓ dashboards router section names the recorded variant's BKIT_ secret 3ms
   ✓ buildCloudDashboardsAdvisory (12)
     ✓ returns null when none of router / .claude / .cursor / .codex exist 1ms
     ✓ bkit-cloud.yml alone: only the GitHub Actions credential, no host dashboard 2ms
     ✓ .claude/ alone: names that host's dashboard and its generated paste doc 1ms
     ✓ .cursor/ alone: names that host's dashboard and its generated paste doc 1ms
     ✓ .codex/ alone: names that host's dashboard and its generated paste doc 1ms
     ✓ names every installed host's dashboard when several are present 1ms
     ✓ never mentions the retired BKIT_GH_TOKEN_INSTALL install token 1ms
     ✓ github tracker: the checklist is identical and names no tracker token 4ms
     ✓ linear tracker: the checklist is identical and names no tracker token 3ms
     ✓ jira tracker: the checklist is identical and names no tracker token 3ms
     ✓ none tracker: the checklist is identical and names no tracker token 3ms
     ✓ lists cloud context-fetch creds (VERCEL_TOKEN etc.) for /bkit-debug in the cloud 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/after/auth.test.ts > hasGithubMcpServer > returns true for a github server only in .opencode/opencode.json
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/checks/after/auth.test.ts:132:40
    130|       JSON.stringify({ mcp: { github: { type: "remote", url: "https://…
    131|     );
    132|     expect(hasGithubMcpServer(tmpDir)).toBe(true);
       |                                        ^
    133|   });
    134|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/checks/after/auth.test.ts > hasGithubMcpServer > returns true for a github server only in .codex/config.toml
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/checks/after/auth.test.ts:141:40
    139|       '[mcp_servers.github]\nurl = "https://example.test/mcp"\n',
    140|     );
    141|     expect(hasGithubMcpServer(tmpDir)).toBe(true);
       |                                        ^
    142|   });
    143|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/checks/after/auth.test.ts > hasGithubMcpServer > returns false when the only github entry is disabled
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/checks/after/auth.test.ts:149:40
    147|       JSON.stringify({ mcpServers: { github: { type: "http", disabled:…
    148|     );
    149|     expect(hasGithubMcpServer(tmpDir)).toBe(false);
       |                                        ^
    150|   });
    151| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 44 passed (47)
   Start at  09:30:37
   Duration  549ms (tests 41%, setup 25%, transform 19%, import 12%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-lCfI65/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/checks/tips/catalogue.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1041-host-neutral-install
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/tips/catalogue.test.ts

```

## Runner output — `.bkit/core/engine/checks/tips/catalogue.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1041-host-neutral-install
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/tips/catalogue.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1041-host-neutral-install

 ❯ .bkit/core/engine/checks/tips/catalogue.test.ts (99 tests | 1 failed) 1407ms
   ✓ SETUP_TIPS — catalogue (16)
     ✓ every tip carries every text field 8ms
     ✓ ALL_WORKFLOWS names every phase workflow; EVERY_CONTEXT every tips context 1ms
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
     ✓ every template path an ask names exists 4ms
     ✓ ids are unique and never collide with an advisory id 10ms
     ✓ every reused advisory id is one a detector emits 8ms
     ✓ every docs pointer in steps resolves to a heading 34ms
   ❯ SETUP_TIPS — detection (83)
     ✓ tracker fires exactly when tracker-setup-none does 5ms
     ✓ tracker stays quiet once github is chosen 3ms
     ✓ tracker stays quiet once linear is chosen 4ms
     ✓ tracker stays quiet once jira is chosen 2ms
     ✓ gh-mcp fires only for the GitHub tracker 3ms
     × gh-mcp tip stays quiet for an OpenCode-only github server with the token set 12ms
     ✓ gh-mcp stays quiet about the token inside the pre-push hook's inner run 5ms
     ✓ bkit-env fires until every token the github tracker needs is set 4ms
     ✓ bkit-env fires until every token the linear tracker needs is set 4ms
     ✓ bkit-env fires until every token the jira tracker needs is set 4ms
     ✓ issue-forms fires only for the GitHub tracker with no issue template folder 4ms
     ✓ direnv stays quiet until .bkit/.env exists 3ms
     ✓ context-fetch fires exactly when context-fetch-missing does 5ms
     ✓ ignoring context-fetch-missing does not drop a context-fetch-unbounded finding 50ms
     ✓ bkit-env ask names no worktree remedy, since fires reads the main checkout 1ms
     ✓ dependabot-renovate fires exactly when dep-updater-absent does 4ms
     ✓ trivy fires once workflows exist and none runs the scan 3ms
     ✓ test-lint stays quiet until the repo lists a JS test runner 4ms
     ✓ test-lint fires for vitest in devDependencies with no test linter 2ms
     ✓ test-lint fires for jest in dependencies with no test linter 2ms
     ✓ test-lint goes quiet once .oxlintrc.json lints tests 3ms
     ✓ test-lint goes quiet once oxlint.config.ts lints tests 3ms
     ✓ test-lint goes quiet once eslint.config.js lints tests 3ms
     ✓ test-lint goes quiet once .eslintrc.json lints tests 4ms
     ✓ test-lint goes quiet when oxlint is a dependency 2ms
     ✓ test-lint still fires when the ESLint config names no test plugin 4ms
     ✓ cloud fires only once cloud agents are chosen 6ms
     ✓ cloud tip names the Claude GitHub App and BKIT_ANTHROPIC_API_KEY only for cloud.agent claude 279ms
     ✓ cloud tip for codex names --codex and BKIT_OPENAI_API_KEY 57ms
     ✓ ci-workflow follows a renamed bkit.testing.ciWorkflow 3ms
     ✓ ci-workflow asks for the copy at the file bkit.testing.ciWorkflow names 1ms
     ✓ serena needs both the project file and an MCP entry 2ms
     ✓ serena fires when an installed secondary host lacks serena even though .mcp.json has it, and goes quiet once every installed host configures serena 10ms
     ✓ serena resolve names only the installed hosts still missing serena with per-host targets including Cursor and Antigravity 8ms
     ✓ serena on an Antigravity-only install resolves agy mcp add instructions and goes quiet once global mcp_config.json declares serena 4ms
     ✓ serena resolve prompts only for .serena/project.yml when every installed host already configures serena 3ms
     ✓ compaction-window and claude-connectors fire per Claude Code setting 3ms
     ✓ compaction-window resolve uses configured bkit.autoCompactWindow in ask, steps and caution 3ms
     ✓ compaction-window fires on Antigravity install unless AGY_CLI_AUTO_COMPACT_OVERRIDE is set 4ms
     ✓ compaction-window fires on Claude or Codex value mismatch and names both values 6ms
     ✓ compaction-window stays silenceable via bkit.advisories.ignore 109ms
     ✓ host-specific tips stay quiet without their host 2ms
     ✓ launchd tip fires on antigravity-only install 3ms
     ✓ launchd tip fires on claude-only and codex-only macOS installs 4ms
     ✓ tmp-prune fires only once a pre-push hook exists without the prune script 3ms
     ✓ dependency-audit fires only once a pre-push hook exists without the gate script 4ms
     ✓ dependency-audit stays quiet for a copy under the unprefixed name 2ms
     ✓ min-push fires when a hook lacks update pairs or checked gate execution 3ms
     ✓ pre-push-pr-conflict fires only for a hook without merge-tree 2ms
     ✓ pre-push-pr-conflict fires for a hook with merge-tree but no PUSH_BRANCH_SHA 2ms
     ✓ pre-push-direnv fires only for a hook without direnv exec in a repo with .envrc 6ms
     ✓ disk-prune fires until both repo and machine step files exist (or repo alone in CI) 4ms
     ✓ mcp-scope fires on an unlocked URL 2ms
     ✓ codex-mcp-approval fires on a Codex install with unapproved mcp-servers entries and stays quiet without Codex or for unlisted servers 5ms
     ✓ codex-mcp-approval stays quiet once every listed Codex MCP server sets default_tools_approval_mode = "approve" 5ms
     ✓ codex-mcp-approval resolve names the unapproved Codex servers 3ms
     ✓ mcp-scope fires on an unlocked remote URL in Antigravity plugin mcp_config.json, ask names all five repo-local MCP shapes, and resolve names only the offending file 6ms
     ✓ mcp-scope resolve sanitizes crafted Antigravity plugin directory names containing newlines, quotes and ANSI escapes 6ms
     ✓ codex-mcp-approval resolve sanitizes quoted Codex server names containing backticks, quotes and ANSI escapes 4ms
     ✓ bkit-output-json fires while a copied script reads bkit output without --json 4ms
     ✓ project-docs (10)
       ✓ project-docs tip fires when a project doc is missing 43ms
       ✓ project-docs tip fires when docs/areas.md is missing 30ms
       ✓ project-docs tip stays silent when every project doc is populated and indexed 30ms
       ✓ project-docs tip names the two project-docs advisory ids 1ms
       ✓ project-docs tip stays silent for a Not applicable data-schema and a header-only noise 39ms
       ✓ project-docs tip fires when a project doc is an unchanged starter copy 31ms
       ✓ project-docs tip fires when a project doc is empty 18ms
       ✓ project-docs tip stays silent when project-docs-missing is ignored 75ms
       ✓ ignoring project-docs-missing drops the unpopulated advisory and keeps project-docs-index-missing 34ms
       ✓ project documentation tip follows canonical area map state 64ms
     ✓ bkit-upgrade (3)
       ✓ fires when the cached release is newer than the pin, however old the cache 93ms
       ✓ stays quiet on a remembered lookup failure or a missing pin 80ms
       ✓ the lookup opt-out does not hide a release already seen 59ms
     ✓ project-goals (7)
       ✓ project-goals fires when the rules file has no Project Goals heading 2ms
       ✓ project-goals fires when the section holds only commented examples 3ms
       ✓ project-goals stays quiet when the section holds one bullet, and when there is no rules file 2ms
       ✓ project-goals stays quiet when a second Project Goals section holds a goal 3ms
       ✓ project-goals ask says to fill the section when the heading already exists 2ms
       ✓ project-goals stays quiet when the goals are a numbered list 3ms
       ✓ project-goals stays quiet when the goals use * bullets 2ms
     ✓ share-friction (3)
       ✓ fires on an OPEN entry that is not consumer scope 5ms
       ✓ stops once the newest row of each entry is TRIAGED, and a new entry brings it back 2ms
       ✓ stays quiet in bkit's own repo 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/tips/catalogue.test.ts > SETUP_TIPS — detection > gh-mcp tip stays quiet for an OpenCode-only github server with the token set
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/checks/tips/catalogue.test.ts:227:38
    225|     vi.stubEnv("CI", "");
    226|     vi.stubEnv("BKIT_GH_TOKEN", "tok");
    227|     expect(tip("gh-mcp").fires(cwd)).toBe(false);
       |                                      ^
    228|     expect(tip("gh-mcp").steps).toContain(".opencode/opencode.json");
    229|     expect(tip("gh-mcp").steps).toContain(".codex/config.toml");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 98 passed (99)
   Start at  09:30:40
   Duration  2.51s (tests 62%, import 18%, transform 18%, setup 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-yQwlke/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/install/check.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1041-host-neutral-install
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/install/check.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/install/check.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1041-host-neutral-install
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/install/check.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1041-host-neutral-install

stdout | .bkit/core/engine/commands/install/check.integration.test.ts > dry-run-parity > check ≡ install writeset parity — claude (cross-module parity, v4-3) > check --claude writeset ≡ install --claude writeset
[bkit-check] [dry-run] Running core payload pass
[bkit-check] [dry-run] core: .agents/context.md
[bkit-check] [dry-run] core: .agents/docs.md
[bkit-check] [dry-run] core: .agents/rules.md
[bkit-check] [dry-run] core: .agents/skills.md
[bkit-check] [dry-run] core: AGENTS.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-accessibility.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-adoption.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-agents.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-aio-seo.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-analytics.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-annotations.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-app-performance.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-app-store.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-architecture.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-ci-performance.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-config.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-cost.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-coverage.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-database.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-dead-code.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-deferrals.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-dependencies.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-gates.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-issues.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-llm.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-logs.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-models.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-privacy.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-prompts.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-red-team.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-reliability.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-repo.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-security.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-slop.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-testing.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-usability.md
[bkit-check] [dry-run] core: docs/templates/bkit-plan.md
[bkit-check] [dry-run] core: .gitignore
[bkit-check] [dry-run] core: .gitattributes
[bkit-check] [dry-run] core: .bkit/.env.example
[bkit-check] [dry-run] Running bkit docs pass
[bkit-check] [dry-run] core: .bkit/authoring.md
[bkit-check] [dry-run] core: .bkit/cloud.md
[bkit-check] [dry-run] core: .bkit/cli.md
[bkit-check] [dry-run] core: .bkit/comparison.md
[bkit-check] [dry-run] core: .bkit/install.md
[bkit-check] [dry-run] core: .bkit/jsonl.md
[bkit-check] [dry-run] core: .bkit/LICENSE.md
[bkit-check] [dry-run] core: .bkit/pipeline.md
[bkit-check] [dry-run] core: .bkit/providers.md
[bkit-check] [dry-run] core: .bkit/prompts.md
[bkit-check] [dry-run] core: .bkit/router.md
[bkit-check] [dry-run] core: .bkit/templates.md
[bkit-check] [dry-run] core: .bkit/trackers.md
[bkit-check] [dry-run] core: .bkit/workflows.md
[bkit-check] [dry-run] core: .bkit/README.md
[bkit-check] [dry-run] Running template copies pass
[bkit-check] [dry-run] template added: .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh
[bkit-check] [dry-run] template added: .bkit/templates/.cursor/Dockerfile
[bkit-check] [dry-run] template added: .bkit/templates/.cursor/environment.json
[bkit-check] [dry-run] template added: .bkit/templates/.cursor/settings.json
[bkit-check] [dry-run] template added: .bkit/templates/.envrc
[bkit-check] [dry-run] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/dependabot.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/renovate.json5
[bkit-check] [dry-run] template added: .bkit/templates/.github/workflows/bkit-ci.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/workflows/bkit-cloud.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/workflows/bkit-health.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/workflows/bkit-renovate.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/workflows/bkit-trivy.yml
[bkit-check] [dry-run] template added: .bkit/templates/.graphifyignore
[bkit-check] [dry-run] template added: .bkit/templates/.husky/post-merge
[bkit-check] [dry-run] template added: .bkit/templates/.husky/pre-commit
[bkit-check] [dry-run] template added: .bkit/templates/.husky/pre-push
[bkit-check] [dry-run] template added: .bkit/templates/.oxlintrc.json
[bkit-check] [dry-run] template added: .bkit/templates/.serena/project.yml
[bkit-check] [dry-run] template added: .bkit/templates/.vale/styles/Bkit/Filler.yml
[bkit-check] [dry-run] template added: .bkit/templates/.vale/styles/Bkit/Hedging.yml
[bkit-check] [dry-run] template added: .bkit/templates/.vale/styles/Bkit/LLMSlop.yml
[bkit-check] [dry-run] template added: .bkit/templates/.vale/styles/Bkit/Verbose.yml
[bkit-check] [dry-run] template added: .bkit/templates/.vale.ini
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-cloudrun.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-expo.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-github.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-inngest.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-maestro.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-playwright.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-resend.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-sentry.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-serena.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-stripe.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-supabase.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-tavily.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-vercel.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/architecture.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/areas.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/capabilities.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/data-schema.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/deployments.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/design.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/noise.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/observability.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/security.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/setup.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/technology.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/testing.md
[bkit-check] [dry-run] template added: .bkit/templates/lintstagedrc.example.json
[bkit-check] [dry-run] template added: .bkit/templates/prettierignore.example
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-accepted-advisories.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-accepted-divergences.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-capstone.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-gate-changed.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-machine-lock.sh
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-test-awake.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-test-awake.test.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-unit-budget.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.machine.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-drift-rules.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-drift.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-eager-rules.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-eager.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-embed.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-external-rules.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-imports.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-pre-push.sh
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-repair.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-surface.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graphify-graphml.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graphify-rollup.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graphify.sh
[bkit-check] [dry-run] template added: .bkit/templates/scripts/launchd/bkit-launchd-env.sh
[bkit-check] [dry-run] template added: .bkit/templates/scripts/launchd/bkit-launchd.env.example
[bkit-check] [dry-run] template added: .bkit/templates/scripts/launchd/bkit-launchd.plist
[bkit-check] [dry-run] template added: .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/secrets/bkit-secrets.config.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/secrets/bkit-secrets.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/serena/bkit-serena-mcp.sh
[bkit-check] [dry-run] template added: .bkit/templates/scripts/serena/bkit-serena.antigravity.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/serena/bkit-serena.codex.toml
[bkit-check] [dry-run] template added: .bkit/templates/scripts/serena/bkit-serena.mcp.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/serena/bkit-serena.opencode.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs
[bkit-check] [dry-run] template added: .bkit/templates/slop-scan.config.json
[bkit-check] [dry-run] template added: .bkit/templates/tracker/bkit-tracker-guide.md
[bkit-check] [dry-run] payload link: .bkit/core
[bkit-check] [dry-run] payload link: .bkit/shared
[bkit-check] [dry-run] core: .bkit/allowlist.json
[bkit-check] [dry-run] write: .claude/commands/bkit-auto.md
[bkit-check] [dry-run] write: .claude/commands/bkit-build.md
[bkit-check] [dry-run] write: .claude/commands/bkit-debug.md
[bkit-check] [dry-run] write: .claude/commands/bkit-design.md
[bkit-check] [dry-run] write: .claude/commands/bkit-plan.md
[bkit-check] [dry-run] write: .claude/commands/bkit-ship.md
[bkit-check] [dry-run] write: .claude/agents/bkit-audit-generate.md
[bkit-check] [dry-run] write: .claude/agents/bkit-build-challenge-1.md
[bkit-check] [dry-run] write: .claude/agents/bkit-build-challenge-2.md
[bkit-check] [dry-run] write: .claude/agents/bkit-build-install-skills.md
[bkit-check] [dry-run] write: .claude/agents/bkit-build-plan-convert.md
[bkit-check] [dry-run] write: .claude/agents/bkit-build-plan-current.md
[bkit-check] [dry-run] write: .claude/agents/bkit-build-plan-gaps-remediate.md
[bkit-check] [dry-run] write: .claude/agents/bkit-build-plan-tasks.md
[bkit-check] [dry-run] write: .claude/agents/bkit-build-plan-tests.md
[bkit-check] [dry-run] write: .claude/agents/bkit-build-plan-verify.md
[bkit-check] [dry-run] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-check] [dry-run] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-check] [dry-run] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-check] [dry-run] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-check] [dry-run] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-check] [dry-run] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-check] [dry-run] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
[bkit-check] [dry-run] write: .claude/agents/bkit-design-brainstorm-ideate-3.md
[bkit-check] [dry-run] write: .claude/agents/bkit-design-generate.md
[bkit-check] [dry-run] write: .claude/agents/bkit-design-organise.md
[bkit-check] [dry-run] write: .claude/agents/bkit-design-review-1.md
[bkit-check] [dry-run] write: .claude/agents/bkit-design-review-2.md
[bkit-check] [dry-run] write: .claude/agents/bkit-design-spike.md
[bkit-check] [dry-run] write: .claude/agents/bkit-design-update.md
[bkit-check] [dry-run] write: .claude/agents/bkit-plan-generate.md
[bkit-check] [dry-run] write: .claude/agents/bkit-plan-review-1.md
[bkit-check] [dry-run] write: .claude/agents/bkit-plan-review-2.md
[bkit-check] [dry-run] write: .claude/agents/bkit-plan-scope-check.md
[bkit-check] [dry-run] write: .claude/agents/bkit-plan-update.md
[bkit-check] [dry-run] write: .claude/agents/bkit-ship-conflict-resolve.md
[bkit-check] [dry-run] write: .claude/agents/bkit-ship-deferred-sweep.md
[bkit-check] [dry-run] write: .claude/agents/bkit-ship-update-docs.md
[bkit-check] [dry-run] write: .claude/agents/bkit-utility-compress-markdown.md
[bkit-check] [dry-run] write: .claude/agents/bkit-utility-update-decisions.md
[bkit-check] [dry-run] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-check] [dry-run] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-check] [dry-run] write: .claude/agents/bkit-utility-update-failures.md
[bkit-check] [dry-run] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-check] [dry-run] write: .claude/agents/bkit-utility-update-roadmap.md
[bkit-check] [dry-run] write: .claude/agents/bkit-utility-update-tracker.md
[bkit-check] [dry-run] claude: CLAUDE.md
[bkit-check] [dry-run] claude: .claude/settings.json
[bkit-check] [dry-run] claude: .claude/hooks/bkit-preflight.sh
[bkit-check] [dry-run] claude: .claude/hooks/bkit-gateguard.cjs
[bkit-check] [dry-run] claude: .claude/hooks/bkit-readguard.cjs
[bkit-check] [dry-run] claude: .claude/hooks/bkit-guardrails.cjs
[bkit-check] [dry-run] claude: .mcp.json
[bkit-check] [dry-run] write version pin: .bkit/version (6.3.0)
[bkit-install] Running core payload pass
[bkit-install] core: .agents/context.md
[bkit-install] core: .agents/docs.md
[bkit-install] core: .agents/rules.md
[bkit-install] core: .agents/skills.md
[bkit-install] core: AGENTS.md
[bkit-install] core: docs/templates/bkit-audit-accessibility.md
[bkit-install] core: docs/templates/bkit-audit-adoption.md
[bkit-install] core: docs/templates/bkit-audit-agents.md
[bkit-install] core: docs/templates/bkit-audit-aio-seo.md
[bkit-install] core: docs/templates/bkit-audit-analytics.md
[bkit-install] core: docs/templates/bkit-audit-annotations.md
[bkit-install] core: docs/templates/bkit-audit-app-performance.md
[bkit-install] core: docs/templates/bkit-audit-app-store.md
[bkit-install] core: docs/templates/bkit-audit-architecture.md
[bkit-install] core: docs/templates/bkit-audit-ci-performance.md
[bkit-install] core: docs/templates/bkit-audit-config.md
[bkit-install] core: docs/templates/bkit-audit-cost.md
[bkit-install] core: docs/templates/bkit-audit-coverage.md
[bkit-install] core: docs/templates/bkit-audit-database.md
[bkit-install] core: docs/templates/bkit-audit-dead-code.md
[bkit-install] core: docs/templates/bkit-audit-deferrals.md
[bkit-install] core: docs/templates/bkit-audit-dependencies.md
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
[bkit-install] core: docs/templates/bkit-audit-issues.md
[bkit-install] core: docs/templates/bkit-audit-llm.md
[bkit-install] core: docs/templates/bkit-audit-logs.md
[bkit-install] core: docs/templates/bkit-audit-models.md
[bkit-install] core: docs/templates/bkit-audit-privacy.md
[bkit-install] core: docs/templates/bkit-audit-prompts.md
[bkit-install] core: docs/templates/bkit-audit-red-team.md
[bkit-install] core: docs/templates/bkit-audit-reliability.md
[bkit-install] core: docs/templates/bkit-audit-repo.md
[bkit-install] core: docs/templates/bkit-audit-security.md
[bkit-install] core: docs/templates/bkit-audit-slop.md
[bkit-install] core: docs/templates/bkit-audit-testing.md
[bkit-install] core: docs/templates/bkit-audit-usability.md
[bkit-install] core: docs/templates/bkit-plan.md
[bkit-install] core: .gitignore
[bkit-install] core: .gitattributes
[bkit-install] core: .bkit/.env.example
[bkit-install] Running bkit docs pass
[bkit-install] core: .bkit/authoring.md
[bkit-install] core: .bkit/cloud.md
[bkit-install] core: .bkit/cli.md
[bkit-install] core: .bkit/comparison.md
[bkit-install] core: .bkit/install.md
[bkit-install] core: .bkit/jsonl.md
[bkit-install] core: .bkit/LICENSE.md
[bkit-install] core: .bkit/pipeline.md
[bkit-install] core: .bkit/providers.md
[bkit-install] core: .bkit/prompts.md
[bkit-install] core: .bkit/router.md
[bkit-install] core: .bkit/templates.md
[bkit-install] core: .bkit/trackers.md
[bkit-install] core: .bkit/workflows.md
[bkit-install] core: .bkit/README.md
[bkit-install] Running template copies pass
[bkit-install] template added: .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh
[bkit-install] template added: .bkit/templates/.cursor/Dockerfile
[bkit-install] template added: .bkit/templates/.cursor/environment.json
[bkit-install] template added: .bkit/templates/.cursor/settings.json
[bkit-install] template added: .bkit/templates/.envrc
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml
[bkit-install] template added: .bkit/templates/.github/dependabot.yml
[bkit-install] template added: .bkit/templates/.github/renovate.json5
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-ci.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-cloud.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-health.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-renovate.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-trivy.yml
[bkit-install] template added: .bkit/templates/.graphifyignore
[bkit-install] template added: .bkit/templates/.husky/post-merge
[bkit-install] template added: .bkit/templates/.husky/pre-commit
[bkit-install] template added: .bkit/templates/.husky/pre-push
[bkit-install] template added: .bkit/templates/.oxlintrc.json
[bkit-install] template added: .bkit/templates/.serena/project.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Filler.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Hedging.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/LLMSlop.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Verbose.yml
[bkit-install] template added: .bkit/templates/.vale.ini
[bkit-install] template added: .bkit/templates/context/bkit-cloudrun.md
[bkit-install] template added: .bkit/templates/context/bkit-expo.md
[bkit-install] template added: .bkit/templates/context/bkit-github.md
[bkit-install] template added: .bkit/templates/context/bkit-inngest.md
[bkit-install] template added: .bkit/templates/context/bkit-maestro.md
[bkit-install] template added: .bkit/templates/context/bkit-playwright.md
[bkit-install] template added: .bkit/templates/context/bkit-resend.md
[bkit-install] template added: .bkit/templates/context/bkit-sentry.md
[bkit-install] template added: .bkit/templates/context/bkit-serena.md
[bkit-install] template added: .bkit/templates/context/bkit-stripe.md
[bkit-install] template added: .bkit/templates/context/bkit-supabase.md
[bkit-install] template added: .bkit/templates/context/bkit-tavily.md
[bkit-install] template added: .bkit/templates/context/bkit-vercel.md
[bkit-install] template added: .bkit/templates/docs/architecture.md
[bkit-install] template added: .bkit/templates/docs/areas.md
[bkit-install] template added: .bkit/templates/docs/capabilities.md
[bkit-install] template added: .bkit/templates/docs/data-schema.md
[bkit-install] template added: .bkit/templates/docs/deployments.md
[bkit-install] template added: .bkit/templates/docs/design.md
[bkit-install] template added: .bkit/templates/docs/noise.md
[bkit-install] template added: .bkit/templates/docs/observability.md
[bkit-install] template added: .bkit/templates/docs/security.md
[bkit-install] template added: .bkit/templates/docs/setup.md
[bkit-install] template added: .bkit/templates/docs/technology.md
[bkit-install] template added: .bkit/templates/docs/testing.md
[bkit-install] template added: .bkit/templates/lintstagedrc.example.json
[bkit-install] template added: .bkit/templates/prettierignore.example
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-accepted-advisories.json
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-accepted-divergences.json
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-capstone.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-gate-changed.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-machine-lock.sh
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-test-awake.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-test-awake.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-unit-budget.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.machine.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-drift-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-drift.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-eager-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-eager.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-embed.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-external-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-imports.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-pre-push.sh
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-repair.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-surface.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify-graphml.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify-rollup.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify.sh
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd-env.sh
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd.env.example
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd.plist
[bkit-install] template added: .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs
[bkit-install] template added: .bkit/templates/scripts/secrets/bkit-secrets.config.mjs
[bkit-install] template added: .bkit/templates/scripts/secrets/bkit-secrets.mjs
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena-mcp.sh
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.antigravity.json
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.codex.toml
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.mcp.json
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.opencode.json
[bkit-install] template added: .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs
[bkit-install] template added: .bkit/templates/slop-scan.config.json
[bkit-install] template added: .bkit/templates/tracker/bkit-tracker-guide.md
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] payload link: .bkit/core
[bkit-install] payload link: .bkit/shared
[bkit-install] core: .bkit/allowlist.json
[bkit-install] write: .claude/commands/bkit-auto.md
[bkit-install] write: .claude/commands/bkit-build.md
[bkit-install] write: .claude/commands/bkit-debug.md
[bkit-install] write: .claude/commands/bkit-design.md
[bkit-install] write: .claude/commands/bkit-plan.md
[bkit-install] write: .claude/commands/bkit-ship.md
[bkit-install] write: .claude/agents/bkit-audit-generate.md
[bkit-install] write: .claude/agents/bkit-build-challenge-1.md
[bkit-install] write: .claude/agents/bkit-build-challenge-2.md
[bkit-install] write: .claude/agents/bkit-build-install-skills.md
[bkit-install] write: .claude/agents/bkit-build-plan-convert.md
[bkit-install] write: .claude/agents/bkit-build-plan-current.md
[bkit-install] write: .claude/agents/bkit-build-plan-gaps-remediate.md
[bkit-install] write: .claude/agents/bkit-build-plan-tasks.md
[bkit-install] write: .claude/agents/bkit-build-plan-tests.md
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-3.md
[bkit-install] write: .claude/agents/bkit-design-generate.md
[bkit-install] write: .claude/agents/bkit-design-organise.md
[bkit-install] write: .claude/agents/bkit-design-review-1.md
[bkit-install] write: .claude/agents/bkit-design-review-2.md
[bkit-install] write: .claude/agents/bkit-design-spike.md
[bkit-install] write: .claude/agents/bkit-design-update.md
[bkit-install] write: .claude/agents/bkit-plan-generate.md
[bkit-install] write: .claude/agents/bkit-plan-review-1.md
[bkit-install] write: .claude/agents/bkit-plan-review-2.md
[bkit-install] write: .claude/agents/bkit-plan-scope-check.md
[bkit-install] write: .claude/agents/bkit-plan-update.md
[bkit-install] write: .claude/agents/bkit-ship-conflict-resolve.md
[bkit-install] write: .claude/agents/bkit-ship-deferred-sweep.md
[bkit-install] write: .claude/agents/bkit-ship-update-docs.md
[bkit-install] write: .claude/agents/bkit-utility-compress-markdown.md
[bkit-install] write: .claude/agents/bkit-utility-update-decisions.md
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
[bkit-install] write: .claude/agents/bkit-utility-update-tracker.md
[bkit-install] claude: CLAUDE.md
[bkit-install] claude: .claude/settings.json
[bkit-install] claude: .claude/hooks/bkit-preflight.sh
[bkit-install] claude: .claude/hooks/bkit-gateguard.cjs
[bkit-install] claude: .claude/hooks/bkit-readguard.cjs
[bkit-install] claude: .claude/hooks/bkit-guardrails.cjs
[bkit-install] claude: .mcp.json
[bkit-install] claude: .claude/bkit-cloud.md (generated — gitignored, holds resolved secrets)
[bkit-install] write version pin: .bkit/version (6.3.0)

stdout | .bkit/core/engine/commands/install/check.integration.test.ts > dry-run-parity > check ≡ install writeset parity — core (cross-module parity, v4-3) > check --core writeset ≡ install --core writeset
[bkit-check] [dry-run] Running core payload pass
[bkit-check] [dry-run] core: .agents/context.md
[bkit-check] [dry-run] core: .agents/docs.md
[bkit-check] [dry-run] core: .agents/rules.md
[bkit-check] [dry-run] core: .agents/skills.md
[bkit-check] [dry-run] core: AGENTS.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-accessibility.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-adoption.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-agents.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-aio-seo.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-analytics.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-annotations.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-app-performance.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-app-store.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-architecture.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-ci-performance.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-config.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-cost.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-coverage.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-database.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-dead-code.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-deferrals.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-dependencies.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-gates.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-issues.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-llm.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-logs.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-models.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-privacy.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-prompts.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-red-team.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-reliability.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-repo.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-security.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-slop.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-testing.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-usability.md
[bkit-check] [dry-run] core: docs/templates/bkit-plan.md
[bkit-check] [dry-run] core: .gitignore
[bkit-check] [dry-run] core: .gitattributes
[bkit-check] [dry-run] core: .bkit/.env.example
[bkit-check] [dry-run] Running bkit docs pass
[bkit-check] [dry-run] core: .bkit/authoring.md
[bkit-check] [dry-run] core: .bkit/cloud.md
[bkit-check] [dry-run] core: .bkit/cli.md
[bkit-check] [dry-run] core: .bkit/comparison.md
[bkit-check] [dry-run] core: .bkit/install.md
[bkit-check] [dry-run] core: .bkit/jsonl.md
[bkit-check] [dry-run] core: .bkit/LICENSE.md
[bkit-check] [dry-run] core: .bkit/pipeline.md
[bkit-check] [dry-run] core: .bkit/providers.md
[bkit-check] [dry-run] core: .bkit/prompts.md
[bkit-check] [dry-run] core: .bkit/router.md
[bkit-check] [dry-run] core: .bkit/templates.md
[bkit-check] [dry-run] core: .bkit/trackers.md
[bkit-check] [dry-run] core: .bkit/workflows.md
[bkit-check] [dry-run] core: .bkit/README.md
[bkit-check] [dry-run] Running template copies pass
[bkit-check] [dry-run] template added: .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh
[bkit-check] [dry-run] template added: .bkit/templates/.cursor/Dockerfile
[bkit-check] [dry-run] template added: .bkit/templates/.cursor/environment.json
[bkit-check] [dry-run] template added: .bkit/templates/.cursor/settings.json
[bkit-check] [dry-run] template added: .bkit/templates/.envrc
[bkit-check] [dry-run] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/dependabot.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/renovate.json5
[bkit-check] [dry-run] template added: .bkit/templates/.github/workflows/bkit-ci.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/workflows/bkit-cloud.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/workflows/bkit-health.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/workflows/bkit-renovate.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/workflows/bkit-trivy.yml
[bkit-check] [dry-run] template added: .bkit/templates/.graphifyignore
[bkit-check] [dry-run] template added: .bkit/templates/.husky/post-merge
[bkit-check] [dry-run] template added: .bkit/templates/.husky/pre-commit
[bkit-check] [dry-run] template added: .bkit/templates/.husky/pre-push
[bkit-check] [dry-run] template added: .bkit/templates/.oxlintrc.json
[bkit-check] [dry-run] template added: .bkit/templates/.serena/project.yml
[bkit-check] [dry-run] template added: .bkit/templates/.vale/styles/Bkit/Filler.yml
[bkit-check] [dry-run] template added: .bkit/templates/.vale/styles/Bkit/Hedging.yml
[bkit-check] [dry-run] template added: .bkit/templates/.vale/styles/Bkit/LLMSlop.yml
[bkit-check] [dry-run] template added: .bkit/templates/.vale/styles/Bkit/Verbose.yml
[bkit-check] [dry-run] template added: .bkit/templates/.vale.ini
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-cloudrun.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-expo.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-github.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-inngest.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-maestro.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-playwright.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-resend.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-sentry.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-serena.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-stripe.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-supabase.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-tavily.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-vercel.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/architecture.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/areas.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/capabilities.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/data-schema.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/deployments.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/design.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/noise.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/observability.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/security.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/setup.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/technology.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/testing.md
[bkit-check] [dry-run] template added: .bkit/templates/lintstagedrc.example.json
[bkit-check] [dry-run] template added: .bkit/templates/prettierignore.example
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-accepted-advisories.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-accepted-divergences.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-capstone.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-gate-changed.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-machine-lock.sh
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-test-awake.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-test-awake.test.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-unit-budget.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.machine.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-drift-rules.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-drift.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-eager-rules.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-eager.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-embed.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-external-rules.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-imports.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-pre-push.sh
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-repair.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-surface.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graphify-graphml.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graphify-rollup.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graphify.sh
[bkit-check] [dry-run] template added: .bkit/templates/scripts/launchd/bkit-launchd-env.sh
[bkit-check] [dry-run] template added: .bkit/templates/scripts/launchd/bkit-launchd.env.example
[bkit-check] [dry-run] template added: .bkit/templates/scripts/launchd/bkit-launchd.plist
[bkit-check] [dry-run] template added: .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/secrets/bkit-secrets.config.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/secrets/bkit-secrets.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/serena/bkit-serena-mcp.sh
[bkit-check] [dry-run] template added: .bkit/templates/scripts/serena/bkit-serena.antigravity.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/serena/bkit-serena.codex.toml
[bkit-check] [dry-run] template added: .bkit/templates/scripts/serena/bkit-serena.mcp.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/serena/bkit-serena.opencode.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs
[bkit-check] [dry-run] template added: .bkit/templates/slop-scan.config.json
[bkit-check] [dry-run] template added: .bkit/templates/tracker/bkit-tracker-guide.md
[bkit-check] [dry-run] payload link: .bkit/core
[bkit-check] [dry-run] payload link: .bkit/shared
[bkit-check] [dry-run] core: .bkit/allowlist.json
[bkit-check] [dry-run] write version pin: .bkit/version (6.3.0)
[bkit-install] Running core payload pass
[bkit-install] core: .agents/context.md
[bkit-install] core: .agents/docs.md
[bkit-install] core: .agents/rules.md
[bkit-install] core: .agents/skills.md
[bkit-install] core: AGENTS.md
[bkit-install] core: docs/templates/bkit-audit-accessibility.md
[bkit-install] core: docs/templates/bkit-audit-adoption.md
[bkit-install] core: docs/templates/bkit-audit-agents.md
[bkit-install] core: docs/templates/bkit-audit-aio-seo.md
[bkit-install] core: docs/templates/bkit-audit-analytics.md
[bkit-install] core: docs/templates/bkit-audit-annotations.md
[bkit-install] core: docs/templates/bkit-audit-app-performance.md
[bkit-install] core: docs/templates/bkit-audit-app-store.md
[bkit-install] core: docs/templates/bkit-audit-architecture.md
[bkit-install] core: docs/templates/bkit-audit-ci-performance.md
[bkit-install] core: docs/templates/bkit-audit-config.md
[bkit-install] core: docs/templates/bkit-audit-cost.md
[bkit-install] core: docs/templates/bkit-audit-coverage.md
[bkit-install] core: docs/templates/bkit-audit-database.md
[bkit-install] core: docs/templates/bkit-audit-dead-code.md
[bkit-install] core: docs/templates/bkit-audit-deferrals.md
[bkit-install] core: docs/templates/bkit-audit-dependencies.md
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
[bkit-install] core: docs/templates/bkit-audit-issues.md
[bkit-install] core: docs/templates/bkit-audit-llm.md
[bkit-install] core: docs/templates/bkit-audit-logs.md
[bkit-install] core: docs/templates/bkit-audit-models.md
[bkit-install] core: docs/templates/bkit-audit-privacy.md
[bkit-install] core: docs/templates/bkit-audit-prompts.md
[bkit-install] core: docs/templates/bkit-audit-red-team.md
[bkit-install] core: docs/templates/bkit-audit-reliability.md
[bkit-install] core: docs/templates/bkit-audit-repo.md
[bkit-install] core: docs/templates/bkit-audit-security.md
[bkit-install] core: docs/templates/bkit-audit-slop.md
[bkit-install] core: docs/templates/bkit-audit-testing.md
[bkit-install] core: docs/templates/bkit-audit-usability.md
[bkit-install] core: docs/templates/bkit-plan.md
[bkit-install] core: .gitignore
[bkit-install] core: .gitattributes
[bkit-install] core: .bkit/.env.example
[bkit-install] Running bkit docs pass
[bkit-install] core: .bkit/authoring.md
[bkit-install] core: .bkit/cloud.md
[bkit-install] core: .bkit/cli.md
[bkit-install] core: .bkit/comparison.md
[bkit-install] core: .bkit/install.md
[bkit-install] core: .bkit/jsonl.md
[bkit-install] core: .bkit/LICENSE.md
[bkit-install] core: .bkit/pipeline.md
[bkit-install] core: .bkit/providers.md
[bkit-install] core: .bkit/prompts.md
[bkit-install] core: .bkit/router.md
[bkit-install] core: .bkit/templates.md
[bkit-install] core: .bkit/trackers.md
[bkit-install] core: .bkit/workflows.md
[bkit-install] core: .bkit/README.md
[bkit-install] Running template copies pass
[bkit-install] template added: .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh
[bkit-install] template added: .bkit/templates/.cursor/Dockerfile
[bkit-install] template added: .bkit/templates/.cursor/environment.json
[bkit-install] template added: .bkit/templates/.cursor/settings.json
[bkit-install] template added: .bkit/templates/.envrc
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml
[bkit-install] template added: .bkit/templates/.github/dependabot.yml
[bkit-install] template added: .bkit/templates/.github/renovate.json5
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-ci.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-cloud.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-health.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-renovate.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-trivy.yml
[bkit-install] template added: .bkit/templates/.graphifyignore
[bkit-install] template added: .bkit/templates/.husky/post-merge
[bkit-install] template added: .bkit/templates/.husky/pre-commit
[bkit-install] template added: .bkit/templates/.husky/pre-push
[bkit-install] template added: .bkit/templates/.oxlintrc.json
[bkit-install] template added: .bkit/templates/.serena/project.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Filler.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Hedging.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/LLMSlop.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Verbose.yml
[bkit-install] template added: .bkit/templates/.vale.ini
[bkit-install] template added: .bkit/templates/context/bkit-cloudrun.md
[bkit-install] template added: .bkit/templates/context/bkit-expo.md
[bkit-install] template added: .bkit/templates/context/bkit-github.md
[bkit-install] template added: .bkit/templates/context/bkit-inngest.md
[bkit-install] template added: .bkit/templates/context/bkit-maestro.md
[bkit-install] template added: .bkit/templates/context/bkit-playwright.md
[bkit-install] template added: .bkit/templates/context/bkit-resend.md
[bkit-install] template added: .bkit/templates/context/bkit-sentry.md
[bkit-install] template added: .bkit/templates/context/bkit-serena.md
[bkit-install] template added: .bkit/templates/context/bkit-stripe.md
[bkit-install] template added: .bkit/templates/context/bkit-supabase.md
[bkit-install] template added: .bkit/templates/context/bkit-tavily.md
[bkit-install] template added: .bkit/templates/context/bkit-vercel.md
[bkit-install] template added: .bkit/templates/docs/architecture.md
[bkit-install] template added: .bkit/templates/docs/areas.md
[bkit-install] template added: .bkit/templates/docs/capabilities.md
[bkit-install] template added: .bkit/templates/docs/data-schema.md
[bkit-install] template added: .bkit/templates/docs/deployments.md
[bkit-install] template added: .bkit/templates/docs/design.md
[bkit-install] template added: .bkit/templates/docs/noise.md
[bkit-install] template added: .bkit/templates/docs/observability.md
[bkit-install] template added: .bkit/templates/docs/security.md
[bkit-install] template added: .bkit/templates/docs/setup.md
[bkit-install] template added: .bkit/templates/docs/technology.md
[bkit-install] template added: .bkit/templates/docs/testing.md
[bkit-install] template added: .bkit/templates/lintstagedrc.example.json
[bkit-install] template added: .bkit/templates/prettierignore.example
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-accepted-advisories.json
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-accepted-divergences.json
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-capstone.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-gate-changed.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-machine-lock.sh
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-test-awake.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-test-awake.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-unit-budget.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.machine.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-drift-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-drift.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-eager-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-eager.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-embed.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-external-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-imports.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-pre-push.sh
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-repair.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-surface.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify-graphml.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify-rollup.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify.sh
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd-env.sh
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd.env.example
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd.plist
[bkit-install] template added: .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs
[bkit-install] template added: .bkit/templates/scripts/secrets/bkit-secrets.config.mjs
[bkit-install] template added: .bkit/templates/scripts/secrets/bkit-secrets.mjs
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena-mcp.sh
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.antigravity.json
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.codex.toml
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.mcp.json
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.opencode.json
[bkit-install] template added: .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs
[bkit-install] template added: .bkit/templates/slop-scan.config.json
[bkit-install] template added: .bkit/templates/tracker/bkit-tracker-guide.md
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] payload link: .bkit/core
[bkit-install] payload link: .bkit/shared
[bkit-install] core: .bkit/allowlist.json
[bkit-install] write version pin: .bkit/version (6.3.0)

stdout | .bkit/core/engine/commands/install/check.integration.test.ts > dry-run-parity > check ≡ install writeset parity — cloud=claude (dry-run parity, T1.10) > check --cloud=claude writeset ≡ install --cloud=claude writeset
[bkit-check] [dry-run] Running core payload pass
[bkit-check] [dry-run] core: .agents/context.md
[bkit-check] [dry-run] core: .agents/docs.md
[bkit-check] [dry-run] core: .agents/rules.md
[bkit-check] [dry-run] core: .agents/skills.md
[bkit-check] [dry-run] core: AGENTS.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-accessibility.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-adoption.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-agents.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-aio-seo.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-analytics.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-annotations.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-app-performance.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-app-store.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-architecture.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-ci-performance.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-config.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-cost.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-coverage.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-database.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-dead-code.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-deferrals.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-dependencies.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-gates.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-issues.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-llm.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-logs.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-models.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-privacy.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-prompts.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-red-team.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-reliability.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-repo.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-security.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-slop.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-testing.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-usability.md
[bkit-check] [dry-run] core: docs/templates/bkit-plan.md
[bkit-check] [dry-run] core: .gitignore
[bkit-check] [dry-run] core: .gitattributes
[bkit-check] [dry-run] core: .bkit/.env.example
[bkit-check] [dry-run] Running bkit docs pass
[bkit-check] [dry-run] core: .bkit/authoring.md
[bkit-check] [dry-run] core: .bkit/cloud.md
[bkit-check] [dry-run] core: .bkit/cli.md
[bkit-check] [dry-run] core: .bkit/comparison.md
[bkit-check] [dry-run] core: .bkit/install.md
[bkit-check] [dry-run] core: .bkit/jsonl.md
[bkit-check] [dry-run] core: .bkit/LICENSE.md
[bkit-check] [dry-run] core: .bkit/pipeline.md
[bkit-check] [dry-run] core: .bkit/providers.md
[bkit-check] [dry-run] core: .bkit/prompts.md
[bkit-check] [dry-run] core: .bkit/router.md
[bkit-check] [dry-run] core: .bkit/templates.md
[bkit-check] [dry-run] core: .bkit/trackers.md
[bkit-check] [dry-run] core: .bkit/workflows.md
[bkit-check] [dry-run] core: .bkit/README.md
[bkit-check] [dry-run] Running template copies pass
[bkit-check] [dry-run] template added: .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh
[bkit-check] [dry-run] template added: .bkit/templates/.cursor/Dockerfile
[bkit-check] [dry-run] template added: .bkit/templates/.cursor/environment.json
[bkit-check] [dry-run] template added: .bkit/templates/.cursor/settings.json
[bkit-check] [dry-run] template added: .bkit/templates/.envrc
[bkit-check] [dry-run] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/dependabot.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/renovate.json5
[bkit-check] [dry-run] template added: .bkit/templates/.github/workflows/bkit-ci.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/workflows/bkit-cloud.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/workflows/bkit-health.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/workflows/bkit-renovate.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/workflows/bkit-trivy.yml
[bkit-check] [dry-run] template added: .bkit/templates/.graphifyignore
[bkit-check] [dry-run] template added: .bkit/templates/.husky/post-merge
[bkit-check] [dry-run] template added: .bkit/templates/.husky/pre-commit
[bkit-check] [dry-run] template added: .bkit/templates/.husky/pre-push
[bkit-check] [dry-run] template added: .bkit/templates/.oxlintrc.json
[bkit-check] [dry-run] template added: .bkit/templates/.serena/project.yml
[bkit-check] [dry-run] template added: .bkit/templates/.vale/styles/Bkit/Filler.yml
[bkit-check] [dry-run] template added: .bkit/templates/.vale/styles/Bkit/Hedging.yml
[bkit-check] [dry-run] template added: .bkit/templates/.vale/styles/Bkit/LLMSlop.yml
[bkit-check] [dry-run] template added: .bkit/templates/.vale/styles/Bkit/Verbose.yml
[bkit-check] [dry-run] template added: .bkit/templates/.vale.ini
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-cloudrun.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-expo.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-github.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-inngest.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-maestro.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-playwright.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-resend.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-sentry.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-serena.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-stripe.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-supabase.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-tavily.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-vercel.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/architecture.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/areas.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/capabilities.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/data-schema.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/deployments.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/design.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/noise.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/observability.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/security.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/setup.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/technology.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/testing.md
[bkit-check] [dry-run] template added: .bkit/templates/lintstagedrc.example.json
[bkit-check] [dry-run] template added: .bkit/templates/prettierignore.example
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-accepted-advisories.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-accepted-divergences.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-capstone.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-gate-changed.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-machine-lock.sh
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-test-awake.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-test-awake.test.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-unit-budget.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.machine.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-drift-rules.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-drift.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-eager-rules.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-eager.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-embed.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-external-rules.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-imports.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-pre-push.sh
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-repair.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-surface.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graphify-graphml.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graphify-rollup.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graphify.sh
[bkit-check] [dry-run] template added: .bkit/templates/scripts/launchd/bkit-launchd-env.sh
[bkit-check] [dry-run] template added: .bkit/templates/scripts/launchd/bkit-launchd.env.example
[bkit-check] [dry-run] template added: .bkit/templates/scripts/launchd/bkit-launchd.plist
[bkit-check] [dry-run] template added: .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/secrets/bkit-secrets.config.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/secrets/bkit-secrets.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/serena/bkit-serena-mcp.sh
[bkit-check] [dry-run] template added: .bkit/templates/scripts/serena/bkit-serena.antigravity.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/serena/bkit-serena.codex.toml
[bkit-check] [dry-run] template added: .bkit/templates/scripts/serena/bkit-serena.mcp.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/serena/bkit-serena.opencode.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs
[bkit-check] [dry-run] template added: .bkit/templates/slop-scan.config.json
[bkit-check] [dry-run] template added: .bkit/templates/tracker/bkit-tracker-guide.md
[bkit-check] [dry-run] payload link: .bkit/core
[bkit-check] [dry-run] payload link: .bkit/shared
[bkit-check] [dry-run] core: .bkit/allowlist.json
[bkit-check] [dry-run] write version pin: .bkit/version (6.3.0)
[bkit-install] Running core payload pass
[bkit-install] core: .agents/context.md
[bkit-install] core: .agents/docs.md
[bkit-install] core: .agents/rules.md
[bkit-install] core: .agents/skills.md
[bkit-install] core: AGENTS.md
[bkit-install] core: docs/templates/bkit-audit-accessibility.md
[bkit-install] core: docs/templates/bkit-audit-adoption.md
[bkit-install] core: docs/templates/bkit-audit-agents.md
[bkit-install] core: docs/templates/bkit-audit-aio-seo.md
[bkit-install] core: docs/templates/bkit-audit-analytics.md
[bkit-install] core: docs/templates/bkit-audit-annotations.md
[bkit-install] core: docs/templates/bkit-audit-app-performance.md
[bkit-install] core: docs/templates/bkit-audit-app-store.md
[bkit-install] core: docs/templates/bkit-audit-architecture.md
[bkit-install] core: docs/templates/bkit-audit-ci-performance.md
[bkit-install] core: docs/templates/bkit-audit-config.md
[bkit-install] core: docs/templates/bkit-audit-cost.md
[bkit-install] core: docs/templates/bkit-audit-coverage.md
[bkit-install] core: docs/templates/bkit-audit-database.md
[bkit-install] core: docs/templates/bkit-audit-dead-code.md
[bkit-install] core: docs/templates/bkit-audit-deferrals.md
[bkit-install] core: docs/templates/bkit-audit-dependencies.md
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
[bkit-install] core: docs/templates/bkit-audit-issues.md
[bkit-install] core: docs/templates/bkit-audit-llm.md
[bkit-install] core: docs/templates/bkit-audit-logs.md
[bkit-install] core: docs/templates/bkit-audit-models.md
[bkit-install] core: docs/templates/bkit-audit-privacy.md
[bkit-install] core: docs/templates/bkit-audit-prompts.md
[bkit-install] core: docs/templates/bkit-audit-red-team.md
[bkit-install] core: docs/templates/bkit-audit-reliability.md
[bkit-install] core: docs/templates/bkit-audit-repo.md
[bkit-install] core: docs/templates/bkit-audit-security.md
[bkit-install] core: docs/templates/bkit-audit-slop.md
[bkit-install] core: docs/templates/bkit-audit-testing.md
[bkit-install] core: docs/templates/bkit-audit-usability.md
[bkit-install] core: docs/templates/bkit-plan.md
[bkit-install] core: .gitignore
[bkit-install] core: .gitattributes
[bkit-install] core: .bkit/.env.example
[bkit-install] Running bkit docs pass
[bkit-install] core: .bkit/authoring.md
[bkit-install] core: .bkit/cloud.md
[bkit-install] core: .bkit/cli.md
[bkit-install] core: .bkit/comparison.md
[bkit-install] core: .bkit/install.md
[bkit-install] core: .bkit/jsonl.md
[bkit-install] core: .bkit/LICENSE.md
[bkit-install] core: .bkit/pipeline.md
[bkit-install] core: .bkit/providers.md
[bkit-install] core: .bkit/prompts.md
[bkit-install] core: .bkit/router.md
[bkit-install] core: .bkit/templates.md
[bkit-install] core: .bkit/trackers.md
[bkit-install] core: .bkit/workflows.md
[bkit-install] core: .bkit/README.md
[bkit-install] Optional tracker guide (.bkit/trackers.md § Set up the tracker): Follow `.bkit/trackers.md` § Set up the tracker to propose tracker adoption and, once I approve, create or reuse this project's "How to organise work in the tracker" issue and follow it.
[bkit-install] Running template copies pass
[bkit-install] template added: .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh
[bkit-install] template added: .bkit/templates/.cursor/Dockerfile
[bkit-install] template added: .bkit/templates/.cursor/environment.json
[bkit-install] template added: .bkit/templates/.cursor/settings.json
[bkit-install] template added: .bkit/templates/.envrc
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml
[bkit-install] template added: .bkit/templates/.github/dependabot.yml
[bkit-install] template added: .bkit/templates/.github/renovate.json5
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-ci.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-cloud.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-health.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-renovate.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-trivy.yml
[bkit-install] template added: .bkit/templates/.graphifyignore
[bkit-install] template added: .bkit/templates/.husky/post-merge
[bkit-install] template added: .bkit/templates/.husky/pre-commit
[bkit-install] template added: .bkit/templates/.husky/pre-push
[bkit-install] template added: .bkit/templates/.oxlintrc.json
[bkit-install] template added: .bkit/templates/.serena/project.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Filler.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Hedging.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/LLMSlop.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Verbose.yml
[bkit-install] template added: .bkit/templates/.vale.ini
[bkit-install] template added: .bkit/templates/context/bkit-cloudrun.md
[bkit-install] template added: .bkit/templates/context/bkit-expo.md
[bkit-install] template added: .bkit/templates/context/bkit-github.md
[bkit-install] template added: .bkit/templates/context/bkit-inngest.md
[bkit-install] template added: .bkit/templates/context/bkit-maestro.md
[bkit-install] template added: .bkit/templates/context/bkit-playwright.md
[bkit-install] template added: .bkit/templates/context/bkit-resend.md
[bkit-install] template added: .bkit/templates/context/bkit-sentry.md
[bkit-install] template added: .bkit/templates/context/bkit-serena.md
[bkit-install] template added: .bkit/templates/context/bkit-stripe.md
[bkit-install] template added: .bkit/templates/context/bkit-supabase.md
[bkit-install] template added: .bkit/templates/context/bkit-tavily.md
[bkit-install] template added: .bkit/templates/context/bkit-vercel.md
[bkit-install] template added: .bkit/templates/docs/architecture.md
[bkit-install] template added: .bkit/templates/docs/areas.md
[bkit-install] template added: .bkit/templates/docs/capabilities.md
[bkit-install] template added: .bkit/templates/docs/data-schema.md
[bkit-install] template added: .bkit/templates/docs/deployments.md
[bkit-install] template added: .bkit/templates/docs/design.md
[bkit-install] template added: .bkit/templates/docs/noise.md
[bkit-install] template added: .bkit/templates/docs/observability.md
[bkit-install] template added: .bkit/templates/docs/security.md
[bkit-install] template added: .bkit/templates/docs/setup.md
[bkit-install] template added: .bkit/templates/docs/technology.md
[bkit-install] template added: .bkit/templates/docs/testing.md
[bkit-install] template added: .bkit/templates/lintstagedrc.example.json
[bkit-install] template added: .bkit/templates/prettierignore.example
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-accepted-advisories.json
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-accepted-divergences.json
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-capstone.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-gate-changed.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-machine-lock.sh
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-test-awake.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-test-awake.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-unit-budget.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.machine.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-drift-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-drift.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-eager-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-eager.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-embed.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-external-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-imports.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-pre-push.sh
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-repair.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-surface.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify-graphml.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify-rollup.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify.sh
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd-env.sh
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd.env.example
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd.plist
[bkit-install] template added: .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs
[bkit-install] template added: .bkit/templates/scripts/secrets/bkit-secrets.config.mjs
[bkit-install] template added: .bkit/templates/scripts/secrets/bkit-secrets.mjs
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena-mcp.sh
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.antigravity.json
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.codex.toml
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.mcp.json
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.opencode.json
[bkit-install] template added: .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs
[bkit-install] template added: .bkit/templates/slop-scan.config.json
[bkit-install] template added: .bkit/templates/tracker/bkit-tracker-guide.md
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] payload link: .bkit/core
[bkit-install] payload link: .bkit/shared
[bkit-install] core: .bkit/allowlist.json
[bkit-install] write version pin: .bkit/version (6.3.0)

stdout | .bkit/core/engine/commands/install/check.integration.test.ts > dry-run-parity > check ≡ install writeset parity — cloud=cursor (dry-run parity, T1.10) > check --cloud=cursor writeset ≡ install --cloud=cursor writeset
[bkit-check] [dry-run] Running core payload pass
[bkit-check] [dry-run] core: .agents/context.md
[bkit-check] [dry-run] core: .agents/docs.md
[bkit-check] [dry-run] core: .agents/rules.md
[bkit-check] [dry-run] core: .agents/skills.md
[bkit-check] [dry-run] core: AGENTS.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-accessibility.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-adoption.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-agents.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-aio-seo.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-analytics.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-annotations.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-app-performance.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-app-store.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-architecture.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-ci-performance.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-config.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-cost.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-coverage.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-database.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-dead-code.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-deferrals.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-dependencies.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-gates.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-issues.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-llm.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-logs.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-models.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-privacy.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-prompts.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-red-team.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-reliability.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-repo.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-security.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-slop.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-testing.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-usability.md
[bkit-check] [dry-run] core: docs/templates/bkit-plan.md
[bkit-check] [dry-run] core: .gitignore
[bkit-check] [dry-run] core: .gitattributes
[bkit-check] [dry-run] core: .bkit/.env.example
[bkit-check] [dry-run] Running bkit docs pass
[bkit-check] [dry-run] core: .bkit/authoring.md
[bkit-check] [dry-run] core: .bkit/cloud.md
[bkit-check] [dry-run] core: .bkit/cli.md
[bkit-check] [dry-run] core: .bkit/comparison.md
[bkit-check] [dry-run] core: .bkit/install.md
[bkit-check] [dry-run] core: .bkit/jsonl.md
[bkit-check] [dry-run] core: .bkit/LICENSE.md
[bkit-check] [dry-run] core: .bkit/pipeline.md
[bkit-check] [dry-run] core: .bkit/providers.md
[bkit-check] [dry-run] core: .bkit/prompts.md
[bkit-check] [dry-run] core: .bkit/router.md
[bkit-check] [dry-run] core: .bkit/templates.md
[bkit-check] [dry-run] core: .bkit/trackers.md
[bkit-check] [dry-run] core: .bkit/workflows.md
[bkit-check] [dry-run] core: .bkit/README.md
[bkit-check] [dry-run] Running template copies pass
[bkit-check] [dry-run] template added: .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh
[bkit-check] [dry-run] template added: .bkit/templates/.cursor/Dockerfile
[bkit-check] [dry-run] template added: .bkit/templates/.cursor/environment.json
[bkit-check] [dry-run] template added: .bkit/templates/.cursor/settings.json
[bkit-check] [dry-run] template added: .bkit/templates/.envrc
[bkit-check] [dry-run] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/dependabot.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/renovate.json5
[bkit-check] [dry-run] template added: .bkit/templates/.github/workflows/bkit-ci.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/workflows/bkit-cloud.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/workflows/bkit-health.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/workflows/bkit-renovate.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/workflows/bkit-trivy.yml
[bkit-check] [dry-run] template added: .bkit/templates/.graphifyignore
[bkit-check] [dry-run] template added: .bkit/templates/.husky/post-merge
[bkit-check] [dry-run] template added: .bkit/templates/.husky/pre-commit
[bkit-check] [dry-run] template added: .bkit/templates/.husky/pre-push
[bkit-check] [dry-run] template added: .bkit/templates/.oxlintrc.json
[bkit-check] [dry-run] template added: .bkit/templates/.serena/project.yml
[bkit-check] [dry-run] template added: .bkit/templates/.vale/styles/Bkit/Filler.yml
[bkit-check] [dry-run] template added: .bkit/templates/.vale/styles/Bkit/Hedging.yml
[bkit-check] [dry-run] template added: .bkit/templates/.vale/styles/Bkit/LLMSlop.yml
[bkit-check] [dry-run] template added: .bkit/templates/.vale/styles/Bkit/Verbose.yml
[bkit-check] [dry-run] template added: .bkit/templates/.vale.ini
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-cloudrun.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-expo.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-github.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-inngest.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-maestro.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-playwright.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-resend.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-sentry.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-serena.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-stripe.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-supabase.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-tavily.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-vercel.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/architecture.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/areas.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/capabilities.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/data-schema.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/deployments.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/design.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/noise.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/observability.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/security.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/setup.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/technology.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/testing.md
[bkit-check] [dry-run] template added: .bkit/templates/lintstagedrc.example.json
[bkit-check] [dry-run] template added: .bkit/templates/prettierignore.example
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-accepted-advisories.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-accepted-divergences.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-capstone.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-gate-changed.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-machine-lock.sh
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-test-awake.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-test-awake.test.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-unit-budget.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.machine.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-drift-rules.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-drift.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-eager-rules.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-eager.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-embed.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-external-rules.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-imports.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-pre-push.sh
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-repair.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-surface.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graphify-graphml.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graphify-rollup.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graphify.sh
[bkit-check] [dry-run] template added: .bkit/templates/scripts/launchd/bkit-launchd-env.sh
[bkit-check] [dry-run] template added: .bkit/templates/scripts/launchd/bkit-launchd.env.example
[bkit-check] [dry-run] template added: .bkit/templates/scripts/launchd/bkit-launchd.plist
[bkit-check] [dry-run] template added: .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/secrets/bkit-secrets.config.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/secrets/bkit-secrets.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/serena/bkit-serena-mcp.sh
[bkit-check] [dry-run] template added: .bkit/templates/scripts/serena/bkit-serena.antigravity.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/serena/bkit-serena.codex.toml
[bkit-check] [dry-run] template added: .bkit/templates/scripts/serena/bkit-serena.mcp.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/serena/bkit-serena.opencode.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs
[bkit-check] [dry-run] template added: .bkit/templates/slop-scan.config.json
[bkit-check] [dry-run] template added: .bkit/templates/tracker/bkit-tracker-guide.md
[bkit-check] [dry-run] payload link: .bkit/core
[bkit-check] [dry-run] payload link: .bkit/shared
[bkit-check] [dry-run] core: .bkit/allowlist.json
[bkit-check] [dry-run] write version pin: .bkit/version (6.3.0)
[bkit-install] Running core payload pass
[bkit-install] core: .agents/context.md
[bkit-install] core: .agents/docs.md
[bkit-install] core: .agents/rules.md
[bkit-install] core: .agents/skills.md
[bkit-install] core: AGENTS.md
[bkit-install] core: docs/templates/bkit-audit-accessibility.md
[bkit-install] core: docs/templates/bkit-audit-adoption.md
[bkit-install] core: docs/templates/bkit-audit-agents.md
[bkit-install] core: docs/templates/bkit-audit-aio-seo.md
[bkit-install] core: docs/templates/bkit-audit-analytics.md
[bkit-install] core: docs/templates/bkit-audit-annotations.md
[bkit-install] core: docs/templates/bkit-audit-app-performance.md
[bkit-install] core: docs/templates/bkit-audit-app-store.md
[bkit-install] core: docs/templates/bkit-audit-architecture.md
[bkit-install] core: docs/templates/bkit-audit-ci-performance.md
[bkit-install] core: docs/templates/bkit-audit-config.md
[bkit-install] core: docs/templates/bkit-audit-cost.md
[bkit-install] core: docs/templates/bkit-audit-coverage.md
[bkit-install] core: docs/templates/bkit-audit-database.md
[bkit-install] core: docs/templates/bkit-audit-dead-code.md
[bkit-install] core: docs/templates/bkit-audit-deferrals.md
[bkit-install] core: docs/templates/bkit-audit-dependencies.md
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
[bkit-install] core: docs/templates/bkit-audit-issues.md
[bkit-install] core: docs/templates/bkit-audit-llm.md
[bkit-install] core: docs/templates/bkit-audit-logs.md
[bkit-install] core: docs/templates/bkit-audit-models.md
[bkit-install] core: docs/templates/bkit-audit-privacy.md
[bkit-install] core: docs/templates/bkit-audit-prompts.md
[bkit-install] core: docs/templates/bkit-audit-red-team.md
[bkit-install] core: docs/templates/bkit-audit-reliability.md
[bkit-install] core: docs/templates/bkit-audit-repo.md
[bkit-install] core: docs/templates/bkit-audit-security.md
[bkit-install] core: docs/templates/bkit-audit-slop.md
[bkit-install] core: docs/templates/bkit-audit-testing.md
[bkit-install] core: docs/templates/bkit-audit-usability.md
[bkit-install] core: docs/templates/bkit-plan.md
[bkit-install] core: .gitignore
[bkit-install] core: .gitattributes
[bkit-install] core: .bkit/.env.example
[bkit-install] Running bkit docs pass
[bkit-install] core: .bkit/authoring.md
[bkit-install] core: .bkit/cloud.md
[bkit-install] core: .bkit/cli.md
[bkit-install] core: .bkit/comparison.md
[bkit-install] core: .bkit/install.md
[bkit-install] core: .bkit/jsonl.md
[bkit-install] core: .bkit/LICENSE.md
[bkit-install] core: .bkit/pipeline.md
[bkit-install] core: .bkit/providers.md
[bkit-install] core: .bkit/prompts.md
[bkit-install] core: .bkit/router.md
[bkit-install] core: .bkit/templates.md
[bkit-install] core: .bkit/trackers.md
[bkit-install] core: .bkit/workflows.md
[bkit-install] core: .bkit/README.md
[bkit-install] Optional tracker guide (.bkit/trackers.md § Set up the tracker): Follow `.bkit/trackers.md` § Set up the tracker to propose tracker adoption and, once I approve, create or reuse this project's "How to organise work in the tracker" issue and follow it.
[bkit-install] Running template copies pass
[bkit-install] template added: .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh
[bkit-install] template added: .bkit/templates/.cursor/Dockerfile
[bkit-install] template added: .bkit/templates/.cursor/environment.json
[bkit-install] template added: .bkit/templates/.cursor/settings.json
[bkit-install] template added: .bkit/templates/.envrc
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml
[bkit-install] template added: .bkit/templates/.github/dependabot.yml
[bkit-install] template added: .bkit/templates/.github/renovate.json5
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-ci.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-cloud.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-health.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-renovate.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-trivy.yml
[bkit-install] template added: .bkit/templates/.graphifyignore
[bkit-install] template added: .bkit/templates/.husky/post-merge
[bkit-install] template added: .bkit/templates/.husky/pre-commit
[bkit-install] template added: .bkit/templates/.husky/pre-push
[bkit-install] template added: .bkit/templates/.oxlintrc.json
[bkit-install] template added: .bkit/templates/.serena/project.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Filler.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Hedging.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/LLMSlop.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Verbose.yml
[bkit-install] template added: .bkit/templates/.vale.ini
[bkit-install] template added: .bkit/templates/context/bkit-cloudrun.md
[bkit-install] template added: .bkit/templates/context/bkit-expo.md
[bkit-install] template added: .bkit/templates/context/bkit-github.md
[bkit-install] template added: .bkit/templates/context/bkit-inngest.md
[bkit-install] template added: .bkit/templates/context/bkit-maestro.md
[bkit-install] template added: .bkit/templates/context/bkit-playwright.md
[bkit-install] template added: .bkit/templates/context/bkit-resend.md
[bkit-install] template added: .bkit/templates/context/bkit-sentry.md
[bkit-install] template added: .bkit/templates/context/bkit-serena.md
[bkit-install] template added: .bkit/templates/context/bkit-stripe.md
[bkit-install] template added: .bkit/templates/context/bkit-supabase.md
[bkit-install] template added: .bkit/templates/context/bkit-tavily.md
[bkit-install] template added: .bkit/templates/context/bkit-vercel.md
[bkit-install] template added: .bkit/templates/docs/architecture.md
[bkit-install] template added: .bkit/templates/docs/areas.md
[bkit-install] template added: .bkit/templates/docs/capabilities.md
[bkit-install] template added: .bkit/templates/docs/data-schema.md
[bkit-install] template added: .bkit/templates/docs/deployments.md
[bkit-install] template added: .bkit/templates/docs/design.md
[bkit-install] template added: .bkit/templates/docs/noise.md
[bkit-install] template added: .bkit/templates/docs/observability.md
[bkit-install] template added: .bkit/templates/docs/security.md
[bkit-install] template added: .bkit/templates/docs/setup.md
[bkit-install] template added: .bkit/templates/docs/technology.md
[bkit-install] template added: .bkit/templates/docs/testing.md
[bkit-install] template added: .bkit/templates/lintstagedrc.example.json
[bkit-install] template added: .bkit/templates/prettierignore.example
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-accepted-advisories.json
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-accepted-divergences.json
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-capstone.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-gate-changed.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-machine-lock.sh
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-test-awake.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-test-awake.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-unit-budget.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.machine.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-drift-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-drift.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-eager-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-eager.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-embed.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-external-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-imports.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-pre-push.sh
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-repair.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-surface.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify-graphml.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify-rollup.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify.sh
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd-env.sh
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd.env.example
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd.plist
[bkit-install] template added: .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs
[bkit-install] template added: .bkit/templates/scripts/secrets/bkit-secrets.config.mjs
[bkit-install] template added: .bkit/templates/scripts/secrets/bkit-secrets.mjs
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena-mcp.sh
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.antigravity.json
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.codex.toml
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.mcp.json
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.opencode.json
[bkit-install] template added: .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs
[bkit-install] template added: .bkit/templates/slop-scan.config.json
[bkit-install] template added: .bkit/templates/tracker/bkit-tracker-guide.md
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] payload link: .bkit/core
[bkit-install] payload link: .bkit/shared
[bkit-install] core: .bkit/allowlist.json
[bkit-install] write version pin: .bkit/version (6.3.0)

stdout | .bkit/core/engine/commands/install/check.integration.test.ts > dry-run-parity > check ≡ install writeset parity — cloud=opencode (dry-run parity, #245) > check --cloud=opencode writeset ≡ install --cloud=opencode writeset
[bkit-check] [dry-run] Running core payload pass
[bkit-check] [dry-run] core: .agents/context.md
[bkit-check] [dry-run] core: .agents/docs.md
[bkit-check] [dry-run] core: .agents/rules.md
[bkit-check] [dry-run] core: .agents/skills.md
[bkit-check] [dry-run] core: AGENTS.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-accessibility.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-adoption.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-agents.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-aio-seo.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-analytics.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-annotations.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-app-performance.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-app-store.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-architecture.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-ci-performance.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-config.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-cost.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-coverage.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-database.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-dead-code.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-deferrals.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-dependencies.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-documentation.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-duplication.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-failures.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-flakes.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-gates.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-issues.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-llm.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-logs.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-models.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-privacy.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-prompts.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-red-team.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-reliability.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-repo.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-security.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-slop.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-testing.md
[bkit-check] [dry-run] core: docs/templates/bkit-audit-usability.md
[bkit-check] [dry-run] core: docs/templates/bkit-plan.md
[bkit-check] [dry-run] core: .gitignore
[bkit-check] [dry-run] core: .gitattributes
[bkit-check] [dry-run] core: .bkit/.env.example
[bkit-check] [dry-run] Running bkit docs pass
[bkit-check] [dry-run] core: .bkit/authoring.md
[bkit-check] [dry-run] core: .bkit/cloud.md
[bkit-check] [dry-run] core: .bkit/cli.md
[bkit-check] [dry-run] core: .bkit/comparison.md
[bkit-check] [dry-run] core: .bkit/install.md
[bkit-check] [dry-run] core: .bkit/jsonl.md
[bkit-check] [dry-run] core: .bkit/LICENSE.md
[bkit-check] [dry-run] core: .bkit/pipeline.md
[bkit-check] [dry-run] core: .bkit/providers.md
[bkit-check] [dry-run] core: .bkit/prompts.md
[bkit-check] [dry-run] core: .bkit/router.md
[bkit-check] [dry-run] core: .bkit/templates.md
[bkit-check] [dry-run] core: .bkit/trackers.md
[bkit-check] [dry-run] core: .bkit/workflows.md
[bkit-check] [dry-run] core: .bkit/README.md
[bkit-check] [dry-run] Running template copies pass
[bkit-check] [dry-run] template added: .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh
[bkit-check] [dry-run] template added: .bkit/templates/.cursor/Dockerfile
[bkit-check] [dry-run] template added: .bkit/templates/.cursor/environment.json
[bkit-check] [dry-run] template added: .bkit/templates/.cursor/settings.json
[bkit-check] [dry-run] template added: .bkit/templates/.envrc
[bkit-check] [dry-run] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/dependabot.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/renovate.json5
[bkit-check] [dry-run] template added: .bkit/templates/.github/workflows/bkit-ci.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/workflows/bkit-cloud.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/workflows/bkit-health.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/workflows/bkit-renovate.yml
[bkit-check] [dry-run] template added: .bkit/templates/.github/workflows/bkit-trivy.yml
[bkit-check] [dry-run] template added: .bkit/templates/.graphifyignore
[bkit-check] [dry-run] template added: .bkit/templates/.husky/post-merge
[bkit-check] [dry-run] template added: .bkit/templates/.husky/pre-commit
[bkit-check] [dry-run] template added: .bkit/templates/.husky/pre-push
[bkit-check] [dry-run] template added: .bkit/templates/.oxlintrc.json
[bkit-check] [dry-run] template added: .bkit/templates/.serena/project.yml
[bkit-check] [dry-run] template added: .bkit/templates/.vale/styles/Bkit/Filler.yml
[bkit-check] [dry-run] template added: .bkit/templates/.vale/styles/Bkit/Hedging.yml
[bkit-check] [dry-run] template added: .bkit/templates/.vale/styles/Bkit/LLMSlop.yml
[bkit-check] [dry-run] template added: .bkit/templates/.vale/styles/Bkit/Verbose.yml
[bkit-check] [dry-run] template added: .bkit/templates/.vale.ini
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-cloudrun.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-expo.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-github.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-inngest.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-maestro.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-playwright.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-resend.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-sentry.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-serena.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-stripe.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-supabase.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-tavily.md
[bkit-check] [dry-run] template added: .bkit/templates/context/bkit-vercel.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/architecture.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/areas.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/capabilities.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/data-schema.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/deployments.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/design.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/noise.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/observability.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/security.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/setup.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/technology.md
[bkit-check] [dry-run] template added: .bkit/templates/docs/testing.md
[bkit-check] [dry-run] template added: .bkit/templates/lintstagedrc.example.json
[bkit-check] [dry-run] template added: .bkit/templates/prettierignore.example
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-accepted-advisories.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-accepted-divergences.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-capstone.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-gate-changed.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-machine-lock.sh
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-test-awake.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-test-awake.test.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/bkit-unit-budget.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.machine.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-drift-rules.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-drift.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-eager-rules.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-eager.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-embed.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-external-rules.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-imports.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-pre-push.sh
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-repair.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graph-surface.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graphify-graphml.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graphify-rollup.py
[bkit-check] [dry-run] template added: .bkit/templates/scripts/graphify/bkit-graphify.sh
[bkit-check] [dry-run] template added: .bkit/templates/scripts/launchd/bkit-launchd-env.sh
[bkit-check] [dry-run] template added: .bkit/templates/scripts/launchd/bkit-launchd.env.example
[bkit-check] [dry-run] template added: .bkit/templates/scripts/launchd/bkit-launchd.plist
[bkit-check] [dry-run] template added: .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/secrets/bkit-secrets.config.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/secrets/bkit-secrets.mjs
[bkit-check] [dry-run] template added: .bkit/templates/scripts/serena/bkit-serena-mcp.sh
[bkit-check] [dry-run] template added: .bkit/templates/scripts/serena/bkit-serena.antigravity.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/serena/bkit-serena.codex.toml
[bkit-check] [dry-run] template added: .bkit/templates/scripts/serena/bkit-serena.mcp.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/serena/bkit-serena.opencode.json
[bkit-check] [dry-run] template added: .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs
[bkit-check] [dry-run] template added: .bkit/templates/slop-scan.config.json
[bkit-check] [dry-run] template added: .bkit/templates/tracker/bkit-tracker-guide.md
[bkit-check] [dry-run] payload link: .bkit/core
[bkit-check] [dry-run] payload link: .bkit/shared
[bkit-check] [dry-run] core: .bkit/allowlist.json
[bkit-check] [dry-run] write version pin: .bkit/version (6.3.0)
[bkit-install] Running core payload pass
[bkit-install] core: .agents/context.md
[bkit-install] core: .agents/docs.md
[bkit-install] core: .agents/rules.md
[bkit-install] core: .agents/skills.md
[bkit-install] core: AGENTS.md
[bkit-install] core: docs/templates/bkit-audit-accessibility.md
[bkit-install] core: docs/templates/bkit-audit-adoption.md
[bkit-install] core: docs/templates/bkit-audit-agents.md
[bkit-install] core: docs/templates/bkit-audit-aio-seo.md
[bkit-install] core: docs/templates/bkit-audit-analytics.md
[bkit-install] core: docs/templates/bkit-audit-annotations.md
[bkit-install] core: docs/templates/bkit-audit-app-performance.md
[bkit-install] core: docs/templates/bkit-audit-app-store.md
[bkit-install] core: docs/templates/bkit-audit-architecture.md
[bkit-install] core: docs/templates/bkit-audit-ci-performance.md
[bkit-install] core: docs/templates/bkit-audit-config.md
[bkit-install] core: docs/templates/bkit-audit-cost.md
[bkit-install] core: docs/templates/bkit-audit-coverage.md
[bkit-install] core: docs/templates/bkit-audit-database.md
[bkit-install] core: docs/templates/bkit-audit-dead-code.md
[bkit-install] core: docs/templates/bkit-audit-deferrals.md
[bkit-install] core: docs/templates/bkit-audit-dependencies.md
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
[bkit-install] core: docs/templates/bkit-audit-issues.md
[bkit-install] core: docs/templates/bkit-audit-llm.md
[bkit-install] core: docs/templates/bkit-audit-logs.md
[bkit-install] core: docs/templates/bkit-audit-models.md
[bkit-install] core: docs/templates/bkit-audit-privacy.md
[bkit-install] core: docs/templates/bkit-audit-prompts.md
[bkit-install] core: docs/templates/bkit-audit-red-team.md
[bkit-install] core: docs/templates/bkit-audit-reliability.md
[bkit-install] core: docs/templates/bkit-audit-repo.md
[bkit-install] core: docs/templates/bkit-audit-security.md
[bkit-install] core: docs/templates/bkit-audit-slop.md
[bkit-install] core: docs/templates/bkit-audit-testing.md
[bkit-install] core: docs/templates/bkit-audit-usability.md
[bkit-install] core: docs/templates/bkit-plan.md
[bkit-install] core: .gitignore
[bkit-install] core: .gitattributes
[bkit-install] core: .bkit/.env.example
[bkit-install] Running bkit docs pass
[bkit-install] core: .bkit/authoring.md
[bkit-install] core: .bkit/cloud.md
[bkit-install] core: .bkit/cli.md
[bkit-install] core: .bkit/comparison.md
[bkit-install] core: .bkit/install.md
[bkit-install] core: .bkit/jsonl.md
[bkit-install] core: .bkit/LICENSE.md
[bkit-install] core: .bkit/pipeline.md
[bkit-install] core: .bkit/providers.md
[bkit-install] core: .bkit/prompts.md
[bkit-install] core: .bkit/router.md
[bkit-install] core: .bkit/templates.md
[bkit-install] core: .bkit/trackers.md
[bkit-install] core: .bkit/workflows.md
[bkit-install] core: .bkit/README.md
[bkit-install] Optional tracker guide (.bkit/trackers.md § Set up the tracker): Follow `.bkit/trackers.md` § Set up the tracker to propose tracker adoption and, once I approve, create or reuse this project's "How to organise work in the tracker" issue and follow it.
[bkit-install] Running template copies pass
[bkit-install] template added: .bkit/templates/.claude/hooks/bkit-cloud-bootstrap.sh
[bkit-install] template added: .bkit/templates/.cursor/Dockerfile
[bkit-install] template added: .bkit/templates/.cursor/environment.json
[bkit-install] template added: .bkit/templates/.cursor/settings.json
[bkit-install] template added: .bkit/templates/.envrc
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml
[bkit-install] template added: .bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml
[bkit-install] template added: .bkit/templates/.github/dependabot.yml
[bkit-install] template added: .bkit/templates/.github/renovate.json5
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-ci.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-cloud.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-health.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-renovate.yml
[bkit-install] template added: .bkit/templates/.github/workflows/bkit-trivy.yml
[bkit-install] template added: .bkit/templates/.graphifyignore
[bkit-install] template added: .bkit/templates/.husky/post-merge
[bkit-install] template added: .bkit/templates/.husky/pre-commit
[bkit-install] template added: .bkit/templates/.husky/pre-push
[bkit-install] template added: .bkit/templates/.oxlintrc.json
[bkit-install] template added: .bkit/templates/.serena/project.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Filler.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Hedging.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/LLMSlop.yml
[bkit-install] template added: .bkit/templates/.vale/styles/Bkit/Verbose.yml
[bkit-install] template added: .bkit/templates/.vale.ini
[bkit-install] template added: .bkit/templates/context/bkit-cloudrun.md
[bkit-install] template added: .bkit/templates/context/bkit-expo.md
[bkit-install] template added: .bkit/templates/context/bkit-github.md
[bkit-install] template added: .bkit/templates/context/bkit-inngest.md
[bkit-install] template added: .bkit/templates/context/bkit-maestro.md
[bkit-install] template added: .bkit/templates/context/bkit-playwright.md
[bkit-install] template added: .bkit/templates/context/bkit-resend.md
[bkit-install] template added: .bkit/templates/context/bkit-sentry.md
[bkit-install] template added: .bkit/templates/context/bkit-serena.md
[bkit-install] template added: .bkit/templates/context/bkit-stripe.md
[bkit-install] template added: .bkit/templates/context/bkit-supabase.md
[bkit-install] template added: .bkit/templates/context/bkit-tavily.md
[bkit-install] template added: .bkit/templates/context/bkit-vercel.md
[bkit-install] template added: .bkit/templates/docs/architecture.md
[bkit-install] template added: .bkit/templates/docs/areas.md
[bkit-install] template added: .bkit/templates/docs/capabilities.md
[bkit-install] template added: .bkit/templates/docs/data-schema.md
[bkit-install] template added: .bkit/templates/docs/deployments.md
[bkit-install] template added: .bkit/templates/docs/design.md
[bkit-install] template added: .bkit/templates/docs/noise.md
[bkit-install] template added: .bkit/templates/docs/observability.md
[bkit-install] template added: .bkit/templates/docs/security.md
[bkit-install] template added: .bkit/templates/docs/setup.md
[bkit-install] template added: .bkit/templates/docs/technology.md
[bkit-install] template added: .bkit/templates/docs/testing.md
[bkit-install] template added: .bkit/templates/lintstagedrc.example.json
[bkit-install] template added: .bkit/templates/prettierignore.example
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-accepted-advisories.json
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-accepted-divergences.json
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-capstone.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-gate-changed.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-machine-lock.sh
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-test-awake.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-test-awake.test.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/bkit-unit-budget.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.mjs
[bkit-install] template added: .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.machine.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-disk-prune.mjs
[bkit-install] template added: .bkit/templates/scripts/cleanup/bkit-tmp-prune.mjs
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-drift-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-drift.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-eager-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-eager.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-embed.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-external-rules.json
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-imports.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-pre-push.sh
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-repair.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graph-surface.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify-graphml.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify-rollup.py
[bkit-install] template added: .bkit/templates/scripts/graphify/bkit-graphify.sh
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd-env.sh
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd.env.example
[bkit-install] template added: .bkit/templates/scripts/launchd/bkit-launchd.plist
[bkit-install] template added: .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs
[bkit-install] template added: .bkit/templates/scripts/secrets/bkit-secrets.config.mjs
[bkit-install] template added: .bkit/templates/scripts/secrets/bkit-secrets.mjs
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena-mcp.sh
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.antigravity.json
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.codex.toml
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.mcp.json
[bkit-install] template added: .bkit/templates/scripts/serena/bkit-serena.opencode.json
[bkit-install] template added: .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs
[bkit-install] template added: .bkit/templates/slop-scan.config.json
[bkit-install] template added: .bkit/templates/tracker/bkit-tracker-guide.md
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] payload link: .bkit/core
[bkit-install] payload link: .bkit/shared
[bkit-install] core: .bkit/allowlist.json
[bkit-install] write version pin: .bkit/version (6.3.0)

stdout | .bkit/core/engine/commands/install/check.integration.test.ts > dry-run-parity > check ≡ install writeset parity — --opencode=opencode-go (Task 2.2) > check --opencode writeset ≡ install --opencode writeset (tier-writer path-set equality)
[bkit-check] [dry-run] write: .opencode/agents/bkit-audit-generate.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-build-challenge-1.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-build-challenge-2.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-build-install-skills.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-build-plan-convert.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-build-plan-current.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-build-plan-gaps-remediate.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-build-plan-tasks.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-build-plan-tests.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-design-brainstorm-ideate-3.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-design-generate.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-design-organise.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-design-review-1.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-design-review-2.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-design-spike.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-design-update.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-plan-generate.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-plan-review-1.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-plan-review-2.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-plan-scope-check.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-plan-update.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-ship-conflict-resolve.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-ship-deferred-sweep.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-ship-update-docs.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-utility-compress-markdown.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-utility-update-decisions.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-utility-update-roadmap.md
[bkit-check] [dry-run] write: .opencode/agents/bkit-utility-update-tracker.md
[bkit-check] [dry-run] write: .opencode/commands/bkit-auto.md
[bkit-check] [dry-run] write: .opencode/commands/bkit-build.md
[bkit-check] [dry-run] write: .opencode/commands/bkit-debug.md
[bkit-check] [dry-run] write: .opencode/commands/bkit-design.md
[bkit-check] [dry-run] write: .opencode/commands/bkit-plan.md
[bkit-check] [dry-run] write: .opencode/commands/bkit-ship.md
[bkit-check] [dry-run] opencode: .opencode/opencode.json
[bkit-check] [dry-run] opencode: .opencode/plugin/bkit-gateguard.js
[bkit-check] [dry-run] opencode: .opencode/plugin/bkit-readguard.js
[bkit-check] [dry-run] opencode: .opencode/plugin/bkit-rules.js
[bkit-check] [dry-run] opencode: .opencode/plugin/bkit-guardrails.js
[bkit-install] write: .opencode/agents/bkit-audit-generate.md
[bkit-install] write: .opencode/agents/bkit-build-challenge-1.md
[bkit-install] write: .opencode/agents/bkit-build-challenge-2.md
[bkit-install] write: .opencode/agents/bkit-build-install-skills.md
[bkit-install] write: .opencode/agents/bkit-build-plan-convert.md
[bkit-install] write: .opencode/agents/bkit-build-plan-current.md
[bkit-install] write: .opencode/agents/bkit-build-plan-gaps-remediate.md
[bkit-install] write: .opencode/agents/bkit-build-plan-tasks.md
[bkit-install] write: .opencode/agents/bkit-build-plan-tests.md
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-3.md
[bkit-install] write: .opencode/agents/bkit-design-generate.md
[bkit-install] write: .opencode/agents/bkit-design-organise.md
[bkit-install] write: .opencode/agents/bkit-design-review-1.md
[bkit-install] write: .opencode/agents/bkit-design-review-2.md
[bkit-install] write: .opencode/agents/bkit-design-spike.md
[bkit-install] write: .opencode/agents/bkit-design-update.md
[bkit-install] write: .opencode/agents/bkit-plan-generate.md
[bkit-install] write: .opencode/agents/bkit-plan-review-1.md
[bkit-install] write: .opencode/agents/bkit-plan-review-2.md
[bkit-install] write: .opencode/agents/bkit-plan-scope-check.md
[bkit-install] write: .opencode/agents/bkit-plan-update.md
[bkit-install] write: .opencode/agents/bkit-ship-conflict-resolve.md
[bkit-install] write: .opencode/agents/bkit-ship-deferred-sweep.md
[bkit-install] write: .opencode/agents/bkit-ship-update-docs.md
[bkit-install] write: .opencode/agents/bkit-utility-compress-markdown.md
[bkit-install] write: .opencode/agents/bkit-utility-update-decisions.md
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
[bkit-install] write: .opencode/agents/bkit-utility-update-tracker.md
[bkit-install] write: .opencode/commands/bkit-auto.md
[bkit-install] write: .opencode/commands/bkit-build.md
[bkit-install] write: .opencode/commands/bkit-debug.md
[bkit-install] write: .opencode/commands/bkit-design.md
[bkit-install] write: .opencode/commands/bkit-plan.md
[bkit-install] write: .opencode/commands/bkit-ship.md
[bkit-install] opencode: .opencode/opencode.json
[bkit-install] opencode: .opencode/plugin/bkit-gateguard.js
[bkit-install] opencode: .opencode/plugin/bkit-readguard.js
[bkit-install] opencode: .opencode/plugin/bkit-rules.js
[bkit-install] opencode: .opencode/plugin/bkit-guardrails.js

 ❯ .bkit/core/engine/commands/install/check.integration.test.ts (41 tests | 4 failed) 70006ms
   ✓ #255 #8 — bkit check gates opencode drift (no false positives) (12)
     ✓ clean install (openrouter + github) → check exits 0, zero would-write drift 3072ms
     ✓ clean install (openrouter + linear) → check exits 0, zero would-write drift 2387ms
     ✓ clean install (openrouter + jira) → check exits 0, zero would-write drift 2334ms
     ✓ clean install (opencode-go gateway, opencode-go block keyed by provider) → check exits 0, no false drift 1897ms
     ✓ clean install (ollama, no tracker) → check exits 0, no false drift 1831ms
     ✓ dropped permission block in opencode.json → check exits 1 (drift detected) 1694ms
     ✓ tampered gateguard.js INSIDE the managed block → check exits 1 (drift detected) 1709ms
     ✓ tampered gateguard.js OUTSIDE the managed block → check exits 0 (consumer-owned) 1894ms
     ✓ tampered agent mirror content → check exits 1 (writeset drift) 2143ms
     ✓ consumer-added extra key in opencode.json → check exits 0 (deep-contain, not drift) 2042ms
     ✓ opencode installed but no provider recorded → check exits 1 and names the fix 1765ms
     ✓ a consumer with no opencode host at all is not failed for a missing provider 2392ms
   ✓ #1053 — bkit check fails on a wrong entry for a rendered output (1)
     ✓ a wrong entry for a rendered mirror fails check and names the file, a wrong package.json entry does not 4114ms
   ✓ bkit check — antigravity detected from any plugin file (1)
     ✓ deleted plugin.json + neutered guardrails command + deleted guardrails hook → check exits 1 naming each 4467ms
   ❯ #1041 — host-neutral MCP and drift checks (4)
     × opencode-only github install with BKIT_GH_TOKEN unset reports gh-mcp-token-unset-shell 2097ms
     × cursor-only board install without the projects toolset names .cursor/mcp.json 3050ms
     × codex hooks.json drift names the file and missing keys 2767ms
     × antigravity hooks.json and GEMINI.md drift are both explained 2701ms
   ✓ check-owned-hooks (11)
     ✓ findMissingOwnedHooks (5)
       ✓ requires the hook files of each installed host, and only those 3ms
       ✓ a host that is not installed is not required 3ms
       ✓ present files are not reported 5ms
       ✓ never requires bkit-cloud-bootstrap.sh — it is a copy-and-own template 3ms
       ✓ detectOwnedHookMissing is a blocker naming every missing file, null when none 3ms
     ✓ bkit check — exit code on a missing owned hook (6)
       ✓ clean install → check exits 0 1040ms
       ✓ missing .claude/hooks/bkit-guardrails.cjs → check exits 1 and names it 1072ms
       ✓ missing .cursor/hooks/bkit-gateguard.cjs → check exits 1 and names it 1079ms
       ✓ missing .codex/hooks/bkit-guardrails.cjs → check exits 1 and names it 1064ms
       ✓ missing .opencode/plugin/bkit-gateguard.js → check exits 1 and names it 976ms
       ✓ claude host without the cloud module → no bkit-cloud-bootstrap.sh required 1903ms
   ✓ dry-run-parity (6)
     ✓ check ≡ install writeset parity — claude (cross-module parity, v4-3) (1)
       ✓ check --claude writeset ≡ install --claude writeset 412ms
     ✓ check ≡ install writeset parity — core (cross-module parity, v4-3) (1)
       ✓ check --core writeset ≡ install --core writeset 315ms
     ✓ check ≡ install writeset parity — cloud=claude (dry-run parity, T1.10) (1)
       ✓ check --cloud=claude writeset ≡ install --cloud=claude writeset 349ms
     ✓ check ≡ install writeset parity — cloud=cursor (dry-run parity, T1.10) (1)
       ✓ check --cloud=cursor writeset ≡ install --cloud=cursor writeset 331ms
     ✓ check ≡ install writeset parity — cloud=opencode (dry-run parity, #245) (1)
       ✓ check --cloud=opencode writeset ≡ install --cloud=opencode writeset 317ms
     ✓ check ≡ install writeset parity — --opencode=opencode-go (Task 2.2) (1)
       ✓ check --opencode writeset ≡ install --opencode writeset (tier-writer path-set equality) 71ms
   ✓ Scenario 4 — stale consumer prompts.md tolerated on upgrade (1)
     ✓ bkit check with stale consumer prompts.md does not emit Missing model lookup 947ms
   ✓ Scenario: bkit check stale-marker gate is branch-scoped (#256) (2)
     ✓ on main: hard-fails (exit 1) and names the bkit-managed-stale BLOCKER 1029ms
     ✓ on a feature branch: surfaces a non-blocking ADVISORY, no marker-drift hard-fail line 895ms
   ✓ cloud bootstrap fingerprint compare — adoption signal (1)
     ✓ bkit check reports a stale adopted cloud bootstrap with the template block to copy 834ms
   ✓ bkit.autoCompactWindow — check drift summary and upgrade sync (2)
     ✓ changing bkit.autoCompactWindow triggers drift and prints the summary line until upgrade 5638ms
     ✓ bkit check omits the autoCompactWindow summary line on mixed, missing or orphan drift 6100ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/install/check.integration.test.ts > #1041 — host-neutral MCP and drift checks > opencode-only github install with BKIT_GH_TOKEN unset reports gh-mcp-token-unset-shell
AssertionError: expected '[bkit-check] Running in check (dry-ru…' to contain 'gh-mcp-token-unset-shell'

- Expected
+ Received

- gh-mcp-token-unset-shell
+ [bkit-check] Running in check (dry-run) mode
+ [bkit-check] [dry-run] Running core payload pass
+ [bkit-check] [dry-run] Running bkit docs pass
+ [bkit-check] [dry-run] Running template copies pass
+ [bkit-check] 0 write(s) would occur.
+ [bkit] What's new in v6.3.0: [6.3.0] — 2026-12-08
+ Added, Changed, Fixed, Upgrade Notes
+
+ ==========================================================
+ bkit advisories
+ ==========================================================
+
+ 11 finding(s) — 0 blocker, 11 advisory.
+
+ INSTRUCTIONS FOR AN AI AGENT — copy this file (or specific items) into a coding assistant to apply each item. Each ACTION is self-contained.
+
+ --- 1/11 [advisory] context-fetch-missing ---
+ Detect: `.agents/context.md` has the bkit-managed block but no `<!-- context-fetch:start [name] --> ... <!-- context-fetch:end -->` block after `<!-- bkit:end -->`. `/bkit-debug` runs every block in that consumer section — with none, no runtime-log artifact is produced.
+ Action: Copy the blocks of a provider file in `.bkit/templates/context/` (e.g. `bkit-vercel.md`, `bkit-supabase.md`; index in `.bkit/templates.md` § Context-fetch blocks) and paste them after `<!-- bkit:end -->`, then set its env vars. REQUIRED: set the block's non-secret selector (e.g. `VERCEL_SCOPE` / `SUPABASE_PROJECT_ID`) by uncommenting the assignment line at the top of the copied block — committing it there is what makes the block run in headless cloud agents, which never read `.bkit/.env`. For cloud `/bkit-debug`, also set the secret tokens (`VERCEL_TOKEN` / `SUPABASE_ACCESS_TOKEN`) in your Claude/Cursor dashboard (or GitHub Actions secrets) and authenticate non-interactively (env tokens, never `vercel login`). Each block self-gates (missing CLI / token => a `[context-fetch:<name>] skipped — …` stderr breadcrumb, not an error), so enable only the sources you use; add your own block for any other log backend (`gcloud` / `aws` / `datadog`). Keep blocks read-only and idempotent — the agent customises severity / freshness / limit / target environment (e.g. Vercel preview vs production) at run-time.
+
+ --- 2/11 [advisory] gate-missing-called-scripts ---
+ Detect: The bkit:gate scripts call scripts package.json does not declare: `bkit:lint:prose`, `bkit:slop:delta`, `build`, `format:check`, `lint`, `test`, `typecheck`.
+ Action: Every bkit workflow runs a `bkit:gate*` script, so a missing link fails the whole gate. Add `bkit:lint:prose`, `bkit:slop:delta`, `build`, `format:check`, `lint`, `test`, `typecheck` to package.json (`.bkit/templates.md` lists the tool scripts and the devDeps they need), or edit the `bkit:gate*` scripts to drop what this repo does not have.
+
+ Gate contents (`.bkit/workflows.md` § Local gate scripts): every gate but `bkit:gate:static-unit-integration-e2e` and `bkit:gate:static-unit-integration-e2e-live` runs on a push or inside `/bkit-build`, so it MUST NOT run tests that need a deployed boundary or remote service; local services (a database in Docker) are fine.
+
+ --- 3/11 [advisory] test-file-script-missing ---
+ Detect: package.json does not declare `bkit:test:file`, so `/bkit-build` cannot check that each task's tests fail before its code is written.
+ Action: Add `bkit:test:file` to package.json: it runs the ONE test file bkit appends as its argument (repo-relative path) and writes a JUnit report to the path in `$BKIT_TEST_REPORT`. Vitest example:
+
+     "bkit:test:file": "vitest run --reporter=default --reporter=junit --outputFile.junit=\"$BKIT_TEST_REPORT\""
+
+ jest reads a bare path as a regex, so a folder such as `(tabs)` matches no file: pass `--runTestsByPath`. Call the runner directly, not through a task runner that caches results or runs dependent packages first. A monorepo routes the path to the package and config that own it.
+
+ --- 4/11 [advisory] gate-changed-script-missing ---
+ Detect: package.json does not declare `bkit:gate:changed`, so `/bkit-build` and `/bkit-debug` agents run a whole gate (`bkit:gate:static` or `bkit:gate:static-unit`) after every change instead of checking only what changed.
+ Action: Add `bkit:gate:changed` to package.json. `bkit tests changed` calls it with the changed files as its arguments (repo-relative paths: uncommitted, untracked and committed since the step began; deleted files left out) and never with none. It runs the tests that import those files, the tests that name their paths, and the static checks (lint, format, typecheck) on those files, exiting 0 when clean. Vitest + ESLint example, with `scripts/gate-changed.sh` holding `vitest related --run "$@" && eslint --max-warnings=0 --no-error-on-unmatched-pattern "$@" && prettier --check --ignore-unknown "$@"`:
+
+     "bkit:gate:changed": "sh scripts/gate-changed.sh"
+
+ `vitest related` finds only importers; also run the tests that read a changed file by its path (a text search of the test files for each path). For a copy-and-own reference with commented monorepo, multi-runner batching, runner-config widening and scoped integration examples, see `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`. The orchestrator's group gate, pre-push and CI still run the whole gates. To keep the whole gate on every change, add `gate-changed-script-missing` to `bkit.advisories.ignore` in package.json.
+
+ Gate contents (`.bkit/workflows.md` § Local gate scripts): every gate but `bkit:gate:static-unit-integration-e2e` and `bkit:gate:static-unit-integration-e2e-live` runs on a push or inside `/bkit-build`, so it MUST NOT run tests that need a deployed boundary or remote service; local services (a database in Docker) are fine.
+
+ --- 5/11 [advisory] opencode-setup ---
+ Detect: opencode host installed (provider: openrouter). The opencode CLI and your provider credentials are required before running agents.
+ Action: opencode setup for provider "openrouter":
+
+   1. Set BKIT_OPENROUTER_API_KEY in your environment / .bkit/.env:
+      BKIT_OPENROUTER_API_KEY=<your-api-key>
+   2. Provider base URL is pre-seeded: https://openrouter.ai/api/v1.
+   3. Launch opencode: `opencode` (CLI, reads .opencode/opencode.json automatically), or
+      `bkit opencode` to launch the desktop app with .bkit/.env merged into its environment.
+      macOS GUI apps launched from the Dock/Finder do not inherit the login-shell / direnv
+      env — {env:KEY} placeholders in opencode.json resolve empty without this. Quit the
+      running app first (a running instance ignores the new env).
+   4. Model IDs: all four providers (openrouter, ollama, opencode-zen, opencode-go) install ready-to-run curated per-agent pins. Re-pin any agent via .bkit/prompts.md § Model Overrides or by probing the provider's live /v1/models — see .bkit/providers.md § Provider models. NOTE: every ollama pin (deepseek-v4.1-flash:1017) needs a paid Ollama plan. opencode-go pins (deepseek-v4.1-flash, gemini-4-argon) — prefer pins that stay within the Go 5h usage window; opencode-zen pins are existence-validated via models.dev (the /zen/v1/models REST probe cannot see Go-only models — models.dev is the source of truth).
+   5. Verify with: `bkit doctor` (credentials + tools) and `bkit status` (installed hosts + providers).
+
+ --- 6/11 [advisory] tracker-setup-github ---
+ Detect: bkit tracker is configured as `github`. GitHub Issues + Projects v2 is the active tracker.
+ Action: GitHub tracker: the GitHub MCP server authenticates with `BKIT_GH_TOKEN` (fine-grained PAT for one owner, classic PAT across owners) — set it in `.bkit/.env`, then `direnv allow`. Unset → every tracker and PR MCP call fails. The `gh` CLI signs in separately: run `gh auth login` once. Ensure the `github` MCP server is configured in `.mcp.json` and `.cursor/mcp.json`.
+
+ --- 7/11 [advisory] github-project-board-sync-unconfigured ---
+ Detect: GitHub tracker is active but Projects v2 board status sync is not fully configured: `bkit.tracker.github.project` is empty or absent in package.json. Board sync silently no-ops — workflows never reflect phase on the project board.
+ Action: Board status sync is optional (workflows never gate on it) but invisible when half-configured. All three prerequisites are required:
+
+ 1. Add the board's URL to package.json, as the browser shows it on the board (`/orgs/<org>/…` for an organization board, `/users/<login>/…` for a personal one; a trailing `/views/<n>` is fine):
+
+        "bkit": {
+          "tracker": {
+            "github": { "project": "https://github.com/orgs/<org>/projects/<number>" }
+          }
+        }
+
+    Workflows set the board's Status field by option name: `In progress` when a phase starts, `In review` at hand-off. A board whose Status options are named differently sets `"progress"` and `"review"` beside `"project"` to its own names.
+
+ 2. Ensure the root `.mcp.json` github server enables the `projects` toolset:
+
+        "X-MCP-Toolsets": "context,issues,pull_requests,repos,users,projects,actions"
+
+ 3. The `BKIT_GH_TOKEN` PAT needs Projects read & write (repo scope is not enough): a fine-grained PAT gets it as an organization permission, so it reaches organization boards only; a classic PAT with the `project` scope reaches organization and personal boards.
+
+ To opt out and silence this advisory, set `bkit.tracker.github.project` to `false` in package.json.
+
+ --- 8/11 [advisory] project-docs-missing ---
+ Detect: No project document covers: docs/technology.md, docs/design.md, docs/architecture.md, docs/setup.md, docs/security.md, docs/testing.md, docs/observability.md, docs/data-schema.md, docs/deployments.md, docs/noise.md.
+ Action: Copy the starter for each topic you want from `.bkit/templates/docs/` into `docs/`, fill it in from the repository, and add its row to `## Project Documents` in .agents/docs.md. A document you already keep elsewhere counts: index it with `Equivalent to <recommended path>` in its Scope cell. Skip topics that do not apply. Fill the docs in the order of .bkit/templates.md § Project docs — adoption order.
+
+ --- 9/11 [advisory] project-docs-unpopulated ---
+ Detect: These project documents are empty, still hold only the shipped starter text, or still open with the starter's introduction: docs/areas.md.
+ Action: Replace the placeholders in docs/areas.md with project facts taken from the repository, then delete the introduction above the title. Or index an equivalent document that already holds the facts (`Equivalent to <recommended path>` in the Scope cell of .agents/docs.md). Agents warn about these topics until the text changes. Fill the docs in the order of .bkit/templates.md § Project docs — adoption order.
+
+ --- 10/11 [advisory] vale-package-not-synced ---
+ Detect: vale is on PATH but the repo has no .vale.ini and .vale/styles/write-good/ is absent — prose linting does not run.
+ Action: Adopt bkit's Vale template first: copy .bkit/templates/.vale.ini to .vale.ini and .bkit/templates/.vale/styles/Bkit/*.yml to .vale/styles/Bkit/. Then run `vale sync` (one-time per repo) to download the write-good package the copied .vale.ini names. `vale sync` reads its package list from .vale.ini, so it cannot fetch write-good before that file exists.
+
+ --- 11/11 [advisory] mcp-env-missing-dotenv ---
+ Detect: .bkit/.env.example exists but .bkit/.env does not. MCP servers and agent tooling will not have access to BKIT_GH_TOKEN.
+ Action: [mcp-env] Copy .bkit/.env.example to .bkit/.env and fill in your tokens (BKIT_GH_TOKEN) — in a git worktree, copy the main checkout's .bkit/.env instead, or run `bkit worktrees setup` to link it. Then run `direnv allow` to auto-export them into your shell. .bkit/.env is gitignored and safe to commit-skip.
+
+ --- Setup tips ---
+ Things not set up yet, most useful first. For the person: each tip says what goes wrong today and a sentence to ask your agent. For an AI agent: follow each tip's Agent steps unless the person declines it. Silence a tip by adding its id to `bkit.advisories.ignore` in package.json; `bkit-upgrade` cannot be silenced. Full template catalogue: .bkit/templates.md.
+
+ 1. Give bkit its GitHub token (gh-mcp)
+    You chose GitHub as your tracker, but bkit has no GitHub token, so every attempt to read an issue or open a pull request will fail. Add the token.
+    Why: Choosing GitHub only tells bkit where your issues live. The token is what lets it actually sign in. Without it the setting looks right but nothing works, which is confusing to track down.
+    Ask your agent: "Add my GitHub token as `BKIT_GH_TOKEN` in .bkit/.env, check .mcp.json has the `github` server, then run `direnv allow` and tell me to restart the editor."
+    Agent steps: `.bkit/install.md` § Local env setup. The `github` server entry belongs in `.mcp.json` / `.cursor/mcp.json` (`.bkit/cloud.md` § MCP issue-tracker integration).
+
+ 2. Create bkit's private settings file (bkit-env)
+    bkit's private settings file (.bkit/.env) is missing or has blank entries, so nothing that needs to sign in can. Create it and fill it in.
+    Why: This one file holds the sign-in tokens every bkit tool reads. It's never shared or committed. Most other tips depend on it, so do this one early.
+    Ask your agent: "Copy .bkit/.env.example to .bkit/.env and tell me which values I need to fill in."
+    Agent steps: `.bkit/install.md` § Local env setup.
+
+ 3. Let agents look code up directly (serena)
+    Agents are finding code by searching for words, which is slower, costs more, and misses things. Set up Serena so they can look code up directly.
+    Why: Serena lets agents look up code the way your editor does ("where is this defined, and what uses it?") instead of guessing from text search and reading whole files. That means fewer accidental changes, fewer rounds of you correcting them, and lower running costs because they read less. It can only look things up, never change your files.
+    Ask your agent: "Run `brew install uv` and `uv tool install -p 3.13 serena-agent`, copy .bkit/templates/.serena/project.yml to .serena/project.yml and .bkit/templates/scripts/serena/ to scripts/serena/, then merge `mcp.serena` from scripts/serena/bkit-serena.opencode.json into .opencode/opencode.json (details: .bkit/templates.md § Serena)."
+    Agent steps: `.bkit/templates.md` § Serena.
+
+ 4. Automatic checks on every change (ci-workflow)
+    Nothing checks your changes automatically before they're merged, so broken code can land unnoticed. Add bkit's check workflow.
+    Why: This runs your tests and checks on GitHub every time something changes, and bkit's ship step waits for it to pass before merging. Without it, "shipped" only means "merged", not "checked".
+    Ask your agent: "Copy .bkit/templates/.github/workflows/bkit-ci.yml to .github/workflows/<the file package.json `bkit.testing.ciWorkflow` names; default bkit-ci.yml>, replace `main` and `{{NODE_VERSION}}` in it with my default branch and Node major version, and add the `typecheck`, `lint`, `format:check`, `bkit:lint:prose`, `bkit:slop:delta` and `test` scripts to package.json as listed in .bkit/templates.md § Gate tool scripts."
+    Agent steps: `.bkit/templates.md` § CI workflow and § Gate tool scripts.
+
+ 5. Catch problems before they leave your machine (husky)
+    Mistakes are only caught after changes reach GitHub. Add the local checks so they're caught the moment a change is saved to git.
+    Why: These run the same checks on your own computer, in seconds, whenever a change is committed or pushed. Without them you find out minutes later from a failed build, after the agent has moved on and fixing it costs more.
+    Ask your agent: "Run `pnpm add -D husky`, add `"prepare": "husky"` to the package.json scripts, copy .bkit/templates/.husky/pre-commit and .bkit/templates/.husky/pre-push to .husky/, and run `chmod +x .husky/pre-commit .husky/pre-push`."
+    Agent steps: `.bkit/templates.md` § Git hooks.
+
+ 6. Consistent formatting (prettier)
+    There's no shared formatting setup, so reviews fill up with spacing changes that hide the real ones. Add Prettier with bkit's ignore file.
+    Why: Prettier (a code formatter) makes every file follow the same layout. bkit's ignore file stops it reformatting bkit's own files, which would otherwise show up as false changes every time bkit updates.
+    Ask your agent: "Copy .bkit/templates/prettierignore.example to .prettierignore first, then run `pnpm add -D prettier` and add `"format:check": "prettier --check ."` to the package.json scripts."
+    Agent steps: `.bkit/templates.md` § Prettier.
+
+ 7. Catch junk code (slop-scan)
+    Nothing catches the junk code AI tends to write. Add slop-scan so new junk gets flagged before it's merged.
+    Why: Filler and dead code look fine when you skim a change, so they pile up unnoticed until the codebase is hard to trust. slop-scan flags only new problems, so it won't bury you in old ones.
+    Ask your agent: "Run `pnpm add -D slop-scan`, copy .bkit/templates/slop-scan.config.json to slop-scan.config.json and .bkit/templates/scripts/slop/ to scripts/slop/, and add `"lint:slop": "slop-scan scan ."` and `"bkit:slop:delta": "bkit ci slop"` to the package.json scripts."
+    Agent steps: `.bkit/templates.md` § slop-scan.
+
+ 8. Keep written docs tight (vale)
+    Nothing checks the project's written docs, so they slowly fill with vague, padded wording that agents then have to read. Add Vale.
+    Why: Agents read your docs and instructions on every run. Padded writing costs time and money every time it's read, and vague rules get followed vaguely. Vale (a writing checker) flags it.
+    Ask your agent: "Run `brew install vale`, copy .bkit/templates/.vale.ini to .vale.ini and .bkit/templates/.vale/styles/Bkit/ to .vale/styles/Bkit/, then run `vale sync`."
+    Agent steps: `.bkit/templates.md` § Vale.
+
+ 9. Quick tidy-up on commit (lint-staged)
+    The commit check has nothing to run. Add lint-staged so it tidies just the files you're committing.
+    Why: It formats only the handful of files in each change, in about a second. Without it the commit check either does nothing or is slow enough that people start skipping it.
+    Ask your agent: "Run `pnpm add -D lint-staged prettier` and copy .bkit/templates/lintstagedrc.example.json to .lintstagedrc.json."
+    Agent steps: `.bkit/templates.md` § lint-staged.
+
+ 10. Let debugging see real errors (context-fetch)
+    When something breaks, the debug workflow can't see your live error reports or logs, so it has to guess from the code. Connect the services you use.
+    Why: This lets /bkit-debug read the actual errors from your error tracker, hosting and database. Without it the agent works from guesses, and real problems stay hidden because nothing brings in the evidence.
+    Ask your agent: "Copy the blocks for the services this project uses from .bkit/templates/context/ into .agents/context.md, below the `<!-- bkit:end -->` line, then tell me which tokens to add to .bkit/.env."
+    Agent steps: `.bkit/templates.md` § Context-fetch blocks.
+
+ 11. Keep passwords the same everywhere (secrets-sync)
+    Your deployment passwords are updated by hand in each service. Add bkit's sync tool so they're set in one place and copied everywhere.
+    Why: The same password usually lives in several places: your hosting, your database, GitHub. When one falls out of step you get "works for me, broken in production", the slowest kind of bug to find. This keeps them matching and proves it without showing any values.
+    Ask your agent: "Copy .bkit/templates/scripts/secrets/ to scripts/secrets/, fill in scripts/secrets/bkit-secrets.config.mjs for the services this project uses, then run `node scripts/secrets/bkit-secrets.mjs sync --dry-run`."
+    Agent steps: `.bkit/templates.md` § Secrets sync.
+
+ 12. Issue forms (issue-forms)
+    Optional: add issue forms so every new issue asks for what the agent reads first.
+    Why: Each workflow starts from the issue. A form for an idea, a well-defined change or a bug asks for the problem, what done looks like, or the steps to reproduce. Without one, issues often arrive as a title and a line, and the agent has to guess.
+    Ask your agent: "Copy .bkit/templates/.github/ISSUE_TEMPLATE/ to .github/ISSUE_TEMPLATE/ and commit it to the default branch."
+    Agent steps: `.bkit/templates.md` § Issue forms.
+
+ 13. A map of the code (graphify)
+    Optional: add graphify to keep an up-to-date map of how your code fits together.
+    Why: With a map, agents check what already exists before building it again. Without one, agents and reviews work out the structure from scratch each time. That's slower, and it's easy to miss how one change ripples into another part of the code.
+    Ask your agent: "Run `uv tool install "graphifyy[sql]"`, copy .bkit/templates/scripts/graphify/ to scripts/graphify/ and .bkit/templates/.graphifyignore to .graphifyignore, then add the graph scripts to package.json as listed in .bkit/templates.md § graphify."
+    Agent steps: `.bkit/templates.md` § graphify.
+
+ 14. Project docs (project-docs)
+    Fill the project docs in waves, because each doc reads facts the earlier ones record.
+    Why: Agents read your architecture, testing and security docs before they plan and build. A doc that is missing or still holds the starter text gives them nothing to go on, so they guess from the code each time.
+    Caution: Ignoring either the missing-doc advisory or the unfilled-doc advisory also silences this tip and the other advisory.
+    Ask your agent: "Fill in my project docs in the order of .bkit/templates.md § Project docs — adoption order: copy each missing starter from .bkit/templates/docs/ to docs/, fill it from the repository, and add its row to .agents/docs.md."
+    Agent steps: `.bkit/templates.md` § Project docs — adoption order.
+
+ 15. Project goals (project-goals)
+    Agents have rules but no goals, so when two options both fit the rules they choose by guesswork. Write down what this project optimises for.
+    Why: Design and plan agents choose between options on every run. The rules say what is allowed, not what matters most here, so each agent weighs speed, cost and polish its own way.
+    Ask your agent: "Fill the `## Project Goals` section that already exists in .agents/rules.md instead of adding a second one, with a few goals in priority order. Ask me what this project optimises for first."
+    Agent steps: `.bkit/prompts.md` § Special Behaviors, where the Project Goals row sits.
+
+ 16. Readable table changes (prettier-tables)
+    Optional: if your docs have tables, add this so editing one cell doesn't show the whole table as changed.
+    Why: Changing one cell normally reformats the whole table, so a one-word edit looks like a page of changes and reviewers can't see what actually moved.
+    Ask your agent: "Copy .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs to scripts/prettier/ and run `node scripts/prettier/bkit-insert-ignore.mjs`."
+    Agent steps: `.bkit/templates.md` § Prettier tables.
+
+ 17. Tokens for apps opened from the Dock (launchd)
+    On a Mac, apps opened from the Dock don't see your sign-in tokens, so they start signed out even though the same thing works in the terminal. Add bkit's loader.
+    Why: The terminal loads your tokens, but apps started from the Dock or Finder skip that step. This one-time setup gives those apps the tokens too.
+    Ask your agent: "Copy .bkit/templates/scripts/launchd/bkit-launchd-env.sh to scripts/launchd/, .bkit/templates/scripts/launchd/bkit-launchd.env.example to ~/.config/bkit/launchd.env and .bkit/templates/scripts/launchd/bkit-launchd.plist to ~/Library/LaunchAgents/ai.bkit.launchd.plist (fill in its paths), then run `launchctl bootstrap gui/$UID ~/Library/LaunchAgents/ai.bkit.launchd.plist`."
+    Agent steps: `.bkit/templates.md` § Launchd GUI environment.
+
+ ==========================================================
+
+ [bkit-check] Wrote .bkit/advisories.md (11 items).
+
+

 ❯ .bkit/core/engine/commands/install/check.integration.test.ts:331:33
    329|     () => {
    330|       expect(runBkit(["install", "--opencode=openrouter", "--tracker=g…
    331|       expect(runCheckNoToken()).toContain("gh-mcp-token-unset-shell");
       |                                 ^
    332|     },
    333|     localLimit(180_000),

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/commands/install/check.integration.test.ts > #1041 — host-neutral MCP and drift checks > cursor-only board install without the projects toolset names .cursor/mcp.json
AssertionError: expected '[bkit-check] Running in check (dry-ru…' to contain 'github-project-board-sync-unconfigured'

- Expected
+ Received

- github-project-board-sync-unconfigured
+ [bkit-check] Running in check (dry-run) mode
+ [bkit-check] [dry-run] Running core payload pass
+ [bkit-check] [dry-run] Running bkit docs pass
+ [bkit-check] [dry-run] Running template copies pass
+ [bkit-check] [dry-run] core: added bkit.tracker.github.progress, bkit.tracker.github.review to package.json
+ [bkit-check] [dry-run] cursor: .cursor/mcp.json
+ [bkit-check] [dry-run] write version pin: .bkit/version (6.3.0)
+ [bkit-check] 3 write(s) would occur.
+ [bkit] What's new in v6.3.0: [6.3.0] — 2026-12-08
+ Added, Changed, Fixed, Upgrade Notes
+
+ ==========================================================
+ bkit advisories
+ ==========================================================
+
+ 12 finding(s) — 0 blocker, 12 advisory.
+
+ INSTRUCTIONS FOR AN AI AGENT — copy this file (or specific items) into a coding assistant to apply each item. Each ACTION is self-contained.
+
+ --- 1/12 [advisory] context-fetch-missing ---
+ Detect: `.agents/context.md` has the bkit-managed block but no `<!-- context-fetch:start [name] --> ... <!-- context-fetch:end -->` block after `<!-- bkit:end -->`. `/bkit-debug` runs every block in that consumer section — with none, no runtime-log artifact is produced.
+ Action: Copy the blocks of a provider file in `.bkit/templates/context/` (e.g. `bkit-vercel.md`, `bkit-supabase.md`; index in `.bkit/templates.md` § Context-fetch blocks) and paste them after `<!-- bkit:end -->`, then set its env vars. REQUIRED: set the block's non-secret selector (e.g. `VERCEL_SCOPE` / `SUPABASE_PROJECT_ID`) by uncommenting the assignment line at the top of the copied block — committing it there is what makes the block run in headless cloud agents, which never read `.bkit/.env`. For cloud `/bkit-debug`, also set the secret tokens (`VERCEL_TOKEN` / `SUPABASE_ACCESS_TOKEN`) in your Claude/Cursor dashboard (or GitHub Actions secrets) and authenticate non-interactively (env tokens, never `vercel login`). Each block self-gates (missing CLI / token => a `[context-fetch:<name>] skipped — …` stderr breadcrumb, not an error), so enable only the sources you use; add your own block for any other log backend (`gcloud` / `aws` / `datadog`). Keep blocks read-only and idempotent — the agent customises severity / freshness / limit / target environment (e.g. Vercel preview vs production) at run-time.
+
+ --- 2/12 [advisory] gate-missing-called-scripts ---
+ Detect: The bkit:gate scripts call scripts package.json does not declare: `bkit:lint:prose`, `bkit:slop:delta`, `build`, `format:check`, `lint`, `test`, `typecheck`.
+ Action: Every bkit workflow runs a `bkit:gate*` script, so a missing link fails the whole gate. Add `bkit:lint:prose`, `bkit:slop:delta`, `build`, `format:check`, `lint`, `test`, `typecheck` to package.json (`.bkit/templates.md` lists the tool scripts and the devDeps they need), or edit the `bkit:gate*` scripts to drop what this repo does not have.
+
+ Gate contents (`.bkit/workflows.md` § Local gate scripts): every gate but `bkit:gate:static-unit-integration-e2e` and `bkit:gate:static-unit-integration-e2e-live` runs on a push or inside `/bkit-build`, so it MUST NOT run tests that need a deployed boundary or remote service; local services (a database in Docker) are fine.
+
+ --- 3/12 [advisory] test-file-script-missing ---
+ Detect: package.json does not declare `bkit:test:file`, so `/bkit-build` cannot check that each task's tests fail before its code is written.
+ Action: Add `bkit:test:file` to package.json: it runs the ONE test file bkit appends as its argument (repo-relative path) and writes a JUnit report to the path in `$BKIT_TEST_REPORT`. Vitest example:
+
+     "bkit:test:file": "vitest run --reporter=default --reporter=junit --outputFile.junit=\"$BKIT_TEST_REPORT\""
+
+ jest reads a bare path as a regex, so a folder such as `(tabs)` matches no file: pass `--runTestsByPath`. Call the runner directly, not through a task runner that caches results or runs dependent packages first. A monorepo routes the path to the package and config that own it.
+
+ --- 4/12 [advisory] gate-changed-script-missing ---
+ Detect: package.json does not declare `bkit:gate:changed`, so `/bkit-build` and `/bkit-debug` agents run a whole gate (`bkit:gate:static` or `bkit:gate:static-unit`) after every change instead of checking only what changed.
+ Action: Add `bkit:gate:changed` to package.json. `bkit tests changed` calls it with the changed files as its arguments (repo-relative paths: uncommitted, untracked and committed since the step began; deleted files left out) and never with none. It runs the tests that import those files, the tests that name their paths, and the static checks (lint, format, typecheck) on those files, exiting 0 when clean. Vitest + ESLint example, with `scripts/gate-changed.sh` holding `vitest related --run "$@" && eslint --max-warnings=0 --no-error-on-unmatched-pattern "$@" && prettier --check --ignore-unknown "$@"`:
+
+     "bkit:gate:changed": "sh scripts/gate-changed.sh"
+
+ `vitest related` finds only importers; also run the tests that read a changed file by its path (a text search of the test files for each path). For a copy-and-own reference with commented monorepo, multi-runner batching, runner-config widening and scoped integration examples, see `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`. The orchestrator's group gate, pre-push and CI still run the whole gates. To keep the whole gate on every change, add `gate-changed-script-missing` to `bkit.advisories.ignore` in package.json.
+
+ Gate contents (`.bkit/workflows.md` § Local gate scripts): every gate but `bkit:gate:static-unit-integration-e2e` and `bkit:gate:static-unit-integration-e2e-live` runs on a push or inside `/bkit-build`, so it MUST NOT run tests that need a deployed boundary or remote service; local services (a database in Docker) are fine.
+
+ --- 5/12 [advisory] cursor-gui-isolation ---
+ Detect: Cursor's MCP token placeholders (${BKIT_GH_TOKEN}, …) resolve from process.env. Dock/Finder-launched Cursor does not inherit the login-shell / direnv env.
+ Action: [cursor] Use `bkit cursor` to launch Cursor — it execs the binary directly with .bkit/.env merged into the environment so MCP tokens resolve correctly. Quit Cursor first (a running instance will not see the new env). Alternative: `launchctl setenv BKIT_GH_TOKEN "$BKIT_GH_TOKEN"` (session-scoped; must re-run after reboot) then relaunch from Dock.
+
+ --- 6/12 [advisory] gh-mcp-token-unset-shell ---
+ Detect: BKIT_GH_TOKEN is not set in the shell environment (undefined). The GitHub MCP server authenticates with `Authorization: Bearer ${BKIT_GH_TOKEN}` — without it, every tracker, PR, and board MCP call fails to connect.
+ Action: Set BKIT_GH_TOKEN in .bkit/.env (canonical local-secrets file, gitignored), then `direnv allow` and restart your editor so MCP servers pick it up:
+
+     cp .bkit/.env.example .bkit/.env       # if not already done
+     # edit .bkit/.env — set BKIT_GH_TOKEN=<PAT>
+     direnv allow
+
+ Use a fine-grained PAT when every target repo sits under one owner (Contents, Pull requests, Issues, and Actions read & write, plus organization-scoped Projects read & write if you use board sync); use a classic PAT when one token must span owners (scopes repo / workflow / read:org / project / security_events). Generate at: https://github.com/settings/personal-access-tokens (fine-grained) or https://github.com/settings/tokens (classic). In cloud sessions (Claude Code web / Cursor Cloud Agents / Codex Cloud) set BKIT_GH_TOKEN in the dashboard env vars instead — repo files are not read for secrets there.
+
+ --- 7/12 [advisory] tracker-setup-github ---
+ Detect: bkit tracker is configured as `github`. GitHub Issues + Projects v2 is the active tracker.
+ Action: GitHub tracker: the GitHub MCP server authenticates with `BKIT_GH_TOKEN` (fine-grained PAT for one owner, classic PAT across owners) — set it in `.bkit/.env`, then `direnv allow`. Unset → every tracker and PR MCP call fails. The `gh` CLI signs in separately: run `gh auth login` once. Ensure the `github` MCP server is configured in `.mcp.json` and `.cursor/mcp.json`.
+
+ --- 8/12 [advisory] cloud-secrets-three-locations ---
+ Detect: The secrets bkit's cloud integration uses must also be set in each cloud location you use. Bkit cannot verify dashboard state — surface the checklist so you don't ship a half-configured cloud setup.
+ Action: Set each secret in the required locations:
+
+ 1. **Cursor Cloud Agents**: open `https://cursor.com/dashboard/cloud-agents` → your environment → **Secrets** tab. Add each secret as a **Runtime Secret** (loaded as an env var, redacted from the agent's transcript). Cursor reads `.cursor/Dockerfile` + `.cursor/environment.json` from the repo but secrets come from this dashboard only; the resolved paste-ready values are in `.cursor/bkit-cloud.md` (gitignored).
+
+ **Context-fetch (`/bkit-debug` in the cloud):** if you run the debug workflow in these cloud agents, the observability creds your `.agents/context.md` context-fetch blocks use (e.g. `VERCEL_TOKEN`, `SUPABASE_ACCESS_TOKEN`) must ALSO be set in the same dashboards above — non-interactively, since headless agents cannot `vercel login`. These are operator/observability READ creds, not app-runtime secrets. Commit the non-secret selectors (team scope / project ref / `--environment`) in your copied block so they need no dashboard entry. The CLIs those blocks call install automatically in the cloud from each block's `context-fetch:provision` sibling — no manual setup.
+
+ Same VALUE in all places.
+
+ --- 9/12 [advisory] project-docs-missing ---
+ Detect: No project document covers: docs/technology.md, docs/design.md, docs/architecture.md, docs/setup.md, docs/security.md, docs/testing.md, docs/observability.md, docs/data-schema.md, docs/deployments.md, docs/noise.md.
+ Action: Copy the starter for each topic you want from `.bkit/templates/docs/` into `docs/`, fill it in from the repository, and add its row to `## Project Documents` in .agents/docs.md. A document you already keep elsewhere counts: index it with `Equivalent to <recommended path>` in its Scope cell. Skip topics that do not apply. Fill the docs in the order of .bkit/templates.md § Project docs — adoption order.
+
+ --- 10/12 [advisory] project-docs-unpopulated ---
+ Detect: These project documents are empty, still hold only the shipped starter text, or still open with the starter's introduction: docs/areas.md.
+ Action: Replace the placeholders in docs/areas.md with project facts taken from the repository, then delete the introduction above the title. Or index an equivalent document that already holds the facts (`Equivalent to <recommended path>` in the Scope cell of .agents/docs.md). Agents warn about these topics until the text changes. Fill the docs in the order of .bkit/templates.md § Project docs — adoption order.
+
+ --- 11/12 [advisory] vale-package-not-synced ---
+ Detect: vale is on PATH but the repo has no .vale.ini and .vale/styles/write-good/ is absent — prose linting does not run.
+ Action: Adopt bkit's Vale template first: copy .bkit/templates/.vale.ini to .vale.ini and .bkit/templates/.vale/styles/Bkit/*.yml to .vale/styles/Bkit/. Then run `vale sync` (one-time per repo) to download the write-good package the copied .vale.ini names. `vale sync` reads its package list from .vale.ini, so it cannot fetch write-good before that file exists.
+
+ --- 12/12 [advisory] mcp-env-missing-dotenv ---
+ Detect: .bkit/.env.example exists but .bkit/.env does not. MCP servers and agent tooling will not have access to BKIT_GH_TOKEN.
+ Action: [mcp-env] Copy .bkit/.env.example to .bkit/.env and fill in your tokens (BKIT_GH_TOKEN) — in a git worktree, copy the main checkout's .bkit/.env instead, or run `bkit worktrees setup` to link it. Then run `direnv allow` to auto-export them into your shell. .bkit/.env is gitignored and safe to commit-skip.
+
+ --- Setup tips ---
+ Things not set up yet, most useful first. For the person: each tip says what goes wrong today and a sentence to ask your agent. For an AI agent: follow each tip's Agent steps unless the person declines it. Silence a tip by adding its id to `bkit.advisories.ignore` in package.json; `bkit-upgrade` cannot be silenced. Full template catalogue: .bkit/templates.md.
+
+ 1. Give bkit its GitHub token (gh-mcp)
+    You chose GitHub as your tracker, but bkit has no GitHub token, so every attempt to read an issue or open a pull request will fail. Add the token.
+    Why: Choosing GitHub only tells bkit where your issues live. The token is what lets it actually sign in. Without it the setting looks right but nothing works, which is confusing to track down.
+    Ask your agent: "Add my GitHub token as `BKIT_GH_TOKEN` in .bkit/.env, check .mcp.json has the `github` server, then run `direnv allow` and tell me to restart the editor."
+    Agent steps: `.bkit/install.md` § Local env setup. The `github` server entry belongs in `.mcp.json` / `.cursor/mcp.json` (`.bkit/cloud.md` § MCP issue-tracker integration).
+
+ 2. Create bkit's private settings file (bkit-env)
+    bkit's private settings file (.bkit/.env) is missing or has blank entries, so nothing that needs to sign in can. Create it and fill it in.
+    Why: This one file holds the sign-in tokens every bkit tool reads. It's never shared or committed. Most other tips depend on it, so do this one early.
+    Ask your agent: "Copy .bkit/.env.example to .bkit/.env and tell me which values I need to fill in."
+    Agent steps: `.bkit/install.md` § Local env setup.
+
+ 3. Let agents look code up directly (serena)
+    Agents are finding code by searching for words, which is slower, costs more, and misses things. Set up Serena so they can look code up directly.
+    Why: Serena lets agents look up code the way your editor does ("where is this defined, and what uses it?") instead of guessing from text search and reading whole files. That means fewer accidental changes, fewer rounds of you correcting them, and lower running costs because they read less. It can only look things up, never change your files.
+    Ask your agent: "Run `brew install uv` and `uv tool install -p 3.13 serena-agent`, copy .bkit/templates/.serena/project.yml to .serena/project.yml and .bkit/templates/scripts/serena/ to scripts/serena/, then add `mcpServers.serena` from scripts/serena/bkit-serena.antigravity.json (`--context ide`) to .cursor/mcp.json (details: .bkit/templates.md § Serena)."
+    Agent steps: `.bkit/templates.md` § Serena.
+
+ 4. Automatic checks on every change (ci-workflow)
+    Nothing checks your changes automatically before they're merged, so broken code can land unnoticed. Add bkit's check workflow.
+    Why: This runs your tests and checks on GitHub every time something changes, and bkit's ship step waits for it to pass before merging. Without it, "shipped" only means "merged", not "checked".
+    Ask your agent: "Copy .bkit/templates/.github/workflows/bkit-ci.yml to .github/workflows/<the file package.json `bkit.testing.ciWorkflow` names; default bkit-ci.yml>, replace `main` and `{{NODE_VERSION}}` in it with my default branch and Node major version, and add the `typecheck`, `lint`, `format:check`, `bkit:lint:prose`, `bkit:slop:delta` and `test` scripts to package.json as listed in .bkit/templates.md § Gate tool scripts."
+    Agent steps: `.bkit/templates.md` § CI workflow and § Gate tool scripts.
+
+ 5. Catch problems before they leave your machine (husky)
+    Mistakes are only caught after changes reach GitHub. Add the local checks so they're caught the moment a change is saved to git.
+    Why: These run the same checks on your own computer, in seconds, whenever a change is committed or pushed. Without them you find out minutes later from a failed build, after the agent has moved on and fixing it costs more.
+    Ask your agent: "Run `pnpm add -D husky`, add `"prepare": "husky"` to the package.json scripts, copy .bkit/templates/.husky/pre-commit and .bkit/templates/.husky/pre-push to .husky/, and run `chmod +x .husky/pre-commit .husky/pre-push`."
+    Agent steps: `.bkit/templates.md` § Git hooks.
+
+ 6. Consistent formatting (prettier)
+    There's no shared formatting setup, so reviews fill up with spacing changes that hide the real ones. Add Prettier with bkit's ignore file.
+    Why: Prettier (a code formatter) makes every file follow the same layout. bkit's ignore file stops it reformatting bkit's own files, which would otherwise show up as false changes every time bkit updates.
+    Ask your agent: "Copy .bkit/templates/prettierignore.example to .prettierignore first, then run `pnpm add -D prettier` and add `"format:check": "prettier --check ."` to the package.json scripts."
+    Agent steps: `.bkit/templates.md` § Prettier.
+
+ 7. Catch junk code (slop-scan)
+    Nothing catches the junk code AI tends to write. Add slop-scan so new junk gets flagged before it's merged.
+    Why: Filler and dead code look fine when you skim a change, so they pile up unnoticed until the codebase is hard to trust. slop-scan flags only new problems, so it won't bury you in old ones.
+    Ask your agent: "Run `pnpm add -D slop-scan`, copy .bkit/templates/slop-scan.config.json to slop-scan.config.json and .bkit/templates/scripts/slop/ to scripts/slop/, and add `"lint:slop": "slop-scan scan ."` and `"bkit:slop:delta": "bkit ci slop"` to the package.json scripts."
+    Agent steps: `.bkit/templates.md` § slop-scan.
+
+ 8. Keep written docs tight (vale)
+    Nothing checks the project's written docs, so they slowly fill with vague, padded wording that agents then have to read. Add Vale.
+    Why: Agents read your docs and instructions on every run. Padded writing costs time and money every time it's read, and vague rules get followed vaguely. Vale (a writing checker) flags it.
+    Ask your agent: "Run `brew install vale`, copy .bkit/templates/.vale.ini to .vale.ini and .bkit/templates/.vale/styles/Bkit/ to .vale/styles/Bkit/, then run `vale sync`."
+    Agent steps: `.bkit/templates.md` § Vale.
+
+ 9. Quick tidy-up on commit (lint-staged)
+    The commit check has nothing to run. Add lint-staged so it tidies just the files you're committing.
+    Why: It formats only the handful of files in each change, in about a second. Without it the commit check either does nothing or is slow enough that people start skipping it.
+    Ask your agent: "Run `pnpm add -D lint-staged prettier` and copy .bkit/templates/lintstagedrc.example.json to .lintstagedrc.json."
+    Agent steps: `.bkit/templates.md` § lint-staged.
+
+ 10. Let debugging see real errors (context-fetch)
+    When something breaks, the debug workflow can't see your live error reports or logs, so it has to guess from the code. Connect the services you use.
+    Why: This lets /bkit-debug read the actual errors from your error tracker, hosting and database. Without it the agent works from guesses, and real problems stay hidden because nothing brings in the evidence.
+    Ask your agent: "Copy the blocks for the services this project uses from .bkit/templates/context/ into .agents/context.md, below the `<!-- bkit:end -->` line, then tell me which tokens to add to .bkit/.env."
+    Agent steps: `.bkit/templates.md` § Context-fetch blocks.
+
+ 11. Keep passwords the same everywhere (secrets-sync)
+    Your deployment passwords are updated by hand in each service. Add bkit's sync tool so they're set in one place and copied everywhere.
+    Why: The same password usually lives in several places: your hosting, your database, GitHub. When one falls out of step you get "works for me, broken in production", the slowest kind of bug to find. This keeps them matching and proves it without showing any values.
+    Ask your agent: "Copy .bkit/templates/scripts/secrets/ to scripts/secrets/, fill in scripts/secrets/bkit-secrets.config.mjs for the services this project uses, then run `node scripts/secrets/bkit-secrets.mjs sync --dry-run`."
+    Agent steps: `.bkit/templates.md` § Secrets sync.
+
+ 12. Issue forms (issue-forms)
+    Optional: add issue forms so every new issue asks for what the agent reads first.
+    Why: Each workflow starts from the issue. A form for an idea, a well-defined change or a bug asks for the problem, what done looks like, or the steps to reproduce. Without one, issues often arrive as a title and a line, and the agent has to guess.
+    Ask your agent: "Copy .bkit/templates/.github/ISSUE_TEMPLATE/ to .github/ISSUE_TEMPLATE/ and commit it to the default branch."
+    Agent steps: `.bkit/templates.md` § Issue forms.
+
+ 13. A map of the code (graphify)
+    Optional: add graphify to keep an up-to-date map of how your code fits together.
+    Why: With a map, agents check what already exists before building it again. Without one, agents and reviews work out the structure from scratch each time. That's slower, and it's easy to miss how one change ripples into another part of the code.
+    Ask your agent: "Run `uv tool install "graphifyy[sql]"`, copy .bkit/templates/scripts/graphify/ to scripts/graphify/ and .bkit/templates/.graphifyignore to .graphifyignore, then add the graph scripts to package.json as listed in .bkit/templates.md § graphify."
+    Agent steps: `.bkit/templates.md` § graphify.
+
+ 14. Project docs (project-docs)
+    Fill the project docs in waves, because each doc reads facts the earlier ones record.
+    Why: Agents read your architecture, testing and security docs before they plan and build. A doc that is missing or still holds the starter text gives them nothing to go on, so they guess from the code each time.
+    Caution: Ignoring either the missing-doc advisory or the unfilled-doc advisory also silences this tip and the other advisory.
+    Ask your agent: "Fill in my project docs in the order of .bkit/templates.md § Project docs — adoption order: copy each missing starter from .bkit/templates/docs/ to docs/, fill it from the repository, and add its row to .agents/docs.md."
+    Agent steps: `.bkit/templates.md` § Project docs — adoption order.
+
+ 15. Project goals (project-goals)
+    Agents have rules but no goals, so when two options both fit the rules they choose by guesswork. Write down what this project optimises for.
+    Why: Design and plan agents choose between options on every run. The rules say what is allowed, not what matters most here, so each agent weighs speed, cost and polish its own way.
+    Ask your agent: "Fill the `## Project Goals` section that already exists in .agents/rules.md instead of adding a second one, with a few goals in priority order. Ask me what this project optimises for first."
+    Agent steps: `.bkit/prompts.md` § Special Behaviors, where the Project Goals row sits.
+
+ 16. Readable table changes (prettier-tables)
+    Optional: if your docs have tables, add this so editing one cell doesn't show the whole table as changed.
+    Why: Changing one cell normally reformats the whole table, so a one-word edit looks like a page of changes and reviewers can't see what actually moved.
+    Ask your agent: "Copy .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs to scripts/prettier/ and run `node scripts/prettier/bkit-insert-ignore.mjs`."
+    Agent steps: `.bkit/templates.md` § Prettier tables.
+
+ 17. Cursor editor settings (cursor-files)
+    You use Cursor, but bkit's editor settings aren't added, so files aren't formatted when you save them. Add them.
+    Why: The settings file turns on format-on-save and recommends the project's extensions, so every edit made in Cursor already matches the project's formatting.
+    Ask your agent: "Copy .bkit/templates/.cursor/settings.json to .cursor/settings.json."
+    Agent steps: `.bkit/templates.md` § Cursor.
+
+ 18. Tokens for apps opened from the Dock (launchd)
+    On a Mac, apps opened from the Dock don't see your sign-in tokens, so they start signed out even though the same thing works in the terminal. Add bkit's loader.
+    Why: The terminal loads your tokens, but apps started from the Dock or Finder skip that step. This one-time setup gives those apps the tokens too.
+    Ask your agent: "Copy .bkit/templates/scripts/launchd/bkit-launchd-env.sh to scripts/launchd/, .bkit/templates/scripts/launchd/bkit-launchd.env.example to ~/.config/bkit/launchd.env and .bkit/templates/scripts/launchd/bkit-launchd.plist to ~/Library/LaunchAgents/ai.bkit.launchd.plist (fill in its paths), then run `launchctl bootstrap gui/$UID ~/Library/LaunchAgents/ai.bkit.launchd.plist`."
+    Agent steps: `.bkit/templates.md` § Launchd GUI environment.
+
+ ==========================================================
+
+ [bkit-check] Wrote .bkit/advisories.md (12 items).
+
+ [bkit-check] check: 3 write(s) would occur — DRIFT DETECTED
+

 ❯ .bkit/core/engine/commands/install/check.integration.test.ts:356:19
    354|       writeJson(".cursor/mcp.json", mcp);
    355|       const out = combinedOutput(runBkit(["check"]));
    356|       expect(out).toContain("github-project-board-sync-unconfigured");
       |                   ^
    357|       expect(out).toContain(".cursor/mcp.json");
    358|     },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/commands/install/check.integration.test.ts > #1041 — host-neutral MCP and drift checks > codex hooks.json drift names the file and missing keys
AssertionError: expected '[bkit-check] Running in check (dry-ru…' to contain '.codex/hooks.json is missing bkit-own…'

- Expected
+ Received

- .codex/hooks.json is missing bkit-owned content
+ [bkit-check] Running in check (dry-run) mode
+ [bkit-check] [dry-run] Running core payload pass
+ [bkit-check] [dry-run] Running bkit docs pass
+ [bkit-check] [dry-run] Running template copies pass
+ [bkit-check] [dry-run] codex: .codex/hooks.json
+ [bkit-check] [dry-run] write version pin: .bkit/version (6.3.0)
+ [bkit-check] 2 write(s) would occur.
+ [bkit] What's new in v6.3.0: [6.3.0] — 2026-12-08
+ Added, Changed, Fixed, Upgrade Notes
+
+ ==========================================================
+ bkit advisories
+ ==========================================================
+
+ 11 finding(s) — 0 blocker, 11 advisory.
+
+ INSTRUCTIONS FOR AN AI AGENT — copy this file (or specific items) into a coding assistant to apply each item. Each ACTION is self-contained.
+
+ --- 1/11 [advisory] context-fetch-missing ---
+ Detect: `.agents/context.md` has the bkit-managed block but no `<!-- context-fetch:start [name] --> ... <!-- context-fetch:end -->` block after `<!-- bkit:end -->`. `/bkit-debug` runs every block in that consumer section — with none, no runtime-log artifact is produced.
+ Action: Copy the blocks of a provider file in `.bkit/templates/context/` (e.g. `bkit-vercel.md`, `bkit-supabase.md`; index in `.bkit/templates.md` § Context-fetch blocks) and paste them after `<!-- bkit:end -->`, then set its env vars. REQUIRED: set the block's non-secret selector (e.g. `VERCEL_SCOPE` / `SUPABASE_PROJECT_ID`) by uncommenting the assignment line at the top of the copied block — committing it there is what makes the block run in headless cloud agents, which never read `.bkit/.env`. For cloud `/bkit-debug`, also set the secret tokens (`VERCEL_TOKEN` / `SUPABASE_ACCESS_TOKEN`) in your Claude/Cursor dashboard (or GitHub Actions secrets) and authenticate non-interactively (env tokens, never `vercel login`). Each block self-gates (missing CLI / token => a `[context-fetch:<name>] skipped — …` stderr breadcrumb, not an error), so enable only the sources you use; add your own block for any other log backend (`gcloud` / `aws` / `datadog`). Keep blocks read-only and idempotent — the agent customises severity / freshness / limit / target environment (e.g. Vercel preview vs production) at run-time.
+
+ --- 2/11 [advisory] gate-missing-called-scripts ---
+ Detect: The bkit:gate scripts call scripts package.json does not declare: `bkit:lint:prose`, `bkit:slop:delta`, `build`, `format:check`, `lint`, `test`, `typecheck`.
+ Action: Every bkit workflow runs a `bkit:gate*` script, so a missing link fails the whole gate. Add `bkit:lint:prose`, `bkit:slop:delta`, `build`, `format:check`, `lint`, `test`, `typecheck` to package.json (`.bkit/templates.md` lists the tool scripts and the devDeps they need), or edit the `bkit:gate*` scripts to drop what this repo does not have.
+
+ Gate contents (`.bkit/workflows.md` § Local gate scripts): every gate but `bkit:gate:static-unit-integration-e2e` and `bkit:gate:static-unit-integration-e2e-live` runs on a push or inside `/bkit-build`, so it MUST NOT run tests that need a deployed boundary or remote service; local services (a database in Docker) are fine.
+
+ --- 3/11 [advisory] test-file-script-missing ---
+ Detect: package.json does not declare `bkit:test:file`, so `/bkit-build` cannot check that each task's tests fail before its code is written.
+ Action: Add `bkit:test:file` to package.json: it runs the ONE test file bkit appends as its argument (repo-relative path) and writes a JUnit report to the path in `$BKIT_TEST_REPORT`. Vitest example:
+
+     "bkit:test:file": "vitest run --reporter=default --reporter=junit --outputFile.junit=\"$BKIT_TEST_REPORT\""
+
+ jest reads a bare path as a regex, so a folder such as `(tabs)` matches no file: pass `--runTestsByPath`. Call the runner directly, not through a task runner that caches results or runs dependent packages first. A monorepo routes the path to the package and config that own it.
+
+ --- 4/11 [advisory] gate-changed-script-missing ---
+ Detect: package.json does not declare `bkit:gate:changed`, so `/bkit-build` and `/bkit-debug` agents run a whole gate (`bkit:gate:static` or `bkit:gate:static-unit`) after every change instead of checking only what changed.
+ Action: Add `bkit:gate:changed` to package.json. `bkit tests changed` calls it with the changed files as its arguments (repo-relative paths: uncommitted, untracked and committed since the step began; deleted files left out) and never with none. It runs the tests that import those files, the tests that name their paths, and the static checks (lint, format, typecheck) on those files, exiting 0 when clean. Vitest + ESLint example, with `scripts/gate-changed.sh` holding `vitest related --run "$@" && eslint --max-warnings=0 --no-error-on-unmatched-pattern "$@" && prettier --check --ignore-unknown "$@"`:
+
+     "bkit:gate:changed": "sh scripts/gate-changed.sh"
+
+ `vitest related` finds only importers; also run the tests that read a changed file by its path (a text search of the test files for each path). For a copy-and-own reference with commented monorepo, multi-runner batching, runner-config widening and scoped integration examples, see `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`. The orchestrator's group gate, pre-push and CI still run the whole gates. To keep the whole gate on every change, add `gate-changed-script-missing` to `bkit.advisories.ignore` in package.json.
+
+ Gate contents (`.bkit/workflows.md` § Local gate scripts): every gate but `bkit:gate:static-unit-integration-e2e` and `bkit:gate:static-unit-integration-e2e-live` runs on a push or inside `/bkit-build`, so it MUST NOT run tests that need a deployed boundary or remote service; local services (a database in Docker) are fine.
+
+ --- 5/11 [advisory] codex-setup ---
+ Detect: codex host installed (.codex/agents + .agents/skills/bkit-*).
+ Action: Four things that differ from the other hosts:
+ 1. TRUST THE LAYER. Codex loads project-local hooks only once the `.codex/` layer is trusted. Until then GateGuard and ReadGuard are installed and never fire.
+ 2. Workflows are SKILLS here, not slash commands: invoke `$bkit-design`, not `/bkit-design`.
+ 3. Per-agent `tools:` is NOT enforced. Codex has no tool allowlist, so every agent gets the full built-in tool set. See .bkit/providers.md.
+ 4. SHELL READS OF SECRET FILES. Private-key shell reads are configured to deny, not verified on a real Codex host: a command that prints a private key's content or sends it off the machine (`cat`, `head`, `grep`, `dd if=`, `git show HEAD:key.pem`, `openssl rsa -in`, `curl -d @key.pem`, `scp key.pem host:`) for `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519`, `*.pem`, `*.p12`, `*.pfx` or `*.key`, or for a glob that can match one (`~/.ssh/*`). A command that only uses a key (`ssh -i`, `curl --cacert`) runs with a note. The rule goes by file name, so a renamed or copied key, a path in a variable, and `xargs`, `find -exec` or a script language are not caught. To act on it: trust the `.codex/` layer (item 1), keep private keys out of the repo, and check the deny on a real Codex host before relying on it: trust the `.codex/` layer, write a synthetic `id_rsa` containing no real key, ask Codex to run `cat ./id_rsa`, and confirm a control that the same hook denies (`bkit tests jump`) is also denied; if the control is not denied the hook did not run. A shell read of a `.env` file is refused once: the first call is refused with a note, and the identical retry runs and is logged. That slows an agent down but does not stop it, so keep secrets out of reach with direnv (`.envrc`) and do not rely on this hook to protect `.env` files.
+
+ --- 6/11 [advisory] tracker-setup-none ---
+ Detect: bkit tracker is not configured (`bkit.tracker.default` absent). Workflows run but every tracker call is a no-op.
+ Action: Optional post-install decision. Run `bkit install --tracker=github` (recommended), `--tracker=linear` or `--tracker=jira` to enable tracker integration. GitHub tracker requires `BKIT_GH_TOKEN` in `.bkit/.env` (fine-grained PAT for one owner, classic PAT across owners). Linear tracker requires `BKIT_LINEAR_API_KEY` in `.bkit/.env`. Jira tracker requires `BKIT_JIRA_API_KEY` in `.bkit/.env` and `bkit.tracker.jira` in package.json. To opt out and silence this advisory, set `bkit.tracker.default` to `"none"` in package.json.
+
+ --- 7/11 [advisory] cloud-secrets-three-locations ---
+ Detect: The secrets bkit's cloud integration uses must also be set in each cloud location you use. Bkit cannot verify dashboard state — surface the checklist so you don't ship a half-configured cloud setup.
+ Action: Set each secret in the required locations:
+
+ 1. **Codex Cloud**: open ChatGPT → **Settings > Codex Cloud > Environments** → your environment → **Environment variables**. Paste the block from `.codex/bkit-cloud.md` (gitignored), which also carries the install script and allowed domains.
+
+ **Context-fetch (`/bkit-debug` in the cloud):** if you run the debug workflow in these cloud agents, the observability creds your `.agents/context.md` context-fetch blocks use (e.g. `VERCEL_TOKEN`, `SUPABASE_ACCESS_TOKEN`) must ALSO be set in the same dashboards above — non-interactively, since headless agents cannot `vercel login`. These are operator/observability READ creds, not app-runtime secrets. Commit the non-secret selectors (team scope / project ref / `--environment`) in your copied block so they need no dashboard entry. The CLIs those blocks call install automatically in the cloud from each block's `context-fetch:provision` sibling — no manual setup.
+
+ Same VALUE in all places.
+
+ --- 8/11 [advisory] project-docs-missing ---
+ Detect: No project document covers: docs/technology.md, docs/design.md, docs/architecture.md, docs/setup.md, docs/security.md, docs/testing.md, docs/observability.md, docs/data-schema.md, docs/deployments.md, docs/noise.md.
+ Action: Copy the starter for each topic you want from `.bkit/templates/docs/` into `docs/`, fill it in from the repository, and add its row to `## Project Documents` in .agents/docs.md. A document you already keep elsewhere counts: index it with `Equivalent to <recommended path>` in its Scope cell. Skip topics that do not apply. Fill the docs in the order of .bkit/templates.md § Project docs — adoption order.
+
+ --- 9/11 [advisory] project-docs-unpopulated ---
+ Detect: These project documents are empty, still hold only the shipped starter text, or still open with the starter's introduction: docs/areas.md.
+ Action: Replace the placeholders in docs/areas.md with project facts taken from the repository, then delete the introduction above the title. Or index an equivalent document that already holds the facts (`Equivalent to <recommended path>` in the Scope cell of .agents/docs.md). Agents warn about these topics until the text changes. Fill the docs in the order of .bkit/templates.md § Project docs — adoption order.
+
+ --- 10/11 [advisory] vale-package-not-synced ---
+ Detect: vale is on PATH but the repo has no .vale.ini and .vale/styles/write-good/ is absent — prose linting does not run.
+ Action: Adopt bkit's Vale template first: copy .bkit/templates/.vale.ini to .vale.ini and .bkit/templates/.vale/styles/Bkit/*.yml to .vale/styles/Bkit/. Then run `vale sync` (one-time per repo) to download the write-good package the copied .vale.ini names. `vale sync` reads its package list from .vale.ini, so it cannot fetch write-good before that file exists.
+
+ --- 11/11 [advisory] mcp-env-missing-dotenv ---
+ Detect: .bkit/.env.example exists but .bkit/.env does not. MCP servers and agent tooling will not have access to BKIT_GH_TOKEN.
+ Action: [mcp-env] Copy .bkit/.env.example to .bkit/.env and fill in your tokens (BKIT_GH_TOKEN) — in a git worktree, copy the main checkout's .bkit/.env instead, or run `bkit worktrees setup` to link it. Then run `direnv allow` to auto-export them into your shell. .bkit/.env is gitignored and safe to commit-skip.
+
+ --- Setup tips ---
+ Things not set up yet, most useful first. For the person: each tip says what goes wrong today and a sentence to ask your agent. For an AI agent: follow each tip's Agent steps unless the person declines it. Silence a tip by adding its id to `bkit.advisories.ignore` in package.json; `bkit-upgrade` cannot be silenced. Full template catalogue: .bkit/templates.md.
+
+ 1. Connect an issue tracker (tracker)
+    bkit isn't connected to an issue tracker, so it can't read the task it's working on or record what it did. Connect GitHub, Linear or Jira, or switch this tip off if you don't want one.
+    Why: Every workflow starts by reading the issue it's working on and reports progress back to it as it goes. Without a tracker, you have to paste in what the agent should look at each time, and nothing records what changed or why.
+    Ask your agent: "Connect bkit to GitHub Issues: re-run `bkit install` with the tool flags I use plus `--tracker=github` (it records `bkit.tracker.default` in package.json and adds the tracker server to .mcp.json). If I don't want a tracker, set `"issueTracker": "none"` under `bkit` in package.json instead."
+    Agent steps: `.bkit/install.md` § Optional post-install decisions. Opt out: `"bkit": { "tracker": { "default": "none" } }` in `package.json`.
+
+ 2. Create bkit's private settings file (bkit-env)
+    bkit's private settings file (.bkit/.env) is missing or has blank entries, so nothing that needs to sign in can. Create it and fill it in.
+    Why: This one file holds the sign-in tokens every bkit tool reads. It's never shared or committed. Most other tips depend on it, so do this one early.
+    Ask your agent: "Copy .bkit/.env.example to .bkit/.env and tell me which values I need to fill in."
+    Agent steps: `.bkit/install.md` § Local env setup.
+
+ 3. Let agents look code up directly (serena)
+    Agents are finding code by searching for words, which is slower, costs more, and misses things. Set up Serena so they can look code up directly.
+    Why: Serena lets agents look up code the way your editor does ("where is this defined, and what uses it?") instead of guessing from text search and reading whole files. That means fewer accidental changes, fewer rounds of you correcting them, and lower running costs because they read less. It can only look things up, never change your files.
+    Ask your agent: "Run `brew install uv` and `uv tool install -p 3.13 serena-agent`, copy .bkit/templates/.serena/project.yml to .serena/project.yml and .bkit/templates/scripts/serena/ to scripts/serena/, then merge `[mcp_servers.serena]` from scripts/serena/bkit-serena.codex.toml into .codex/config.toml (details: .bkit/templates.md § Serena)."
+    Agent steps: `.bkit/templates.md` § Serena.
+
+ 4. Automatic checks on every change (ci-workflow)
+    Nothing checks your changes automatically before they're merged, so broken code can land unnoticed. Add bkit's check workflow.
+    Why: This runs your tests and checks on GitHub every time something changes, and bkit's ship step waits for it to pass before merging. Without it, "shipped" only means "merged", not "checked".
+    Ask your agent: "Copy .bkit/templates/.github/workflows/bkit-ci.yml to .github/workflows/<the file package.json `bkit.testing.ciWorkflow` names; default bkit-ci.yml>, replace `main` and `{{NODE_VERSION}}` in it with my default branch and Node major version, and add the `typecheck`, `lint`, `format:check`, `bkit:lint:prose`, `bkit:slop:delta` and `test` scripts to package.json as listed in .bkit/templates.md § Gate tool scripts."
+    Agent steps: `.bkit/templates.md` § CI workflow and § Gate tool scripts.
+
+ 5. Catch problems before they leave your machine (husky)
+    Mistakes are only caught after changes reach GitHub. Add the local checks so they're caught the moment a change is saved to git.
+    Why: These run the same checks on your own computer, in seconds, whenever a change is committed or pushed. Without them you find out minutes later from a failed build, after the agent has moved on and fixing it costs more.
+    Ask your agent: "Run `pnpm add -D husky`, add `"prepare": "husky"` to the package.json scripts, copy .bkit/templates/.husky/pre-commit and .bkit/templates/.husky/pre-push to .husky/, and run `chmod +x .husky/pre-commit .husky/pre-push`."
+    Agent steps: `.bkit/templates.md` § Git hooks.
+
+ 6. Consistent formatting (prettier)
+    There's no shared formatting setup, so reviews fill up with spacing changes that hide the real ones. Add Prettier with bkit's ignore file.
+    Why: Prettier (a code formatter) makes every file follow the same layout. bkit's ignore file stops it reformatting bkit's own files, which would otherwise show up as false changes every time bkit updates.
+    Ask your agent: "Copy .bkit/templates/prettierignore.example to .prettierignore first, then run `pnpm add -D prettier` and add `"format:check": "prettier --check ."` to the package.json scripts."
+    Agent steps: `.bkit/templates.md` § Prettier.
+
+ 7. Catch junk code (slop-scan)
+    Nothing catches the junk code AI tends to write. Add slop-scan so new junk gets flagged before it's merged.
+    Why: Filler and dead code look fine when you skim a change, so they pile up unnoticed until the codebase is hard to trust. slop-scan flags only new problems, so it won't bury you in old ones.
+    Ask your agent: "Run `pnpm add -D slop-scan`, copy .bkit/templates/slop-scan.config.json to slop-scan.config.json and .bkit/templates/scripts/slop/ to scripts/slop/, and add `"lint:slop": "slop-scan scan ."` and `"bkit:slop:delta": "bkit ci slop"` to the package.json scripts."
+    Agent steps: `.bkit/templates.md` § slop-scan.
+
+ 8. Keep written docs tight (vale)
+    Nothing checks the project's written docs, so they slowly fill with vague, padded wording that agents then have to read. Add Vale.
+    Why: Agents read your docs and instructions on every run. Padded writing costs time and money every time it's read, and vague rules get followed vaguely. Vale (a writing checker) flags it.
+    Ask your agent: "Run `brew install vale`, copy .bkit/templates/.vale.ini to .vale.ini and .bkit/templates/.vale/styles/Bkit/ to .vale/styles/Bkit/, then run `vale sync`."
+    Agent steps: `.bkit/templates.md` § Vale.
+
+ 9. Quick tidy-up on commit (lint-staged)
+    The commit check has nothing to run. Add lint-staged so it tidies just the files you're committing.
+    Why: It formats only the handful of files in each change, in about a second. Without it the commit check either does nothing or is slow enough that people start skipping it.
+    Ask your agent: "Run `pnpm add -D lint-staged prettier` and copy .bkit/templates/lintstagedrc.example.json to .lintstagedrc.json."
+    Agent steps: `.bkit/templates.md` § lint-staged.
+
+ 10. Let debugging see real errors (context-fetch)
+    When something breaks, the debug workflow can't see your live error reports or logs, so it has to guess from the code. Connect the services you use.
+    Why: This lets /bkit-debug read the actual errors from your error tracker, hosting and database. Without it the agent works from guesses, and real problems stay hidden because nothing brings in the evidence.
+    Ask your agent: "Copy the blocks for the services this project uses from .bkit/templates/context/ into .agents/context.md, below the `<!-- bkit:end -->` line, then tell me which tokens to add to .bkit/.env."
+    Agent steps: `.bkit/templates.md` § Context-fetch blocks.
+
+ 11. Keep passwords the same everywhere (secrets-sync)
+    Your deployment passwords are updated by hand in each service. Add bkit's sync tool so they're set in one place and copied everywhere.
+    Why: The same password usually lives in several places: your hosting, your database, GitHub. When one falls out of step you get "works for me, broken in production", the slowest kind of bug to find. This keeps them matching and proves it without showing any values.
+    Ask your agent: "Copy .bkit/templates/scripts/secrets/ to scripts/secrets/, fill in scripts/secrets/bkit-secrets.config.mjs for the services this project uses, then run `node scripts/secrets/bkit-secrets.mjs sync --dry-run`."
+    Agent steps: `.bkit/templates.md` § Secrets sync.
+
+ 12. Summarise long sessions earlier (compaction-window)
+    Long sessions only summarise themselves when they're nearly full, so every step re-reads a huge history, and that re-reading is most of what a run costs. Set an earlier summarise point.
+    Why: Each request re-reads the whole session so far. Left at the default, a session grows close to the model's full size before it summarises, and most subagents never summarise at all. An earlier summarise point keeps every request smaller.
+    Caution: Summaries lose some detail. A summarise point set too low can stop agents mid-run. 300,000 tokens is a starting value, not yet checked on a real build.
+    Ask your agent: "For Codex, add `model_auto_compact_token_limit = 300000` at the top of .codex/config.toml, above the first `[section]`."
+    Agent steps: `.bkit/providers.md` § Context compaction. Codex: `model_auto_compact_token_limit = 300000` in `.codex/config.toml`, above the first `[section]` header.
+
+ 13. A map of the code (graphify)
+    Optional: add graphify to keep an up-to-date map of how your code fits together.
+    Why: With a map, agents check what already exists before building it again. Without one, agents and reviews work out the structure from scratch each time. That's slower, and it's easy to miss how one change ripples into another part of the code.
+    Ask your agent: "Run `uv tool install "graphifyy[sql]"`, copy .bkit/templates/scripts/graphify/ to scripts/graphify/ and .bkit/templates/.graphifyignore to .graphifyignore, then add the graph scripts to package.json as listed in .bkit/templates.md § graphify."
+    Agent steps: `.bkit/templates.md` § graphify.
+
+ 14. Project docs (project-docs)
+    Fill the project docs in waves, because each doc reads facts the earlier ones record.
+    Why: Agents read your architecture, testing and security docs before they plan and build. A doc that is missing or still holds the starter text gives them nothing to go on, so they guess from the code each time.
+    Caution: Ignoring either the missing-doc advisory or the unfilled-doc advisory also silences this tip and the other advisory.
+    Ask your agent: "Fill in my project docs in the order of .bkit/templates.md § Project docs — adoption order: copy each missing starter from .bkit/templates/docs/ to docs/, fill it from the repository, and add its row to .agents/docs.md."
+    Agent steps: `.bkit/templates.md` § Project docs — adoption order.
+
+ 15. Project goals (project-goals)
+    Agents have rules but no goals, so when two options both fit the rules they choose by guesswork. Write down what this project optimises for.
+    Why: Design and plan agents choose between options on every run. The rules say what is allowed, not what matters most here, so each agent weighs speed, cost and polish its own way.
+    Ask your agent: "Fill the `## Project Goals` section that already exists in .agents/rules.md instead of adding a second one, with a few goals in priority order. Ask me what this project optimises for first."
+    Agent steps: `.bkit/prompts.md` § Special Behaviors, where the Project Goals row sits.
+
+ 16. Readable table changes (prettier-tables)
+    Optional: if your docs have tables, add this so editing one cell doesn't show the whole table as changed.
+    Why: Changing one cell normally reformats the whole table, so a one-word edit looks like a page of changes and reviewers can't see what actually moved.
+    Ask your agent: "Copy .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs to scripts/prettier/ and run `node scripts/prettier/bkit-insert-ignore.mjs`."
+    Agent steps: `.bkit/templates.md` § Prettier tables.
+
+ 17. Tokens for apps opened from the Dock (launchd)
+    On a Mac, apps opened from the Dock don't see your sign-in tokens, so they start signed out even though the same thing works in the terminal. Add bkit's loader.
+    Why: The terminal loads your tokens, but apps started from the Dock or Finder skip that step. This one-time setup gives those apps the tokens too.
+    Ask your agent: "Copy .bkit/templates/scripts/launchd/bkit-launchd-env.sh to scripts/launchd/, .bkit/templates/scripts/launchd/bkit-launchd.env.example to ~/.config/bkit/launchd.env and .bkit/templates/scripts/launchd/bkit-launchd.plist to ~/Library/LaunchAgents/ai.bkit.launchd.plist (fill in its paths), then run `launchctl bootstrap gui/$UID ~/Library/LaunchAgents/ai.bkit.launchd.plist`."
+    Agent steps: `.bkit/templates.md` § Launchd GUI environment.
+
+ ==========================================================
+
+ [bkit-check] Wrote .bkit/advisories.md (11 items).
+
+ [bkit-check] check: 2 write(s) would occur — DRIFT DETECTED
+

 ❯ .bkit/core/engine/commands/install/check.integration.test.ts:373:19
    371|       expect(check.status).toBe(1);
    372|       const out = combinedOutput(check);
    373|       expect(out).toContain(".codex/hooks.json is missing bkit-owned c…
       |                   ^
    374|       expect(out).toContain("SessionStart");
    375|     },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/commands/install/check.integration.test.ts > #1041 — host-neutral MCP and drift checks > antigravity hooks.json and GEMINI.md drift are both explained
AssertionError: expected '[bkit-check] Running in check (dry-ru…' to contain '.agents/plugins/bkit/hooks.json is mi…'

- Expected
+ Received

- .agents/plugins/bkit/hooks.json is missing bkit-owned content
+ [bkit-check] Running in check (dry-run) mode
+ [bkit-check] [dry-run] Running core payload pass
+ [bkit-check] [dry-run] Running bkit docs pass
+ [bkit-check] [dry-run] Running template copies pass
+ [bkit-check] [dry-run] antigravity: GEMINI.md
+ [bkit-check] [dry-run] antigravity: .agents/plugins/bkit/hooks.json
+ [bkit-check] [dry-run] write version pin: .bkit/version (6.3.0)
+ [bkit-check] 3 write(s) would occur.
+ [bkit] What's new in v6.3.0: [6.3.0] — 2026-12-08
+ Added, Changed, Fixed, Upgrade Notes
+
+ ==========================================================
+ bkit advisories
+ ==========================================================
+
+ 10 finding(s) — 0 blocker, 10 advisory.
+
+ INSTRUCTIONS FOR AN AI AGENT — copy this file (or specific items) into a coding assistant to apply each item. Each ACTION is self-contained.
+
+ --- 1/10 [advisory] context-fetch-missing ---
+ Detect: `.agents/context.md` has the bkit-managed block but no `<!-- context-fetch:start [name] --> ... <!-- context-fetch:end -->` block after `<!-- bkit:end -->`. `/bkit-debug` runs every block in that consumer section — with none, no runtime-log artifact is produced.
+ Action: Copy the blocks of a provider file in `.bkit/templates/context/` (e.g. `bkit-vercel.md`, `bkit-supabase.md`; index in `.bkit/templates.md` § Context-fetch blocks) and paste them after `<!-- bkit:end -->`, then set its env vars. REQUIRED: set the block's non-secret selector (e.g. `VERCEL_SCOPE` / `SUPABASE_PROJECT_ID`) by uncommenting the assignment line at the top of the copied block — committing it there is what makes the block run in headless cloud agents, which never read `.bkit/.env`. For cloud `/bkit-debug`, also set the secret tokens (`VERCEL_TOKEN` / `SUPABASE_ACCESS_TOKEN`) in your Claude/Cursor dashboard (or GitHub Actions secrets) and authenticate non-interactively (env tokens, never `vercel login`). Each block self-gates (missing CLI / token => a `[context-fetch:<name>] skipped — …` stderr breadcrumb, not an error), so enable only the sources you use; add your own block for any other log backend (`gcloud` / `aws` / `datadog`). Keep blocks read-only and idempotent — the agent customises severity / freshness / limit / target environment (e.g. Vercel preview vs production) at run-time.
+
+ --- 2/10 [advisory] gate-missing-called-scripts ---
+ Detect: The bkit:gate scripts call scripts package.json does not declare: `bkit:lint:prose`, `bkit:slop:delta`, `build`, `format:check`, `lint`, `test`, `typecheck`.
+ Action: Every bkit workflow runs a `bkit:gate*` script, so a missing link fails the whole gate. Add `bkit:lint:prose`, `bkit:slop:delta`, `build`, `format:check`, `lint`, `test`, `typecheck` to package.json (`.bkit/templates.md` lists the tool scripts and the devDeps they need), or edit the `bkit:gate*` scripts to drop what this repo does not have.
+
+ Gate contents (`.bkit/workflows.md` § Local gate scripts): every gate but `bkit:gate:static-unit-integration-e2e` and `bkit:gate:static-unit-integration-e2e-live` runs on a push or inside `/bkit-build`, so it MUST NOT run tests that need a deployed boundary or remote service; local services (a database in Docker) are fine.
+
+ --- 3/10 [advisory] test-file-script-missing ---
+ Detect: package.json does not declare `bkit:test:file`, so `/bkit-build` cannot check that each task's tests fail before its code is written.
+ Action: Add `bkit:test:file` to package.json: it runs the ONE test file bkit appends as its argument (repo-relative path) and writes a JUnit report to the path in `$BKIT_TEST_REPORT`. Vitest example:
+
+     "bkit:test:file": "vitest run --reporter=default --reporter=junit --outputFile.junit=\"$BKIT_TEST_REPORT\""
+
+ jest reads a bare path as a regex, so a folder such as `(tabs)` matches no file: pass `--runTestsByPath`. Call the runner directly, not through a task runner that caches results or runs dependent packages first. A monorepo routes the path to the package and config that own it.
+
+ --- 4/10 [advisory] gate-changed-script-missing ---
+ Detect: package.json does not declare `bkit:gate:changed`, so `/bkit-build` and `/bkit-debug` agents run a whole gate (`bkit:gate:static` or `bkit:gate:static-unit`) after every change instead of checking only what changed.
+ Action: Add `bkit:gate:changed` to package.json. `bkit tests changed` calls it with the changed files as its arguments (repo-relative paths: uncommitted, untracked and committed since the step began; deleted files left out) and never with none. It runs the tests that import those files, the tests that name their paths, and the static checks (lint, format, typecheck) on those files, exiting 0 when clean. Vitest + ESLint example, with `scripts/gate-changed.sh` holding `vitest related --run "$@" && eslint --max-warnings=0 --no-error-on-unmatched-pattern "$@" && prettier --check --ignore-unknown "$@"`:
+
+     "bkit:gate:changed": "sh scripts/gate-changed.sh"
+
+ `vitest related` finds only importers; also run the tests that read a changed file by its path (a text search of the test files for each path). For a copy-and-own reference with commented monorepo, multi-runner batching, runner-config widening and scoped integration examples, see `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`. The orchestrator's group gate, pre-push and CI still run the whole gates. To keep the whole gate on every change, add `gate-changed-script-missing` to `bkit.advisories.ignore` in package.json.
+
+ Gate contents (`.bkit/workflows.md` § Local gate scripts): every gate but `bkit:gate:static-unit-integration-e2e` and `bkit:gate:static-unit-integration-e2e-live` runs on a push or inside `/bkit-build`, so it MUST NOT run tests that need a deployed boundary or remote service; local services (a database in Docker) are fine.
+
+ --- 5/10 [advisory] antigravity-setup ---
+ Detect: antigravity host installed as a workspace plugin (.agents/plugins/bkit/: plugin.json + skills/bkit-* + agents/ + hooks.json).
+ Action: Three things that differ from the other hosts:
+ 1. Workflows are SKILLS here, not slash commands: Antigravity discovers them under `.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md` (the plugin activates per project — no toggle).
+ 2. Workflow skills resolve one effective `model` and `effort` per subagent (reading `.agents/plugins/bkit/agents/<name>.md` and honoring any explicit dispatch pin) and spawn in fresh contexts: `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`) only when the session matches both model and effort, and `swarm` (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`, repeating `<model>-<effort>` in the brief) whenever model or effort differs (leaving the role pending if `swarm` is unavailable, never silently falling back).
+ 3. Rules (`SessionStart`), GateGuard, ReadGuard and guardrails (`PreToolUse` on IDE + App 2.0 tool names: `write_to_file` / `replace_file_content` / `multi_replace_file_content` / `write_file` / `edit_file` / `view_file` / `read_file` / `run_command`) are wired from `.agents/plugins/bkit/hooks.json`. See .bkit/providers.md.
+
+ --- 6/10 [advisory] tracker-setup-none ---
+ Detect: bkit tracker is not configured (`bkit.tracker.default` absent). Workflows run but every tracker call is a no-op.
+ Action: Optional post-install decision. Run `bkit install --tracker=github` (recommended), `--tracker=linear` or `--tracker=jira` to enable tracker integration. GitHub tracker requires `BKIT_GH_TOKEN` in `.bkit/.env` (fine-grained PAT for one owner, classic PAT across owners). Linear tracker requires `BKIT_LINEAR_API_KEY` in `.bkit/.env`. Jira tracker requires `BKIT_JIRA_API_KEY` in `.bkit/.env` and `bkit.tracker.jira` in package.json. To opt out and silence this advisory, set `bkit.tracker.default` to `"none"` in package.json.
+
+ --- 7/10 [advisory] project-docs-missing ---
+ Detect: No project document covers: docs/technology.md, docs/design.md, docs/architecture.md, docs/setup.md, docs/security.md, docs/testing.md, docs/observability.md, docs/data-schema.md, docs/deployments.md, docs/noise.md.
+ Action: Copy the starter for each topic you want from `.bkit/templates/docs/` into `docs/`, fill it in from the repository, and add its row to `## Project Documents` in .agents/docs.md. A document you already keep elsewhere counts: index it with `Equivalent to <recommended path>` in its Scope cell. Skip topics that do not apply. Fill the docs in the order of .bkit/templates.md § Project docs — adoption order.
+
+ --- 8/10 [advisory] project-docs-unpopulated ---
+ Detect: These project documents are empty, still hold only the shipped starter text, or still open with the starter's introduction: docs/areas.md.
+ Action: Replace the placeholders in docs/areas.md with project facts taken from the repository, then delete the introduction above the title. Or index an equivalent document that already holds the facts (`Equivalent to <recommended path>` in the Scope cell of .agents/docs.md). Agents warn about these topics until the text changes. Fill the docs in the order of .bkit/templates.md § Project docs — adoption order.
+
+ --- 9/10 [advisory] vale-package-not-synced ---
+ Detect: vale is on PATH but the repo has no .vale.ini and .vale/styles/write-good/ is absent — prose linting does not run.
+ Action: Adopt bkit's Vale template first: copy .bkit/templates/.vale.ini to .vale.ini and .bkit/templates/.vale/styles/Bkit/*.yml to .vale/styles/Bkit/. Then run `vale sync` (one-time per repo) to download the write-good package the copied .vale.ini names. `vale sync` reads its package list from .vale.ini, so it cannot fetch write-good before that file exists.
+
+ --- 10/10 [advisory] mcp-env-missing-dotenv ---
+ Detect: .bkit/.env.example exists but .bkit/.env does not. MCP servers and agent tooling will not have access to BKIT_GH_TOKEN.
+ Action: [mcp-env] Copy .bkit/.env.example to .bkit/.env and fill in your tokens (BKIT_GH_TOKEN) — in a git worktree, copy the main checkout's .bkit/.env instead, or run `bkit worktrees setup` to link it. Then run `direnv allow` to auto-export them into your shell. .bkit/.env is gitignored and safe to commit-skip.
+
+ --- Setup tips ---
+ Things not set up yet, most useful first. For the person: each tip says what goes wrong today and a sentence to ask your agent. For an AI agent: follow each tip's Agent steps unless the person declines it. Silence a tip by adding its id to `bkit.advisories.ignore` in package.json; `bkit-upgrade` cannot be silenced. Full template catalogue: .bkit/templates.md.
+
+ 1. Connect an issue tracker (tracker)
+    bkit isn't connected to an issue tracker, so it can't read the task it's working on or record what it did. Connect GitHub, Linear or Jira, or switch this tip off if you don't want one.
+    Why: Every workflow starts by reading the issue it's working on and reports progress back to it as it goes. Without a tracker, you have to paste in what the agent should look at each time, and nothing records what changed or why.
+    Ask your agent: "Connect bkit to GitHub Issues: re-run `bkit install` with the tool flags I use plus `--tracker=github` (it records `bkit.tracker.default` in package.json and adds the tracker server to .mcp.json). If I don't want a tracker, set `"issueTracker": "none"` under `bkit` in package.json instead."
+    Agent steps: `.bkit/install.md` § Optional post-install decisions. Opt out: `"bkit": { "tracker": { "default": "none" } }` in `package.json`.
+
+ 2. Create bkit's private settings file (bkit-env)
+    bkit's private settings file (.bkit/.env) is missing or has blank entries, so nothing that needs to sign in can. Create it and fill it in.
+    Why: This one file holds the sign-in tokens every bkit tool reads. It's never shared or committed. Most other tips depend on it, so do this one early.
+    Ask your agent: "Copy .bkit/.env.example to .bkit/.env and tell me which values I need to fill in."
+    Agent steps: `.bkit/install.md` § Local env setup.
+
+ 3. Let agents look code up directly (serena)
+    Agents are finding code by searching for words, which is slower, costs more, and misses things. Set up Serena so they can look code up directly.
+    Why: Serena lets agents look up code the way your editor does ("where is this defined, and what uses it?") instead of guessing from text search and reading whole files. That means fewer accidental changes, fewer rounds of you correcting them, and lower running costs because they read less. It can only look things up, never change your files.
+    Ask your agent: "Run `brew install uv` and `uv tool install -p 3.13 serena-agent`, copy .bkit/templates/.serena/project.yml to .serena/project.yml and .bkit/templates/scripts/serena/ to scripts/serena/, then register `serena` via `agy mcp add` or merge scripts/serena/bkit-serena.antigravity.json into ~/.gemini/config/mcp_config.json or .agents/plugins/<name>/mcp_config.json (details: .bkit/templates.md § Serena)."
+    Agent steps: `.bkit/templates.md` § Serena.
+
+ 4. Automatic checks on every change (ci-workflow)
+    Nothing checks your changes automatically before they're merged, so broken code can land unnoticed. Add bkit's check workflow.
+    Why: This runs your tests and checks on GitHub every time something changes, and bkit's ship step waits for it to pass before merging. Without it, "shipped" only means "merged", not "checked".
+    Ask your agent: "Copy .bkit/templates/.github/workflows/bkit-ci.yml to .github/workflows/<the file package.json `bkit.testing.ciWorkflow` names; default bkit-ci.yml>, replace `main` and `{{NODE_VERSION}}` in it with my default branch and Node major version, and add the `typecheck`, `lint`, `format:check`, `bkit:lint:prose`, `bkit:slop:delta` and `test` scripts to package.json as listed in .bkit/templates.md § Gate tool scripts."
+    Agent steps: `.bkit/templates.md` § CI workflow and § Gate tool scripts.
+
+ 5. Catch problems before they leave your machine (husky)
+    Mistakes are only caught after changes reach GitHub. Add the local checks so they're caught the moment a change is saved to git.
+    Why: These run the same checks on your own computer, in seconds, whenever a change is committed or pushed. Without them you find out minutes later from a failed build, after the agent has moved on and fixing it costs more.
+    Ask your agent: "Run `pnpm add -D husky`, add `"prepare": "husky"` to the package.json scripts, copy .bkit/templates/.husky/pre-commit and .bkit/templates/.husky/pre-push to .husky/, and run `chmod +x .husky/pre-commit .husky/pre-push`."
+    Agent steps: `.bkit/templates.md` § Git hooks.
+
+ 6. Consistent formatting (prettier)
+    There's no shared formatting setup, so reviews fill up with spacing changes that hide the real ones. Add Prettier with bkit's ignore file.
+    Why: Prettier (a code formatter) makes every file follow the same layout. bkit's ignore file stops it reformatting bkit's own files, which would otherwise show up as false changes every time bkit updates.
+    Ask your agent: "Copy .bkit/templates/prettierignore.example to .prettierignore first, then run `pnpm add -D prettier` and add `"format:check": "prettier --check ."` to the package.json scripts."
+    Agent steps: `.bkit/templates.md` § Prettier.
+
+ 7. Catch junk code (slop-scan)
+    Nothing catches the junk code AI tends to write. Add slop-scan so new junk gets flagged before it's merged.
+    Why: Filler and dead code look fine when you skim a change, so they pile up unnoticed until the codebase is hard to trust. slop-scan flags only new problems, so it won't bury you in old ones.
+    Ask your agent: "Run `pnpm add -D slop-scan`, copy .bkit/templates/slop-scan.config.json to slop-scan.config.json and .bkit/templates/scripts/slop/ to scripts/slop/, and add `"lint:slop": "slop-scan scan ."` and `"bkit:slop:delta": "bkit ci slop"` to the package.json scripts."
+    Agent steps: `.bkit/templates.md` § slop-scan.
+
+ 8. Keep written docs tight (vale)
+    Nothing checks the project's written docs, so they slowly fill with vague, padded wording that agents then have to read. Add Vale.
+    Why: Agents read your docs and instructions on every run. Padded writing costs time and money every time it's read, and vague rules get followed vaguely. Vale (a writing checker) flags it.
+    Ask your agent: "Run `brew install vale`, copy .bkit/templates/.vale.ini to .vale.ini and .bkit/templates/.vale/styles/Bkit/ to .vale/styles/Bkit/, then run `vale sync`."
+    Agent steps: `.bkit/templates.md` § Vale.
+
+ 9. Quick tidy-up on commit (lint-staged)
+    The commit check has nothing to run. Add lint-staged so it tidies just the files you're committing.
+    Why: It formats only the handful of files in each change, in about a second. Without it the commit check either does nothing or is slow enough that people start skipping it.
+    Ask your agent: "Run `pnpm add -D lint-staged prettier` and copy .bkit/templates/lintstagedrc.example.json to .lintstagedrc.json."
+    Agent steps: `.bkit/templates.md` § lint-staged.
+
+ 10. Let debugging see real errors (context-fetch)
+    When something breaks, the debug workflow can't see your live error reports or logs, so it has to guess from the code. Connect the services you use.
+    Why: This lets /bkit-debug read the actual errors from your error tracker, hosting and database. Without it the agent works from guesses, and real problems stay hidden because nothing brings in the evidence.
+    Ask your agent: "Copy the blocks for the services this project uses from .bkit/templates/context/ into .agents/context.md, below the `<!-- bkit:end -->` line, then tell me which tokens to add to .bkit/.env."
+    Agent steps: `.bkit/templates.md` § Context-fetch blocks.
+
+ 11. Keep passwords the same everywhere (secrets-sync)
+    Your deployment passwords are updated by hand in each service. Add bkit's sync tool so they're set in one place and copied everywhere.
+    Why: The same password usually lives in several places: your hosting, your database, GitHub. When one falls out of step you get "works for me, broken in production", the slowest kind of bug to find. This keeps them matching and proves it without showing any values.
+    Ask your agent: "Copy .bkit/templates/scripts/secrets/ to scripts/secrets/, fill in scripts/secrets/bkit-secrets.config.mjs for the services this project uses, then run `node scripts/secrets/bkit-secrets.mjs sync --dry-run`."
+    Agent steps: `.bkit/templates.md` § Secrets sync.
+
+ 12. Summarise long sessions earlier (compaction-window)
+    Long sessions only summarise themselves when they're nearly full, so every step re-reads a huge history, and that re-reading is most of what a run costs. Set an earlier summarise point.
+    Why: Each request re-reads the whole session so far. Left at the default, a session grows close to the model's full size before it summarises, and most subagents never summarise at all. An earlier summarise point keeps every request smaller.
+    Caution: Summaries lose some detail. A summarise point set too low can stop agents mid-run. 300,000 tokens is a starting value, not yet checked on a real build.
+    Ask your agent: "For Antigravity CLI, export `AGY_CLI_AUTO_COMPACT_OVERRIDE=300000` in your shell profile."
+    Agent steps: `.bkit/providers.md` § Context compaction. Antigravity CLI: export `AGY_CLI_AUTO_COMPACT_OVERRIDE=300000`.
+
+ 13. A map of the code (graphify)
+    Optional: add graphify to keep an up-to-date map of how your code fits together.
+    Why: With a map, agents check what already exists before building it again. Without one, agents and reviews work out the structure from scratch each time. That's slower, and it's easy to miss how one change ripples into another part of the code.
+    Ask your agent: "Run `uv tool install "graphifyy[sql]"`, copy .bkit/templates/scripts/graphify/ to scripts/graphify/ and .bkit/templates/.graphifyignore to .graphifyignore, then add the graph scripts to package.json as listed in .bkit/templates.md § graphify."
+    Agent steps: `.bkit/templates.md` § graphify.
+
+ 14. Project docs (project-docs)
+    Fill the project docs in waves, because each doc reads facts the earlier ones record.
+    Why: Agents read your architecture, testing and security docs before they plan and build. A doc that is missing or still holds the starter text gives them nothing to go on, so they guess from the code each time.
+    Caution: Ignoring either the missing-doc advisory or the unfilled-doc advisory also silences this tip and the other advisory.
+    Ask your agent: "Fill in my project docs in the order of .bkit/templates.md § Project docs — adoption order: copy each missing starter from .bkit/templates/docs/ to docs/, fill it from the repository, and add its row to .agents/docs.md."
+    Agent steps: `.bkit/templates.md` § Project docs — adoption order.
+
+ 15. Project goals (project-goals)
+    Agents have rules but no goals, so when two options both fit the rules they choose by guesswork. Write down what this project optimises for.
+    Why: Design and plan agents choose between options on every run. The rules say what is allowed, not what matters most here, so each agent weighs speed, cost and polish its own way.
+    Ask your agent: "Fill the `## Project Goals` section that already exists in .agents/rules.md instead of adding a second one, with a few goals in priority order. Ask me what this project optimises for first."
+    Agent steps: `.bkit/prompts.md` § Special Behaviors, where the Project Goals row sits.
+
+ 16. Readable table changes (prettier-tables)
+    Optional: if your docs have tables, add this so editing one cell doesn't show the whole table as changed.
+    Why: Changing one cell normally reformats the whole table, so a one-word edit looks like a page of changes and reviewers can't see what actually moved.
+    Ask your agent: "Copy .bkit/templates/scripts/prettier/bkit-insert-ignore.mjs to scripts/prettier/ and run `node scripts/prettier/bkit-insert-ignore.mjs`."
+    Agent steps: `.bkit/templates.md` § Prettier tables.
+
+ 17. Tokens for apps opened from the Dock (launchd)
+    On a Mac, apps opened from the Dock don't see your sign-in tokens, so they start signed out even though the same thing works in the terminal. Add bkit's loader.
+    Why: The terminal loads your tokens, but apps started from the Dock or Finder skip that step. This one-time setup gives those apps the tokens too.
+    Ask your agent: "Copy .bkit/templates/scripts/launchd/bkit-launchd-env.sh to scripts/launchd/, .bkit/templates/scripts/launchd/bkit-launchd.env.example to ~/.config/bkit/launchd.env and .bkit/templates/scripts/launchd/bkit-launchd.plist to ~/Library/LaunchAgents/ai.bkit.launchd.plist (fill in its paths), then run `launchctl bootstrap gui/$UID ~/Library/LaunchAgents/ai.bkit.launchd.plist`."
+    Agent steps: `.bkit/templates.md` § Launchd GUI environment.
+
+ ==========================================================
+
+ [bkit-check] Wrote .bkit/advisories.md (10 items).
+
+ [bkit-check] check: 3 write(s) would occur — DRIFT DETECTED
+

 ❯ .bkit/core/engine/commands/install/check.integration.test.ts:400:19
    398|       expect(check.status).toBe(1);
    399|       const out = combinedOutput(check);
    400|       expect(out).toContain(".agents/plugins/bkit/hooks.json is missin…
       |                   ^
    401|       expect(out).toContain("GEMINI.md has a bkit-managed block missin…
    402|     },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 37 passed (41)
   Start at  09:30:44
   Duration  70.60s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-JgVKU9/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/checks/tips/detect.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1041-host-neutral-install
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/tips/detect.test.ts

```

## Runner output — `.bkit/core/engine/checks/tips/detect.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1041-host-neutral-install
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/tips/detect.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1041-host-neutral-install

 ❯ .bkit/core/engine/checks/tips/detect.test.ts (66 tests | 6 failed) 204ms
   ✓ listMcpServers (9)
     ✓ reads every host encoding 9ms
     ✓ skips malformed JSON instead of throwing 2ms
     ✓ reads enabled workspace-plugin mcp_config.json in listMcpServers and global mcp_config.json in listAntigravityGlobalMcpServers 5ms
     ✓ honours BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG explicit path, empty-string disable and homedir fallback without leaking into listMcpServers 3ms
     ✓ skips disabled MCP entries across Antigravity, OpenCode and Codex including trailing enabled = false and inline comments 6ms
     ✓ skips Antigravity workspace plugins missing plugin.json or setting disabled: true 8ms
     ✓ ignores Codex [mcp_servers.<name>.tools.<tool>] subtables and supports single-quoted headers and comments 2ms
     ✓ fails open on unreadable or symlink-looped global and repo MCP configs and directory config.toml 11ms
     ✓ fails open when .agents/plugins or a plugin directory is unreadable 6ms
   ✓ listMcpServers — linked files and plugin folder names (3)
     ✓ reads a symlinked .mcp.json and a config under a symlinked folder 2ms
     ✓ treats a linked config file whose target is missing as absent without crashing 2ms
     ✓ lists a plugin folder whose name has a space or a leading dot 4ms
   ✓ unlockedMcpServers (4)
     ✓ flags account-wide URLs of lockable services 2ms
     ✓ passes URLs locked to one project 2ms
     ✓ flags an org-only Sentry URL 2ms
     ✓ flags unlocked remote MCP URLs in repo-local Codex and Antigravity plugin configs while excluding global Antigravity configs 4ms
   ✓ missingMcpHosts (3)
     ✓ missingMcpHosts reports only installed hosts that lack the server 9ms
     ✓ missingMcpHosts accepts global or workspace-plugin Antigravity mcp_config.json 7ms
     ✓ missingMcpHosts falls back to ["claude"] on a bare hostless directory and returns [] when another repo-local MCP file already has the server 4ms
   ✓ codexUnapprovedMcpServers (9)
     ✓ codexUnapprovedMcpServers flags mcp-servers-listed Codex servers missing default_tools_approval_mode = "approve" 2ms
     ✓ codexUnapprovedMcpServers returns [] when listed servers set default_tools_approval_mode = "approve" or when unlisted servers omit it 3ms
     ✓ codexUnapprovedMcpServers ignores [mcp_servers.<name>.tools.<tool>] keys, inline comments and disabled servers 2ms
     ✓ tracks TOML multi-line strings in .codex/config.toml so embedded brackets do not drop approval or fabricate servers 5ms
     ✓ parses triple-quoted TOML url and default_tools_approval_mode values in .codex/config.toml 3ms
     ✓ decodes multi-line triple-quoted url and default_tools_approval_mode assignments in .codex/config.toml 3ms
     ✓ tracks open TOML array bracket depth in .codex/config.toml so nested bracketed lines do not reset the active MCP server table 3ms
     ✓ parseCodexMcpTables reads quoted mcp_servers headers, quoted property keys, and [mcp_servers] inline-table or dotted-key definitions 4ms
     ✓ parseCodexMcpTables decodes multiline triple-quoted url values, Unicode escapes, and preserves table state across nested array brackets 3ms
   ✓ claudeSettingsHas (2)
     ✓ reads the shared and the personal settings file 2ms
     ✓ counts an explicit false as set 2ms
   ✓ claudeSettingsValue (1)
     ✓ claudeSettingsValue reads shared and local settings with local precedence 3ms
   ✓ codexTopLevelValue (1)
     ✓ codexTopLevelValue reads top-level numeric value and ignores table keys 2ms
   ✓ hasLintStagedConfig (3)
     ✓ accepts a config file or the package.json key 2ms
     ✓ accepts .lintstagedrc.json 1ms
     ✓ hasLintStagedConfig is true for every config name lint-staged 17 reads 7ms
   ✓ hasJsTestRunner (4)
     ✓ accepts vitest under devDependencies 1ms
     ✓ accepts jest under dependencies 1ms
     ✓ accepts vitest under peerDependencies 1ms
     ✓ rejects other dependencies, including names that merely contain a runner's 1ms
   ✓ hasTestLinter (11)
     ✓ is false for a bare repo and for an ESLint config that names no test plugin 1ms
     ✓ accepts the Oxlint config .oxlintrc.json 1ms
     ✓ accepts the Oxlint config oxlint.config.ts 1ms
     ✓ accepts the Oxlint config oxlint.config.mjs 1ms
     ✓ accepts oxlint as a dependency 1ms
     ✓ accepts the ESLint config eslint.config.js naming a test plugin 1ms
     ✓ accepts the ESLint config eslint.config.mjs naming a test plugin 2ms
     ✓ accepts the ESLint config .eslintrc.json naming a test plugin 1ms
     ✓ accepts the ESLint config .eslintrc.cjs naming a test plugin 1ms
     ✓ accepts a package.json eslintConfig naming a test plugin 1ms
     ✓ rejects a package.json eslintConfig naming none 1ms
   ✓ readsBkitText (8)
     ✓ finds .claude/hooks/bkit-cloud-bootstrap.sh reading bkit output without --json 3ms
     ✓ finds scripts/cleanup/bkit-disk-prune.mjs reading bkit output without --json 2ms
     ✓ finds .github/workflows/ci.yml reading bkit output without --json 2ms
     ✓ finds .husky/pre-push reading bkit output without --json 1ms
     ✓ leaves .claude/hooks/bkit-cloud-bootstrap.sh alone 2ms
     ✓ leaves scripts/cleanup/bkit-disk-prune.mjs alone 2ms
     ✓ leaves .husky/pre-push alone 2ms
     ✓ leaves scripts/x/node_modules/y.mjs alone 2ms
   ✓ hasUnsharedFriction (2)
     ✓ hasUnsharedFriction counts a friction winner with no status 2ms
     ✓ does not count a friction winner whose newer row is TRIAGED 2ms
   ❯ listMcpServerHeaders (6)
     × reads the header from .cursor/mcp.json 9ms
     × reads the header from .opencode/opencode.json 2ms
     × reads an inline Codex http_headers table 2ms
     × reads a Codex http_headers sub-table 2ms
     × reads an enabled Antigravity plugin and skips a disabled one 4ms
     × skips disabled JSON and TOML entries 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 6 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > listMcpServerHeaders > reads the header from .cursor/mcp.json
TypeError: listMcpServerHeaders is not a function
 ❯ .bkit/core/engine/checks/tips/detect.test.ts:1370:12
    1368|       }),
    1369|     );
    1370|     expect(listMcpServerHeaders(cwd, "github", HEADER)).toEqual([
       |            ^
    1371|       { file: ".cursor/mcp.json", value: "issues,projects" },
    1372|     ]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/6]⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > listMcpServerHeaders > reads the header from .opencode/opencode.json
TypeError: listMcpServerHeaders is not a function
 ❯ .bkit/core/engine/checks/tips/detect.test.ts:1382:12
    1380|       }),
    1381|     );
    1382|     expect(listMcpServerHeaders(cwd, "github", HEADER)).toEqual([
       |            ^
    1383|       { file: ".opencode/opencode.json", value: "issues" },
    1384|     ]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/6]⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > listMcpServerHeaders > reads an inline Codex http_headers table
TypeError: listMcpServerHeaders is not a function
 ❯ .bkit/core/engine/checks/tips/detect.test.ts:1392:12
    1390|       `[mcp_servers.github]\nurl = "https://g"\nhttp_headers = { "${HE…
    1391|     );
    1392|     expect(listMcpServerHeaders(cwd, "github", HEADER)).toEqual([
       |            ^
    1393|       { file: ".codex/config.toml", value: "issues,projects" },
    1394|     ]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/6]⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > listMcpServerHeaders > reads a Codex http_headers sub-table
TypeError: listMcpServerHeaders is not a function
 ❯ .bkit/core/engine/checks/tips/detect.test.ts:1402:12
    1400|       `[mcp_servers.github]\nurl = "https://g"\n\n[mcp_servers.github.…
    1401|     );
    1402|     expect(listMcpServerHeaders(cwd, "github", HEADER)).toEqual([
       |            ^
    1403|       { file: ".codex/config.toml", value: "issues,projects" },
    1404|     ]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/6]⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > listMcpServerHeaders > reads an enabled Antigravity plugin and skips a disabled one
TypeError: listMcpServerHeaders is not a function
 ❯ .bkit/core/engine/checks/tips/detect.test.ts:1416:12
    1414|     write(".agents/plugins/off/plugin.json", JSON.stringify({ name: "o…
    1415|     write(".agents/plugins/off/mcp_config.json", mcp("hidden"));
    1416|     expect(listMcpServerHeaders(cwd, "github", HEADER)).toEqual([
       |            ^
    1417|       { file: ".agents/plugins/on/mcp_config.json", value: "issues,pro…
    1418|     ]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯

 FAIL  .bkit/core/engine/checks/tips/detect.test.ts > listMcpServerHeaders > skips disabled JSON and TOML entries
TypeError: listMcpServerHeaders is not a function
 ❯ .bkit/core/engine/checks/tips/detect.test.ts:1438:12
    1436|       `[mcp_servers.github]\nurl = "https://g"\nenabled = false\nhttp_…
    1437|     );
    1438|     expect(listMcpServerHeaders(cwd, "github", HEADER)).toEqual([]);
       |            ^
    1439|   });
    1440| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯


 Test Files  1 failed (1)
      Tests  6 failed | 60 passed (66)
   Start at  09:32:12
   Duration  639ms (tests 54%, setup 18%, transform 13%, import 13%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-IvQkAp/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/checks/after/github.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1041-host-neutral-install
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/after/github.test.ts

```

## Runner output — `.bkit/core/engine/checks/after/github.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1041-host-neutral-install
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/after/github.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1041-host-neutral-install

 ❯ .bkit/core/engine/checks/after/github.test.ts (75 tests | 7 failed) 269ms
   ✓ Trivy required-check migration (6)
     ✓ detects the legacy classic requirement and preserves protection in its instructions 8ms
     ✓ detects a legacy context in an active ruleset 3ms
     ✓ stays quiet when every checked requirement already uses the branded name 4ms
     ✓ reports an unavailable protection read instead of treating it as clean 2ms
     ✓ reports partial reads when the protected-branch budget is exceeded 5ms
     ✓ does not query protection when the workflow is absent 7ms
   ❯ detectProjectsToolset (9)
     ✓ 'present' when X-MCP-Toolsets includes projects 3ms
     ✓ 'missing' when header present but omits projects (old-install drift) 3ms
     ✓ 'unknown' when .mcp.json absent 2ms
     ✓ 'unknown' when github server has no toolset header (can't judge) 6ms
     ✓ 'unknown' (does not throw) on malformed JSON 1ms
     × is missing when only .cursor/mcp.json omits projects 14ms
     × is present when only .opencode/opencode.json lists projects 4ms
     × is missing when .mcp.json lists projects and .cursor/mcp.json does not 4ms
     × is missing when Codex http_headers omit projects 5ms
   ✓ detectActionsWritePermissions (4)
     ✓ 'present' when write perms AND PR approval allowed 2ms
     ✓ 'missing' when permissions are read-only 4ms
     ✓ 'missing' when PR creation/approval is disabled even if write 1ms
     ✓ 'unknown' when gh CLI throws (unavailable / unauthenticated) 1ms
   ❯ buildGithubProjectAdvisory (15)
     ✓ returns null when workflows are not installed 3ms
     ✓ returns null when tracker is linear 4ms
     ✓ returns null when tracker is jira 3ms
     ✓ flags both prerequisites when config absent and toolset missing 4ms
     ✓ flags only the toolset when config is present but projects toolset missing 3ms
     ✓ flags only the config when toolset present but bkit.tracker.github.project absent 2ms
     ✓ returns null when both prerequisites are satisfied 3ms
     ✓ accepts a personal board URL with a trailing view 4ms
     ✓ stays quiet on explicit opt-out (bkit.tracker.github.project: false), even with toolset missing 4ms
     ✓ flags a project that is not a board URL (https://github.com/acme/web) 3ms
     ✓ flags a project that is not a board URL (https://github.com/orgs/acme/projects/0) 2ms
     ✓ flags a project that is not a board URL (github.com/orgs/acme/projects/7) 3ms
     × names .cursor/mcp.json on a cursor-only install whose header lacks projects 6ms
     × action names every host's MCP config 9ms
     ✓ shows the URL form for both owner kinds and the token each reaches 3ms
   ✓ detectMainBranchProtection (3)
     ✓ returns 'present' when gh api returns 200 2ms
     ✓ returns 'missing' when gh api stderr contains 'Branch not protected' 1ms
     ✓ returns 'unknown' when gh is unauthenticated / not a git repo 1ms
   ✓ buildCloudSetupAdvisory (14)
     ✓ bkit-cloud.yml present → cloud-router (informational, active) 3ms
     ✓ nudges (cloud-router-none) when workflows exist but the router is absent 2ms
     ✓ returns null when no workflows dir exists (no CI to route on — no nudge) 1ms
     ✓ stays quiet when bkit.cloud.agent is explicitly 'none' (deliberate opt-out) 2ms
     ✓ still nudges when bkit.cloud.agent is absent (undecided, not opted out) 2ms
     ✓ still nudges when bkit.cloud.agent is the empty value install seeds 3ms
     ✓ router presence wins over a stale bkit.cloud.agent=none field 3ms
     ✓ adopted copy serving the GitHub tracker only under %s gives cloud-router-tracker-stale 4ms
     ✓ adopted copy without openai/codex-action under cloud.agent codex gives cloud-router-codex-missing 2ms
     ✓ missing id-token wins over tracker-stale and tracker-stale over codex-missing 4ms
     ✓ cloud-claude-missing-id-token action names the template re-copy, not --tracker=github 3ms
     ✓ jira tracker without a router gets the tracker-neutral cloud-router-none nudge 3ms
     ✓ cloud-router advisory names the Claude GitHub App only for cloud.agent claude 5ms
     ✓ adopted router with no bkit.cloud.agent gives cloud-router-agent-unset naming bkit install --auto= 3ms
   ✓ buildTrackerSetupAdvisory — explicit-none opt-out symmetry (12)
     ✓ nudges (tracker-setup-none) when bkit.tracker.default is absent (undecided) 6ms
     ✓ nudges when bkit.tracker.default is the empty value install seeds 3ms
     ✓ stays quiet when bkit.tracker.default is explicitly 'none' (deliberate opt-out) 3ms
     ✓ reports an unknown bkit.tracker.default GitHub as a blocker naming the value and the valid names 2ms
     ✓ reports an unknown bkit.tracker.default asana as a blocker naming the value and the valid names 8ms
     ✓ informational when tracker is github, naming BKIT_GH_TOKEN 3ms
     ✓ informational when tracker is linear, naming BKIT_LINEAR_API_KEY 2ms
     ✓ informational when tracker is jira, naming BKIT_JIRA_API_KEY 3ms
     ✓ github: fires with only .cursor/ installed, stays quiet with no host installed 4ms
     ✓ linear: fires with only .cursor/ installed, stays quiet with no host installed 4ms
     ✓ jira: fires with only .cursor/ installed, stays quiet with no host installed 4ms
     ✓ jira: names the admin switch, the token and the package.json keys 2ms
   ✓ buildGithubProjectTokenScopeAdvisory (8)
     ✓ classic token with the project scope: quiet 2ms
     ✓ classic token without the project scope: names the fix 1ms
     ✓ fine-grained token that can see the board: quiet 1ms
     ✓ fine-grained token whose board query returns null: names the fix 1ms
     ✓ fine-grained token whose board query is refused: names the fix 1ms
     ✓ gh unavailable or unauthenticated: quiet (cannot judge) 1ms
     ✓ no board configured, another tracker, or cloud: no gh call at all 4ms
     ✓ never prints the token 2ms
   ❯ buildTrackerSetupAdvisory (1)
     × tracker-setup-github action names every host's MCP config 4ms
   ✓ installed-host gating for Antigravity, Codex, and OpenCode (3)
     ✓ buildTrackerSetupAdvisory fires for antigravity-only install 6ms
     ✓ buildGithubProjectAdvisory fires for antigravity-only install 8ms
     ✓ buildGithubProjectAdvisory returns null for configured non-claude hosts without root .mcp.json 13ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 7 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/after/github.test.ts > detectProjectsToolset > is missing when only .cursor/mcp.json omits projects
AssertionError: expected 'unknown' to be 'missing' // Object.is equality

Expected: "missing"
Received: "unknown"

 ❯ .bkit/core/engine/checks/after/github.test.ts:189:43
    187|   it("is missing when only .cursor/mcp.json omits projects", () => {
    188|     writeFile(".cursor/mcp.json", cursorMcp("context,issues,pull_reque…
    189|     expect(detectProjectsToolset(tmpDir)).toBe("missing");
       |                                           ^
    190|   });
    191|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/7]⎯

 FAIL  .bkit/core/engine/checks/after/github.test.ts > detectProjectsToolset > is present when only .opencode/opencode.json lists projects
AssertionError: expected 'unknown' to be 'present' // Object.is equality

Expected: "present"
Received: "unknown"

 ❯ .bkit/core/engine/checks/after/github.test.ts:199:43
    197|       }),
    198|     );
    199|     expect(detectProjectsToolset(tmpDir)).toBe("present");
       |                                           ^
    200|   });
    201|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/7]⎯

 FAIL  .bkit/core/engine/checks/after/github.test.ts > detectProjectsToolset > is missing when .mcp.json lists projects and .cursor/mcp.json does not
AssertionError: expected 'present' to be 'missing' // Object.is equality

Expected: "missing"
Received: "present"

 ❯ .bkit/core/engine/checks/after/github.test.ts:205:43
    203|     writeFile(".mcp.json", cursorMcp("context,issues,projects"));
    204|     writeFile(".cursor/mcp.json", cursorMcp("context,issues"));
    205|     expect(detectProjectsToolset(tmpDir)).toBe("missing");
       |                                           ^
    206|   });
    207|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/7]⎯

 FAIL  .bkit/core/engine/checks/after/github.test.ts > detectProjectsToolset > is missing when Codex http_headers omit projects
AssertionError: expected 'unknown' to be 'missing' // Object.is equality

Expected: "missing"
Received: "unknown"

 ❯ .bkit/core/engine/checks/after/github.test.ts:213:43
    211|       '[mcp_servers.github]\nurl = "https://g"\nhttp_headers = { "X-MC…
    212|     );
    213|     expect(detectProjectsToolset(tmpDir)).toBe("missing");
       |                                           ^
    214|   });
    215| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/7]⎯

 FAIL  .bkit/core/engine/checks/after/github.test.ts > buildGithubProjectAdvisory > names .cursor/mcp.json on a cursor-only install whose header lacks projects
AssertionError: expected null not to be null
 ❯ .bkit/core/engine/checks/after/github.test.ts:366:24
    364|     );
    365|     const result = buildGithubProjectAdvisory(tmpDir);
    366|     expect(result).not.toBeNull();
       |                        ^
    367|     expect(result!.detect).toContain("`projects` toolset is missing");
    368|     expect(result!.detect).toContain(".cursor/mcp.json");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/7]⎯

 FAIL  .bkit/core/engine/checks/after/github.test.ts > buildGithubProjectAdvisory > action names every host's MCP config
AssertionError: expected 'Board status sync is optional (workfl…' to contain '.cursor/mcp.json'

- Expected
+ Received

- .cursor/mcp.json
+ Board status sync is optional (workflows never gate on it) but invisible when half-configured. All three prerequisites are required:
+
+ 1. Add the board's URL to package.json, as the browser shows it on the board (`/orgs/<org>/…` for an organization board, `/users/<login>/…` for a personal one; a trailing `/views/<n>` is fine):
+
+        "bkit": {
+          "tracker": {
+            "github": { "project": "https://github.com/orgs/<org>/projects/<number>" }
+          }
+        }
+
+    Workflows set the board's Status field by option name: `In progress` when a phase starts, `In review` at hand-off. A board whose Status options are named differently sets `"progress"` and `"review"` beside `"project"` to its own names.
+
+ 2. Ensure the root `.mcp.json` github server enables the `projects` toolset:
+
+        "X-MCP-Toolsets": "context,issues,pull_requests,repos,users,projects,actions"
+
+ 3. The `BKIT_GH_TOKEN` PAT needs Projects read & write (repo scope is not enough): a fine-grained PAT gets it as an organization permission, so it reaches organization boards only; a classic PAT with the `project` scope reaches organization and personal boards.
+
+ To opt out and silence this advisory, set `bkit.tracker.github.project` to `false` in package.json.

 ❯ .bkit/core/engine/checks/after/github.test.ts:381:22
    379|       ".codex/config.toml",
    380|     ]) {
    381|       expect(action).toContain(file);
       |                      ^
    382|     }
    383|     expect(action).toContain("http_headers");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/7]⎯

 FAIL  .bkit/core/engine/checks/after/github.test.ts > buildTrackerSetupAdvisory > tracker-setup-github action names every host's MCP config
AssertionError: expected 'GitHub tracker: the GitHub MCP server…' to contain '.opencode/opencode.json'

Expected: ".opencode/opencode.json"
Received: "GitHub tracker: the GitHub MCP server authenticates with `BKIT_GH_TOKEN` (fine-grained PAT for one owner, classic PAT across owners) — set it in `.bkit/.env`, then `direnv allow`. Unset → every tracker and PR MCP call fails. The `gh` CLI signs in separately: run `gh auth login` once. Ensure the `github` MCP server is configured in `.mcp.json` and `.cursor/mcp.json`."

 ❯ .bkit/core/engine/checks/after/github.test.ts:796:22
    794|       "~/.gemini/config/mcp_config.json",
    795|     ]) {
    796|       expect(action).toContain(needle);
       |                      ^
    797|     }
    798|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/7]⎯


 Test Files  1 failed (1)
      Tests  7 failed | 68 passed (75)
   Start at  09:32:21
   Duration  740ms (tests 55%, transform 19%, import 15%, setup 10%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-NeBAtN/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/checks/before/files.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1041-host-neutral-install
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/before/files.test.ts

```

## Runner output — `.bkit/core/engine/checks/before/files.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1041-host-neutral-install
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/before/files.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1041-host-neutral-install

 ❯ .bkit/core/engine/checks/before/files.test.ts (31 tests | 4 failed) 216ms
   ✓ stripBkitBlock (3)
     ✓ removes HTML-comment-style bkit block content 4ms
     ✓ removes slash-comment-style bkit block content 1ms
     ✓ returns content unchanged when no markers present 1ms
   ✓ templates are never drift-checked (2)
     ✓ MARKERED_TEXT_DRIFT_PATHS holds no template path 2ms
     ✓ an adopted .prettierignore, .vale.ini or bkit-ci.yml raises no drift or marker advisory 37ms
   ❯ runPreflight — host-neutral drift paths (4)
     × runPreflight reports tier2-json-drift for .codex/hooks.json 34ms
     × runPreflight reports tier2-json-drift for the Antigravity plugin hooks.json 31ms
     × runPreflight reports tier2-json-drift for the Antigravity plugin.json 27ms
     × runPreflight reports tier2-text-drift for GEMINI.md 14ms
   ✓ detectTier2TextDrift — .gitignore (3)
     ✓ flags a .gitignore whose bkit block dropped a template line (the template is named gitignore) 4ms
     ✓ stays quiet on a .gitignore carrying the whole block, with consumer lines outside it 2ms
     ✓ runPreflight reports the drifted .gitignore 10ms
   ✓ detectGitignoreBlockDuplicates (3)
     ✓ flags when .worktrees/ appears outside the bkit block 2ms
     ✓ does NOT flag when bkit lines appear only inside the block 1ms
     ✓ returns null when .gitignore does not exist 1ms
   ✓ detectPlaywrightReporterHostile (7)
     ✓ flags when consumer step runs `playwright test --reporter=line` 3ms
     ✓ does NOT flag when `playwright test` runs without --reporter 2ms
     ✓ does NOT flag when --reporter is set but not to `line` 3ms
     ✓ does NOT flag when --reporter=line is only inside the bkit-managed stub region 2ms
     ✓ returns null when bkit-ci.yml does not exist 1ms
     ✓ does NOT flag when --reporter=line appears without a playwright test invocation 6ms
     ✓ reads the workflow named by bkit.testing.ciWorkflow and names its path 3ms
   ✓ detectOpencodeSubstringFetchGrants (6)
     ✓ reports each substring curl and wget allow with its removal action 2ms
     ✓ ignores webfetch, non-allow and unrelated consumer entries 3ms
     ✓ redacts URL credentials and query strings in a reported key 4ms
     ✓ redacts schemeless user-info in a reported key 5ms
     ✓ redactUrlParts drops user-info with no scheme 1ms
     ✓ reports nothing and writes nothing for an absent, unparseable or map-less file 4ms
   ✓ detectCloudBootstrapFingerprintMissing (3)
     ✓ reports an adopted bootstrap that never reads BKIT_CLOUD_ALLOWLIST_FINGERPRINT 3ms
     ✓ accepts a customised bootstrap that reads the variable 2ms
     ✓ stays silent when no bootstrap is adopted 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/before/files.test.ts > runPreflight — host-neutral drift paths > runPreflight reports tier2-json-drift for .codex/hooks.json
AssertionError: expected [] to deeply equal ArrayContaining{…}

- Expected
+ Received

- ArrayContaining [
-   StringContaining ".codex/hooks.json is missing bkit-owned content",
- ]
+ []

 ❯ .bkit/core/engine/checks/before/files.test.ts:106:46
    104|   it("runPreflight reports tier2-json-drift for .codex/hooks.json", ()…
    105|     writeDrifted(".codex/hooks.json");
    106|     expect(driftDetects("tier2-json-drift")).toEqual(
       |                                              ^
    107|       expect.arrayContaining([
    108|         expect.stringContaining(".codex/hooks.json is missing bkit-own…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/checks/before/files.test.ts > runPreflight — host-neutral drift paths > runPreflight reports tier2-json-drift for the Antigravity plugin hooks.json
AssertionError: expected [] to deeply equal ArrayContaining{…}

- Expected
+ Received

- ArrayContaining [
-   StringContaining ".agents/plugins/bkit/hooks.json is missing bkit-owned content",
- ]
+ []

 ❯ .bkit/core/engine/checks/before/files.test.ts:115:46
    113|   it("runPreflight reports tier2-json-drift for the Antigravity plugin…
    114|     writeDrifted(".agents/plugins/bkit/hooks.json");
    115|     expect(driftDetects("tier2-json-drift")).toEqual(
       |                                              ^
    116|       expect.arrayContaining([
    117|         expect.stringContaining(".agents/plugins/bkit/hooks.json is mi…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/checks/before/files.test.ts > runPreflight — host-neutral drift paths > runPreflight reports tier2-json-drift for the Antigravity plugin.json
AssertionError: expected [] to deeply equal ArrayContaining{…}

- Expected
+ Received

- ArrayContaining [
-   StringContaining ".agents/plugins/bkit/plugin.json is missing bkit-owned content",
- ]
+ []

 ❯ .bkit/core/engine/checks/before/files.test.ts:124:46
    122|   it("runPreflight reports tier2-json-drift for the Antigravity plugin…
    123|     writeDrifted(".agents/plugins/bkit/plugin.json");
    124|     expect(driftDetects("tier2-json-drift")).toEqual(
       |                                              ^
    125|       expect.arrayContaining([
    126|         expect.stringContaining(".agents/plugins/bkit/plugin.json is m…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/checks/before/files.test.ts > runPreflight — host-neutral drift paths > runPreflight reports tier2-text-drift for GEMINI.md
AssertionError: expected [] to deeply equal ArrayContaining{…}

- Expected
+ Received

- ArrayContaining [
-   StringContaining "GEMINI.md has a bkit-managed block missing",
- ]
+ []

 ❯ .bkit/core/engine/checks/before/files.test.ts:142:46
    140|         .join("\n"),
    141|     );
    142|     expect(driftDetects("tier2-text-drift")).toEqual(
       |                                              ^
    143|       expect.arrayContaining([
    144|         expect.stringContaining("GEMINI.md has a bkit-managed block mi…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 27 passed (31)
   Start at  09:32:25
   Duration  916ms (tests 37%, transform 32%, setup 18%, import 12%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-1t1K3B/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
