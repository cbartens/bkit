Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1079-feature-ship-opt-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 10 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "standing area audit manage and guide records have readiness exemptions" | red | passed |
| 10 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "only Task and Bug roles receive executable size estimates" | red | passed |
| 10 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "feature phase selection preserves later phases and child-only evidence" | red | passed |
| 10 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "guide consultation preserves tracker utility mutation limits" | red | passed |
| 11 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "Linear walkthrough uses the required blocker direction and workflow states" | red | passed |
| 11 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "Jira walkthrough preserves hierarchy limits fields and workflow states" | red | passed |
| 11 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "provider walkthrough CLI rejects build while a prerequisite is open" | red | passed |
| 11 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "tracker fallback preserves supplied Markdown and machine markers" | red | passed |
| 12 | `.bkit/core/engine/commands/install/install.integration.test.ts` "built package installs the guide canonical map and three renamed form starters" | passed-accepted | passed |
| 12 | `.bkit/core/engine/commands/install/install.integration.test.ts` "built package upgrade preserves customised maps and form copies" | passed-accepted | passed |
| 12 | `.bkit/core/engine/commands/install/install.integration.test.ts` "built package reinstall preserves host tracker and guide choices" | passed-accepted | passed |
| 16 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "Jira walkthrough hierarchy fallback names hierarchy levels not a Task-cannot-parent-Task rule" | red | passed |
| 16 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "guide uses work type for Jira and links the Linear issue-property page" | red | passed |

## Gaps

None.

## Already landed

- Task 12 `.bkit/core/engine/commands/install/install.integration.test.ts` "built package installs the guide canonical map and three renamed form starters" — passed at the group's red, and the tests step accepted it: groups 1 and 2 already ship the guide, docs/areas.md migration and three forms; the built dist/cli.js reads the same source templates, so it passes today; no red is due
- Task 12 `.bkit/core/engine/commands/install/install.integration.test.ts` "built package upgrade preserves customised maps and form copies" — passed at the group's red, and the tests step accepted it: groups 1 and 2 already ship the guide, docs/areas.md migration and three forms; the built dist/cli.js reads the same source templates, so it passes today; no red is due
- Task 12 `.bkit/core/engine/commands/install/install.integration.test.ts` "built package reinstall preserves host tracker and guide choices" — passed at the group's red, and the tests step accepted it: groups 1 and 2 already ship the guide, docs/areas.md migration and three forms; the built dist/cli.js reads the same source templates, so it passes today; no red is due
