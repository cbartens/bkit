Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 5: Rename area-map sources and maintain their existing assertions — created canonical area map and starter, retired components.md, updated active and current-checkout map references (.bkit/templates/docs/areas.md, docs/areas.md)
DONE — TASK 6: Point map advisories and documentation tips at the canonical file — updated detectProjectDocs and project-docs tip fixtures to inspect docs/areas.md (.bkit/core/engine/checks/after/tools.ts, .bkit/core/engine/checks/tips/catalogue.test.ts)
DONE — TASK 7: Migrate local area maps safely and preserve links — implemented universal syncAreaMap across install and upgrade with link/anchor preservation, index registration, dry-run/rerun idempotency, conflict/symlink safety, and updated migrations/architecture/setup docs (.bkit/core/engine/install/project-docs.ts, .bkit/core/engine/install/modules/core.ts, .bkit/core/engine/commands/install/upgrade.ts, .bkit/core/engine/install/template-copies.ts)
DONE — TASK 8: Exercise real install and upgrade preservation scenarios — verified install/upgrade area-map shapes, no-tracker and declined-adoption execution, preservation of customised guides/forms/project rules, repeatable bytes, and consumer-owned starter exclusion in marker checks (.bkit/core/engine/commands/install/upgrade.integration.test.ts, .bkit/core/engine/install/template-copies.integration.test.ts)
DONE — TASK 9: Follow the local guide during audits and keep host rendering aligned — updated tracker-next-labels, bkit-audit-generate, trackers.md, workflows.md, prompts.md, instructions.md, and host/tracker mirrors while keeping word ceilings exact (.bkit/core/.agents/rules.md, .bkit/core/prompts/bkit-audit-generate.md, .bkit/core/.bkit/trackers.md, .bkit/core/.bkit/workflows.md, .bkit/core/.bkit/prompts.md, .bkit/instructions.md)
