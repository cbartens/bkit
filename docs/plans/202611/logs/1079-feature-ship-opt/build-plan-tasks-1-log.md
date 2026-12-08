Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 1: Write the complete guide and its narrowly permitted hierarchy — added Set up the tracker, exact adoption prompt, complete copyable guide and narrow block-beta diagram exception (.bkit/core/.bkit/trackers.md, .bkit/core/.bkit/authoring.md)
DONE — TASK 2: Rename the shipped forms and preserve role-independent evidence — shipped Feature, Task and Bug starters, updated templates.md/trackers.md and preserved adopted-copy mapping (.bkit/templates/.github/ISSUE_TEMPLATE/bkit-feature.yml, .bkit/templates/.github/ISSUE_TEMPLATE/bkit-task.yml)
DONE — TASK 3: Keep Task-form cap advisories through consumer migration — inspected both bkit-task.yml and legacy bkit-change.yml in detectTaskCapFormStale and updated workflows.md § Test-first (.bkit/core/engine/checks/before/repo.ts, .bkit/core/.bkit/workflows.md)
DONE — TASK 4: Offer adoption and report guide/template updates through install and upgrade — offered adoption sentence for connected trackers, reported embedded guide and renamed form updates without overwriting local copies, and updated README.md/install.md (.bkit/core/engine/install/template-copies.ts, .bkit/core/engine/install/modules/core.ts, .bkit/core/engine/commands/install/upgrade.ts)
BLOCKED — TASK 4: test `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `connected install and upgrade offer the exact tracker adoption sentence` — asserts zero gh calls, but the existing read-only `gh api repos/{owner}/{repo}/branches/main/protection` probe (checks/after/github.ts detectMainBranchProtection, run by every install and upgrade advisory pass, tracker-independent) hits the spy twice; the same applies to the `disconnected install and upgrade expose the self-contained guide without tracker setup calls` test. No adoption writes or setup calls occur. Needs an owner decision: relax the spy to ignore the branch-protection read, or gate that probe.
