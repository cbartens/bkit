Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 1: baseline guide sections, exact adoption prompt and approved `block-beta` hierarchy from `docs/plans/202611/logs/1079-feature-ship-opt/plan-input-1.md:28`
SOURCE — TASK 1: tightened `/bkit-build`-first routing and group-packing rules from `.bkit/core/.bkit/workflows.md:55`
SOURCE — TASK 1: `parsePlanBlocks` task-block reader from `.bkit/core/engine/commands/workflow/plan-blocks.ts:529`
SOURCE — TASK 1: `parentDesignLink`, `workstreamIds` and `auditPaths` reference readers from `.bkit/core/engine/commands/workflow/fids.ts:467`
SOURCE — TASK 1: `parseBlockedBy` GitHub blocker body reader from `.bkit/core/engine/commands/workflow/tracker.ts:1203`
SOURCE — TASK 1: `Mermaid for diagrams` rule from `.bkit/core/.bkit/authoring.md:238`
WROTE — TASK 1: `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker guide retains every required baseline section and role field`
WROTE — TASK 1: `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker adoption requires a complete approved proposal before writes`
WROTE — TASK 1: `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker guide preserves local reruns and separate refresh choices`
WROTE — TASK 1: `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker guide examples parse with installed plan and blocker readers`
WROTE — TASK 1: `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker hierarchy matches the approved diagram and text ownership`
WROTE — TASK 1: `.bkit/core/engine/audits/templates/templates-content.test.ts` `tracker diagram exception remains confined to the guide hierarchy`
SOURCE — TASK 2: shipped starter fields and labels from `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-idea.yml:4`, `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-change.yml:4` and `.bkit/templates/.github/ISSUE_TEMPLATE/bkit-bug.yml:4`
SOURCE — TASK 2: adopted repository copies and `ADOPTED` registry entries from `.github/ISSUE_TEMPLATE/bkit-idea.yml:4`, `.github/ISSUE_TEMPLATE/bkit-change.yml:4` and `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:978`
WROTE — TASK 2: `.bkit/core/engine/audits/templates/templates-content.test.ts` `filing starters expose exactly Feature Task and Bug types and labels`
WROTE — TASK 2: `.bkit/core/engine/audits/templates/templates-content.test.ts` `filing starters preserve all consumed headings and reference fields`
WROTE — TASK 2: `.bkit/core/engine/audits/templates/templates-content.test.ts` `a settled Feature can use change evidence and enter planning`
WROTE — TASK 2: `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `every template has an entry, and every entry is a template`
SOURCE — TASK 3: `detectTaskCapFormStale` and `bkit-tasks-form-stale` advisory shape from `.bkit/core/engine/checks/before/repo.ts:141`
SOURCE — TASK 3: `runPreflight` advisory collection from `.bkit/core/engine/checks/before/index.ts:145`
WROTE — TASK 3: `.bkit/core/engine/checks/before/repo.test.ts` `checks renamed Task form caps and reports its actual path`
WROTE — TASK 3: `.bkit/core/engine/checks/before/repo.test.ts` `checks both Task and legacy change form caps during transition`
WROTE — TASK 3: `.bkit/core/engine/checks/before/index.test.ts` `reports the renamed Task form cap advisory through normal preflight`
SOURCE — TASK 4: `syncTemplateCopies` and `formatTemplateChanges` report format from `.bkit/core/engine/install/template-copies.ts:57`
SOURCE — TASK 4: `bkitDocTokens` and `runCoreModule` install pass from `.bkit/core/engine/install/modules/core.ts:292`
SOURCE — TASK 4: `runUpgradeCommand` template sync before managed doc render from `.bkit/core/engine/commands/install/upgrade.ts:822`
WROTE — TASK 4: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `connected install and upgrade offer the exact tracker adoption sentence`
WROTE — TASK 4: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `disconnected install and upgrade expose the self-contained guide without tracker setup calls`
WROTE — TASK 4: `.bkit/core/engine/install/template-copies.test.ts` `guide template updates name the changed embedded source`
WROTE — TASK 4: `.bkit/core/engine/install/template-copies.test.ts` `renamed forms report added and removed starters without applying copies`
