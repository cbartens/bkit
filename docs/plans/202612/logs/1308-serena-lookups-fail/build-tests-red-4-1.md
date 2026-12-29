Enforced: true
Red: 7
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/1308-serena-lookups-fail-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 12 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "the locked Serena context sets single_project false so project.yml cannot override its excluded tools" | red | failure: expected true to be false // Object.is equality |
| 13 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "bkit-serena.locked.context.yml and bkit-serena-mcp.sh prevent project.yml from re-enabling editing or shell tools" | red | failure: expected true to be false // Object.is equality |
| 14 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "Antigravity Serena setup warns against keeping an unrestricted global serena and names agy mcp remove serena" | red | failure: expected '\n\nA local language server, wired as…' to contain 'agy mcp remove serena' |
| 14 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "template and repo project.yml exclude get_current_config" | red | failure: .bkit/templates/.serena/project.yml: expected [ 'create_text_file', …(23) ] to include 'get_current_config' |
| 15 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "serena-check refuses a worktree project.yml that sets activation_command or ls_path / ls_base_cmd" | red | failure: activation_command: expected true to be false // Object.is equality |
| 15 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "Serena setup warns about wildcard trust defaults and ls_base_cmd" | red | failure: expected '\n\nA local language server, wired as…' to contain 'serena_config.yml' |
| 16 | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` "every workflow handover and stop exit after switching restores the language server to the repo root" | red | failure: bkit-build Decision Pause step 7: expected '**If** `PAUSE_ASK` = true → record th…' to contain '**If** this chat switched projects → …' |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/templates/templates-content.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/templates/templates-content.test.ts

Found 0 warnings and 0 errors.
Finished in 345ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/templates/templates-content.test.ts`

````

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/templates/templates-content.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail

