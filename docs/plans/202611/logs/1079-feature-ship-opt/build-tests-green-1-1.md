Enforced: true
Verdict: null
Gaps: 4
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
| 4 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "connected install and upgrade offer the exact tracker adoption sentence" | red | not passed |
| 4 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "disconnected install and upgrade expose the self-contained guide without tracker setup calls" | red | not passed |
| 4 | `.bkit/core/engine/install/template-copies.test.ts` "guide template updates name the changed embedded source" | red | passed |
| 4 | `.bkit/core/engine/install/template-copies.test.ts` "renamed forms report added and removed starters without applying copies" | red | passed |

## Gaps

- Task 4 `not-green` — "connected install and upgrade offer the exact tracker adoption sentence" failure: expected [ …(2) ] to deeply equal [] — Fixable: true — log: TASK 4: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `connected install and upgrade offer the exact tracker adoption sentence` — not-green — Fixable: true
- Task 4 `not-green` — "disconnected install and upgrade expose the self-contained guide without tracker setup calls" failure: expected [ …(2) ] to deeply equal [] — Fixable: true — log: TASK 4: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `disconnected install and upgrade expose the self-contained guide without tracker setup calls` — not-green — Fixable: true
- Task 2 `delete-still-referenced` — DELETE `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml` is still referenced as `bkit-idea`: `.bkit/core/.bkit/templates.md:673`, `.bkit/core/.bkit/trackers.md:166`, `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:1004`, `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:1008`, `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:319`, and 505 more — Fixable: null — log: TASK 2: delete-still-referenced — Fixable: null
- Task 2 `delete-still-referenced` — DELETE `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml` is still referenced as `bkit-change`: `.bkit/core/.bkit/templates.md:673`, `.bkit/core/.bkit/trackers.md:166`, `.bkit/core/.bkit/workflows.md:1846`, `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:1005`, `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:1012`, and 692 more — Fixable: null — log: TASK 2: delete-still-referenced — Fixable: null

## Runner output — `.bkit/core/engine/commands/install/upgrade.integration.test.ts`

```
 ❯ .bkit/core/engine/commands/install/upgrade.integration.test.ts:3321:25
    3319|       false,
    3320|     );
    3321|     expect(spy.calls()).toEqual([]);
       |                         ^
    3322|   });
    3323|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/install/upgrade.integration.test.ts > #1079 — tracker adoption offer across connected and disconnected install/upgrade > disconnected install and upgrade expose the self-contained guide without tracker setup calls
AssertionError: expected [ …(2) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "api repos/{owner}/{repo}/branches/main/protection",
+   "api repos/{owner}/{repo}/branches/main/protection",
+ ]

 ❯ .bkit/core/engine/commands/install/upgrade.integration.test.ts:3356:25
    3354|     expect(trackersAfterUpgrade).toContain("Set up the tracker");
    3355|     expect(trackersAfterUpgrade).toContain("How to organise work in th…
    3356|     expect(spy.calls()).toEqual([]);
       |                         ^
    3357|   });
    3358| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 87 passed (89)
   Start at  13:14:14
   Duration  68.65s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-EEIoql/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
