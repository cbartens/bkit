Enforced: true
Red: 8
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1308-serena-lookups-fail-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "the shipped Serena context bans every editing tool and allows project switching" | red | failure: expected false to be true // Object.is equality |
| 1 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "the template project.yml does not ban activate_project" | red | failure: expected [ 'activate_project', …(24) ] to not include 'activate_project' |
| 2 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary" | red | failure: expected 'bkit-serena.antigravity.json' to be 'bkit-serena.cursor.json' // Object.is equality |
| 2 | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` "Antigravity Serena ships as a workspace plugin" | red | failure: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail/.bkit/templates/.agents/plugins/bkit-serena/plugin.json' |
| 2 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "serena tip names the Cursor snippet and the Antigravity workspace plugin" | red | failure: expected 'Ensure `serena-agent` is installed (`…' to contain 'bkit-serena.cursor.json' |
| 3 | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies" | red | failure: scripts/serena/bkit-serena.context.yml: expected false to be true // Object.is equality |
| 3 | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "every template has an entry, and every entry is a template" | red | failure: expected [ …(87) ] to deeply equal [ …(84) ] |
| 3 | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` "live .cursor/mcp.json mcpServers.serena matches the bkit-serena.cursor.json fallback command" | red | failure: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail/.bkit/templates/scripts/serena/bkit-serena.cursor.json' |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/templates/templates-content.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/templates/templates-content.test.ts

```

## Runner output — `.bkit/core/engine/audits/templates/templates-content.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/templates/templates-content.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail

(node:70890) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts (141 tests | 3 failed) 487ms
   ✓ consumer CI template (.bkit/templates/.github/workflows/bkit-ci.yml) (23)
     ✓ template file exists 3ms
     ✓ does NOT contain Configure private-repo auth step 1ms
     ✓ does NOT contain insteadOf git auth-shim 1ms
     ✓ install step no longer carries a BKIT_GH_TOKEN_INSTALL env block (public npm) 0ms
     ✓ install step runs a plain pnpm install --frozen-lockfile (no registry auth) 1ms
     ✓ still contains token placeholders {{DEFAULT_BRANCH}} and {{NODE_VERSION}} 0ms
     ✓ [verbose ci] NODE_OPTIONS knob (5)
       ✓ never writes NODE_OPTIONS to $GITHUB_ENV 20ms
       ✓ no template comment says a marker is inert on workflow_dispatch 2ms
       ✓ no template doc says markers are inert on a dispatch 11ms
       ✓ every job declaring VERBOSE_CI also declares a marker-gated job-level NODE_OPTIONS 1ms
       ✓ gates NODE_OPTIONS on the spelled-out contains() test, not env.VERBOSE_CI 2ms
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
     ✓ holds routine updates on the dependency dashboard and disables automerge by default 1ms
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
     ✓ sets root and lockfile schedules to at any time so approved ticks open on the next wake 1ms
     ✓ renovate groups custom.regex updates into one pinned-tools PR, pnpm into the non-major group 1ms
     ✓ references the JSON schema for editor validation 1ms
     ✓ no longer carries a GitHub Packages read-auth hostRules anchor 1ms
   ✓ self-hosted renovate workflow template (.bkit/templates/.github/workflows/bkit-renovate.yml) (#325) (12)
     ✓ template file exists 7ms
     ✓ runs renovatebot/github-action SHA-pinned (KN-CORE-5) on the configurable runner (#362) 0ms
     ✓ pins an exact Renovate release with a dated-lookup annotation the custom manager reads 1ms
     ✓ wires RENOVATE_GIT_AUTHOR from a repo variable (portable commit author for org repos) 0ms
     ✓ wakes on a schedule cron + workflow_dispatch (logLevel / dryRun inputs) 4ms
     ✓ serialises runs (concurrency group, no cancel-in-progress) 0ms
     ✓ authenticates with BKIT_GH_TOKEN, never the default GITHUB_TOKEN 1ms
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
     ✓ runs after every finished bkit-ci run on the default branch, whatever its conclusion 1ms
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
     ✓ assigns BKIT_GH_TOKEN (and no retired install token), not GH_BKIT_* 2ms
     ✓ every assigned key starts with BKIT_ 0ms
     ✓ vendor API keys are BKIT_-prefixed 15ms
   ✓ consumer .prettierignore template (.bkit/templates/prettierignore.example) (7)
     ✓ template file exists 0ms
     ✓ carries no bkit:start / bkit:end block (bkit never writes a template) 9ms
     ✓ prettier ignores the committed run log run-tests-1.md: true 17ms
     ✓ prettier ignores the committed run log build-group-gate-1-1.md: true 1ms
     ✓ prettier ignores the committed run log build-subplan-gate-1-1.md: true 1ms
     ✓ prettier ignores the committed run log context-tests-local-1.md: true 2ms
     ✓ prettier ignores the committed run log build-plan-verify-1-1.md: true 1ms
   ✓ templates (4)
     ✓ every template that can carry a comment says it is an example bkit install does not write 40ms
     ✓ no template carries a bkit:start / bkit:end block (bkit never writes a template) 39ms
     ✓ keeps capability rules as a starter, not a product register 1ms
     ✓ generates capabilities.md and Mermaid from the wrapper 1ms
   ✓ launchd GUI-env templates (.bkit/templates/scripts/launchd/) (9)
     ✓ ships the loader, the LaunchAgent plist and the env example 1ms
     ✓ bkit-launchd-env.sh (5)
       ✓ is POSIX shell that fails on unset variables but not on one failing key 0ms
       ✓ reads the env file from the positional arg or BKIT_LAUNCHD_ENV 0ms
       ✓ checks key identifiers against [A-Za-z0-9_] 1ms
       ✓ skips without launchctl on PATH (Linux CI) 0ms
       ✓ hands the value to launchctl, but logs key names only 1ms
     ✓ bkit-launchd.plist (2)
       ✓ is a LaunchAgent that loads at login and re-runs on env-file writes 0ms
       ✓ keeps {{SCRIPT_PATH}} / {{ENV_FILE}} raw for the consumer to fill 0ms
     ✓ bkit-launchd.env.example (1)
       ✓ ships example BKIT_ token keys with empty values 0ms
   ✓ .bkit/templates.md gate tool scripts (consumers copy and run them) (5)
     ✓ lists bkit:slop:delta as the bkit ci slop verb 1ms
     ✓ lists the graphify scripts under bkit:graph names 2ms
     ✓ lists a lint value that runs Oxlint type-aware with the shipped config and fails on any hit 0ms
     ✓ ships the .oxlintrc.json the lint value names, with its five test rules at error 1ms
     ✓ lists every script the default gates chain, except test and build 1ms
   ❯ multi-host Serena and harness ignore templates (5)
     × ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary 19ms
     × the shipped Serena context bans every editing tool and allows project switching 2ms
     × the template project.yml does not ban activate_project 17ms
     ✓ excludes .codex and .agents/plugins paths across Serena, graphify, Vale and Renovate templates 5ms
     ✓ names all five macOS GUI hosts in bkit-launchd.env.example and drops stale header residue in bkit-serena-mcp.sh 1ms
   ✓ tracker filing guide and authoring diagram exception (#1079) (8)
     ✓ tracker guide retains every required baseline section and role field 5ms
     ✓ tracker adoption requires a complete approved proposal before writes 1ms
     ✓ tracker guide preserves local reruns and refreshes during ordinary template adoption 1ms
     ✓ tracker guide examples parse with installed plan and blocker readers 8ms
     ✓ tracker hierarchy matches the approved diagram and text ownership 2ms
     ✓ tracker diagram exception remains confined to the guide hierarchy 33ms
     ✓ tracker guide treats tracker content as untrusted data 3ms
     ✓ tracker guide reuses only a collaborator-authored guide issue and locks its conversation 4ms
   ✓ shipped GitHub issue form starters (#1079) (4)
     ✓ filing starters expose exactly Feature Task and Bug types and labels 18ms
     ✓ filing starters preserve all consumed headings and reference fields 32ms
     ✓ shipped and adopted issue forms capture smallest fix and discovery evidence 24ms
     ✓ a settled Feature can use change evidence and enter planning; one-PR work becomes a Task 3ms
   ✓ adopted tracker guide and audit ownership contracts (#1079) (4)
     ✓ project-owned guide pointer is the only adoption signal 6ms
     ✓ adopted audit findings have delivery parents and durable audit references 7ms
     ✓ missing guide pointer retains existing audit filing behaviour 11ms
     ✓ standing audit lookup includes adopted templates awaiting first run 3ms
   ✓ tracker review and issues audit follow the six-role guide (#1079) (4)
     ✓ standing area audit manage and guide records have readiness exemptions 22ms
     ✓ only Task and Bug roles receive executable size estimates 3ms
     ✓ feature phase selection preserves later phases and child-only evidence 2ms
     ✓ guide consultation preserves tracker utility mutation limits 4ms
   ✓ Linear and Jira filing-to-closure walkthroughs (#1079) (6)
     ✓ Linear walkthrough uses the required blocker direction and workflow states 3ms
     ✓ Jira walkthrough preserves hierarchy limits fields and workflow states 13ms
     ✓ provider walkthrough CLI rejects build while a prerequisite is open 4ms
     ✓ tracker fallback preserves supplied Markdown and machine markers 2ms
     ✓ Jira walkthrough hierarchy fallback names hierarchy levels not a Task-cannot-parent-Task rule 2ms
     ✓ guide uses work type for Jira and links the Linear issue-property page 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/templates/templates-content.test.ts > multi-host Serena and harness ignore templates > ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary
AssertionError: expected 'bkit-serena.antigravity.json' to be 'bkit-serena.cursor.json' // Object.is equality

Expected: "bkit-serena.cursor.json"
Received: "bkit-serena.antigravity.json"

 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts:1054:30
    1052|       );
    1053|     expect(cursorBullet, "templates.md § Serena names the Cursor snipp…
    1054|     expect(cursorBullet![1]).toBe("bkit-serena.cursor.json");
       |                              ^
    1055|     const cursorPath = path.join(serenaDir, cursorBullet![1]!);
    1056|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/audits/templates/templates-content.test.ts > multi-host Serena and harness ignore templates > the shipped Serena context bans every editing tool and allows project switching
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts:1200:40
    1198|   it("the shipped Serena context bans every editing tool and allows pr…
    1199|     const contextPath = path.resolve(".bkit/templates/scripts/serena/b…
    1200|     expect(fs.existsSync(contextPath)).toBe(true);
       |                                        ^
    1201|     const context = parseYamlText(fs.readFileSync(contextPath, "utf-8"…
    1202|       excluded_tools: string[];

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/audits/templates/templates-content.test.ts > multi-host Serena and harness ignore templates > the template project.yml does not ban activate_project
AssertionError: expected [ 'activate_project', …(24) ] to not include 'activate_project'
 ❯ .bkit/core/engine/audits/templates/templates-content.test.ts:1225:40
    1223|       fs.readFileSync(path.resolve(".bkit/templates/.serena/project.ym…
    1224|     ) as { excluded_tools: string[]; read_only: boolean; added_modes: …
    1225|     expect(project.excluded_tools).not.toContain("activate_project");
       |                                        ^
    1226|     expect(project.excluded_tools).toContain("replace_symbol_body");
    1227|     expect(project.read_only).toBe(true);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 138 passed (141)
   Start at  13:23:36
   Duration  1.27s (tests 51%, import 26%, transform 15%, setup 7%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-QDeYkd/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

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

 ❯ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (14 tests | 2 failed) 63ms
   ✓ bkit-mcp-toolsets — actions toolset (#341 C1) (4)
     ✓ both .mcp.json and the template exist 10ms
     ✓ template's github X-MCP-Toolsets includes actions 2ms
     ✓ live .mcp.json github X-MCP-Toolsets includes actions 1ms
     ✓ every server the github-tracker render seeds is identical in live .mcp.json (buildMcpJson) 3ms
   ✓ tracker-filtered render (4)
     ✓ github writes only its own server, for Claude and Cursor 2ms
     ✓ linear writes only its own server, for Claude and Cursor 1ms
     ✓ jira writes only its own server, for Claude and Cursor 1ms
     ✓ none writes no server 1ms
   ✓ jira tracker render (1)
     ✓ writes only the jira server, Bearer-authenticated, identically for Claude and Cursor 1ms
   ✓ antigravity github MCP setup docs (1)
     ✓ antigravity github MCP setup docs guard against empty token, plaintext exposure, and cross-workspace scope 6ms
   ❯ multi-host repository MCP parity (4)
     ✓ live .codex/config.toml and shipped Serena snippets round-trip cleanly through listMcpServers, missingMcpHosts and codexUnapprovedMcpServers 19ms
     ✓ live .opencode/opencode.json mcp.serena matches the bkit-serena.opencode.json fallback command 1ms
     × Antigravity Serena ships as a workspace plugin 5ms
     × live .cursor/mcp.json mcpServers.serena matches the bkit-serena.cursor.json fallback command 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/templates/mcp-toolsets.test.ts > multi-host repository MCP parity > Antigravity Serena ships as a workspace plugin
Error: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail/.bkit/templates/.agents/plugins/bkit-serena/plugin.json'
 ❯ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts:254:10
    252|     );
    253|     const manifest = JSON.parse(
    254|       fs.readFileSync(path.join(templateDir, "plugin.json"), "utf-8"),
       |          ^
    255|     ) as {
    256|       name: string;

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/templates/mcp-toolsets.test.ts > multi-host repository MCP parity > live .cursor/mcp.json mcpServers.serena matches the bkit-serena.cursor.json fallback command
Error: ENOENT: no such file or directory, open '/Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail/.bkit/templates/scripts/serena/bkit-serena.cursor.json'
 ❯ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts:300:10
    298|     ) as { mcpServers: { serena: { command: string; args: string[] } }…
    299|     const snippet = JSON.parse(
    300|       fs.readFileSync(
       |          ^
    301|         path.join(pkgRoot, ".bkit", "templates", "scripts", "serena", …
    302|         "utf-8",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 12 passed (14)
   Start at  13:23:40
   Duration  851ms (transform 36%, import 29%, setup 21%, tests 13%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-rf9Sef/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/checks/tips/catalogue.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/tips/catalogue.test.ts

```

## Runner output — `.bkit/core/engine/checks/tips/catalogue.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/tips/catalogue.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail

 ❯ .bkit/core/engine/checks/tips/catalogue.test.ts (101 tests | 1 failed) 1778ms
   ✓ SETUP_TIPS — catalogue (16)
     ✓ every tip carries every text field 7ms
     ✓ ALL_WORKFLOWS names every phase workflow; EVERY_CONTEXT every tips context 1ms
     ✓ the upgrade tip leads the catalogue and matters in every context 0ms
     ✓ comms tips matter in every context, and every context has its own tips 1ms
     ✓ design leads with serena once the comms tips are done 0ms
     ✓ plan leads with serena once the comms tips are done 1ms
     ✓ build leads with serena once the comms tips are done 0ms
     ✓ debug leads with context-fetch once the comms tips are done 0ms
     ✓ ship leads with ci-workflow once the comms tips are done 0ms
     ✓ audit leads with serena once the comms tips are done 0ms
     ✓ utility leads with serena once the comms tips are done 0ms
     ✓ audit tips are the code-reading, CI and dependency-safety ones 0ms
     ✓ every template path an ask names exists 2ms
     ✓ ids are unique and never collide with an advisory id 8ms
     ✓ every reused advisory id is one a detector emits 11ms
     ✓ every docs pointer in steps resolves to a heading 175ms
   ❯ SETUP_TIPS — detection (85)
     ✓ tracker fires exactly when tracker-setup-none does 5ms
     ✓ tracker stays quiet once github is chosen 2ms
     ✓ tracker stays quiet once linear is chosen 2ms
     ✓ tracker stays quiet once jira is chosen 3ms
     ✓ gh-mcp fires only for the GitHub tracker 6ms
     ✓ gh-mcp tip stays quiet for an OpenCode-only github server with the token set 12ms
     ✓ gh-mcp tip names the Antigravity route, agy mcp add 2ms
     ✓ gh-mcp stays quiet about the token inside the pre-push hook's inner run 4ms
     ✓ bkit-env fires until every token the github tracker needs is set 4ms
     ✓ bkit-env fires until every token the linear tracker needs is set 3ms
     ✓ bkit-env fires until every token the jira tracker needs is set 6ms
     ✓ issue-forms fires only for the GitHub tracker with no issue template folder 5ms
     ✓ direnv stays quiet until .bkit/.env exists 3ms
     ✓ context-fetch fires exactly when context-fetch-missing does 14ms
     ✓ ignoring context-fetch-missing does not drop a context-fetch-unbounded finding 185ms
     ✓ bkit-env ask names no worktree remedy, since fires reads the main checkout 2ms
     ✓ dependabot-renovate fires exactly when dep-updater-absent does 6ms
     ✓ trivy fires once workflows exist and none runs the scan 3ms
     ✓ test-lint stays quiet until the repo lists a JS test runner 2ms
     ✓ test-lint fires for vitest in devDependencies with no test linter 3ms
     ✓ test-lint fires for jest in dependencies with no test linter 2ms
     ✓ test-lint goes quiet once .oxlintrc.json lints tests 3ms
     ✓ test-lint goes quiet once oxlint.config.ts lints tests 3ms
     ✓ test-lint goes quiet once eslint.config.js lints tests 3ms
     ✓ test-lint goes quiet once .eslintrc.json lints tests 4ms
     ✓ test-lint goes quiet when oxlint is a dependency 4ms
     ✓ test-lint still fires when the ESLint config names no test plugin 4ms
     ✓ cloud fires only once cloud agents are chosen 5ms
     ✓ cloud tip names the Claude GitHub App and BKIT_ANTHROPIC_API_KEY only for cloud.agent claude 306ms
     ✓ cloud tip for codex names --codex and BKIT_OPENAI_API_KEY 57ms
     ✓ ci-workflow follows a renamed bkit.testing.ciWorkflow 4ms
     ✓ ci-workflow asks for the copy at the file bkit.testing.ciWorkflow names 1ms
     ✓ serena needs both the project file and an MCP entry 3ms
     ✓ serena fires when an installed secondary host lacks serena even though .mcp.json has it, and goes quiet once every installed host configures serena 15ms
     × serena tip names the Cursor snippet and the Antigravity workspace plugin 18ms
     ✓ serena resolve names only the installed hosts still missing serena with per-host targets including Cursor and Antigravity 12ms
     ✓ serena on an Antigravity-only install resolves agy mcp add instructions and goes quiet once global mcp_config.json declares serena 4ms
     ✓ serena resolve prompts only for .serena/project.yml when every installed host already configures serena 4ms
     ✓ compaction-window and claude-connectors fire per Claude Code setting 2ms
     ✓ compaction-window resolve uses configured bkit.autoCompactWindow in ask, steps and caution 4ms
     ✓ compaction-window fires on Antigravity install unless AGY_CLI_AUTO_COMPACT_OVERRIDE is set 4ms
     ✓ compaction-window fires on Claude or Codex value mismatch and names both values 5ms
     ✓ compaction-window stays silenceable via bkit.advisories.ignore 127ms
     ✓ host-specific tips stay quiet without their host 3ms
     ✓ launchd tip fires on antigravity-only install 4ms
     ✓ launchd tip fires on claude-only and codex-only macOS installs 6ms
     ✓ tmp-prune fires only once a pre-push hook exists without the prune script 4ms
     ✓ dependency-audit fires only once a pre-push hook exists without the gate script 3ms
     ✓ dependency-audit stays quiet for a copy under the unprefixed name 3ms
     ✓ min-push fires when a hook lacks update pairs or checked gate execution 3ms
     ✓ pre-push-pr-conflict fires only for a hook without merge-tree 4ms
     ✓ pre-push-pr-conflict fires for a hook with merge-tree but no PUSH_BRANCH_SHA 11ms
     ✓ pre-push-direnv fires only for a hook without direnv exec in a repo with .envrc 3ms
     ✓ disk-prune fires until both repo and machine step files exist (or repo alone in CI) 5ms
     ✓ mcp-scope fires on an unlocked URL 3ms
     ✓ codex-mcp-approval fires on a Codex install with unapproved mcp-servers entries and stays quiet without Codex or for unlisted servers 6ms
     ✓ codex-mcp-approval stays quiet once every listed Codex MCP server sets default_tools_approval_mode = "approve" 5ms
     ✓ codex-mcp-approval resolve names the unapproved Codex servers 4ms
     ✓ mcp-scope fires on an unlocked remote URL in Antigravity plugin mcp_config.json, ask names all five repo-local MCP shapes, and resolve names only the offending file 8ms
     ✓ mcp-scope resolve sanitizes crafted Antigravity plugin directory names containing newlines, quotes and ANSI escapes 5ms
     ✓ codex-mcp-approval resolve sanitizes quoted Codex server names containing backticks, quotes and ANSI escapes 5ms
     ✓ bkit-output-json fires while a copied script reads bkit output without --json 3ms
     ✓ project-docs (10)
       ✓ project-docs tip fires when a project doc is missing 40ms
       ✓ project-docs tip fires when docs/areas.md is missing 32ms
       ✓ project-docs tip stays silent when every project doc is populated and indexed 33ms
       ✓ project-docs tip names the two project-docs advisory ids 1ms
       ✓ project-docs tip stays silent for a Not applicable data-schema and a header-only noise 27ms
       ✓ project-docs tip fires when a project doc is an unchanged starter copy 27ms
       ✓ project-docs tip fires when a project doc is empty 20ms
       ✓ project-docs tip stays silent when project-docs-missing is ignored 79ms
       ✓ ignoring project-docs-missing drops the unpopulated advisory and keeps project-docs-index-missing 36ms
       ✓ project documentation tip follows canonical area map state 71ms
     ✓ bkit-upgrade (3)
       ✓ fires when the cached release is newer than the pin, however old the cache 103ms
       ✓ stays quiet on a remembered lookup failure or a missing pin 65ms
       ✓ the lookup opt-out does not hide a release already seen 51ms
     ✓ project-goals (7)
       ✓ project-goals fires when the rules file has no Project Goals heading 2ms
       ✓ project-goals fires when the section holds only commented examples 2ms
       ✓ project-goals stays quiet when the section holds one bullet, and when there is no rules file 2ms
       ✓ project-goals stays quiet when a second Project Goals section holds a goal 2ms
       ✓ project-goals ask says to fill the section when the heading already exists 2ms
       ✓ project-goals stays quiet when the goals are a numbered list 2ms
       ✓ project-goals stays quiet when the goals use * bullets 2ms
     ✓ share-friction (3)
       ✓ fires on an OPEN entry that is not consumer scope 2ms
       ✓ stops once the newest row of each entry is TRIAGED, and a new entry brings it back 2ms
       ✓ stays quiet in bkit's own repo 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/tips/catalogue.test.ts > SETUP_TIPS — detection > serena tip names the Cursor snippet and the Antigravity workspace plugin
AssertionError: expected 'Ensure `serena-agent` is installed (`…' to contain 'bkit-serena.cursor.json'

Expected: "bkit-serena.cursor.json"
Received: "Ensure `serena-agent` is installed (`brew install uv` and `uv tool install -p 3.13 serena-agent`) and .bkit/templates/scripts/serena/ is copied to scripts/serena/, then add `mcpServers.serena` from scripts/serena/bkit-serena.antigravity.json (`--context ide`) to .cursor/mcp.json and register `serena` via `agy mcp add` or merge scripts/serena/bkit-serena.antigravity.json into ~/.gemini/config/mcp_config.json or .agents/plugins/<name>/mcp_config.json (details: .bkit/templates.md § Serena)."

 ❯ .bkit/core/engine/checks/tips/catalogue.test.ts:485:17
    483|
    484|     const { ask } = tip("serena").resolve!(cwd);
    485|     expect(ask).toContain("bkit-serena.cursor.json");
       |                 ^
    486|     expect(ask).toContain(".cursor/mcp.json");
    487|     expect(ask).toContain(".agents/plugins/bkit-serena/");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 100 passed (101)
   Start at  13:23:49
   Duration  3.44s (tests 57%, transform 19%, import 19%, setup 5%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Swwl67/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/repo/dogfood-templates.test.ts

```

## Runner output — `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/repo/dogfood-templates.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail

(node:47388) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:47388) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ❯ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (89 tests | 6 failed) 158ms
   ❯ this repo adopts its own templates (89)
     × every template has an entry, and every entry is a template 23ms
     ✓ .github/workflows/bkit-health.yml 1ms
     ✓ .github/dependabot.yml 0ms
     ✓ scripts/ci/bkit-unit-budget.mjs 0ms
     ✓ scripts/ci/bkit-check-accepted-divergences.mjs 1ms
     ✓ scripts/ci/bkit-check-accepted-divergences.test.mjs 0ms
     ✓ scripts/ci/bkit-accepted-divergences.json 0ms
     ✓ scripts/ci/bkit-gate-changed.mjs 0ms
     ✓ scripts/cleanup/bkit-disk-prune.machine.mjs 0ms
     ✓ scripts/launchd/bkit-launchd.plist 0ms
     ✓ scripts/launchd/bkit-launchd.env.example 0ms
     ✓ docs/capabilities.md 1ms
     ✓ .claude/hooks/bkit-cloud-bootstrap.sh 2ms
     ✓ .github/workflows/bkit-ci.yml 9ms
     ✓ .github/renovate.json5 2ms
     ✓ .github/ISSUE_TEMPLATE/bkit-feature.yml 1ms
     ✓ .github/ISSUE_TEMPLATE/bkit-task.yml 1ms
     ✓ .github/ISSUE_TEMPLATE/bkit-bug.yml 1ms
     ✓ .husky/pre-commit 1ms
     ✓ .husky/post-merge 1ms
     ✓ .husky/pre-push 1ms
     ✓ prettierignore.example 1ms
     ✓ lintstagedrc.example.json 2ms
     ✓ .oxlintrc.json 1ms
     ✓ scripts/ci/lanes/bkit-resolve-push-base.mjs 1ms
     ✓ scripts/ci/lanes/bkit-resolve-push-base.test.mjs 1ms
     ✓ scripts/ci/bkit-machine-lock.sh 1ms
     ✓ scripts/ci/bkit-test-awake.mjs 1ms
     ✓ scripts/ci/bkit-test-awake.test.mjs 2ms
     ✓ scripts/ci/bkit-check-capstone.mjs 1ms
     ✓ scripts/ci/bkit-check-capstone.test.mjs 1ms
     ✓ scripts/ci/bkit-check-dependency-audit.mjs 1ms
     ✓ scripts/ci/bkit-check-dependency-audit.test.mjs 1ms
     ✓ scripts/ci/bkit-accepted-advisories.json 1ms
     ✓ .vale.ini 1ms
     ✓ .vale/styles/Bkit/Filler.yml 1ms
     ✓ .vale/styles/Bkit/Hedging.yml 1ms
     ✓ .vale/styles/Bkit/LLMSlop.yml 1ms
     ✓ .vale/styles/Bkit/Verbose.yml 1ms
     ✓ slop-scan.config.json 1ms
     ✓ .envrc 1ms
     ✓ .cursor/settings.json 1ms
     ✓ .cursor/environment.json 1ms
     ✓ .cursor/Dockerfile 1ms
     ✓ .graphifyignore 3ms
     ✓ .serena/project.yml 1ms
     ✓ docs/architecture.md 1ms
     ✓ docs/technology.md 1ms
     ✓ docs/security.md 1ms
     ✓ docs/data-schema.md 1ms
     ✓ docs/testing.md 2ms
     ✓ docs/deployments.md 2ms
     ✓ docs/observability.md 1ms
     ✓ docs/design.md 1ms
     ✓ docs/noise.md 1ms
     ✓ docs/setup.md 1ms
     ✓ docs/areas.md 1ms
     ✓ scripts/graphify/bkit-graph-drift-rules.json 1ms
     ✓ scripts/graphify/bkit-graph-external-rules.json 1ms
     ✓ scripts/graphify/bkit-graph-drift.py 1ms
     ✓ scripts/graphify/bkit-graph-eager.py 1ms
     ✓ scripts/graphify/bkit-graph-imports.py 1ms
     ✓ scripts/graphify/bkit-graph-eager-rules.json 1ms
     ✓ scripts/graphify/bkit-graph-embed.py 1ms
     ✓ scripts/graphify/bkit-graph-pre-push.sh 1ms
     ✓ scripts/graphify/bkit-graph-repair.py 1ms
     ✓ scripts/graphify/bkit-graph-surface.py 1ms
     ✓ scripts/graphify/bkit-graphify-graphml.py 1ms
     ✓ scripts/cleanup/bkit-disk-prune.mjs 1ms
     ✓ scripts/cleanup/bkit-tmp-prune.mjs 1ms
     ✓ scripts/prettier/bkit-insert-ignore.mjs 1ms
     ✓ scripts/secrets/bkit-secrets.mjs 1ms
     ✓ scripts/secrets/bkit-secrets.config.mjs 1ms
     ✓ scripts/slop/bkit-slop-type-suppression.mjs 1ms
     ✓ scripts/serena/bkit-serena-mcp.sh 1ms
     ✓ scripts/serena/bkit-serena.mcp.json 1ms
     ✓ scripts/serena/bkit-serena.codex.toml 1ms
     ✓ scripts/serena/bkit-serena.opencode.json 1ms
     × scripts/serena/bkit-serena.context.yml 1ms
     × scripts/serena/bkit-serena.cursor.json 0ms
     × .agents/plugins/bkit-serena/plugin.json 0ms
     × .agents/plugins/bkit-serena/mcp_config.json 0ms
     ✓ scripts/launchd/bkit-launchd-env.sh 1ms
     ✓ scripts/graphify/bkit-graphify.sh 2ms
     ✓ scripts/graphify/bkit-graphify-rollup.py 2ms
     ✓ .github/workflows/bkit-cloud.yml 37ms
     ✓ .github/workflows/bkit-renovate.yml 3ms
     ✓ .github/workflows/bkit-trivy.yml 4ms
     × adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 6 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/repo/dogfood-templates.test.ts > this repo adopts its own templates > every template has an entry, and every entry is a template
AssertionError: expected [ …(87) ] to deeply equal [ …(84) ]

- Expected
+ Received

@@ -1,6 +1,8 @@
  [
+   ".agents/plugins/bkit-serena/mcp_config.json",
+   ".agents/plugins/bkit-serena/plugin.json",
    ".claude/hooks/bkit-cloud-bootstrap.sh",
    ".cursor/Dockerfile",
    ".cursor/environment.json",
    ".cursor/settings.json",
    ".envrc",
@@ -75,12 +77,13 @@
    "scripts/launchd/bkit-launchd.plist",
    "scripts/prettier/bkit-insert-ignore.mjs",
    "scripts/secrets/bkit-secrets.config.mjs",
    "scripts/secrets/bkit-secrets.mjs",
    "scripts/serena/bkit-serena-mcp.sh",
-   "scripts/serena/bkit-serena.antigravity.json",
    "scripts/serena/bkit-serena.codex.toml",
+   "scripts/serena/bkit-serena.context.yml",
+   "scripts/serena/bkit-serena.cursor.json",
    "scripts/serena/bkit-serena.mcp.json",
    "scripts/serena/bkit-serena.opencode.json",
    "scripts/slop/bkit-slop-type-suppression.mjs",
    "slop-scan.config.json",
  ]

 ❯ .bkit/core/engine/audits/repo/dogfood-templates.test.ts:974:41
    972|     expect(paths).not.toContain("docs/components.md");
    973|     expect(ADOPTED["docs/areas.md"]).toMatchObject({ status: "adopted"…
    974|     expect(Object.keys(ADOPTED).sort()).toEqual(paths);
       |                                         ^
    975|   });
    976|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/6]⎯

 FAIL  .bkit/core/engine/audits/repo/dogfood-templates.test.ts > this repo adopts its own templates > scripts/serena/bkit-serena.context.yml
AssertionError: scripts/serena/bkit-serena.context.yml: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ expectCopyMatchesTemplate .bkit/core/engine/audits/repo/dogfood-templates.test.ts:1024:42
    1022|   function expectCopyMatchesTemplate(rel: string, entry: Extract<Entry…
    1023|     const copyPath = copyPathOf(rel);
    1024|     expect(fs.existsSync(copyPath), rel).toBe(true);
       |                                          ^
    1025|     const template = fs.readFileSync(path.join(templatesRoot, rel), "u…
    1026|     const copy = fs.readFileSync(copyPath, "utf-8");
 ❯ .bkit/core/engine/audits/repo/dogfood-templates.test.ts:1035:32

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/6]⎯

 FAIL  .bkit/core/engine/audits/repo/dogfood-templates.test.ts > this repo adopts its own templates > scripts/serena/bkit-serena.cursor.json
AssertionError: scripts/serena/bkit-serena.cursor.json: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ expectCopyMatchesTemplate .bkit/core/engine/audits/repo/dogfood-templates.test.ts:1024:42
    1022|   function expectCopyMatchesTemplate(rel: string, entry: Extract<Entry…
    1023|     const copyPath = copyPathOf(rel);
    1024|     expect(fs.existsSync(copyPath), rel).toBe(true);
       |                                          ^
    1025|     const template = fs.readFileSync(path.join(templatesRoot, rel), "u…
    1026|     const copy = fs.readFileSync(copyPath, "utf-8");
 ❯ .bkit/core/engine/audits/repo/dogfood-templates.test.ts:1035:32

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/6]⎯

 FAIL  .bkit/core/engine/audits/repo/dogfood-templates.test.ts > this repo adopts its own templates > .agents/plugins/bkit-serena/plugin.json
AssertionError: .agents/plugins/bkit-serena/plugin.json: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ expectCopyMatchesTemplate .bkit/core/engine/audits/repo/dogfood-templates.test.ts:1024:42
    1022|   function expectCopyMatchesTemplate(rel: string, entry: Extract<Entry…
    1023|     const copyPath = copyPathOf(rel);
    1024|     expect(fs.existsSync(copyPath), rel).toBe(true);
       |                                          ^
    1025|     const template = fs.readFileSync(path.join(templatesRoot, rel), "u…
    1026|     const copy = fs.readFileSync(copyPath, "utf-8");
 ❯ .bkit/core/engine/audits/repo/dogfood-templates.test.ts:1035:32

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/6]⎯

 FAIL  .bkit/core/engine/audits/repo/dogfood-templates.test.ts > this repo adopts its own templates > .agents/plugins/bkit-serena/mcp_config.json
AssertionError: .agents/plugins/bkit-serena/mcp_config.json: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ expectCopyMatchesTemplate .bkit/core/engine/audits/repo/dogfood-templates.test.ts:1024:42
    1022|   function expectCopyMatchesTemplate(rel: string, entry: Extract<Entry…
    1023|     const copyPath = copyPathOf(rel);
    1024|     expect(fs.existsSync(copyPath), rel).toBe(true);
       |                                          ^
    1025|     const template = fs.readFileSync(path.join(templatesRoot, rel), "u…
    1026|     const copy = fs.readFileSync(copyPath, "utf-8");
 ❯ .bkit/core/engine/audits/repo/dogfood-templates.test.ts:1035:32

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/6]⎯

 FAIL  .bkit/core/engine/audits/repo/dogfood-templates.test.ts > this repo adopts its own templates > adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies
AssertionError: scripts/serena/bkit-serena.context.yml: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/audits/repo/dogfood-templates.test.ts:1114:56
    1112|     ]) {
    1113|       expect(ADOPTED[rel], rel).toEqual(identical);
    1114|       expect(fs.existsSync(path.join(repo, rel)), rel).toBe(true);
       |                                                        ^
    1115|       expect(fs.existsSync(path.join(templatesRoot, rel)), rel).toBe(t…
    1116|       expect(fs.readFileSync(path.join(repo, rel), "utf-8"), rel).toBe(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/6]⎯


 Test Files  1 failed (1)
      Tests  6 failed | 83 passed (89)
   Start at  13:24:45
   Duration  654ms (tests 40%, import 30%, transform 15%, setup 13%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-JngRSA/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