(node:55328) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts (148 tests | 5 failed) 1166ms
   ✓ consumer CI template (.bkit/templates/.github/workflows/bkit-ci.yml) (23)
     ✓ template file exists 2ms
     ✓ does NOT contain Configure private-repo auth step 1ms
     ✓ does NOT contain insteadOf git auth-shim 0ms
     ✓ install step no longer carries a BKIT_GH_TOKEN_INSTALL env block (public npm) 0ms
     ✓ install step runs a plain pnpm install --frozen-lockfile (no registry auth) 1ms
     ✓ still contains token placeholders {{DEFAULT_BRANCH}} and {{NODE_VERSION}} 0ms
     ✓ [verbose ci] NODE_OPTIONS knob (5)
       ✓ never writes NODE_OPTIONS to $GITHUB_ENV 13ms
       ✓ no template comment says a marker is inert on workflow_dispatch 1ms
       ✓ no template doc says markers are inert on a dispatch 6ms
       ✓ every job declaring VERBOSE_CI also declares a marker-gated job-level NODE_OPTIONS 1ms
       ✓ gates NODE_OPTIONS on the spelled-out contains() test, not env.VERBOSE_CI 1ms
     ✓ Check Default Branch Lags Dev step (promotion-lag warning) (5)
       ✓ ships the Check Default Branch Lags Dev step 0ms
       ✓ fires only on dev pushes (not PRs, not other branches) 0ms
       ✓ keys ONLY on consumed-from-default-branch surfaces (renovate config + workflows) 0ms
       ✓ is token-free (default branch read at runtime, so the step is identical per repo) 0ms
       ✓ is non-blocking — warns via ::warning:: and never exits non-zero 0ms
     ✓ ships the bkit-stub:coverage block commented, per-tier (unit + integration reports) 0ms
     ✓ ships the unit coverage report reading the floor file and running on every event 0ms
     ✓ ships the bkit-stub:e2e-coverage block commented (Playwright E2E coverage report) 0ms
     ✓ ships the reference lane-name stubs (web, device, reset, deploy, health) 1ms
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
     ✓ collapses routine non-major bumps into one shared group with automerge disabled 1ms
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
     ✓ is the one health workflow the CI template points at 1ms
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
     ✓ prettier ignores the committed run log run-tests-1.md: true 5ms
     ✓ prettier ignores the committed run log build-group-gate-1-1.md: true 1ms
     ✓ prettier ignores the committed run log build-subplan-gate-1-1.md: true 1ms
     ✓ prettier ignores the committed run log context-tests-local-1.md: true 1ms
     ✓ prettier ignores the committed run log build-plan-verify-1-1.md: true 1ms
   ✓ templates (4)
     ✓ every template that can carry a comment says it is an example bkit install does not write 25ms
     ✓ no template carries a bkit:start / bkit:end block (bkit never writes a template) 19ms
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
   ❯ multi-host Serena and harness ignore templates (12)
     ✓ Serena setup leaves workflow worktrees untrusted and explains command execution 2ms
     ✓ the shipped Serena context bans get_current_config 2ms
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary 931ms
     ✓ the shipped Serena context bans every editing tool and allows project switching 3ms
     ✓ the template project.yml does not ban activate_project 2ms
     ✓ excludes .codex and .agents/plugins paths across Serena, graphify, Vale and Renovate templates 3ms
     ✓ names all five macOS GUI hosts in bkit-launchd.env.example and drops stale header residue in bkit-serena-mcp.sh 1ms
     × the locked Serena context sets single_project false so project.yml cannot override its excluded tools 10ms
     × bkit-serena.locked.context.yml and bkit-serena-mcp.sh prevent project.yml from re-enabling editing or shell tools 2ms
     × Antigravity Serena setup warns against keeping an unrestricted global serena and names agy mcp remove serena 5ms
     × template and repo project.yml exclude get_current_config 3ms
     × Serena setup warns about wildcard trust defaults and ls_base_cmd 5ms
   ✓ tracker filing guide and authoring diagram exception (#1079) (8)
     ✓ tracker guide retains every required baseline section and role field 3ms
     ✓ tracker adoption requires a complete approved proposal before writes 1ms
     ✓ tracker guide preserves local reruns and refreshes during ordinary template adoption 1ms
     ✓ tracker guide examples parse with installed plan and blocker readers 4ms
     ✓ tracker hierarchy matches the approved diagram and text ownership 1ms
     ✓ tracker diagram exception remains confined to the guide hierarchy 15ms
     ✓ tracker guide treats tracker content as untrusted data 2ms
     ✓ tracker guide reuses only a collaborator-authored guide issue and locks its conversation 2ms
   ✓ shipped GitHub issue form starters (#1079) (4)
     ✓ filing starters expose exactly Feature Task and Bug types and labels 5ms
     ✓ filing starters preserve all consumed headings and reference fields 13ms
     ✓ shipped and adopted issue forms capture smallest fix and discovery evidence 10ms
     ✓ a settled Feature can use change evidence and enter planning; one-PR work becomes a Task 2ms
   ✓ adopted tracker guide and audit ownership contracts (#1079) (4)
     ✓ project-owned guide pointer is the only adoption signal 2ms
     ✓ adopted audit findings have delivery parents and durable audit references 3ms
     ✓ missing guide pointer retains existing audit filing behaviour 2ms
     ✓ standing audit lookup includes adopted templates awaiting first run 1ms
   ✓ tracker review and issues audit follow the six-role guide (#1079) (4)
     ✓ standing area audit manage and guide records have readiness exemptions 8ms
     ✓ only Task and Bug roles receive executable size estimates 1ms
     ✓ feature phase selection preserves later phases and child-only evidence 1ms
     ✓ guide consultation preserves tracker utility mutation limits 1ms
   ✓ Linear and Jira filing-to-closure walkthroughs (#1079) (6)
     ✓ Linear walkthrough uses the required blocker direction and workflow states 1ms
     ✓ Jira walkthrough preserves hierarchy limits fields and workflow states 2ms
     ✓ provider walkthrough CLI rejects build while a prerequisite is open 2ms
     ✓ tracker fallback preserves supplied Markdown and machine markers 1ms
     ✓ Jira walkthrough hierarchy fallback names hierarchy levels not a Task-cannot-parent-Task rule 1ms
     ✓ guide uses work type for Jira and links the Linear issue-property page 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/templates/templates-content.test.ts > multi-host Serena and harness ignore templates > the locked Serena context sets single_project false so project.yml cannot override its excluded tools
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts:1318:35
    1316|       single_project: boolean;
    1317|     };
    1318|     expect(policy.single_project).toBe(false);
       |                                   ^
    1319|     expect(policy.excluded_tools).toEqual(
    1320|       expect.arrayContaining([

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/audits/templates/templates-content.test.ts > multi-host Serena and harness ignore templates > bkit-serena.locked.context.yml and bkit-serena-mcp.sh prevent project.yml from re-enabling editing or shell tools
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts:1348:41
    1346|       single_project: boolean;
    1347|     };
    1348|     expect(lockedPolicy.single_project).toBe(false);
       |                                         ^
    1349|     expect(lockedPolicy.excluded_tools).toEqual(
    1350|       expect.arrayContaining(["activate_project", "get_current_config"…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/audits/templates/templates-content.test.ts > multi-host Serena and harness ignore templates > Antigravity Serena setup warns against keeping an unrestricted global serena and names agy mcp remove serena
AssertionError: expected '\n\nA local language server, wired as…' to contain 'agy mcp remove serena'

- Expected
+ Received

- agy mcp remove serena
+
+
+ A local language server, wired as an MCP server, which agents use. It does not rewrite `CLAUDE.md` / `.claude/settings.json`. Reference: https://github.com/oraios/serena.
+
+ ```bash
+ brew install uv
+ uv tool install -p 3.13 serena-agent
+ ```
+
+ The PyPI name is `serena-agent`, and the CLI is `serena`. PyPI `serena` is an unrelated package.
+
+ - Copy `.bkit/templates/scripts/serena/` to `scripts/serena/` and `.bkit/templates/.serena/project.yml` to `.serena/project.yml`. Keep the launcher executable. Set a distinct project name and exclude generated copies from indexing.
+ - Install both Node and npm. A GUI app can connect to Serena even when TypeScript cannot start. The launcher checks the inherited PATH, then the fnm default installation, Homebrew and `/usr/local/bin`. For other installations, expose a stable directory containing both commands to the launcher. Avoid shell-session paths.
+ - Leave workflow worktrees untrusted. Untrusted worktrees use bundled defaults: Serena ignores `ls_specific_settings`, including the exact `typescript_version` setting and indexing waits. Serena 1.7.0 uses bundled TypeScript 5.9.3. For a reviewed project with custom settings, match the project's compiler when it supplies `tsserver`. TypeScript 7 does not supply it. Use 5.9.3 for lookups in that case.
+ - Keep worktrees out of `trusted_project_path_patterns`. Trust lets project settings run `activation_command` or choose an executable through `ls_path`. Approving a project server in a host is separate from trusting Serena project settings.
+ - Merge only the Serena entry for each host. The shared launcher passes an absolute project root and a lookup context. It refuses to start if either the project file or the lookup context is missing.
+   - Claude Code: merge `scripts/serena/bkit-serena.mcp.json` into `.mcp.json`. Approve the project server when prompted.
+     - Review requests for individual tools and shell commands separately from workspace trust.
+   - Codex: merge `[mcp_servers.serena]` from `scripts/serena/bkit-serena.codex.toml` into `.codex/config.toml`. Codex loads project configuration only for trusted workspaces.
+     - In a read-only sandbox, read search results from the terminal to avoid requesting file access.
+   - Cursor: merge `mcpServers.serena` from `scripts/serena/bkit-serena.cursor.json` into `.cursor/mcp.json`. The workspace server can start disabled without an approval prompt. In Customize → MCPs → serena, enable the workspace source and confirm it shows Connected.
+   - OpenCode: merge `mcp.serena` from `scripts/serena/bkit-serena.opencode.json` into `.opencode/opencode.json`. Keep custom entries after managed ones. Check the running project because a cold `mcp list` can be empty. Ancestor configuration can also load.
+   - Antigravity: copy `.bkit/templates/.agents/plugins/bkit-serena/` to `.agents/plugins/bkit-serena/`. Enable the workspace plugin. An app-wide server can start in `/` without a project.
+     - **If** a global `serena` exists → leave it in place and give the workspace entry in `mcp_config.json` a distinct key such as `serena_ws`. Keep names short because plugin and server prefixes count toward the 64-character tool name limit.
+     - Validate with `agy plugin validate .agents/plugins/bkit-serena --strict`. Verify a known symbol with the workspace tool even if the picker shows only the global entry.
+ - List `serena` in the `.agents/context.md` `mcp-servers` block so Claude, Cursor CLI and OpenCode run its tools without a prompt, keep `default_tools_approval_mode = "approve"` on `[mcp_servers.serena]` in `.codex/config.toml` (`codex-mcp-approval` checks it), and grant tool permissions in Antigravity's UI Permission Grants, because workflow subagents cannot answer interactive prompts.
+ - bkit code-reading subagents carry `mcp__serena__*` in `tools:`.
+   - **If** Serena is not wired → Claude drops the entry, and the agent runs on text search.
+
+ `.gitignore`:
+
+ ```
+ .serena/*
+ !.serena/project.yml
+ ```
+
+ - Keep `read_only: true`, `added_modes: ["no-memories"]` and the full `excluded_tools` list from the example, so Serena stays lookup-only for agents.
+   - The list excludes every tool that writes files / memories / project config, runs code or commands, or opens a browser.
+   - Serena edits bypass the Edit / Write hooks.
+   - Removing an entry hands that tool to every bkit agent.
+ - Verify the running server with `get_symbols_overview` on a relative path that contains a known exported symbol. Check the actual result after indexing. Both lookup contexts exclude edits, shell commands, memories and project listing before the project loads. The locked context also excludes switching.
+ - Keep shared and unverified modes on the opened checkout. For another worktree or an unavailable server, scope `rg` or `grep` to the intended absolute file path. Check a branch-only hit (exit 0) and an opposite-branch miss (exit 1). An error proves neither.
+ - See `.bkit/providers.md` § Serena worktree isolation for the measured desktop results and limits. A successful lookup can silently return the wrong worktree on a shared server.
+ - To test isolation, open one disposable folder in one window and use a restricted test context that allows project activation. Keep other chats from switching or restarting that server.
+   - Use two worktrees with different symbols at the same relative path. In chat A activate A and look up the symbol. In chat B activate B and repeat. Return to A and repeat the live lookup without reactivating.
+   - Check the three results against explicit file searches. Require A → B → A, distinct stable server identities and no automatic retarget, restart or reconnect. Repeat for each execution mode.
+ - Serena line numbers are 0-based. Add 1 before citing `file:line`.
+ - A small or empty answer for an exported symbol means the query did not resolve, not "nothing uses it". Corroborate it with text search.
+ - pnpm monorepo: cross-package references need `composite` + `references` in the TypeScript project graph before the language server follows them.
+
+ The launcher defaults to `bkit-serena.locked.context.yml`, excluding `activate_project` with `single_project: true`. Claude Code and Codex snippets pass `--verified-desktop-chat` for `bkit-serena.context.yml`, with `single_project: false`. This flag selects a context; it does not prove isolation or authorize activation. Before switching, independently establish that this is a verified isolated desktop parent chat and pass the target project guard. Shared configuration can also reach subagents, CLI and cloud; these modes, Pi and future hosts require their own isolation evidence. Otherwise keep Serena on the opened checkout and search the worktree by explicit path before a relative lookup, using `rg`, `git grep`, or host directory-scoped file search when those tools are unavailable. Both contexts exclude `get_current_config` and memory tools. Keep global registrations unchanged.
+

 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts:1428:21
    1426|     const doc = fs.readFileSync(path.join(getBkitDocsRoot(), "template…
    1427|     const section = doc.split("## Serena — symbol lookup")[1]!.split("…
    1428|     expect(section).toContain("agy mcp remove serena");
       |                     ^
    1429|     expect(section).toMatch(/--context\s+ide/);
    1430|     expect(section).toMatch(/global\s+`?serena`?[\s\S]{0,400}(?:editin…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/audits/templates/templates-content.test.ts > multi-host Serena and harness ignore templates > template and repo project.yml exclude get_current_config
AssertionError: .bkit/templates/.serena/project.yml: expected [ 'create_text_file', …(23) ] to include 'get_current_config'
 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts:1441:44
    1439|         excluded_tools: string[];
    1440|       };
    1441|       expect(project.excluded_tools, file).toContain("get_current_conf…
       |                                            ^
    1442|     }
    1443|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/audits/templates/templates-content.test.ts > multi-host Serena and harness ignore templates > Serena setup warns about wildcard trust defaults and ls_base_cmd
AssertionError: expected '\n\nA local language server, wired as…' to contain 'serena_config.yml'

- Expected
+ Received

- serena_config.yml
+
+
+ A local language server, wired as an MCP server, which agents use. It does not rewrite `CLAUDE.md` / `.claude/settings.json`. Reference: https://github.com/oraios/serena.
+
+ ```bash
+ brew install uv
+ uv tool install -p 3.13 serena-agent
+ ```
+
+ The PyPI name is `serena-agent`, and the CLI is `serena`. PyPI `serena` is an unrelated package.
+
+ - Copy `.bkit/templates/scripts/serena/` to `scripts/serena/` and `.bkit/templates/.serena/project.yml` to `.serena/project.yml`. Keep the launcher executable. Set a distinct project name and exclude generated copies from indexing.
+ - Install both Node and npm. A GUI app can connect to Serena even when TypeScript cannot start. The launcher checks the inherited PATH, then the fnm default installation, Homebrew and `/usr/local/bin`. For other installations, expose a stable directory containing both commands to the launcher. Avoid shell-session paths.
+ - Leave workflow worktrees untrusted. Untrusted worktrees use bundled defaults: Serena ignores `ls_specific_settings`, including the exact `typescript_version` setting and indexing waits. Serena 1.7.0 uses bundled TypeScript 5.9.3. For a reviewed project with custom settings, match the project's compiler when it supplies `tsserver`. TypeScript 7 does not supply it. Use 5.9.3 for lookups in that case.
+ - Keep worktrees out of `trusted_project_path_patterns`. Trust lets project settings run `activation_command` or choose an executable through `ls_path`. Approving a project server in a host is separate from trusting Serena project settings.
+ - Merge only the Serena entry for each host. The shared launcher passes an absolute project root and a lookup context. It refuses to start if either the project file or the lookup context is missing.
+   - Claude Code: merge `scripts/serena/bkit-serena.mcp.json` into `.mcp.json`. Approve the project server when prompted.
+     - Review requests for individual tools and shell commands separately from workspace trust.
+   - Codex: merge `[mcp_servers.serena]` from `scripts/serena/bkit-serena.codex.toml` into `.codex/config.toml`. Codex loads project configuration only for trusted workspaces.
+     - In a read-only sandbox, read search results from the terminal to avoid requesting file access.
+   - Cursor: merge `mcpServers.serena` from `scripts/serena/bkit-serena.cursor.json` into `.cursor/mcp.json`. The workspace server can start disabled without an approval prompt. In Customize → MCPs → serena, enable the workspace source and confirm it shows Connected.
+   - OpenCode: merge `mcp.serena` from `scripts/serena/bkit-serena.opencode.json` into `.opencode/opencode.json`. Keep custom entries after managed ones. Check the running project because a cold `mcp list` can be empty. Ancestor configuration can also load.
+   - Antigravity: copy `.bkit/templates/.agents/plugins/bkit-serena/` to `.agents/plugins/bkit-serena/`. Enable the workspace plugin. An app-wide server can start in `/` without a project.
+     - **If** a global `serena` exists → leave it in place and give the workspace entry in `mcp_config.json` a distinct key such as `serena_ws`. Keep names short because plugin and server prefixes count toward the 64-character tool name limit.
+     - Validate with `agy plugin validate .agents/plugins/bkit-serena --strict`. Verify a known symbol with the workspace tool even if the picker shows only the global entry.
+ - List `serena` in the `.agents/context.md` `mcp-servers` block so Claude, Cursor CLI and OpenCode run its tools without a prompt, keep `default_tools_approval_mode = "approve"` on `[mcp_servers.serena]` in `.codex/config.toml` (`codex-mcp-approval` checks it), and grant tool permissions in Antigravity's UI Permission Grants, because workflow subagents cannot answer interactive prompts.
+ - bkit code-reading subagents carry `mcp__serena__*` in `tools:`.
+   - **If** Serena is not wired → Claude drops the entry, and the agent runs on text search.
+
+ `.gitignore`:
+
+ ```
+ .serena/*
+ !.serena/project.yml
+ ```
+
+ - Keep `read_only: true`, `added_modes: ["no-memories"]` and the full `excluded_tools` list from the example, so Serena stays lookup-only for agents.
+   - The list excludes every tool that writes files / memories / project config, runs code or commands, or opens a browser.
+   - Serena edits bypass the Edit / Write hooks.
+   - Removing an entry hands that tool to every bkit agent.
+ - Verify the running server with `get_symbols_overview` on a relative path that contains a known exported symbol. Check the actual result after indexing. Both lookup contexts exclude edits, shell commands, memories and project listing before the project loads. The locked context also excludes switching.
+ - Keep shared and unverified modes on the opened checkout. For another worktree or an unavailable server, scope `rg` or `grep` to the intended absolute file path. Check a branch-only hit (exit 0) and an opposite-branch miss (exit 1). An error proves neither.
+ - See `.bkit/providers.md` § Serena worktree isolation for the measured desktop results and limits. A successful lookup can silently return the wrong worktree on a shared server.
+ - To test isolation, open one disposable folder in one window and use a restricted test context that allows project activation. Keep other chats from switching or restarting that server.
+   - Use two worktrees with different symbols at the same relative path. In chat A activate A and look up the symbol. In chat B activate B and repeat. Return to A and repeat the live lookup without reactivating.
+   - Check the three results against explicit file searches. Require A → B → A, distinct stable server identities and no automatic retarget, restart or reconnect. Repeat for each execution mode.
+ - Serena line numbers are 0-based. Add 1 before citing `file:line`.
+ - A small or empty answer for an exported symbol means the query did not resolve, not "nothing uses it". Corroborate it with text search.
+ - pnpm monorepo: cross-package references need `composite` + `references` in the TypeScript project graph before the language server follows them.
+
+ The launcher defaults to `bkit-serena.locked.context.yml`, excluding `activate_project` with `single_project: true`. Claude Code and Codex snippets pass `--verified-desktop-chat` for `bkit-serena.context.yml`, with `single_project: false`. This flag selects a context; it does not prove isolation or authorize activation. Before switching, independently establish that this is a verified isolated desktop parent chat and pass the target project guard. Shared configuration can also reach subagents, CLI and cloud; these modes, Pi and future hosts require their own isolation evidence. Otherwise keep Serena on the opened checkout and search the worktree by explicit path before a relative lookup, using `rg`, `git grep`, or host directory-scoped file search when those tools are unavailable. Both contexts exclude `get_current_config` and memory tools. Keep global registrations unchanged.
+

 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts:1448:21
    1446|     const doc = fs.readFileSync(path.join(getBkitDocsRoot(), "template…
    1447|     const section = doc.split("## Serena — symbol lookup")[1]!.split("…
    1448|     expect(section).toContain("serena_config.yml");
       |                     ^
    1449|     expect(section).toContain("trusted_project_path_patterns");
    1450|     expect(section).toMatch(/`?\["\*\*"\]`?|\*\*[^\n]*trust|trust[^\n]…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 143 passed (148)
   Start at  20:52:30
   Duration  1.89s (tests 78%, import 14%, transform 6%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-wj0HXl/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````

## Lint output — `.bkit/core/engine/commands/workflow/worktrees.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/worktrees.test.ts

Found 0 warnings and 0 errors.
Finished in 214ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/worktrees.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/worktrees.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts (135 tests | 1 failed) 77656ms
   ✓ the engine skips a target that excludes activate_project and explains the worktree search fallback 123ms
   ✓ serena-check refuses local overrides and ambiguous eligibility while allowing comment-only local files 72ms
   × serena-check refuses a worktree project.yml that sets activation_command or ls_path / ls_base_cmd 127ms
   ✓ bkit worktrees setup — usage (9)
     ✓ refuses ["--workflow=deploy","--fid=42-thing","--month=202610"] 62ms
     ✓ refuses ["--workflow=build","--fid=../x","--month=202610"] 62ms
     ✓ refuses ["--workflow=build","--fid=a/b","--month=202610"] 59ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=2026-10"] 68ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=202610","--branch=x"] 70ms
     ✓ refuses ["--workflow=ship","--fid=42-thing","--month=202610","--branch=a..b"] 78ms
     ✓ refuses ["--workflow=build","--month=202610"] 58ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=202610","--worktrees=true"] 62ms
     ✓ refuses outside a git repository 11ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ works in the main checkout on its own branch: no worktree, no copy, no install 173ms
     ✓ adopts the main checkout even when called from a linked worktree 343ms
     ✓ design refuses to work in place on dev 123ms
     ✓ plan refuses to work in place on dev 120ms
     ✓ build refuses to work in place on dev 118ms
     ✓ ship refuses to work in place on dev 108ms
     ✓ build in place on main is refused 126ms
     ✓ design and plan in place on main are refused 248ms
     ✓ still adopts a cloud session branch whose upstream is main 195ms
     ✓ refuses a detached HEAD 120ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1165ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 308ms
     ✓ the adopted linked worktree holds the log directory 291ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 347ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1412ms
     ✓ says so when the adopted worktree has no hooks directory 664ms
     ✓ does not report a ~ hooks directory that exists 544ms
     ✓ names no package install for a missing hooks directory outside the checkout 608ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 622ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 717ms
     ✓ may debug in place on dev 317ms
     ✓ never in place on main 103ms
     ✓ refuses a detached HEAD before anything else 102ms
     ✓ adopts in place when the session is already on feat/{fid} 166ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 689ms
     ✓ debug in place on dev from a linked worktree records its own checkout 741ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 633ms
     ✓ a new run of the same FID rewrites startSha 998ms
     ✓ a resume of the same FID reuses the record 976ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1165ms
       ✓ drops a commit id that is not on the branch 1224ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1251ms
       ✓ writes an empty commit list when the run has no run-commits row 1299ms
       ✓ ignores a row from before the open run started 1173ms
       ✓ restores the commits from the row on origin/dev when the handover landed 1556ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1540ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1352ms
       ✓ ignores the row on origin/dev when the run there is closed 1489ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 1245ms
         ✓ wins over the row on origin/dev, which is then not needed 1501ms
         ✓ wins over the row in the checkout's own log while the run is open 1405ms
         ✓ still drops a commit id that is not on the branch 1266ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1234ms
         ✓ is ignored when it was parked for another workflow 1282ms
         ✓ is removed once the record is rebuilt 1277ms
         ✓ is removed when the live record already stands for the open run 1093ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 645ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 653ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 710ms
     ✓ a stale record without a lock is replaced 748ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 592ms
     ✓ refuses inherited unpublished dev commits in every ship mode 2215ms
     ✓ names inherited commits and ship recovery in the refusal 464ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 586ms
     ✓ ship names a missing feat branch 200ms
     ✓ ship on dev refuses with the releases-stay-manual text 84ms
     ✓ refuses dev / main as the ship branch 88ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 592ms
     ✓ --issue is ship only 59ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 221ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 197ms
     ✓ fails with a fetch error when there is no origin to rebase onto 305ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.minFreeGb after the max steps 179ms
       ✓ checks no disk when there are no cleanup step files 336ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 337ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 311ms
   ✓ addAllButCopied (3)
     ✓ omits a copied entry git ignores instead of naming it in the exclude pathspec (#700) 200ms
     ✓ stages the tree when a copy entry points outside the checkout, which setup skips too 147ms
     ✓ never commits an entry only the main checkout's copy list names 273ms
   ✓ paths (2)
     ✓ puts the worktree under .worktrees and the marker in the git common dir's outbox 93ms
     ✓ resolves the same marker from inside the worktree 173ms
   ✓ bkit worktrees remove (30)
     ✓ answers absent when there is no worktree 126ms
     ✓ leaves a worktree without the marker in place 185ms
     ✓ preserves a marked worktree with uncommitted changes and its marker 431ms
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 209ms
     ✓ tells a caller inside the removed worktree where to cd 262ms
     ✓ fails with its own exit code when git cannot remove a marked path 179ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 736ms
       ✓ preserves staged-only mode during landed cleanup 741ms
       ✓ preserves staged-only type during landed cleanup 1023ms
       ✓ preserves staged-only deletion during landed cleanup 719ms
       ✓ removes landed staged content when both index and working contents are on dev 731ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 812ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 1450ms
         ✓ still refuses appended friction rows as uncommitted 858ms
         ✓ still refuses friction rows alone as uncommitted 655ms
         ✓ still refuses another dirty path as uncommitted 827ms
         ✓ still refuses an edited committed row as uncommitted 788ms
         ✓ still refuses a removed committed row as uncommitted 869ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 794ms
       ✓ deletes the proved local and remote branch at their landed tips 877ms
       ✓ retains the remote branch when origin refuses its conditional deletion 926ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1344ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1526ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 987ms
       ✓ still refuses as not-landed when a branch file differs from local dev 901ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 481ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 482ms
       ✓ a branch already gone is reported as unavailable without claiming deletion 220ms
       ✓ refuses to delete dev (2) 67ms
       ✓ refuses to delete main (2) 67ms
   ✓ bkit worktrees setup --detect (3)
     ✓ refuses --detect with --worktrees 97ms
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 287ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 803ms
   ✓ resolveFeatureWorktree (3)
     ✓ resolveFeatureWorktree returns registered linked worktree holding feat/{fid} when outside .worktrees 271ms
     ✓ resolveFeatureWorktree falls back to .worktrees/{fid} when no linked worktree holds the branch 143ms
     ✓ resolveFeatureWorktree ignores a prunable worktree whose directory was deleted on disk 166ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 1595ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 329ms
     ✓ addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git 230ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 415ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 676ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1024ms
     ✓ addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation 217ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 421ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1456ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 563ms
     ✓ addWorktree Codex guidance keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in 197ms
     ✓ worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid} 397ms
     ✓ setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} 748ms
     ✓ addWorktree Codex guidance names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in 214ms
     ✓ addWorktree Codex guidance states the guardrail limit on .git/config without claiming bkit guardrails protect it 224ms
     ✓ addWorktree Codex guidance names ~/.codex/bkit.config.toml for --profile bkit opt-in 218ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.test.ts > serena-check refuses a worktree project.yml that sets activation_command or ls_path / ls_base_cmd
AssertionError: activation_command: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts:198:37
    196|     fs.writeFileSync(config, yaml);
    197|     const result = serenaWorktreeCheck(target);
    198|     expect(result.canSwitch, label).toBe(false);
       |                                     ^
    199|     expect(result.reason, label).toMatch(/text search/i);
    200|     expect(result.searchRoot, label).toBe(target);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 134 passed (135)
   Start at  20:52:34
   Duration  78.68s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Ra8MZr/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/language-server-switch.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/language-server-switch.test.ts

Found 0 warnings and 0 errors.
Finished in 158ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/language-server-switch.test.ts`

````

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/language-server-switch.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail

 ❯ .bkit/core/engine/audits/workflows/language-server-switch.test.ts (3 tests | 1 failed) 23ms
   ❯ workflow language-server routing (3)
     ✓ every workflow that points the language server at the worktree points it back at the repo root before it ends 6ms
     ✓ workflows switch only with verified per-chat isolation and otherwise search the target worktree 4ms
     × every workflow handover and stop exit after switching restores the language server to the repo root 11ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/language-server-switch.test.ts > workflow language-server routing > every workflow handover and stop exit after switching restores the language server to the repo root
AssertionError: bkit-build Decision Pause step 7: expected '**If** `PAUSE_ASK` = true → record th…' to contain '**If** this chat switched projects → …'

- Expected
+ Received

- **If** this chat switched projects → **Restore `{REPO_ROOT}`**.
+ **If** `PAUSE_ASK` = true → record the wait (step 4 `owner-pause` block). **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+    ```bash
+    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=abort-handover >/dev/null
+    ```
+    **Subagent:** Invoke `@bkit-debug-abort-handover` using `Agent` tool:
+    Context: Build phase. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Use only text search there. Owner Stop: quote `PAUSE_SHOW` and the decision file, ending with `Stopped by {the owner|the recommendation} ({RUNTIME}); run stays IN_PROGRESS. /bkit-build {REF} resumes at this pause.` **If** `REF` is empty → use `{FID}`.
+    Read: `docs/plans/{YYYYMM}/{FID}-plan.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff, if present).
+    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-handover.md`.
+    **If** the agent fails or leaves no file → note the error, and still run handover and step 8.
+    Then keep the record:
+    - **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
+      ```bash
+      "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}"
+      ```
+    - **Else** → push the record, but NEVER onto a branch with an open PR:
+      ```bash
+      "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
+      ```
+    Route as **Failure Path** step 5 does, but go on to step 8 where it goes to its step 6.
+ 8. Release the lock. NEVER run `workflows fail`:
+    ```bash
+    "{BKIT}" locks release --kind=workflow --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
+    ```
+    **STOP**, no further downstream steps.
+
+

 ❯ .bkit/core/engine/audits/workflows/language-server-switch.test.ts:56:60
     54|       .split("### 🔒 Gate — Decision Pause")[0]!;
     55|     const buildStep7 = decisionPause.split("\n7. ")[1]!;
     56|     expect(buildStep7, "bkit-build Decision Pause step 7").toContain(r…
       |                                                            ^
     57|
     58|     const debug = read("bkit-debug");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 2 passed (3)
   Start at  20:54:20
   Duration  438ms (transform 36%, setup 35%, tests 22%, worker 4%, import 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-w30fwC/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````
