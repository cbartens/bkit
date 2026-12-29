Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 1: context brief JSON workBytes and artifact paths from .bkit/core/engine/commands/workflow/context.ts:1815
SOURCE — TASK 1: summary artifacts array and read callback from .bkit/core/engine/commands/workflow/summary.ts:214
SOURCE — TASK 2: prune JSON removed/kept/failed/skipped and failure exits from .bkit/core/engine/commands/workflow/skills.ts:122
SOURCE — TASK 2: offline remove stub uses argument 3 and deletes skill folders from .bkit/core/engine/commands/workflow/skills.test.ts:29
SOURCE — TASK 3: renderer signatures and content transforms from .bkit/core/engine/render/hosts.ts:203
SOURCE — TASK 4: canonical ship keys from .bkit/core/engine/audits/workflows/ship-invariants.test.ts:359
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/context.test.ts` `parses Skills by Group from build-install-skills.md into code and tests briefs and emits skills`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/context.test.ts` `drops missing files, traversal paths, non-skill paths and bkit-* skills from Skills by Group`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/context.test.ts` `writes None. under Skills to read when a group maps to None or is unmapped, and omits the section without build-install-skills.md`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/summary.test.ts` `renders build Skills section with per-group given and deduplicated read SKILL.md paths`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/skills.test.ts` `recommends permanent when an earlier feature build-install-skills.md installed the skill`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/skills.test.ts` `recommends permanent when a build-plan log in this feature read the skill and don't promote otherwise`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/skills.test.ts` `preserves existing pruned rows in ship-prune-skills.md when recommend and prune --artifact re-run on resume`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/skills.test.ts` `handles missing .agents/skills.md and failed removals across recommend and prune --artifact without editing .agents/skills.md`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/skills.test.ts` `rewrites the --artifact report with pruned and failed statuses while keeping prune JSON output unchanged`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/summary.test.ts` `renders ship Pruned Skills section from ship-prune-skills.md`
WROTE — TASK 3: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read:`
WROTE — TASK 3: `.bkit/core/engine/render/hosts.test.ts` `renders build skill-mapping and SKILL — read instructions across all five hosts`
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md`
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md`
