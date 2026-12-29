Enforced: true
Red: 8
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1308-serena-lookups-fail-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "Serena setup leaves workflow worktrees untrusted and explains command execution" | red | failure: expected '\n\nA local language server, wired as…' to match /(?:leave\|keep\|remain)[^\n.]*worktree…/i |
| 7 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "the engine skips a target that excludes activate_project and explains the worktree search fallback" | red | failure: serenaWorktreeCheck is not a function |
| 8 | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` "every workflow that points the language server at the worktree points it back at the repo root before it ends" | red | failure: bkit-build: expected '& Create PR\n\n**Run only if** `SUMMA…' to match /(?:restore\|switch back\|point[^\n]*ba…/i |
| 9 | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` "workflows switch only with verified per-chat isolation and otherwise search the target worktree" | red | failure: expected 'Language-server lookups.** Every agen…' to match /verified[^\n]*per-chat/i |
| 9 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary" | red | failure: expected [ 'create_text_file', …(27) ] to deeply equal ArrayContaining{…} |
| 9 | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` "Antigravity Serena ships as a workspace plugin" | red | failure: expected '{\n "mcpServers": {\n "serena": {…' to contain 'bkit-serena-mcp.sh' |
| 9 | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` "live .cursor/mcp.json mcpServers.serena matches the bkit-serena.cursor.json fallback command" | red | failure: expected '-c root=$(git rev-parse --show-toplev…' to contain 'bkit-serena-mcp.sh' |
| 10 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "the shipped Serena context bans get_current_config" | red | failure: expected [ 'create_text_file', …(27) ] to include 'get_current_config' |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/templates/templates-content.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/templates/templates-content.test.ts

```

## Runner output — `.bkit/core/engine/audits/templates/templates-content.test.ts`

````

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/templates/templates-content.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail

(node:7239) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts (143 tests | 3 failed) 206ms
   ✓ consumer CI template (.bkit/templates/.github/workflows/bkit-ci.yml) (23)
     ✓ template file exists 3ms
     ✓ does NOT contain Configure private-repo auth step 0ms
     ✓ does NOT contain insteadOf git auth-shim 0ms
     ✓ install step no longer carries a BKIT_GH_TOKEN_INSTALL env block (public npm) 0ms
     ✓ install step runs a plain pnpm install --frozen-lockfile (no registry auth) 0ms
     ✓ still contains token placeholders {{DEFAULT_BRANCH}} and {{NODE_VERSION}} 0ms
     ✓ [verbose ci] NODE_OPTIONS knob (5)
       ✓ never writes NODE_OPTIONS to $GITHUB_ENV 10ms
       ✓ no template comment says a marker is inert on workflow_dispatch 1ms
       ✓ no template doc says markers are inert on a dispatch 5ms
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
     ✓ is the one health workflow the CI template points at 1ms
   ✓ example dependabot template (.bkit/templates/.github/dependabot.yml) (4)
     ✓ does not exclude bkit-cloud.yml (a template the consumer owns, so its pins refresh) 0ms
     ✓ holds new releases behind a 7-day cooldown 0ms
     ✓ disables automatic version-update PRs by default (open-pull-requests-limit: 0) while keeping security updates 0ms
     ✓ never rebases a Dependabot PR by itself (no CI re-run when another PR merges) 0ms
   ✓ .bkit/.env.example keys are BKIT_-prefixed (direnv isolation) (3)
     ✓ assigns BKIT_GH_TOKEN (and no retired install token), not GH_BKIT_* 1ms
     ✓ every assigned key starts with BKIT_ 0ms
     ✓ vendor API keys are BKIT_-prefixed 1ms
   ✓ consumer .prettierignore template (.bkit/templates/prettierignore.example) (7)
     ✓ template file exists 0ms
     ✓ carries no bkit:start / bkit:end block (bkit never writes a template) 0ms
     ✓ prettier ignores the committed run log run-tests-1.md: true 4ms
     ✓ prettier ignores the committed run log build-group-gate-1-1.md: true 1ms
     ✓ prettier ignores the committed run log build-subplan-gate-1-1.md: true 1ms
     ✓ prettier ignores the committed run log context-tests-local-1.md: true 0ms
     ✓ prettier ignores the committed run log build-plan-verify-1-1.md: true 0ms
   ✓ templates (4)
     ✓ every template that can carry a comment says it is an example bkit install does not write 17ms
     ✓ no template carries a bkit:start / bkit:end block (bkit never writes a template) 16ms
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
   ❯ multi-host Serena and harness ignore templates (7)
     × Serena setup leaves workflow worktrees untrusted and explains command execution 7ms
     × the shipped Serena context bans get_current_config 5ms
     × ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary 32ms
     ✓ the shipped Serena context bans every editing tool and allows project switching 3ms
     ✓ the template project.yml does not ban activate_project 2ms
     ✓ excludes .codex and .agents/plugins paths across Serena, graphify, Vale and Renovate templates 2ms
     ✓ names all five macOS GUI hosts in bkit-launchd.env.example and drops stale header residue in bkit-serena-mcp.sh 0ms
   ✓ tracker filing guide and authoring diagram exception (#1079) (8)
     ✓ tracker guide retains every required baseline section and role field 3ms
     ✓ tracker adoption requires a complete approved proposal before writes 1ms
     ✓ tracker guide preserves local reruns and refreshes during ordinary template adoption 1ms
     ✓ tracker guide examples parse with installed plan and blocker readers 3ms
     ✓ tracker hierarchy matches the approved diagram and text ownership 1ms
     ✓ tracker diagram exception remains confined to the guide hierarchy 12ms
     ✓ tracker guide treats tracker content as untrusted data 1ms
     ✓ tracker guide reuses only a collaborator-authored guide issue and locks its conversation 1ms
   ✓ shipped GitHub issue form starters (#1079) (4)
     ✓ filing starters expose exactly Feature Task and Bug types and labels 5ms
     ✓ filing starters preserve all consumed headings and reference fields 11ms
     ✓ shipped and adopted issue forms capture smallest fix and discovery evidence 7ms
     ✓ a settled Feature can use change evidence and enter planning; one-PR work becomes a Task 2ms
   ✓ adopted tracker guide and audit ownership contracts (#1079) (4)
     ✓ project-owned guide pointer is the only adoption signal 2ms
     ✓ adopted audit findings have delivery parents and durable audit references 3ms
     ✓ missing guide pointer retains existing audit filing behaviour 1ms
     ✓ standing audit lookup includes adopted templates awaiting first run 1ms
   ✓ tracker review and issues audit follow the six-role guide (#1079) (4)
     ✓ standing area audit manage and guide records have readiness exemptions 7ms
     ✓ only Task and Bug roles receive executable size estimates 1ms
     ✓ feature phase selection preserves later phases and child-only evidence 1ms
     ✓ guide consultation preserves tracker utility mutation limits 0ms
   ✓ Linear and Jira filing-to-closure walkthroughs (#1079) (6)
     ✓ Linear walkthrough uses the required blocker direction and workflow states 1ms
     ✓ Jira walkthrough preserves hierarchy limits fields and workflow states 1ms
     ✓ provider walkthrough CLI rejects build while a prerequisite is open 2ms
     ✓ tracker fallback preserves supplied Markdown and machine markers 1ms
     ✓ Jira walkthrough hierarchy fallback names hierarchy levels not a Task-cannot-parent-Task rule 1ms
     ✓ guide uses work type for Jira and links the Linear issue-property page 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/templates/templates-content.test.ts > multi-host Serena and harness ignore templates > Serena setup leaves workflow worktrees untrusted and explains command execution
AssertionError: expected '\n\nA local language server, wired as…' to match /(?:leave|keep|remain)[^\n.]*worktree…/i

- Expected:
/(?:leave|keep|remain)[^\n.]*worktrees?[^\n.]*untrusted/i

+ Received:
"

A local language server, wired as an MCP server, which agents use. It does not rewrite `CLAUDE.md` / `.claude/settings.json`. Reference: https://github.com/oraios/serena.

```bash
brew install uv
uv tool install -p 3.13 serena-agent
```

The PyPI name is `serena-agent`, and the CLI is `serena`. PyPI `serena` is an unrelated package.

- Set `project_name` and `typescript_version` in `.serena/project.yml`. `typescript_version` must match `package.json`, not Serena's bundled compiler.
  - **If** TypeScript is >= 7 → it ships no `tsserver`, so the language server fails to start (`Could not find a valid TypeScript installation`). Set `\"5.9.3\"`, Serena's bundled version and the last one with `tsserver`.
- Trust the project: add its path, and `<repo>/.worktrees/*` so workflow worktrees are trusted too, to `trusted_project_path_patterns` in `~/.serena/serena_config.yml`.
  - **If** the project is untrusted → Serena ignores all of `ls_specific_settings` (`typescript_version`, indexing waits), with only a log `WARNING`. Lookups still answer on the bundled defaults.
  - Each worktree a chat opens with `activate_project` gets its own `.serena/cache/` index and a `projects:` entry in `~/.serena/serena_config.yml`; the first lookup in a new worktree waits for that index.
  - To look up a worktree, call `activate_project` with its path; call it with the main checkout's path to switch back.
- Adapt `ignored_paths` to the repo. Index the code a change touches. Skip committed build output and byte-copied payloads, because each indexed copy answers every reference twice.
- Copy `.bkit/templates/scripts/serena/` to `scripts/serena/` and `.bkit/templates/.serena/project.yml` to `.serena/project.yml`. Every host starts Serena with `--context scripts/serena/bkit-serena.context.yml`, so Serena offers lookups only, whether it opens no project, the main checkout, a worktree or a folder without `.serena/project.yml`. The shipped context replaces the host's built-in context: it bans the same editing tools as `.serena/project.yml` plus `read_file`, `find_file`, `list_dir` and `search_for_pattern`, sets `single_project: false` so a chat can switch projects, and keeps `structured_tool_output: false`. Each snippet checks `$HOME/.local/bin/serena`, `/usr/local/bin/serena` and `PATH` in order via `/bin/bash -c` (or `bkit-serena-mcp.sh`), so macOS Dock-launched GUI apps and cloud sessions find `serena` without a login-shell `PATH`. The `/bin/bash -c` lookups resolve the context path from `git rev-parse --show-toplevel`, so the file is found from any subfolder:
  - Claude: merge `scripts/serena/bkit-serena.mcp.json` into `.mcp.json` (calls `${CLAUDE_PROJECT_DIR:-.}/scripts/serena/bkit-serena-mcp.sh` with `start-mcp-server --context ${CLAUDE_PROJECT_DIR:-.}/scripts/serena/bkit-serena.context.yml --project-from-cwd`).
  - Codex: merge `[mcp_servers.serena]` from `scripts/serena/bkit-serena.codex.toml` into `.codex/config.toml` (the shipped context and `default_tools_approval_mode = \"approve\"`). bkit writes no `.codex/config.toml`.
  - Antigravity: copy `.bkit/templates/.agents/plugins/bkit-serena/` to `.agents/plugins/bkit-serena/`, a workspace plugin whose `mcp_config.json` opens the repo root (plugin configs do not expand `${...}`, so the lookup resolves the root itself). Remove any user-level entry first, because both would start a Serena: `agy mcp remove serena`. `bkit install --antigravity` writes no `mcp_config.json`.
  - Cursor: merge `mcpServers.serena` from `scripts/serena/bkit-serena.cursor.json` into `.cursor/mcp.json`.
  - OpenCode: merge `mcp.serena` from `scripts/serena/bkit-serena.opencode.json` into `.opencode/opencode.json` (`type: \"local\"`). `bkit upgrade` keeps custom `mcp` entries.
- List `serena` in the `.agents/context.md` `mcp-servers` block so Claude, Cursor CLI and OpenCode run its tools without a prompt, keep `default_tools_approval_mode = \"approve\"` on `[mcp_servers.serena]` in `.codex/config.toml` (`codex-mcp-approval` checks it), and grant tool permissions in Antigravity's UI Permission Grants, because workflow subagents cannot answer interactive prompts.
- bkit code-reading subagents carry `mcp__serena__*` in `tools:`.
  - **If** Serena is not wired → Claude drops the entry, and the agent runs on text search.

`.gitignore`:

```
.serena/*
!.serena/project.yml
```

- Keep `read_only: true`, `added_modes: [\"no-memories\"]` and the full `excluded_tools` list from the example (`activate_project` is not in it, so chats can switch projects), so Serena stays lookup-only for agents. The shipped context is what keeps it lookup-only when no project is open; keep both lists in step.
  - The list excludes every tool that writes files / memories / project config, runs code or commands, or opens a browser.
  - Serena edits bypass the Edit / Write hooks.
  - Removing an entry hands that tool to every bkit agent.
- Serena line numbers are 0-based. Add 1 before citing `file:line`.
- A small or empty answer for an exported symbol means the query did not resolve, not \"nothing uses it\". Corroborate it with text search.
- pnpm monorepo: cross-package references need `composite` + `references` in the TypeScript project graph before the language server follows them.
"

 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts:1038:21
    1036|     const doc = fs.readFileSync(path.join(getBkitDocsRoot(), "template…
    1037|     const section = doc.split("## Serena — symbol lookup")[1]!.split("…
    1038|     expect(section).toMatch(/(?:leave|keep|remain)[^\n.]*worktrees?[^\…
       |                     ^
    1039|     expect(section).not.toMatch(/trust[^\n.]*every[^\n.]*worktree/i);
    1040|     expect(section).toContain("activation_command");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/audits/templates/templates-content.test.ts > multi-host Serena and harness ignore templates > the shipped Serena context bans get_current_config
AssertionError: expected [ 'create_text_file', …(27) ] to include 'get_current_config'
 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts:1055:35
    1053|     expect(installed).toBe(template);
    1054|     const policy = parseYamlText(template) as { excluded_tools: string…
    1055|     expect(policy.excluded_tools).toContain("get_current_config");
       |                                   ^
    1056|     expect(policy.single_project).toBe(false);
    1057|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/audits/templates/templates-content.test.ts > multi-host Serena and harness ignore templates > ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary
AssertionError: expected [ 'create_text_file', …(27) ] to deeply equal ArrayContaining{…}

- Expected
+ Received

- ArrayContaining [
+ [
    "create_text_file",
    "delete_lines",
    "delete_memory",
    "edit_memory",
    "execute_shell_command",
+   "find_file",
    "insert_after_symbol",
    "insert_at_line",
    "insert_before_symbol",
    "jet_brains_debug",
    "jet_brains_inline_symbol",
    "jet_brains_move",
    "jet_brains_rename",
    "jet_brains_safe_delete",
+   "list_dir",
    "onboarding",
    "open_dashboard",
+   "read_file",
    "remove_project",
    "rename_memory",
    "rename_symbol",
    "replace_content",
    "replace_in_files",
    "replace_lines",
    "replace_symbol_body",
    "safe_delete_symbol",
-   "write_memory",
-   "get_current_config",
-   "read_memory",
-   "list_memories",
-   "read_file",
-   "list_dir",
-   "find_file",
    "search_for_pattern",
+   "write_memory",
  ]

 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts:1132:35
    1130|     ) as { excluded_tools: string[] };
    1131|     expect(policy.single_project).toBe(false);
    1132|     expect(policy.excluded_tools).toEqual(
       |                                   ^
    1133|       expect.arrayContaining([
    1134|         ...project.excluded_tools,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 140 passed (143)
   Start at  11:36:36
   Duration  792ms (tests 36%, import 30%, transform 27%, setup 6%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-pu6nAc/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````

## Lint output — `.bkit/core/engine/commands/workflow/worktrees.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/worktrees.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/worktrees.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/worktrees.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts (133 tests | 1 failed) 82562ms
   × the engine skips a target that excludes activate_project and explains the worktree search fallback 122ms
   ✓ bkit worktrees setup — usage (9)
     ✓ refuses ["--workflow=deploy","--fid=42-thing","--month=202610"] 55ms
     ✓ refuses ["--workflow=build","--fid=../x","--month=202610"] 56ms
     ✓ refuses ["--workflow=build","--fid=a/b","--month=202610"] 60ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=2026-10"] 56ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=202610","--branch=x"] 50ms
     ✓ refuses ["--workflow=ship","--fid=42-thing","--month=202610","--branch=a..b"] 57ms
     ✓ refuses ["--workflow=build","--month=202610"] 43ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=202610","--worktrees=true"] 42ms
     ✓ refuses outside a git repository 9ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ works in the main checkout on its own branch: no worktree, no copy, no install 115ms
     ✓ adopts the main checkout even when called from a linked worktree 160ms
     ✓ design refuses to work in place on dev 75ms
     ✓ plan refuses to work in place on dev 76ms
     ✓ build refuses to work in place on dev 75ms
     ✓ ship refuses to work in place on dev 66ms
     ✓ build in place on main is refused 63ms
     ✓ design and plan in place on main are refused 119ms
     ✓ still adopts a cloud session branch whose upstream is main 109ms
     ✓ refuses a detached HEAD 69ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 675ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 173ms
     ✓ the adopted linked worktree holds the log directory 178ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 225ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 938ms
     ✓ says so when the adopted worktree has no hooks directory 602ms
     ✓ does not report a ~ hooks directory that exists 585ms
     ✓ names no package install for a missing hooks directory outside the checkout 732ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 545ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 566ms
     ✓ may debug in place on dev 231ms
     ✓ never in place on main 78ms
     ✓ refuses a detached HEAD before anything else 62ms
     ✓ adopts in place when the session is already on feat/{fid} 115ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 648ms
     ✓ debug in place on dev from a linked worktree records its own checkout 590ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 589ms
     ✓ a new run of the same FID rewrites startSha 971ms
     ✓ a resume of the same FID reuses the record 768ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 959ms
       ✓ drops a commit id that is not on the branch 1168ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1662ms
       ✓ writes an empty commit list when the run has no run-commits row 1531ms
       ✓ ignores a row from before the open run started 1845ms
       ✓ restores the commits from the row on origin/dev when the handover landed 4082ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 4194ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 2837ms
       ✓ ignores the row on origin/dev when the run there is closed 2543ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 2766ms
         ✓ wins over the row on origin/dev, which is then not needed 2917ms
         ✓ wins over the row in the checkout's own log while the run is open 3165ms
         ✓ still drops a commit id that is not on the branch 2545ms
         ✓ is ignored and removed when the checkout's log shows the run closed 2752ms
         ✓ is ignored when it was parked for another workflow 3094ms
         ✓ is removed once the record is rebuilt 3183ms
         ✓ is removed when the live record already stands for the open run 2042ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 1161ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 1001ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1119ms
     ✓ a stale record without a lock is replaced 1166ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 745ms
     ✓ refuses inherited unpublished dev commits in every ship mode 1889ms
     ✓ names inherited commits and ship recovery in the refusal 381ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 450ms
     ✓ ship names a missing feat branch 155ms
     ✓ ship on dev refuses with the releases-stay-manual text 64ms
     ✓ refuses dev / main as the ship branch 62ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 395ms
     ✓ --issue is ship only 49ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 254ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 189ms
     ✓ fails with a fetch error when there is no origin to rebase onto 288ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.minFreeGb after the max steps 159ms
       ✓ checks no disk when there are no cleanup step files 254ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 219ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 232ms
   ✓ addAllButCopied (3)
     ✓ omits a copied entry git ignores instead of naming it in the exclude pathspec (#700) 150ms
     ✓ stages the tree when a copy entry points outside the checkout, which setup skips too 101ms
     ✓ never commits an entry only the main checkout's copy list names 182ms
   ✓ paths (2)
     ✓ puts the worktree under .worktrees and the marker in the git common dir's outbox 48ms
     ✓ resolves the same marker from inside the worktree 95ms
   ✓ bkit worktrees remove (30)
     ✓ answers absent when there is no worktree 61ms
     ✓ leaves a worktree without the marker in place 85ms
     ✓ preserves a marked worktree with uncommitted changes and its marker 178ms
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 169ms
     ✓ tells a caller inside the removed worktree where to cd 146ms
     ✓ fails with its own exit code when git cannot remove a marked path 109ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 536ms
       ✓ preserves staged-only mode during landed cleanup 815ms
       ✓ preserves staged-only type during landed cleanup 1037ms
       ✓ preserves staged-only deletion during landed cleanup 944ms
       ✓ removes landed staged content when both index and working contents are on dev 619ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 567ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 673ms
         ✓ still refuses appended friction rows as uncommitted 347ms
         ✓ still refuses friction rows alone as uncommitted 275ms
         ✓ still refuses another dirty path as uncommitted 352ms
         ✓ still refuses an edited committed row as uncommitted 344ms
         ✓ still refuses a removed committed row as uncommitted 350ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 332ms
       ✓ deletes the proved local and remote branch at their landed tips 502ms
       ✓ retains the remote branch when origin refuses its conditional deletion 617ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 957ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 662ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 440ms
       ✓ still refuses as not-landed when a branch file differs from local dev 423ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 176ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 185ms
       ✓ a branch already gone is reported as unavailable without claiming deletion 94ms
       ✓ refuses to delete dev (2) 30ms
       ✓ refuses to delete main (2) 29ms
   ✓ bkit worktrees setup --detect (3)
     ✓ refuses --detect with --worktrees 42ms
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 146ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 486ms
   ✓ resolveFeatureWorktree (3)
     ✓ resolveFeatureWorktree returns registered linked worktree holding feat/{fid} when outside .worktrees 185ms
     ✓ resolveFeatureWorktree falls back to .worktrees/{fid} when no linked worktree holds the branch 102ms
     ✓ resolveFeatureWorktree ignores a prunable worktree whose directory was deleted on disk 123ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 1418ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 203ms
     ✓ addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git 133ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 257ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 332ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 424ms
     ✓ addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation 79ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 158ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 534ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 216ms
     ✓ addWorktree Codex guidance keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in 82ms
     ✓ worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid} 148ms
     ✓ setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} 314ms
     ✓ addWorktree Codex guidance names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in 89ms
     ✓ addWorktree Codex guidance states the guardrail limit on .git/config without claiming bkit guardrails protect it 94ms
     ✓ addWorktree Codex guidance names ~/.codex/bkit.config.toml for --profile bkit opt-in 91ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.test.ts > the engine skips a target that excludes activate_project and explains the worktree search fallback
TypeError: serenaWorktreeCheck is not a function
 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts:105:20
    103|   ]) {
    104|     fs.writeFileSync(config, yaml);
    105|     const result = serenaWorktreeCheck(target);
       |                    ^
    106|     expect(result.canSwitch).toBe(false);
    107|     expect(result.reason).toContain("activate_project");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 132 passed (133)
   Start at  11:36:39
   Duration  83.34s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Gk0EuW/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/language-server-switch.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/language-server-switch.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/language-server-switch.test.ts`

````

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/language-server-switch.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail

 ❯ .bkit/core/engine/audits/workflows/language-server-switch.test.ts (2 tests | 2 failed) 5ms
   ❯ workflow language-server routing (2)
     × every workflow that points the language server at the worktree points it back at the repo root before it ends 3ms
     × workflows switch only with verified per-chat isolation and otherwise search the target worktree 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/language-server-switch.test.ts > workflow language-server routing > every workflow that points the language server at the worktree points it back at the repo root before it ends
AssertionError: bkit-build: expected '& Create PR\n\n**Run only if** `SUMMA…' to match /(?:restore|switch back|point[^\n]*ba…/i

- Expected:
/(?:restore|switch back|point[^\n]*back|return)[\s\S]{0,400}\{REPO_ROOT\}/i

+ Received:
"& Create PR

**Run only if** `SUMMARY_VERDICT` = PASS **or** CONCERNS.

**If** `PUBLISH` = false → **Held close**.
**Else** → **Publish close**.

**Held close:** Run the blocks below, then sub-steps 11-12 and Gate 16. Sub-steps 1-10 are for a published run only.

This block closes the run in the worktree only and releases the lock. It pushes nothing:

```bash
\"{BKIT}\" roadmap feature --root=\"{WORKTREE_PATH}\" --workflow=build --fid={FID} >/dev/null || exit 1
\"{BKIT}\" workflows close --workflow=build --fid={FID} --month={YYYYMM} --owner-repo={OWNER_REPO} --outbox=\"{OUTBOX}\" --message=\"chore({FID}): close-workflow held\" --ending=held --publish=false --record-step --number=16 --post --title=\"Built locally, not published\" --tree={BRANCH} --final-return --summary-file=\"docs/plans/{YYYYMM}/logs/{FID}/build-summary.md\" --session-dir=\"{SESSION_DIR}\" --line=\"Built locally, not published. /bkit-ship {REF} pushes {BRANCH}, opens the PR and lands it.\" || exit 1
\"{BKIT}\" locks release --kind=workflow --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null
```

`REF` empty → `{FID}`. Hold the close's `commentFile`, `tracker` and `finalReturn` under the names sub-step 3 uses: `CLOSE_COMMENT_FILE`, `CLOSE_TRACKER`, `FINAL_RETURN`.

<!-- bkit:tracker true start -->

**Skip if** `ISSUE_ID` empty. Set the issue `In review`. Re-read labels; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\\''`) per `LABELS` entry:

```bash
\"{BKIT}\" issues fetch --issue=\"{ISSUE_ID}\" --outbox=\"{OUTBOX}\"
```

Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.

```bash
\"{BKIT}\" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
```

**If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
<!-- bkit:tracker true end -->

<!-- bkit:tracker true start -->

**Skip if** `ISSUE_ID` empty. The close already posted its \"built locally, not published\" comment.
**If** `CLOSE_TRACKER`.done = false → post the content of `CLOSE_COMMENT_FILE` via the tracker MCP (**Comments** fallback).
<!-- bkit:tracker true end -->

**Publish close:**

1. Before creating the PR, probe for an open PR that already exists on `{BRANCH}`:
   ```bash
   \"{BKIT}\" prs probe --base=dev
   ```
   Route:
   - **If** exit 0 → **Failure Path** with `feat/{FID} already has open PR #{number} to dev — build re-run/resume cannot blind-create. Resume via /bkit-debug or close the stale PR.`
   - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, base `dev`, state open):
     - **If** one is found → **Failure Path**.
     - **Else** → sub-step 2.
   - **Else** → sub-step 2.
2. Scan everything the push publishes for migrations, measured from `origin/dev`:
   ```bash
   \"{BKIT}\" branches scan-diff --base=origin/dev --paths='(^|/)(migrations|migrate)/' >/dev/null
   ```
   Route:
   - **If** exit 0 → `FORCE_BUILD` = true → sub-step 3.
   - **If** exit 1 → `FORCE_BUILD` = false → sub-step 3.
   - **Else** → **Failure Path**.
3. Re-read the labels, then run the block below once to mirror the roadmap row, close the run and commit it. Its commit carries ` bkit [auto route]` when `bkit:auto` is set. Keep outputs before pushing so retries preserve the final return. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\\''`) per `LABELS` entry, empty without a tracker<!-- bkit:tracker true start --> or `ISSUE_ID`<!-- bkit:tracker true end -->:
   <!-- bkit:tracker true start -->

   **If** the no-issue warning was emitted → add `--warning=\"<that warning>\"`.

   **Skip if** `ISSUE_ID` empty. Re-read the issue:

   ```bash
   \"{BKIT}\" issues fetch --issue=\"{ISSUE_ID}\" --outbox=\"{OUTBOX}\"
   ```

   Hold `state` as `STATE`, `labels` as `LABELS`. **If** exit 80 → read them via the tracker MCP (**Tracker**).
   <!-- bkit:tracker true end -->

   ```bash
   \"{BKIT}\" roadmap mirror --workflow=build --fid={FID} >/dev/null || exit 1
   \"{BKIT}\" "

 ❯ .bkit/core/engine/audits/workflows/language-server-switch.test.ts:14:31
     12|       expect(close, name).toBeGreaterThan(0);
     13|       const preceding = text.slice(Math.max(0, close - 4000), close);
     14|       expect(preceding, name).toMatch(
       |                               ^
     15|         /(?:restore|switch back|point[^\n]*back|return)[\s\S]{0,400}\{…
     16|       );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/workflows/language-server-switch.test.ts > workflow language-server routing > workflows switch only with verified per-chat isolation and otherwise search the target worktree
AssertionError: expected 'Language-server lookups.** Every agen…' to match /verified[^\n]*per-chat/i

- Expected:
/verified[^\n]*per-chat/i

+ Received:
"Language-server lookups.** Every agent carrying `Grep` also lists `mcp__serena__*` directly after `Glob`, except `bkit-utility-compress-markdown` and `bkit-build-install-skills`, because neither reads source.

- A Claude subagent with a `tools:` list reaches an MCP tool only when the list names it. An entry for an unwired server is dropped silently, and the agent still starts (probed Claude 2.1.295 + Serena 1.7.0: explicit names, `mcp__serena__*`, and bare `mcp__serena` all grant; omitted → none).
- The wildcard grants every tool Serena advertises, so the shipped context `scripts/serena/bkit-serena.context.yml`, used on every host, is what keeps Serena lookup-only, whichever folder or project is open; the template `.serena/project.yml` `excluded_tools` list repeats the ban once a project is open. That matters because Serena edits bypass GateGuard (`Edit|Write|MultiEdit` matcher). The built-in host contexts (`claude-code`, `ide`, `codex`) are not used: they leave editing tools on when no project is open.
- Serena is named by product only here, because the template ships with bkit (`.bkit/templates.md` § Serena). Prompt bodies and the `.agents/rules.md` `Language server first` / `Code reads` rules stay capability-worded.
- Codex ignores `tools:`, so a wired server is reachable regardless.
- Antigravity keeps `mcp__serena__*` in the read-by-path prompt frontmatter, and each subagent spawned via `invoke_subagent` or `swarm` inherits the active workspace and user MCP servers (`~/.gemini/config/mcp_config.json` and enabled `.agents/plugins/<name>/mcp_config.json`). Serena ships as the workspace plugin `.agents/plugins/bkit-serena/`, which starts it with the shipped context and opens the repo root.
- Cursor passes the entry through verbatim and ignores `tools:`, so a wired server is reachable regardless (probed Cursor CLI 2026.10.01; `scripts/serena/bkit-serena.cursor.json` starts Serena with the shipped context).
- OpenCode respells `mcp__<server>__<tool>` as `<server>_<tool>` (its MCP tool ids) in its `tools` map → `serena_*`.

**Maintainer-local release agents.** `utility-new-release` and `utility-pre-release-check` live only in the bkit repo's `.claude/agents/`, `.codex/agents/` and `.opencode/agents/`. They are hand-authored, have no `.bkit/core/prompts/` source and are not shipped in the package. They are intentionally absent from this catalog and from the Models / tool tables.

### `maxTurns` calibration

`maxTurns` = the maximum number of agent turns (assistant messages). Each turn may emit several parallel tool calls. It is a runaway-loop safety cap, not a workload or runtime budget. bkit sets no universal workflow-step deadline; a command's own bounded wait and the host's execution limits still apply (`.bkit/providers.md` § Long-running shell commands).

The `maxTurns` tiers are S=50 / M=100 / L=200 / XL=400, assigned per agent in § Models:

<!-- prettier-ignore -->
| Tier | Cap | Typical work | Use for | Examples |
| --- | --- | --- | --- | --- |
| **S** | **50** | 3-10 turns | Pure synthesizers reading 1-3 run artifacts and writing one verdict; single-doc reformatters with one check command. | `bkit-build-plan-convert` |
| **M** | **100** | 5-25 turns | Reviewers and generators reading a few docs and writing one, scope checks, single-pass utilities, install, handover writers; one task group's tests writer, executor, verifier and gap fixer (<= `bkit.workflows.tasks.maxPerGroup` tasks each, default 5; the tests writer carries the group's tests, so the executor carries none). | `bkit-design-brainstorm-ideate-*`, `bkit-design-generate`, `bkit-design-review-*`, `bkit-design-organise`, `bkit-plan-review-*`, `bkit-plan-scope-check`, `bkit-build-install-skills`, `bkit-build-plan-tests`, `bkit-build-plan-tasks`, `bkit-build-plan-verify`, `bkit-build-plan-gaps-remediate`, `bkit-debug-abort-handover`, `bkit-utility-compress-markdown` |
| **L** | **200** | 30-60 turns | Source modifiers with test loops — iterative edit→`pnpm bkit:gate:static-unit`→edit cycles; probe-code runners; investigators sweeping a diff, its callers or the codebase; whole-doc rewriters; per-cycle doc sync. | `bkit-design-spike`, `bkit-design-update`, `bkit-plan-update`, `bkit-build-plan-current`, `bkit-build-challenge-1`, `bkit-build-challenge-2`, `bkit-debug-failure-reproduce`, `bkit-debug-failure-diagnose`, `bkit-debug-failure-remediate`, `bkit-debug-failure-soak`, `bkit-ship-conflict-resolve`, `bkit-ship-deferred-sweep`, `bkit-ship-update-docs` |
| **XL** | **400** | 60-180 turns | Whole-surface sweeps: every probe step of one audit template against repo and live systems; every row of a jsonl ledger, the roadmap board or the doc catalog re-checked against code, docs and tracker; every citation in a plan's design, audit and issue inputs re-checked against code before the plan is written. | `bkit-plan-generate`, `bkit-audit-generate`, `bkit-utility-update-*` |

**Tier assignment is canonical:** the per-agent rows are in § Models. A cap hit at any tier means the agent is stuck (retry loop, infinite re-read). The orchestrator's verdict-validation retry handles partial recovery.
"

 ❯ .bkit/core/engine/audits/workflows/language-server-switch.test.ts:26:20
     24|     expect(marker).toBeGreaterThan(0);
     25|     const policy = doc.slice(marker).split("\n## ")[0]!;
     26|     expect(policy).toMatch(/verified[^\n]*per-chat/i);
       |                    ^
     27|     for (const host of ["Claude", "Codex", "Cursor", "OpenCode", "Anti…
     28|       expect(policy).toContain(host);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed (2)
   Start at  11:38:23
   Duration  154ms (transform 39%, setup 38%, tests 14%, worker 6%, import 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-t0BeFG/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````

## Lint output — `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/templates/mcp-toolsets.test.ts

```

## Runner output — `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/templates/mcp-toolsets.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail

 ❯ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (14 tests | 2 failed) 18ms
   ✓ bkit-mcp-toolsets — actions toolset (#341 C1) (4)
     ✓ both .mcp.json and the template exist 1ms
     ✓ template's github X-MCP-Toolsets includes actions 1ms
     ✓ live .mcp.json github X-MCP-Toolsets includes actions 0ms
     ✓ every server the github-tracker render seeds is identical in live .mcp.json (buildMcpJson) 0ms
   ✓ tracker-filtered render (4)
     ✓ github writes only its own server, for Claude and Cursor 0ms
     ✓ linear writes only its own server, for Claude and Cursor 0ms
     ✓ jira writes only its own server, for Claude and Cursor 0ms
     ✓ none writes no server 0ms
   ✓ jira tracker render (1)
     ✓ writes only the jira server, Bearer-authenticated, identically for Claude and Cursor 0ms
   ✓ antigravity github MCP setup docs (1)
     ✓ antigravity github MCP setup docs guard against empty token, plaintext exposure, and cross-workspace scope 2ms
   ❯ multi-host repository MCP parity (4)
     ✓ live .codex/config.toml and shipped Serena snippets round-trip cleanly through listMcpServers, missingMcpHosts and codexUnapprovedMcpServers 6ms
     ✓ live .opencode/opencode.json mcp.serena matches the bkit-serena.opencode.json fallback command 0ms
     × Antigravity Serena ships as a workspace plugin 3ms
     × live .cursor/mcp.json mcpServers.serena matches the bkit-serena.cursor.json fallback command 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/templates/mcp-toolsets.test.ts > multi-host repository MCP parity > Antigravity Serena ships as a workspace plugin
AssertionError: expected '{\n  "mcpServers": {\n    "serena": {…' to contain 'bkit-serena-mcp.sh'

- Expected
+ Received

- bkit-serena-mcp.sh
+ {
+   "mcpServers": {
+     "serena": {
+       "command": "/bin/bash",
+       "args": [
+         "-c",
+         "root=$(git rev-parse --show-toplevel 2>/dev/null || pwd); ctx=\"$root/scripts/serena/bkit-serena.context.yml\"; for candidate in \"$HOME/.local/bin/serena\" /usr/local/bin/serena; do if [ -x \"$candidate\" ]; then exec \"$candidate\" \"$@\" --context \"$ctx\" --project-from-cwd; fi; done; if command -v serena >/dev/null 2>&1; then exec serena \"$@\" --context \"$ctx\" --project-from-cwd; fi; echo \"serena not found in \\$HOME/.local/bin, /usr/local/bin, or PATH\" >&2; exit 127",
+         "bkit-serena",
+         "start-mcp-server"
+       ]
+     }
+   }
+ }
+

 ❯ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts:273:23
    271|       "${",
    272|     );
    273|     expect(rawConfig).toContain("bkit-serena-mcp.sh");
       |                       ^
    274|
    275|     const consumer = fs.mkdtempSync(path.join(scratch, "plugin-consume…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/templates/mcp-toolsets.test.ts > multi-host repository MCP parity > live .cursor/mcp.json mcpServers.serena matches the bkit-serena.cursor.json fallback command
AssertionError: expected '-c root=$(git rev-parse --show-toplev…' to contain 'bkit-serena-mcp.sh'

Expected: "bkit-serena-mcp.sh"
Received: "-c root=$(git rev-parse --show-toplevel 2>/dev/null || pwd); ctx="$root/scripts/serena/bkit-serena.context.yml"; for candidate in "$HOME/.local/bin/serena" /usr/local/bin/serena; do if [ -x "$candidate" ]; then exec "$candidate" "$@" --context "$ctx" --project-from-cwd; fi; done; if command -v serena >/dev/null 2>&1; then exec serena "$@" --context "$ctx" --project-from-cwd; fi; echo "serena not found in \$HOME/.local/bin, /usr/local/bin, or PATH" >&2; exit 127 bkit-serena start-mcp-server"

 ❯ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts:314:51
    312|
    313|     expect(live.mcpServers.serena.command).toBe("/bin/bash");
    314|     expect(live.mcpServers.serena.args.join(" ")).toContain("bkit-sere…
       |                                                   ^
    315|     expect(live.mcpServers.serena.args.join(" ")).not.toContain("start…
    316|     expect(live.mcpServers.serena).toEqual(snippet.mcpServers.serena);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 12 passed (14)
   Start at  11:38:24
   Duration  191ms (transform 33%, import 32%, tests 19%, setup 15%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-JLfwAy/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
