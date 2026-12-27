Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1127-build-agents-read-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/context.test.ts` "parses Skills by Group from build-install-skills.md into code and tests briefs and emits skills" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/context.test.ts` "drops missing files, traversal paths, non-skill paths and bkit-* skills from Skills by Group" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/context.test.ts` "writes None. under Skills to read when a group maps to None or is unmapped, and omits the section without build-install-skills.md" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/summary.test.ts` "renders build Skills section with per-group given and deduplicated read SKILL.md paths" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/skills.test.ts` "recommends permanent when an earlier feature build-install-skills.md installed the skill" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/skills.test.ts` "recommends permanent when a build-plan log in this feature read the skill and don't promote otherwise" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/skills.test.ts` "preserves existing pruned rows in ship-prune-skills.md when recommend and prune --artifact re-run on resume" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/skills.test.ts` "handles missing .agents/skills.md and failed removals across recommend and prune --artifact without editing .agents/skills.md" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/skills.test.ts` "rewrites the --artifact report with pruned and failed statuses while keeping prune JSON output unchanged" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "renders ship Pruned Skills section from ship-prune-skills.md" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read:" | red | passed |
| 3 | `.bkit/core/engine/render/hosts.test.ts` "renders build skill-mapping and SKILL — read instructions across all five hosts" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md" | red | not passed |
| 4 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md" | red | passed |

## Gaps

- Task 4 `not-green` — "Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md" failure: expected [ 'ship-bookkeeping-push', …(8) ] to deeply equal [ 'ship-bookkeeping-push', …(11) ] — Fixable: true — log: TASK 4: `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`

```

 FAIL  .bkit/core/engine/audits/workflows/ship-invariants.test.ts > Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md
AssertionError: expected [ 'ship-bookkeeping-push', …(8) ] to deeply equal [ 'ship-bookkeeping-push', …(11) ]

- Expected
+ Received

  [
    "ship-bookkeeping-push",
-   "ship-close-workflow",
    "ship-conflict-resolve",
    "ship-deferred-sweep",
    "ship-merge-pr",
    "ship-prune-skills",
    "ship-regression-guard",
-   "ship-start-workflow",
    "ship-summary",
    "ship-switch-to-dev",
    "ship-update-docs",
-   "ship-worktree-setup",
  ]

 ❯ .bkit/core/engine/audits/workflows/ship-invariants.test.ts:50:37
     48|   );
     49|   const keys = [...source.matchAll(/steps finish[^\n]*--step=(ship-[a-…
     50|   expect([...new Set(keys)].sort()).toEqual([...CANONICAL_SHIP_STEP_KE…
       |                                     ^
     51| });
     52|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 79 passed (80)
   Start at  17:05:38
   Duration  192ms (tests 54%, setup 25%, transform 10%, import 8%, worker 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-rTXdET/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
