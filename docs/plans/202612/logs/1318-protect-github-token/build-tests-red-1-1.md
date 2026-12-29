Enforced: true
Red: 1
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1318-protect-github-token-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/checks/after/github.test.ts` "buildTrackerSetupAdvisory > tracker-setup-github action gives the Antigravity token-safety steps inline" | red | failure: expected -1 to be greater than -1 |

## Gaps

None.

## Lint output — `.bkit/core/engine/checks/after/github.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/after/github.test.ts

```

## Runner output — `.bkit/core/engine/checks/after/github.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/after/github.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/checks/after/github.test.ts (79 tests | 1 failed) 113ms
   ✓ Trivy required-check migration (6)
     ✓ detects the legacy classic requirement and preserves protection in its instructions 7ms
     ✓ detects a legacy context in an active ruleset 1ms
     ✓ stays quiet when every checked requirement already uses the branded name 1ms
     ✓ reports an unavailable protection read instead of treating it as clean 1ms
     ✓ reports partial reads when the protected-branch budget is exceeded 1ms
     ✓ does not query protection when the workflow is absent 1ms
   ✓ detectProjectsToolset (9)
     ✓ 'present' when X-MCP-Toolsets includes projects 2ms
     ✓ 'missing' when header present but omits projects (old-install drift) 1ms
     ✓ 'unknown' when .mcp.json absent 1ms
     ✓ 'unknown' when github server has no toolset header (can't judge) 1ms
     ✓ 'unknown' (does not throw) on malformed JSON 1ms
     ✓ is missing when only .cursor/mcp.json omits projects 1ms
     ✓ is present when only .opencode/opencode.json lists projects 1ms
     ✓ is missing when .mcp.json lists projects and .cursor/mcp.json does not 1ms
     ✓ is missing when Codex http_headers omit projects 2ms
   ✓ detectActionsWritePermissions (4)
     ✓ 'present' when write perms AND PR approval allowed 1ms
     ✓ 'missing' when permissions are read-only 0ms
     ✓ 'missing' when PR creation/approval is disabled even if write 0ms
     ✓ 'unknown' when gh CLI throws (unavailable / unauthenticated) 1ms
   ✓ buildGithubProjectAdvisory (18)
     ✓ returns null when workflows are not installed 1ms
     ✓ returns null when tracker is linear 2ms
     ✓ returns null when tracker is jira 1ms
     ✓ flags both prerequisites when config absent and toolset missing 2ms
     ✓ flags only the toolset when config is present but projects toolset missing 5ms
     ✓ flags only the config when toolset present but bkit.tracker.github.project absent 2ms
     ✓ returns null when both prerequisites are satisfied 2ms
     ✓ accepts a personal board URL with a trailing view 1ms
     ✓ stays quiet on explicit opt-out (bkit.tracker.github.project: false), even with toolset missing 1ms
     ✓ flags a project that is not a board URL (https://github.com/acme/web) 1ms
     ✓ flags a project that is not a board URL (https://github.com/orgs/acme/projects/0) 1ms
     ✓ flags a project that is not a board URL (github.com/orgs/acme/projects/7) 1ms
     ✓ names .cursor/mcp.json on a cursor-only install whose header lacks projects 1ms
     ✓ Claude + Cursor install whose .cursor/mcp.json lists projects (2)
       ✓ still flags a .mcp.json github server without the X-MCP-Toolsets header 3ms
       ✓ still flags a missing .mcp.json 1ms
     ✓ strips control characters and backticks from a plugin folder name it names 1ms
     ✓ action names every host's MCP config 1ms
     ✓ shows the URL form for both owner kinds and the token each reaches 1ms
   ✓ detectMainBranchProtection (3)
     ✓ returns 'present' when gh api returns 200 0ms
     ✓ returns 'missing' when gh api stderr contains 'Branch not protected' 1ms
     ✓ returns 'unknown' when gh is unauthenticated / not a git repo 0ms
   ✓ buildCloudSetupAdvisory (14)
     ✓ bkit-cloud.yml present → cloud-router (informational, active) 1ms
     ✓ nudges (cloud-router-none) when workflows exist but the router is absent 1ms
     ✓ returns null when no workflows dir exists (no CI to route on — no nudge) 0ms
     ✓ stays quiet when bkit.cloud.agent is explicitly 'none' (deliberate opt-out) 1ms
     ✓ still nudges when bkit.cloud.agent is absent (undecided, not opted out) 1ms
     ✓ still nudges when bkit.cloud.agent is the empty value install seeds 1ms
     ✓ router presence wins over a stale bkit.cloud.agent=none field 1ms
     ✓ adopted copy serving the GitHub tracker only under %s gives cloud-router-tracker-stale 2ms
     ✓ adopted copy without openai/codex-action under cloud.agent codex gives cloud-router-codex-missing 1ms
     ✓ missing id-token wins over tracker-stale and tracker-stale over codex-missing 3ms
     ✓ cloud-claude-missing-id-token action names the template re-copy, not --tracker=github 1ms
     ✓ jira tracker without a router gets the tracker-neutral cloud-router-none nudge 1ms
     ✓ cloud-router advisory names the Claude GitHub App only for cloud.agent claude 1ms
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
     ✓ linear: fires with only .cursor/ installed, stays quiet with no host installed 1ms
     ✓ jira: fires with only .cursor/ installed, stays quiet with no host installed 1ms
     ✓ jira: names the admin switch, the token and the package.json keys 1ms
   ✓ buildGithubProjectTokenScopeAdvisory (8)
     ✓ classic token with the project scope: quiet 1ms
     ✓ classic token without the project scope: names the fix 1ms
     ✓ fine-grained token that can see the board: quiet 1ms
     ✓ fine-grained token whose board query returns null: names the fix 1ms
     ✓ fine-grained token whose board query is refused: names the fix 1ms
     ✓ gh unavailable or unauthenticated: quiet (cannot judge) 1ms
     ✓ no board configured, another tracker, or cloud: no gh call at all 2ms
     ✓ never prints the token 1ms
   ❯ buildTrackerSetupAdvisory (2)
     ✓ tracker-setup-github action names every host's MCP config 1ms
     × tracker-setup-github action gives the Antigravity token-safety steps inline 5ms
   ✓ installed-host gating for Antigravity, Codex, and OpenCode (3)
     ✓ buildTrackerSetupAdvisory fires for antigravity-only install 4ms
     ✓ buildGithubProjectAdvisory fires for antigravity-only install 4ms
     ✓ buildGithubProjectAdvisory returns null for configured non-claude hosts without root .mcp.json 5ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/after/github.test.ts > buildTrackerSetupAdvisory > tracker-setup-github action gives the Antigravity token-safety steps inline
AssertionError: expected -1 to be greater than -1
 ❯ .bkit/core/engine/checks/after/github.test.ts:880:22
    878|     const restrict = action.indexOf("chmod 600 ~/.gemini/config/mcp_co…
    879|
    880|     expect(register).toBeGreaterThan(-1);
       |                      ^
    881|     expect(signIn).toBeGreaterThan(-1);
    882|     expect(signIn).toBeLessThan(register);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 78 passed (79)
   Start at  13:35:28
   Duration  380ms (tests 45%, transform 23%, import 22%, setup 8%, worker 2%)

JUNIT report written to /tmp/bkit-test-report-IOBsb3/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
