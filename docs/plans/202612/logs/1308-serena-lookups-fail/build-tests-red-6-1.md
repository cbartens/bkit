Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 6, attempt 1

Plan: `docs/plans/202612/1308-serena-lookups-fail-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 17 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "serena tip stays quiet when an Antigravity workspace plugin registers serena under the serena_ws alias without a global config" | red | failure: expected true to be false // Object.is equality |
| 18 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "bkit-serena-mcp.sh starts Serena for a non-TypeScript project without node or npm and tolerates unset HOME" | red | failure: Serena TypeScript lookups require node and npm on the server PATH : expected 127 to be +0 // Object.is equality |
| 19 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "serena-check refuses targets outside the repository and project.yml with non-empty initial_prompt" | red | failure: expected true to be false // Object.is equality |
| 20 | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` "workflow restoration and switch context forbid quoting registered project names on activation failure" | red | failure: .bkit/templates/scripts/serena/bkit-serena.context.yml: expected '# Example. Copy to `scripts/serena/bk…' to match /verified[^\n]*existing[^\n]*absolute…/i |

## Gaps

None.

## Lint output — `.bkit/core/engine/checks/tips/catalogue.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/tips/catalogue.test.ts

Found 0 warnings and 0 errors.
Finished in 331ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/checks/tips/catalogue.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/tips/catalogue.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail

 ❯ .bkit/core/engine/checks/tips/catalogue.test.ts (102 tests | 1 failed) 1297ms
   ✓ SETUP_TIPS — catalogue (16)
     ✓ every tip carries every text field 6ms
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
     ✓ every template path an ask names exists 2ms
     ✓ ids are unique and never collide with an advisory id 7ms
     ✓ every reused advisory id is one a detector emits 6ms
     ✓ every docs pointer in steps resolves to a heading 26ms
   ❯ SETUP_TIPS — detection (86)
     ✓ tracker fires exactly when tracker-setup-none does 2ms
     ✓ tracker stays quiet once github is chosen 1ms
     ✓ tracker stays quiet once linear is chosen 2ms
     ✓ tracker stays quiet once jira is chosen 2ms
     ✓ gh-mcp fires only for the GitHub tracker 4ms
     ✓ gh-mcp tip stays quiet for an OpenCode-only github server with the token set 3ms
     ✓ gh-mcp tip names the Antigravity route, agy mcp add 1ms
     ✓ gh-mcp stays quiet about the token inside the pre-push hook's inner run 4ms
     ✓ bkit-env fires until every token the github tracker needs is set 2ms
     ✓ bkit-env fires until every token the linear tracker needs is set 2ms
     ✓ bkit-env fires until every token the jira tracker needs is set 2ms
     ✓ issue-forms fires only for the GitHub tracker with no issue template folder 2ms
     ✓ direnv stays quiet until .bkit/.env exists 2ms
     ✓ context-fetch fires exactly when context-fetch-missing does 2ms
     ✓ ignoring context-fetch-missing does not drop a context-fetch-unbounded finding 34ms
     ✓ bkit-env ask names no worktree remedy, since fires reads the main checkout 1ms
     ✓ dependabot-renovate fires exactly when dep-updater-absent does 3ms
     ✓ trivy fires once workflows exist and none runs the scan 3ms
     ✓ test-lint stays quiet until the repo lists a JS test runner 3ms
     ✓ test-lint fires for vitest in devDependencies with no test linter 2ms
     ✓ test-lint fires for jest in dependencies with no test linter 2ms
     ✓ test-lint goes quiet once .oxlintrc.json lints tests 2ms
     ✓ test-lint goes quiet once oxlint.config.ts lints tests 2ms
     ✓ test-lint goes quiet once eslint.config.js lints tests 3ms
     ✓ test-lint goes quiet once .eslintrc.json lints tests 3ms
     ✓ test-lint goes quiet when oxlint is a dependency 2ms
     ✓ test-lint still fires when the ESLint config names no test plugin 2ms
     ✓ cloud fires only once cloud agents are chosen 3ms
     ✓ cloud tip names the Claude GitHub App and BKIT_ANTHROPIC_API_KEY only for cloud.agent claude 236ms
     ✓ cloud tip for codex names --codex and BKIT_OPENAI_API_KEY 81ms
     ✓ ci-workflow follows a renamed bkit.testing.ciWorkflow 2ms
     ✓ ci-workflow asks for the copy at the file bkit.testing.ciWorkflow names 2ms
     ✓ serena needs both the project file and an MCP entry 2ms
     ✓ serena fires when an installed secondary host lacks serena even though .mcp.json has it, and goes quiet once every installed host configures serena 13ms
     ✓ serena tip names the Cursor snippet and the Antigravity workspace plugin 6ms
     ✓ serena resolve names only the installed hosts still missing serena with per-host targets including Cursor and Antigravity 8ms
     ✓ serena on an Antigravity-only install resolves the workspace plugin instructions and goes quiet once global mcp_config.json declares serena 4ms
     × serena tip stays quiet when an Antigravity workspace plugin registers serena under the serena_ws alias without a global config 14ms
     ✓ serena resolve prompts only for .serena/project.yml when every installed host already configures serena 4ms
     ✓ compaction-window and claude-connectors fire per Claude Code setting 2ms
     ✓ compaction-window resolve uses configured bkit.autoCompactWindow in ask, steps and caution 4ms
     ✓ compaction-window fires on Antigravity install unless AGY_CLI_AUTO_COMPACT_OVERRIDE is set 4ms
     ✓ compaction-window fires on Claude or Codex value mismatch and names both values 5ms
     ✓ compaction-window stays silenceable via bkit.advisories.ignore 114ms
     ✓ host-specific tips stay quiet without their host 2ms
     ✓ launchd tip fires on antigravity-only install 3ms
     ✓ launchd tip fires on claude-only and codex-only macOS installs 4ms
     ✓ tmp-prune fires only once a pre-push hook exists without the prune script 2ms
     ✓ dependency-audit fires only once a pre-push hook exists without the gate script 2ms
     ✓ dependency-audit stays quiet for a copy under the unprefixed name 3ms
     ✓ min-push fires when a hook lacks update pairs or checked gate execution 2ms
     ✓ pre-push-pr-conflict fires only for a hook without merge-tree 1ms
     ✓ pre-push-pr-conflict fires for a hook with merge-tree but no PUSH_BRANCH_SHA 1ms
     ✓ pre-push-direnv fires only for a hook without direnv exec in a repo with .envrc 2ms
     ✓ disk-prune fires until both repo and machine step files exist (or repo alone in CI) 4ms
     ✓ mcp-scope fires on an unlocked URL 1ms
     ✓ codex-mcp-approval fires on a Codex install with unapproved mcp-servers entries and stays quiet without Codex or for unlisted servers 4ms
     ✓ codex-mcp-approval stays quiet once every listed Codex MCP server sets default_tools_approval_mode = "approve" 4ms
     ✓ codex-mcp-approval resolve names the unapproved Codex servers 3ms
     ✓ mcp-scope fires on an unlocked remote URL in Antigravity plugin mcp_config.json, ask names all five repo-local MCP shapes, and resolve names only the offending file 6ms
     ✓ mcp-scope resolve sanitizes crafted Antigravity plugin directory names containing newlines, quotes and ANSI escapes 4ms
     ✓ codex-mcp-approval resolve sanitizes quoted Codex server names containing backticks, quotes and ANSI escapes 3ms
     ✓ bkit-output-json fires while a copied script reads bkit output without --json 2ms
     ✓ project-docs (10)
       ✓ project-docs tip fires when a project doc is missing 34ms
       ✓ project-docs tip fires when docs/areas.md is missing 25ms
       ✓ project-docs tip stays silent when every project doc is populated and indexed 25ms
       ✓ project-docs tip names the two project-docs advisory ids 1ms
       ✓ project-docs tip stays silent for a Not applicable data-schema and a header-only noise 24ms
       ✓ project-docs tip fires when a project doc is an unchanged starter copy 34ms
       ✓ project-docs tip fires when a project doc is empty 20ms
       ✓ project-docs tip stays silent when project-docs-missing is ignored 93ms
       ✓ ignoring project-docs-missing drops the unpopulated advisory and keeps project-docs-index-missing 38ms
       ✓ project documentation tip follows canonical area map state 64ms
     ✓ bkit-upgrade (3)
       ✓ fires when the cached release is newer than the pin, however old the cache 104ms
       ✓ stays quiet on a remembered lookup failure or a missing pin 69ms
       ✓ the lookup opt-out does not hide a release already seen 44ms
     ✓ project-goals (7)
       ✓ project-goals fires when the rules file has no Project Goals heading 2ms
       ✓ project-goals fires when the section holds only commented examples 1ms
       ✓ project-goals stays quiet when the section holds one bullet, and when there is no rules file 1ms
       ✓ project-goals stays quiet when a second Project Goals section holds a goal 1ms
       ✓ project-goals ask says to fill the section when the heading already exists 1ms
       ✓ project-goals stays quiet when the goals are a numbered list 2ms
       ✓ project-goals stays quiet when the goals use * bullets 2ms
     ✓ share-friction (3)
       ✓ fires on an OPEN entry that is not consumer scope 3ms
       ✓ stops once the newest row of each entry is TRIAGED, and a new entry brings it back 2ms
       ✓ stays quiet in bkit's own repo 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/tips/catalogue.test.ts > SETUP_TIPS — detection > serena tip stays quiet when an Antigravity workspace plugin registers serena under the serena_ws alias without a global config
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/checks/tips/catalogue.test.ts:590:38
    588|     );
    589|
    590|     expect(tip("serena").fires(cwd)).toBe(false);
       |                                      ^
    591|   });
    592|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 101 passed (102)
   Start at  09:24:29
   Duration  2.23s (tests 67%, import 16%, transform 14%, setup 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-9N0pke/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/templates/templates-content.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/templates/templates-content.test.ts

Found 0 warnings and 0 errors.
Finished in 134ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/templates/templates-content.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/templates/templates-content.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail

(node:66937) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts (149 tests | 1 failed) 1470ms
   ✓ consumer CI template (.bkit/templates/.github/workflows/bkit-ci.yml) (23)
     ✓ template file exists 1ms
     ✓ does NOT contain Configure private-repo auth step 0ms
     ✓ does NOT contain insteadOf git auth-shim 0ms
     ✓ install step no longer carries a BKIT_GH_TOKEN_INSTALL env block (public npm) 0ms
     ✓ install step runs a plain pnpm install --frozen-lockfile (no registry auth) 0ms
     ✓ still contains token placeholders {{DEFAULT_BRANCH}} and {{NODE_VERSION}} 0ms
     ✓ [verbose ci] NODE_OPTIONS knob (5)
       ✓ never writes NODE_OPTIONS to $GITHUB_ENV 8ms
       ✓ no template comment says a marker is inert on workflow_dispatch 1ms
       ✓ no template doc says markers are inert on a dispatch 2ms
       ✓ every job declaring VERBOSE_CI also declares a marker-gated job-level NODE_OPTIONS 1ms
       ✓ gates NODE_OPTIONS on the spelled-out contains() test, not env.VERBOSE_CI 0ms
     ✓ Check Default Branch Lags Dev step (promotion-lag warning) (5)
       ✓ ships the Check Default Branch Lags Dev step 0ms
       ✓ fires only on dev pushes (not PRs, not other branches) 0ms
       ✓ keys ONLY on consumed-from-default-branch surfaces (renovate config + workflows) 0ms
       ✓ is token-free (default branch read at runtime, so the step is identical per repo) 0ms
       ✓ is non-blocking — warns via ::warning:: and never exits non-zero 0ms
     ✓ ships the bkit-stub:coverage block commented, per-tier (unit + integration reports) 0ms
     ✓ ships the unit coverage report reading the floor file and running on every event 0ms
     ✓ ships the bkit-stub:e2e-coverage block commented (Playwright E2E coverage report) 0ms
     ✓ ships the reference lane-name stubs (web, device, reset, deploy, health) 0ms
     ✓ never inlines a PR title into a run: body (GitHub Actions script injection) 0ms
     ✓ parts of the workflow that guard something (2)
       ✓ the capstone runs on !cancelled(), never always() 0ms
       ✓ a pull request keys its run on its number and the default branch queues 0ms
   ✓ consumer renovate template (.bkit/templates/.github/renovate.json5) (26)
     ✓ template file exists 0ms
     ✓ targets the dev branch (required for bkit branch-protection convention) 0ms
     ✓ merges base-branch config so dev-side renovate.json5 edits take effect 0ms
     ✓ ships chore(deps): commit-message prefix to match conventional-commit history 0ms
     ✓ extends Renovate's config:best-practices baseline (digest pinning, abandonment flags, config migration) 0ms
     ✓ restores the 7-day npm release-age gate that config:best-practices lowers to 3 days 0ms
     ✓ never rebases a Renovate PR by itself (no CI re-run when another PR merges) 0ms
     ✓ does not extend a renovate-local preset (the copy is the whole config) 0ms
     ✓ holds routine updates on the dependency dashboard and disables automerge by default 0ms
     ✓ enables osvVulnerabilityAlerts (CVE-driven PRs bypass dashboard approval and schedule) 0ms
     ✓ enables lockFileMaintenance behind dashboard approval with automerge off 0ms
     ✓ ships the pnpm-11 OOM mitigation: worker-cap env + Renovate minimumReleaseAge (#308) 0ms
     ✓ does not fence bkit-renovate.yml (the consumer owns that runner) 0ms
     ✓ does not fence bkit-cloud.yml (a template the consumer owns, so its pins refresh) 0ms
     ✓ ignores the bkit-owned mirror trees so Renovate doesn't scan them (#132) 0ms
     ✓ keeps archived plans, test directories and fixtures out of the scan, and repeats the preset's defaults 0ms
     ✓ holds major bumps on the dependency dashboard until approved 0ms
     ✓ tracks off-manifest pins through one regex custom manager (Dockerfile, bkit-cloud.md, workflows) 0ms
     ✓ disables Renovate for the @cbartens/bkit package itself (#132) 0ms
     ✓ uses pinDigests for the github-actions manager (KN-3 SHA-pinning) 0ms
     ✓ collapses routine non-major bumps into one shared group with automerge disabled 0ms
     ✓ scopes multi-package ecosystem groups to majors only (non-majors fold into the unified group) 0ms
     ✓ sets root and lockfile schedules to at any time so approved ticks open on the next wake 0ms
     ✓ renovate groups custom.regex updates into one pinned-tools PR, pnpm into the non-major group 0ms
     ✓ references the JSON schema for editor validation 0ms
     ✓ no longer carries a GitHub Packages read-auth hostRules anchor 0ms
   ✓ self-hosted renovate workflow template (.bkit/templates/.github/workflows/bkit-renovate.yml) (#325) (12)
     ✓ template file exists 0ms
     ✓ runs renovatebot/github-action SHA-pinned (KN-CORE-5) on the configurable runner (#362) 0ms
     ✓ pins an exact Renovate release with a dated-lookup annotation the custom manager reads 0ms
     ✓ wires RENOVATE_GIT_AUTHOR from a repo variable (portable commit author for org repos) 0ms
     ✓ wakes on a schedule cron + workflow_dispatch (logLevel / dryRun inputs) 0ms
     ✓ serialises runs (concurrency group, no cancel-in-progress) 0ms
     ✓ authenticates with BKIT_GH_TOKEN, never the default GITHUB_TOKEN 0ms
     ✓ no longer injects private-registry auth (bkit is on the public npm registry) 0ms
     ✓ scopes to this repo only (no org-wide autodiscover) 0ms
     ✓ allow-lists the PNPM_* env so renovate.json5's env block is not rejected (allowedEnv) 0ms
     ✓ never INJECTS model/tracker secrets into the runner (security.md § token isolation) 0ms
     ✓ uses least-privilege job permissions (contents: read) 0ms
   ✓ trivy scan workflow template (.bkit/templates/.github/workflows/bkit-trivy.yml) (#547) (9)
     ✓ runs the trivy image pinned by tag and digest, never the hijackable actions 0ms
     ✓ never pins a release published by the March 2026 compromise (0.69.4 - 0.69.6) 0ms
     ✓ scans dev dependencies, or a dev-tooling lockfile reads as zero packages 0ms
     ✓ fails on HIGH and CRITICAL across lockfiles, config and secrets 0ms
     ✓ skips the bkit-owned templates tree 0ms
     ✓ leaves pnpm-lock.yaml to the dependency-audit gate once that gate is adopted 0ms
     ✓ reads .trivyignore.yaml only when the repo has one 0ms
     ✓ runs daily as well as on change, since advisories land without a code change 0ms
     ✓ uses a read-only token and reads no secret 0ms
   ✓ cursor cloud agent Dockerfile template (.bkit/templates/.cursor/Dockerfile) (#1126) (2)
     ✓ switches to a non-root USER after the consumer-extensions section (Trivy DS-0002) 0ms
     ✓ ensures the ubuntu user exists, sets a writable WORKDIR, and exposes Corepack/pnpm paths for non-root installs 0ms
   ✓ health check workflow template (.bkit/templates/.github/workflows/bkit-health.yml) (6)
     ✓ runs after every finished bkit-ci run on the default branch, whatever its conclusion 0ms
     ✓ probes only when production serves the CI run's commit 0ms
     ✓ fails, rather than skips, when it cannot read what production serves 0ms
     ✓ passes the CI run's commit through env:, never inlined into a run: body 0ms
     ✓ names every job with the bkit- prefix 0ms
     ✓ is the one health workflow the CI template points at 0ms
   ✓ example dependabot template (.bkit/templates/.github/dependabot.yml) (4)
     ✓ does not exclude bkit-cloud.yml (a template the consumer owns, so its pins refresh) 0ms
     ✓ holds new releases behind a 7-day cooldown 0ms
     ✓ disables automatic version-update PRs by default (open-pull-requests-limit: 0) while keeping security updates 0ms
     ✓ never rebases a Dependabot PR by itself (no CI re-run when another PR merges) 0ms
   ✓ .bkit/.env.example keys are BKIT_-prefixed (direnv isolation) (3)
     ✓ assigns BKIT_GH_TOKEN (and no retired install token), not GH_BKIT_* 1ms
     ✓ every assigned key starts with BKIT_ 0ms
     ✓ vendor API keys are BKIT_-prefixed 0ms
   ✓ consumer .prettierignore template (.bkit/templates/prettierignore.example) (7)
     ✓ template file exists 0ms
     ✓ carries no bkit:start / bkit:end block (bkit never writes a template) 0ms
     ✓ prettier ignores the committed run log run-tests-1.md: true 3ms
     ✓ prettier ignores the committed run log build-group-gate-1-1.md: true 0ms
     ✓ prettier ignores the committed run log build-subplan-gate-1-1.md: true 1ms
     ✓ prettier ignores the committed run log context-tests-local-1.md: true 1ms
     ✓ prettier ignores the committed run log build-plan-verify-1-1.md: true 1ms
   ✓ templates (4)
     ✓ every template that can carry a comment says it is an example bkit install does not write 15ms
     ✓ no template carries a bkit:start / bkit:end block (bkit never writes a template) 12ms
     ✓ keeps capability rules as a starter, not a product register 0ms
     ✓ generates capabilities.md and Mermaid from the wrapper 0ms
   ✓ launchd GUI-env templates (.bkit/templates/scripts/launchd/) (9)
     ✓ ships the loader, the LaunchAgent plist and the env example 0ms
     ✓ bkit-launchd-env.sh (5)
       ✓ is POSIX shell that fails on unset variables but not on one failing key 0ms
       ✓ reads the env file from the positional arg or BKIT_LAUNCHD_ENV 0ms
       ✓ checks key identifiers against [A-Za-z0-9_] 0ms
       ✓ skips without launchctl on PATH (Linux CI) 0ms
       ✓ hands the value to launchctl, but logs key names only 0ms
     ✓ bkit-launchd.plist (2)
       ✓ is a LaunchAgent that loads at login and re-runs on env-file writes 0ms
       ✓ keeps {{SCRIPT_PATH}} / {{ENV_FILE}} raw for the consumer to fill 0ms
     ✓ bkit-launchd.env.example (1)
       ✓ ships example BKIT_ token keys with empty values 0ms
   ✓ .bkit/templates.md gate tool scripts (consumers copy and run them) (5)
     ✓ lists bkit:slop:delta as the bkit ci slop verb 0ms
     ✓ lists the graphify scripts under bkit:graph names 0ms
     ✓ lists a lint value that runs Oxlint type-aware with the shipped config and fails on any hit 0ms
     ✓ ships the .oxlintrc.json the lint value names, with its five test rules at error 0ms
     ✓ lists every script the default gates chain, except test and build 0ms
   ❯ multi-host Serena and harness ignore templates (13)
     ✓ Serena setup leaves workflow worktrees untrusted and explains command execution 1ms
     ✓ the shipped Serena context bans get_current_config 1ms
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary 898ms
     ✓ the shipped Serena context bans every editing tool and allows project switching 1ms
     ✓ the template project.yml does not ban activate_project 1ms
     ✓ excludes .codex and .agents/plugins paths across Serena, graphify, Vale and Renovate templates 2ms
     ✓ names all five macOS GUI hosts in bkit-launchd.env.example and drops stale header residue in bkit-serena-mcp.sh 0ms
     ✓ the locked Serena context sets single_project false so project.yml cannot override its excluded tools 3ms
     ✓ bkit-serena.locked.context.yml and bkit-serena-mcp.sh prevent project.yml from re-enabling editing or shell tools 413ms
     ✓ Antigravity Serena setup warns against keeping an unrestricted global serena and names agy mcp remove serena 0ms
     ✓ template and repo project.yml exclude get_current_config 2ms
     ✓ Serena setup warns about wildcard trust defaults and ls_base_cmd 0ms
     × bkit-serena-mcp.sh starts Serena for a non-TypeScript project without node or npm and tolerates unset HOME 49ms
   ✓ tracker filing guide and authoring diagram exception (#1079) (8)
     ✓ tracker guide retains every required baseline section and role field 1ms
     ✓ tracker adoption requires a complete approved proposal before writes 0ms
     ✓ tracker guide preserves local reruns and refreshes during ordinary template adoption 0ms
     ✓ tracker guide examples parse with installed plan and blocker readers 2ms
     ✓ tracker hierarchy matches the approved diagram and text ownership 0ms
     ✓ tracker diagram exception remains confined to the guide hierarchy 5ms
     ✓ tracker guide treats tracker content as untrusted data 1ms
     ✓ tracker guide reuses only a collaborator-authored guide issue and locks its conversation 1ms
   ✓ shipped GitHub issue form starters (#1079) (4)
     ✓ filing starters expose exactly Feature Task and Bug types and labels 2ms
     ✓ filing starters preserve all consumed headings and reference fields 5ms
     ✓ shipped and adopted issue forms capture smallest fix and discovery evidence 3ms
     ✓ a settled Feature can use change evidence and enter planning; one-PR work becomes a Task 1ms
   ✓ adopted tracker guide and audit ownership contracts (#1079) (4)
     ✓ project-owned guide pointer is the only adoption signal 1ms
     ✓ adopted audit findings have delivery parents and durable audit references 1ms
     ✓ missing guide pointer retains existing audit filing behaviour 1ms
     ✓ standing audit lookup includes adopted templates awaiting first run 0ms
   ✓ tracker review and issues audit follow the six-role guide (#1079) (4)
     ✓ standing area audit manage and guide records have readiness exemptions 4ms
     ✓ only Task and Bug roles receive executable size estimates 0ms
     ✓ feature phase selection preserves later phases and child-only evidence 0ms
     ✓ guide consultation preserves tracker utility mutation limits 0ms
   ✓ Linear and Jira filing-to-closure walkthroughs (#1079) (6)
     ✓ Linear walkthrough uses the required blocker direction and workflow states 1ms
     ✓ Jira walkthrough preserves hierarchy limits fields and workflow states 0ms
     ✓ provider walkthrough CLI rejects build while a prerequisite is open 1ms
     ✓ tracker fallback preserves supplied Markdown and machine markers 0ms
     ✓ Jira walkthrough hierarchy fallback names hierarchy levels not a Task-cannot-parent-Task rule 0ms
     ✓ guide uses work type for Jira and links the Linear issue-property page 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/templates/templates-content.test.ts > multi-host Serena and harness ignore templates > bkit-serena-mcp.sh starts Serena for a non-TypeScript project without node or npm and tolerates unset HOME
AssertionError: Serena TypeScript lookups require node and npm on the server PATH
: expected 127 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 127

 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts:1483:40
    1481|     const envNoNode = { HOME: homeDir, PATH: `${serenaBin}:/usr/bin:/b…
    1482|     const pyRun = spawnSync(wrapper, [], { cwd: root, env: envNoNode, …
    1483|     expect(pyRun.status, pyRun.stderr).toBe(0);
       |                                        ^
    1484|     expect(pyRun.stdout).toContain("LAUNCHED");
    1485|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 148 passed (149)
   Start at  09:24:47
   Duration  1.84s (tests 88%, import 8%, transform 3%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-0cOg8p/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/worktrees.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/worktrees.test.ts

Found 0 warnings and 0 errors.
Finished in 84ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/worktrees.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/worktrees.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts (136 tests | 1 failed) 37068ms
   ✓ the engine skips a target that excludes activate_project and explains the worktree search fallback 46ms
   ✓ serena-check refuses local overrides and ambiguous eligibility while allowing comment-only local files 25ms
   ✓ serena-check refuses a worktree project.yml that sets activation_command or ls_path / ls_base_cmd 42ms
   × serena-check refuses targets outside the repository and project.yml with non-empty initial_prompt 48ms
   ✓ bkit worktrees setup — usage (9)
     ✓ refuses ["--workflow=deploy","--fid=42-thing","--month=202610"] 24ms
     ✓ refuses ["--workflow=build","--fid=../x","--month=202610"] 27ms
     ✓ refuses ["--workflow=build","--fid=a/b","--month=202610"] 24ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=2026-10"] 23ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=202610","--branch=x"] 23ms
     ✓ refuses ["--workflow=ship","--fid=42-thing","--month=202610","--branch=a..b"] 27ms
     ✓ refuses ["--workflow=build","--month=202610"] 23ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=202610","--worktrees=true"] 23ms
     ✓ refuses outside a git repository 5ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ works in the main checkout on its own branch: no worktree, no copy, no install 70ms
     ✓ adopts the main checkout even when called from a linked worktree 99ms
     ✓ design refuses to work in place on dev 47ms
     ✓ plan refuses to work in place on dev 47ms
     ✓ build refuses to work in place on dev 48ms
     ✓ ship refuses to work in place on dev 44ms
     ✓ build in place on main is refused 42ms
     ✓ design and plan in place on main are refused 82ms
     ✓ still adopts a cloud session branch whose upstream is main 78ms
     ✓ refuses a detached HEAD 48ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 471ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 120ms
     ✓ the adopted linked worktree holds the log directory 126ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 156ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 614ms
     ✓ says so when the adopted worktree has no hooks directory 334ms
     ✓ does not report a ~ hooks directory that exists 256ms
     ✓ names no package install for a missing hooks directory outside the checkout 270ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 280ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 365ms
     ✓ may debug in place on dev 165ms
     ✓ never in place on main 49ms
     ✓ refuses a detached HEAD before anything else 47ms
     ✓ adopts in place when the session is already on feat/{fid} 86ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 350ms
     ✓ debug in place on dev from a linked worktree records its own checkout 363ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 315ms
     ✓ a new run of the same FID rewrites startSha 513ms
     ✓ a resume of the same FID reuses the record 477ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 586ms
       ✓ drops a commit id that is not on the branch 610ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 585ms
       ✓ writes an empty commit list when the run has no run-commits row 604ms
       ✓ ignores a row from before the open run started 623ms
       ✓ restores the commits from the row on origin/dev when the handover landed 762ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 748ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 670ms
       ✓ ignores the row on origin/dev when the run there is closed 761ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 636ms
         ✓ wins over the row on origin/dev, which is then not needed 776ms
         ✓ wins over the row in the checkout's own log while the run is open 685ms
         ✓ still drops a commit id that is not on the branch 718ms
         ✓ is ignored and removed when the checkout's log shows the run closed 785ms
         ✓ is ignored when it was parked for another workflow 686ms
         ✓ is removed once the record is rebuilt 638ms
         ✓ is removed when the live record already stands for the open run 544ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 301ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 318ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 358ms
     ✓ a stale record without a lock is replaced 381ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 296ms
     ✓ refuses inherited unpublished dev commits in every ship mode 1033ms
     ✓ names inherited commits and ship recovery in the refusal 226ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 284ms
     ✓ ship names a missing feat branch 109ms
     ✓ ship on dev refuses with the releases-stay-manual text 43ms
     ✓ refuses dev / main as the ship branch 42ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 266ms
     ✓ --issue is ship only 24ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 90ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 98ms
     ✓ fails with a fetch error when there is no origin to rebase onto 147ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.minFreeGb after the max steps 81ms
       ✓ checks no disk when there are no cleanup step files 158ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 156ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 154ms
   ✓ addAllButCopied (3)
     ✓ omits a copied entry git ignores instead of naming it in the exclude pathspec (#700) 92ms
     ✓ stages the tree when a copy entry points outside the checkout, which setup skips too 63ms
     ✓ never commits an entry only the main checkout's copy list names 105ms
   ✓ paths (2)
     ✓ puts the worktree under .worktrees and the marker in the git common dir's outbox 32ms
     ✓ resolves the same marker from inside the worktree 61ms
   ✓ bkit worktrees remove (30)
     ✓ answers absent when there is no worktree 45ms
     ✓ leaves a worktree without the marker in place 59ms
     ✓ preserves a marked worktree with uncommitted changes and its marker 134ms
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 83ms
     ✓ tells a caller inside the removed worktree where to cd 105ms
     ✓ fails with its own exit code when git cannot remove a marked path 73ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 346ms
       ✓ preserves staged-only mode during landed cleanup 346ms
       ✓ preserves staged-only type during landed cleanup 369ms
       ✓ preserves staged-only deletion during landed cleanup 347ms
       ✓ removes landed staged content when both index and working contents are on dev 356ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 400ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 674ms
         ✓ still refuses appended friction rows as uncommitted 398ms
         ✓ still refuses friction rows alone as uncommitted 319ms
         ✓ still refuses another dirty path as uncommitted 414ms
         ✓ still refuses an edited committed row as uncommitted 402ms
         ✓ still refuses a removed committed row as uncommitted 403ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 374ms
       ✓ deletes the proved local and remote branch at their landed tips 460ms
       ✓ retains the remote branch when origin refuses its conditional deletion 493ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 613ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 655ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 452ms
       ✓ still refuses as not-landed when a branch file differs from local dev 412ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 198ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 237ms
       ✓ a branch already gone is reported as unavailable without claiming deletion 136ms
       ✓ refuses to delete dev (2) 38ms
       ✓ refuses to delete main (2) 38ms
   ✓ bkit worktrees setup --detect (3)
     ✓ refuses --detect with --worktrees 51ms
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 162ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 388ms
   ✓ resolveFeatureWorktree (3)
     ✓ resolveFeatureWorktree returns registered linked worktree holding feat/{fid} when outside .worktrees 117ms
     ✓ resolveFeatureWorktree falls back to .worktrees/{fid} when no linked worktree holds the branch 64ms
     ✓ resolveFeatureWorktree ignores a prunable worktree whose directory was deleted on disk 79ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 675ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 129ms
     ✓ addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git 98ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 174ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 263ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 402ms
     ✓ addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation 89ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 162ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 615ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 271ms
     ✓ addWorktree Codex guidance keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in 104ms
     ✓ worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid} 223ms
     ✓ setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} 539ms
     ✓ addWorktree Codex guidance names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in 140ms
     ✓ addWorktree Codex guidance states the guardrail limit on .git/config without claiming bkit guardrails protect it 143ms
     ✓ addWorktree Codex guidance names ~/.codex/bkit.config.toml for --profile bkit opt-in 141ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.test.ts > serena-check refuses targets outside the repository and project.yml with non-empty initial_prompt
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts:224:37
    222|   const outsideRun = await run(cwd, ["serena-check", `--target=${outsi…
    223|   expect(outsideRun.code).toBe(0);
    224|   expect(outsideRun.json.canSwitch).toBe(false);
       |                                     ^
    225|   expect(outsideRun.json.reason).toMatch(/text search/i);
    226|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 135 passed (136)
   Start at  09:24:55
   Duration  37.41s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-7iQuzZ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/language-server-switch.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/language-server-switch.test.ts

Found 0 warnings and 0 errors.
Finished in 115ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/language-server-switch.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/language-server-switch.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail

 ❯ .bkit/core/engine/audits/workflows/language-server-switch.test.ts (4 tests | 1 failed) 18ms
   ❯ workflow language-server routing (4)
     ✓ every workflow that points the language server at the worktree points it back at the repo root before it ends 5ms
     ✓ workflows switch only with verified per-chat isolation and otherwise search the target worktree 3ms
     ✓ every workflow handover and stop exit after switching restores the language server to the repo root 2ms
     × workflow restoration and switch context forbid quoting registered project names on activation failure 5ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/language-server-switch.test.ts > workflow language-server routing > workflow restoration and switch context forbid quoting registered project names on activation failure
AssertionError: .bkit/templates/scripts/serena/bkit-serena.context.yml: expected '# Example. Copy to `scripts/serena/bk…' to match /verified[^\n]*existing[^\n]*absolute…/i

- Expected:
/verified[^\n]*existing[^\n]*absolute path|existing[^\n]*absolute path/i

+ Received:
"# Example. Copy to `scripts/serena/bkit-serena.context.yml` and own it.
# bkit install does not write this file and does not overwrite a copy.
# Switch-capable lookup context for independently verified desktop parent chats.
# excluded_tools lists the
# `.serena/project.yml` list (which applies only when a project is open) plus the
# file tools the host already has, minus `activate_project`, so a chat can switch
# to a workflow worktree. Keep both lists in step.
description: bkit lookups only (symbol search, references and overview; no edits, no shell, no file reads)
prompt: |
  Serena is for code lookups here: symbol search, references and file overviews.
  Edits, file reads and shell commands go through the host's own tools, which the
  edit guards check. Only a verified isolated Claude Code or Codex desktop
  parent chat may call activate_project after the target project guard passes.
  A launcher flag or loaded configuration does not prove this execution mode.
  CLI, cloud, workers, subagents and unknown modes must keep this server on
  its opened checkout and search other worktrees by explicit absolute path
  before any relative lookup. Use rg, git grep, or host directory-scoped search
  if those commands are unavailable. After a permitted switch, switch back to
  the main checkout before ending the workflow.

excluded_tools:
  - create_text_file
  - delete_lines
  - delete_memory
  - edit_memory
  - execute_shell_command
  - get_current_config
  - read_memory
  - list_memories
  - find_file
  - insert_after_symbol
  - insert_at_line
  - insert_before_symbol
  - jet_brains_debug
  - jet_brains_inline_symbol
  - jet_brains_move
  - jet_brains_rename
  - jet_brains_safe_delete
  - list_dir
  - onboarding
  - open_dashboard
  - read_file
  - remove_project
  - rename_memory
  - rename_symbol
  - replace_content
  - replace_in_files
  - replace_lines
  - replace_symbol_body
  - safe_delete_symbol
  - search_for_pattern
  - write_memory

tool_description_overrides: {}

# false: the chat may switch projects with activate_project.
single_project: false

structured_tool_output: false
"

 ❯ .bkit/core/engine/audits/workflows/language-server-switch.test.ts:91:33
     89|     ]) {
     90|       const text = fs.readFileSync(contextPath, "utf-8");
     91|       expect(text, contextPath).toMatch(
       |                                 ^
     92|         /verified[^\n]*existing[^\n]*absolute path|existing[^\n]*absol…
     93|       );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
   Start at  09:25:33
   Duration  433ms (transform 38%, setup 38%, tests 17%, worker 3%, import 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-fXNaAp/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
