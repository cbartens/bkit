Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202611/1121-enable-tracker-advisories-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/checks/after/github.test.ts` "buildGithubProjectAdvisory returns null for configured non-claude hosts without root .mcp.json" | red | failure: .agents/plugins/bkit/agents: expected { …(4) } to be null |
| 5 | `.bkit/core/engine/commands/install/doctor.test.ts` "runStatus skips non-file md entries and non-directory agents path without crashing" | red | failure: EISDIR: illegal operation on a directory, read |

## Gaps

None.

## Lint output — `.bkit/core/engine/checks/after/github.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/after/github.test.ts

Found 0 warnings and 0 errors.
Finished in 220ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/checks/after/github.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/after/github.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories

 ❯ .bkit/core/engine/checks/after/github.test.ts (68 tests | 1 failed) 77ms
   ✓ Trivy required-check migration (6)
     ✓ detects the legacy classic requirement and preserves protection in its instructions 3ms
     ✓ detects a legacy context in an active ruleset 1ms
     ✓ stays quiet when every checked requirement already uses the branded name 1ms
     ✓ reports an unavailable protection read instead of treating it as clean 1ms
     ✓ reports partial reads when the protected-branch budget is exceeded 1ms
     ✓ does not query protection when the workflow is absent 1ms
   ✓ detectProjectsToolset (5)
     ✓ 'present' when X-MCP-Toolsets includes projects 1ms
     ✓ 'missing' when header present but omits projects (old-install drift) 0ms
     ✓ 'unknown' when .mcp.json absent 0ms
     ✓ 'unknown' when github server has no toolset header (can't judge) 1ms
     ✓ 'unknown' (does not throw) on malformed JSON 1ms
   ✓ detectActionsWritePermissions (4)
     ✓ 'present' when write perms AND PR approval allowed 0ms
     ✓ 'missing' when permissions are read-only 0ms
     ✓ 'missing' when PR creation/approval is disabled even if write 0ms
     ✓ 'unknown' when gh CLI throws (unavailable / unauthenticated) 0ms
   ✓ buildGithubProjectAdvisory (13)
     ✓ returns null when workflows are not installed 1ms
     ✓ returns null when tracker is linear 1ms
     ✓ returns null when tracker is jira 1ms
     ✓ flags both prerequisites when config absent and toolset missing 1ms
     ✓ flags only the toolset when config is present but projects toolset missing 1ms
     ✓ flags only the config when toolset present but bkit.tracker.github.project absent 1ms
     ✓ returns null when both prerequisites are satisfied 1ms
     ✓ accepts a personal board URL with a trailing view 1ms
     ✓ stays quiet on explicit opt-out (bkit.tracker.github.project: false), even with toolset missing 1ms
     ✓ flags a project that is not a board URL (https://github.com/acme/web) 1ms
     ✓ flags a project that is not a board URL (https://github.com/orgs/acme/projects/0) 1ms
     ✓ flags a project that is not a board URL (github.com/orgs/acme/projects/7) 1ms
     ✓ shows the URL form for both owner kinds and the token each reaches 2ms
   ✓ detectMainBranchProtection (3)
     ✓ returns 'present' when gh api returns 200 0ms
     ✓ returns 'missing' when gh api stderr contains 'Branch not protected' 0ms
     ✓ returns 'unknown' when gh is unauthenticated / not a git repo 0ms
   ✓ buildCloudSetupAdvisory (14)
     ✓ bkit-cloud.yml present → cloud-router (informational, active) 1ms
     ✓ nudges (cloud-router-none) when workflows exist but the router is absent 1ms
     ✓ returns null when no workflows dir exists (no CI to route on — no nudge) 0ms
     ✓ stays quiet when bkit.cloud.agent is explicitly 'none' (deliberate opt-out) 1ms
     ✓ still nudges when bkit.cloud.agent is absent (undecided, not opted out) 1ms
     ✓ still nudges when bkit.cloud.agent is the empty value install seeds 1ms
     ✓ router presence wins over a stale bkit.cloud.agent=none field 1ms
     ✓ adopted copy serving the GitHub tracker only under %s gives cloud-router-tracker-stale 1ms
     ✓ adopted copy without openai/codex-action under cloud.agent codex gives cloud-router-codex-missing 1ms
     ✓ missing id-token wins over tracker-stale and tracker-stale over codex-missing 2ms
     ✓ cloud-claude-missing-id-token action names the template re-copy, not --tracker=github 1ms
     ✓ jira tracker without a router gets the tracker-neutral cloud-router-none nudge 1ms
     ✓ cloud-router advisory names the Claude GitHub App only for cloud.agent claude 2ms
     ✓ adopted router with no bkit.cloud.agent gives cloud-router-agent-unset naming bkit install --auto= 1ms
   ✓ buildTrackerSetupAdvisory — explicit-none opt-out symmetry (12)
     ✓ nudges (tracker-setup-none) when bkit.tracker.default is absent (undecided) 1ms
     ✓ nudges when bkit.tracker.default is the empty value install seeds 1ms
     ✓ stays quiet when bkit.tracker.default is explicitly 'none' (deliberate opt-out) 1ms
     ✓ reports an unknown bkit.tracker.default GitHub as a blocker naming the value and the valid names 1ms
     ✓ reports an unknown bkit.tracker.default asana as a blocker naming the value and the valid names 1ms
     ✓ informational when tracker is github, naming BKIT_GH_TOKEN 1ms
     ✓ informational when tracker is linear, naming BKIT_LINEAR_API_KEY 1ms
     ✓ informational when tracker is jira, naming BKIT_JIRA_API_KEY 1ms
     ✓ github: fires with only .cursor/ installed, stays quiet with no host installed 1ms
     ✓ linear: fires with only .cursor/ installed, stays quiet with no host installed 2ms
     ✓ jira: fires with only .cursor/ installed, stays quiet with no host installed 1ms
     ✓ jira: names the admin switch, the token and the package.json keys 1ms
   ✓ buildGithubProjectTokenScopeAdvisory (8)
     ✓ classic token with the project scope: quiet 2ms
     ✓ classic token without the project scope: names the fix 1ms
     ✓ fine-grained token that can see the board: quiet 1ms
     ✓ fine-grained token whose board query returns null: names the fix 1ms
     ✓ fine-grained token whose board query is refused: names the fix 1ms
     ✓ gh unavailable or unauthenticated: quiet (cannot judge) 1ms
     ✓ no board configured, another tracker, or cloud: no gh call at all 1ms
     ✓ never prints the token 1ms
   ❯ installed-host gating for Antigravity, Codex, and OpenCode (3)
     ✓ buildTrackerSetupAdvisory fires for antigravity-only install 3ms
     ✓ buildGithubProjectAdvisory fires for antigravity-only install 3ms
     × buildGithubProjectAdvisory returns null for configured non-claude hosts without root .mcp.json 5ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/after/github.test.ts > installed-host gating for Antigravity, Codex, and OpenCode > buildGithubProjectAdvisory returns null for configured non-claude hosts without root .mcp.json
AssertionError: .agents/plugins/bkit/agents: expected { …(4) } to be null

- Expected:
null

+ Received:
{
  "action": "Board status sync is optional (workflows never gate on it) but invisible when half-configured. All three prerequisites are required:

1. Add the board's URL to package.json, as the browser shows it on the board (`/orgs/<org>/…` for an organization board, `/users/<login>/…` for a personal one; a trailing `/views/<n>` is fine):

       \"bkit\": {
         \"tracker\": {
           \"github\": { \"project\": \"https://github.com/orgs/<org>/projects/<number>\" }
         }
       }

   Workflows set the board's Status field by option name: `In progress` when a phase starts, `In review` at hand-off. A board whose Status options are named differently sets `\"progress\"` and `\"review\"` beside `\"project\"` to its own names.

2. Ensure the root `.mcp.json` github server enables the `projects` toolset:

       \"X-MCP-Toolsets\": \"context,issues,pull_requests,repos,users,projects,actions\"

3. The `BKIT_GH_TOKEN` PAT needs Projects read & write (repo scope is not enough): a fine-grained PAT gets it as an organization permission, so it reaches organization boards only; a classic PAT with the `project` scope reaches organization and personal boards.

To opt out and silence this advisory, set `bkit.tracker.github.project` to `false` in package.json.",
  "detect": "GitHub tracker is active but Projects v2 board status sync is not fully configured. Board sync silently no-ops — workflows never reflect phase on the project board.",
  "id": "github-project-board-sync-unconfigured",
  "severity": "advisory",
}

 ❯ .bkit/core/engine/checks/after/github.test.ts:805:65
    803|       const topDir = hostAgentsDir.split(path.sep)[0]!;
    804|       fs.mkdirSync(path.join(tmpDir, hostAgentsDir), { recursive: true…
    805|       expect(buildGithubProjectAdvisory(tmpDir), hostAgentsDir).toBeNu…
       |                                                                 ^
    806|       fs.rmSync(path.join(tmpDir, topDir), { recursive: true, force: t…
    807|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 67 passed (68)
   Start at  02:47:15
   Duration  276ms (tests 48%, import 18%, transform 16%, setup 16%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-KTikKv/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/install/doctor.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/install/doctor.test.ts

Found 0 warnings and 0 errors.
Finished in 117ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/install/doctor.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/install/doctor.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories

 ❯ .bkit/core/engine/commands/install/doctor.test.ts (12 tests | 1 failed) 46ms
   ❯ runStatus — read-only host/provider status (9)
     ✓ reports every host absent for an empty dir 2ms
     ✓ reports residual OpenCode runtime files as absent 1ms
     ✓ reports installed hosts, the claude model from settings, and a multi-provider opencode line 2ms
     ✓ surfaces a parse-error for a malformed opencode.json 1ms
     ✓ reports the per-agent model pins rendered into .opencode/agents/ 2ms
     ✓ names the single pin, and opencode.json's own default model when set 1ms
     ✓ says no pin is rendered when .opencode/agents/ carries none 1ms
     ✓ runStatus summarizes antigravity google model pins 2ms
     × runStatus skips non-file md entries and non-directory agents path without crashing 4ms
   ✓ readOpencodeModelPins / formatOpencodeModelPins (2)
     ✓ groups pins by model, most-used first, ties by id 8ms
     ✓ returns [] when .opencode/agents/ is absent 0ms
   ✓ runDoctor — antigravity host diagnostics (1)
     ✓ runDoctor prints antigravity host diagnostics when antigravity is installed 21ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/install/doctor.test.ts > runStatus — read-only host/provider status > runStatus skips non-file md entries and non-directory agents path without crashing
Error: EISDIR: illegal operation on a directory, read
 ❯ readAgentModelPins .bkit/core/engine/commands/install/doctor.ts:40:24
     38|   for (const name of fs.readdirSync(agentsDir)) {
     39|     if (!name.endsWith(".md")) continue;
     40|     const content = fs.readFileSync(path.join(agentsDir, name), "utf-8…
       |                        ^
     41|     const fm = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
     42|     const model = fm ? parseFrontmatter(fm[1]).get("model")?.trim() : …
 ❯ Module.runStatus .bkit/core/engine/commands/install/doctor.ts:145:5
 ❯ .bkit/core/engine/commands/install/doctor.test.ts:185:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
   Start at  02:47:17
   Duration  269ms (import 36%, transform 31%, tests 24%, setup 9%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-S24kKv/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
