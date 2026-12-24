Enforced: true
Red: 6
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 6, attempt 1

Plan: `docs/plans/202612/1143-guard-refuse-instead-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 18 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "detectHostPermissionAsks › reports local ask rules per host" | red-not-loaded | `.bkit/core/engine/checks/after/host-permissions.test.ts` did not load: Cannot find module './host-permissions' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/engine/checks/after/host-permissions.test.ts |
| 18 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "detectUserHostSettings › reports user-level ask rules" | red-not-loaded | `.bkit/core/engine/checks/after/host-permissions.test.ts` did not load: Cannot find module './host-permissions' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/engine/checks/after/host-permissions.test.ts |
| 18 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "detectUserHostSettings › reports alignment-breaking user settings with the fix" | red-not-loaded | `.bkit/core/engine/checks/after/host-permissions.test.ts` did not load: Cannot find module './host-permissions' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/engine/checks/after/host-permissions.test.ts |
| 18 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "detectUserHostSettings › user-level findings are advisories, never blockers" | red-not-loaded | `.bkit/core/engine/checks/after/host-permissions.test.ts` did not load: Cannot find module './host-permissions' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/engine/checks/after/host-permissions.test.ts |
| 18 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "detectUserHostSettings › never writes a user-level file" | red-not-loaded | `.bkit/core/engine/checks/after/host-permissions.test.ts` did not load: Cannot find module './host-permissions' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/engine/checks/after/host-permissions.test.ts |
| 18 | `.bkit/core/engine/checks/after/index.test.ts` "runPostInstallCheck › runs the host-permission detector" | red | failure: expected undefined to be defined |

## Gaps

None.

## Lint output — `.bkit/core/engine/checks/after/host-permissions.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/after/host-permissions.test.ts

```

## Runner output — `.bkit/core/engine/checks/after/host-permissions.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/after/host-permissions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead

 ❯ .bkit/core/engine/checks/after/host-permissions.test.ts (0 test)

