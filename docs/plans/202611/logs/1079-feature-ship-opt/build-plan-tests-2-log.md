Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 5: retired `docs/components.md` starter and active map references from .bkit/templates/docs/components.md:1, .bkit/templates/docs/capabilities.md:18, .agents/docs.md:79
WROTE — TASK 5: `.bkit/core/engine/audits/templates/template-path-refs.test.ts` `active responsibility map references resolve to the canonical area map`
SOURCE — TASK 5: `ADOPTED["docs/components.md"]` and `templatePaths()` from .bkit/core/engine/audits/repo/dogfood-templates.test.ts:700
WROTE — TASK 5: `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `every template has an entry, and every entry is a template`
SOURCE — TASK 5: `Completion checks` line in capabilities starter from .bkit/templates/docs/capabilities.md:18
WROTE — TASK 5: `.bkit/core/engine/install/project-docs.test.ts` `capabilities starter has the Generated document opener, Fill these first, register row and completion checks`
SOURCE — TASK 6: `COMPONENTS_DOC_PATH` (`docs/components.md`), `project-docs-missing` and `project-docs-unpopulated` advisories from .bkit/core/engine/checks/after/tools.ts:445
WROTE — TASK 6: `.bkit/core/engine/checks/after/tools.test.ts` `reports the canonical area map when missing or unpopulated`
WROTE — TASK 6: `.bkit/core/engine/checks/after/tools.test.ts` `recognises a populated canonical area map`
SOURCE — TASK 6: `SETUP_TIPS` `project-docs` tip `fires` predicate from .bkit/core/engine/checks/tips/catalogue.ts:533
WROTE — TASK 6: `.bkit/core/engine/checks/tips/catalogue.test.ts` `project documentation tip follows canonical area map state`
SOURCE — TASK 7: `inspectRepoFile`, `readProjectIndex` and `syncProjectDocs` conventions from .bkit/core/engine/install/project-docs.ts:285
WROTE — TASK 7: `.bkit/core/engine/install/project-docs.test.ts` `migrates an old-only map preserving authored text and meaningful anchors`
WROTE — TASK 7: `.bkit/core/engine/install/project-docs.test.ts` `preserves a new-only map and creates the canonical starter when neither exists`
WROTE — TASK 7: `.bkit/core/engine/install/project-docs.test.ts` `deduplicates identical maps and reconciles compatible unique sections`
WROTE — TASK 7: `.bkit/core/engine/install/project-docs.test.ts` `keeps conflicting boundaries and anchor collisions for owner resolution`
WROTE — TASK 7: `.bkit/core/engine/install/project-docs.test.ts` `updates in-tree map links and registers one canonical index row`
WROTE — TASK 7: `.bkit/core/engine/install/project-docs.test.ts` `area migration dry run and completed rerun write nothing`
WROTE — TASK 7: `.bkit/core/engine/install/project-docs.test.ts` `rejects symlink escape unreadable and concurrently changed migration inputs`
WROTE — TASK 7: `.bkit/core/engine/install/project-docs.test.ts` `retains recoverable originals after a partial write failure`
SOURCE — TASK 8: CLI entry point `.bkit/core/engine/cli.ts`, `TRACKER_ADOPTION_PROMPT` and `formatTemplateChanges` from .bkit/core/engine/install/template-copies.ts:113
WROTE — TASK 8: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `install and upgrade converge old new both and fresh map shapes`
WROTE — TASK 8: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `area migration runs with no tracker and with adoption declined`
WROTE — TASK 8: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `customised local guides forms and project rules survive upgrade`
WROTE — TASK 8: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `resolved migration repeats with identical repository bytes`
SOURCE — TASK 8: `RENAMED_TEMPLATE_STARTERS` and `adoptedDocCopy` from .bkit/core/engine/install/template-copies.ts:133
WROTE — TASK 8: `.bkit/core/engine/install/template-copies.integration.test.ts` `renamed form sources leave adopted chooser copies owner-controlled`
SOURCE — TASK 9: `Workflows & Process` rules from .bkit/core/.agents/rules.md:74, Step 15 and `Recommended Next Step` from .bkit/core/prompts/bkit-audit-generate.md:190, `## Issue shapes` from .bkit/core/.bkit/trackers.md:423, and `## When to Run` / audit rules from .bkit/core/.bkit/workflows.md:55
WROTE — TASK 9: `.bkit/core/engine/audits/templates/templates-content.test.ts` `project-owned guide pointer is the only adoption signal`
WROTE — TASK 9: `.bkit/core/engine/audits/templates/templates-content.test.ts` `adopted audit findings have delivery parents and durable audit references`
WROTE — TASK 9: `.bkit/core/engine/audits/templates/templates-content.test.ts` `missing guide pointer retains existing audit filing behaviour`
WROTE — TASK 9: `.bkit/core/engine/audits/templates/templates-content.test.ts` `standing audit lookup includes adopted templates awaiting first run`
SOURCE — TASK 9: host prompt and workflow renderers `applyEffortRemap`, `applyT3`, `applyCodexAgent`, `applyAntigravityPrompt`, `applyOpencodeAgent` and `substituteWorkflow` from .bkit/core/engine/render/hosts.ts:203 and .bkit/core/engine/render/trackers.ts:28
WROTE — TASK 9: `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` `all host and tracker renders preserve guide adoption conditions`
