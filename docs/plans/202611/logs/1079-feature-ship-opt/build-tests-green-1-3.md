Enforced: true
Verdict: null
Gaps: 2
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1079-feature-ship-opt-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "tracker guide retains every required baseline section and role field" | red | passed |
| 1 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "tracker adoption requires a complete approved proposal before writes" | red | passed |
| 1 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "tracker guide preserves local reruns and separate refresh choices" | red | passed |
| 1 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "tracker guide examples parse with installed plan and blocker readers" | red | passed |
| 1 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "tracker hierarchy matches the approved diagram and text ownership" | red | passed |
| 1 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "tracker diagram exception remains confined to the guide hierarchy" | red | passed |
| 2 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "filing starters expose exactly Feature Task and Bug types and labels" | red | passed |
| 2 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "filing starters preserve all consumed headings and reference fields" | red | passed |
| 2 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "a settled Feature can use change evidence and enter planning" | red | passed |
| 2 | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "every template has an entry, and every entry is a template" | red | passed |
| 3 | `.bkit/core/engine/checks/before/repo.test.ts` "checks renamed Task form caps and reports its actual path" | red | passed |
| 3 | `.bkit/core/engine/checks/before/repo.test.ts` "checks both Task and legacy change form caps during transition" | red | passed |
| 3 | `.bkit/core/engine/checks/before/index.test.ts` "reports the renamed Task form cap advisory through normal preflight" | red | passed |
| 4 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "connected install and upgrade offer the exact tracker adoption sentence" | red | passed |
| 4 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "disconnected install and upgrade expose the self-contained guide without tracker setup calls" | red | passed |
| 4 | `.bkit/core/engine/install/template-copies.test.ts` "guide template updates name the changed embedded source" | red | passed |
| 4 | `.bkit/core/engine/install/template-copies.test.ts` "renamed forms report added and removed starters without applying copies" | red | passed |

## Gaps

- Task 2 `delete-still-referenced` — DELETE `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml` is still referenced as `bkit-idea`: `.bkit/core/.bkit/templates.md:673`, `.bkit/core/.bkit/trackers.md:166`, `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:1004`, `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:1008`, `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:319`, and 505 more — Fixable: null — log: TASK 2: delete-still-referenced — Fixable: null
- Task 2 `delete-still-referenced` — DELETE `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml` is still referenced as `bkit-change`: `.bkit/core/.bkit/templates.md:673`, `.bkit/core/.bkit/trackers.md:166`, `.bkit/core/.bkit/workflows.md:1846`, `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:1005`, `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:1012`, and 692 more — Fixable: null — log: TASK 2: delete-still-referenced — Fixable: null