⎯⎯⎯⎯⎯⎯ Failed Suites 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/after/host-permissions.test.ts [ .bkit/core/engine/checks/after/host-permissions.test.ts ]
Error: Cannot find module './host-permissions' imported from /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead/.bkit/core/engine/checks/after/host-permissions.test.ts
 ❯ .bkit/core/engine/checks/after/host-permissions.test.ts:9:1
      7| import * as path from "node:path";
      8| import { afterEach, beforeEach, describe, expect, it } from "vitest";
      9| import { detectHostPermissionAsks, detectUserHostSettings } from "./ho…
       | ^
     10|
     11| const USER_ENV = [

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  no tests
   Start at  17:03:58
   Duration  90ms (setup 85%, transform 9%, worker 6%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-4UA9pM/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/checks/after/index.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/after/index.test.ts

```

## Runner output — `.bkit/core/engine/checks/after/index.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/after/index.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1143-guard-refuse-instead

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ❯ .bkit/core/engine/checks/after/index.test.ts (56 tests | 1 failed) 102ms
   ✓ formatChecklist (8)
     ✓ returns empty string when findings array is empty 2ms
     ✓ renders correct format for a single finding 0ms
     ✓ renders correct format for multiple findings with sequential numbering 0ms
     ✓ includes the banner header and instructions 0ms
     ✓ lists firing setup tips after the findings, and renders for tips alone 0ms
     ✓ appends one suppressed line per dismissal 0ms
     ✓ renders the suppressed block even when no findings remain 0ms
     ✓ stays silent when there is nothing to report 0ms
   ✓ renderAdvisoriesMarkdown (6)
     ✓ renders a 'no advisories' stub when findings is empty 0ms
     ✓ starts with a Vale whole-file skip marker — generated artifact must not fail consumer bkit:lint:prose 0ms
     ✓ renders findings as numbered sections with severity, detect, action 0ms
     ✓ counts severities correctly with mixed list 0ms
     ✓ renders the suppressed block and drops the clean-run stub 0ms
     ✓ renders no suppressed block when nothing was dismissed 0ms
   ✓ writeAdvisoriesArtifact (3)
     ✓ writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing 1ms
     ✓ overwrites an existing artifact on each call 1ms
     ✓ does not throw on write failure (best-effort, logs error) 1ms
   ✓ runPostInstallCheck deduplication (4)
     ✓ deduplicates findings within Phase 3 when same id appears multiple times 4ms
     ✓ B2: cross-phase dedup is position-stable — preflight order preserved, Phase 3 appended 1ms
     ✓ deduplicates duplicate ids within incoming preflightAdvisories (intra-preflight dedup) 1ms
     ✓ collects suppression notes from the detectors when the out-param is passed 4ms
   ✓ main-branch-protection-missing (2)
     ✓ names the capstone set in bkit.testing.ciCapstone as the required check 2ms
     ✓ names the default capstone when none is configured 1ms
   ✓ readChangelogVersionDelta (5)
     ✓ returns version-delta header string when CHANGELOG.md exists and version matches 1ms
     ✓ reads the package's CHANGELOG.md whatever the working directory 1ms
     ✓ resolves CHANGELOG.md from the built dist/ layout 46ms
     ✓ returns null when version is not found in CHANGELOG.md 1ms
     ✓ returns null when CHANGELOG.md does not exist 1ms
   ✓ edge cases (22)
     ✓ detectBkitVersionMajorDowngrade — NaN-guard edge cases (5)
       ✓ emits NO advisory when .bkit-version is an empty file (parseInt returns NaN) 1ms
       ✓ emits NO advisory when .bkit-version contains only whitespace 1ms
       ✓ emits NO advisory when .bkit-version has a non-semver string (e.g. 'unknown') 1ms
       ✓ does NOT produce a detect message containing the string 'NaN' 1ms
       ✓ still emits an advisory when .bkit-version is valid and major is higher 1ms
     ✓ detectBkitVersionPinStale — malformed on-disk version guard (2)
       ✓ emits NO advisory when .bkit/version is empty (NaN comparison guard) 1ms
       ✓ emits NO advisory when installed package.json has empty version field 1ms
     ✓ runPostInstallCheck — intra-phase Phase 3 deduplication (2)
       ✓ drops the second occurrence when two Phase-3 detectors would produce the same id 2ms
       ✓ first occurrence wins when ids collide in Phase 3 1ms
     ✓ formatChecklist — byte-for-byte snapshot (Plan §F5) (5)
       ✓ matches inline snapshot for a 2-finding fixture 3ms
       ✓ matches inline snapshot for a single blocker finding 1ms
       ✓ returns empty string (not a whitespace-only string) for empty findings array 0ms
       ✓ banner separator is exactly 58 '=' characters 0ms
       ✓ each finding section has Detect and Action starting at column 0 0ms
     ✓ Phase 1 blocker short-circuit — vi.spyOn hardened path (5)
       ✓ runPreflight returns a blocker and formatChecklist produces a non-empty exit banner 1ms
       ✓ formatChecklist for single blocker renders 1/1 count correctly 1ms
       ✓ detectShellGhMcpToken returns 'missing' when env var is deleted (spy observation) 0ms
       ✓ runPostInstallCheck emits gh-mcp-token-unset-shell when BKIT_GH_TOKEN is explicitly deleted 2ms
       ✓ runPostInstallCheck stays quiet about BKIT_GH_TOKEN inside the pre-push hook's inner run 2ms
     ✓ runPostInstallCheck — cross-phase dedup Phase-3-wins contract (3)
       ✓ Phase 3 entry replaces preflight entry when ids match, and only one entry appears 1ms
       ✓ preflight-only advisory survives when Phase 3 does not emit the same id 1ms
       ✓ preflight advisories with no Phase-3 counterpart maintain their relative order 1ms
   ✓ formatChecklist format contract (4)
     ✓ renders the --- i/N [severity] id --- divider format per issue body 0ms
     ✓ renders blockers with [blocker] marker in the divider 0ms
     ✓ returns empty string for empty findings array 0ms
     ✓ single finding renders 1/1 0ms
   ✓ project documentation advisories (1)
     ✓ reports and suppresses project documentation advisories without a blocker 3ms
   ❯ runPostInstallCheck (1)
     × runPostInstallCheck › runs the host-permission detector 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/after/index.test.ts > runPostInstallCheck > runPostInstallCheck › runs the host-permission detector
AssertionError: expected undefined to be defined
 ❯ .bkit/core/engine/checks/after/index.test.ts:1086:17
    1084|
    1085|     const hit = result.find((f) => f.detect.includes(".claude/settings…
    1086|     expect(hit).toBeDefined();
       |                 ^
    1087|     expect(hit?.severity).toBe("advisory");
    1088|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 55 passed (56)
   Start at  17:03:59
   Duration  267ms (tests 51%, import 23%, transform 16%, setup 9%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-htPCze/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
