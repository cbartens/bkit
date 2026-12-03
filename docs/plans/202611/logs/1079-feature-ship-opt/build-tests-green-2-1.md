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
| 5 | `.bkit/core/engine/audits/templates/template-path-refs.test.ts` "active responsibility map references resolve to the canonical area map" | red | passed |
| 5 | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "every template has an entry, and every entry is a template" | red | passed |
| 5 | `.bkit/core/engine/install/project-docs.test.ts` "capabilities starter has the Generated document opener, Fill these first, register row and completion checks" | red | passed |
| 6 | `.bkit/core/engine/checks/after/tools.test.ts` "reports the canonical area map when missing or unpopulated" | red | passed |
| 6 | `.bkit/core/engine/checks/after/tools.test.ts` "recognises a populated canonical area map" | red | passed |
| 6 | `.bkit/core/engine/checks/tips/catalogue.test.ts` "project documentation tip follows canonical area map state" | red | passed |
| 7 | `.bkit/core/engine/install/project-docs.test.ts` "migrates an old-only map preserving authored text and meaningful anchors" | red | passed |
| 7 | `.bkit/core/engine/install/project-docs.test.ts` "preserves a new-only map and creates the canonical starter when neither exists" | red | passed |
| 7 | `.bkit/core/engine/install/project-docs.test.ts` "deduplicates identical maps and reconciles compatible unique sections" | red | passed |
| 7 | `.bkit/core/engine/install/project-docs.test.ts` "keeps conflicting boundaries and anchor collisions for owner resolution" | red | passed |
| 7 | `.bkit/core/engine/install/project-docs.test.ts` "updates in-tree map links and registers one canonical index row" | red | passed |
| 7 | `.bkit/core/engine/install/project-docs.test.ts` "area migration dry run and completed rerun write nothing" | red | passed |
| 7 | `.bkit/core/engine/install/project-docs.test.ts` "rejects symlink escape unreadable and concurrently changed migration inputs" | red | passed |
| 7 | `.bkit/core/engine/install/project-docs.test.ts` "retains recoverable originals after a partial write failure" | red | passed |
| 8 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "install and upgrade converge old new both and fresh map shapes" | red | passed |
| 8 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "area migration runs with no tracker and with adoption declined" | red | passed |
| 8 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "customised local guides forms and project rules survive upgrade" | red | passed |
| 8 | `.bkit/core/engine/commands/install/upgrade.integration.test.ts` "resolved migration repeats with identical repository bytes" | red | passed |
| 8 | `.bkit/core/engine/install/template-copies.integration.test.ts` "renamed form sources leave adopted chooser copies owner-controlled" | red | passed |
| 9 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "project-owned guide pointer is the only adoption signal" | red | passed |
| 9 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "adopted audit findings have delivery parents and durable audit references" | red | passed |
| 9 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "missing guide pointer retains existing audit filing behaviour" | red | passed |
| 9 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "standing audit lookup includes adopted templates awaiting first run" | red | passed |
| 9 | `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` "all host and tracker renders preserve guide adoption conditions" | red | passed |

## Gaps

- Task 5 `delete-still-referenced` — DELETE `.bkit/templates/docs/components.md` is still referenced as `components`: `.agents/docs.md:81`, `.agents/plugins/bkit/agents/bkit-build-plan-verify.md:73`, `.agents/plugins/bkit/agents/bkit-build-plan-verify.md:78`, `.agents/plugins/bkit/agents/bkit-design-organise.md:73`, `.agents/skills/brainstorming/SKILL.md:3`, and 271 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `docs/components.md` is still referenced as `components`: `.agents/docs.md:81`, `.agents/plugins/bkit/agents/bkit-build-plan-verify.md:73`, `.agents/plugins/bkit/agents/bkit-build-plan-verify.md:78`, `.agents/plugins/bkit/agents/bkit-design-organise.md:73`, `.agents/skills/brainstorming/SKILL.md:3`, and 271 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null

## Taken over

- Task 5 `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` "every template has an entry, and every entry is a template" — taken over from Task 2; recorded `red` after the rewrite

  ```diff
     it("every template has an entry, and every entry is a template", () => {
       const paths = templatePaths();
       expect(paths).toContain(".github/ISSUE_TEMPLATE/bkit-feature.yml");
       expect(paths).toContain(".github/ISSUE_TEMPLATE/bkit-task.yml");
       expect(paths).not.toContain(".github/ISSUE_TEMPLATE/bkit-idea.yml");
       expect(paths).not.toContain(".github/ISSUE_TEMPLATE/bkit-change.yml");
       expect(ADOPTED[".github/ISSUE_TEMPLATE/bkit-feature.yml"]).toMatchObject({
         status: "adopted",
         copyAs: ".github/ISSUE_TEMPLATE/bkit-idea.yml",
       });
       expect(ADOPTED[".github/ISSUE_TEMPLATE/bkit-task.yml"]).toMatchObject({
         status: "adopted",
         copyAs: ".github/ISSUE_TEMPLATE/bkit-change.yml",
       });
  +    expect(paths).toContain("docs/areas.md");
  +    expect(paths).not.toContain("docs/components.md");
  +    expect(ADOPTED["docs/areas.md"]).toMatchObject({ status: "adopted" });
       expect(Object.keys(ADOPTED).sort()).toEqual(paths);
     });
  ```

