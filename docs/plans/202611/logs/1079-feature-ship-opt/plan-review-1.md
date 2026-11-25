Verdict: CONCERNS
Failures: 2
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

## CRITICAL

- **Move the existing-test maintenance into the group that renames its inputs (plan edit).** Tasks 2 and 4 remove the old form and area-map paths in Group 1, while Task 10 first updates `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` and Task 5 first updates `.bkit/core/engine/install/project-docs.test.ts`. The former still registers the two old forms at lines 275–277 and the old map at line 640, compares its complete registry with the actual template inventory, and reads each adopted template. The latter still requires `docs/components.md` in the capabilities starter's completion checks at line 703, which Task 4 changes. Group 1 therefore leaves existing unit assertions failing until later groups run. Assign those assertion and adoption-registry updates to Tasks 2 and 4, or regroup the producer and its affected tests within the supplied caps. Keep adopted forms owner-controlled while representing that state accurately. Require the affected existing unit tests to pass before Group 1 ends, as `.bkit/workflows.md` § Group gate requires.
- **Include the existing form-cap reader in the rename (plan edit).** Outcome 2 requires filename references and filing instructions to follow the renamed starters, and it explicitly lets teams migrate adopted forms later. No task updates `.bkit/core/engine/checks/before/repo.ts`, whose `CHANGE_FORM` at line 141 and `detectTaskCapFormStale` at lines 147–151 read only `.github/ISSUE_TEMPLATE/bkit-change.yml`. After approved adoption removes that path, the advisory stops inspecting the Task form. Add this owner and its tests to the form task, with behavior for the new Task path, an unmigrated old form, and both paths during transition. Update the matching plan-cap documentation in `.bkit/core/.bkit/workflows.md` § Test-first. Preserve the current advisory behavior for teams using their earlier copies. The existing test owners are `.bkit/core/engine/checks/before/repo.test.ts` and `.bkit/core/engine/checks/before/index.test.ts`.

## OPTIONAL

- Clarify the treatment of historical hyperlinks during the area-map rename. The Architecture section says historical records remain historical citations and relies on compatible anchors, while Task 4 deletes `docs/components.md`. A preserved fragment in `docs/areas.md` still needs the link's path updated. Name which relative and repository URL links the migration rewrites, preserve the surrounding historical text, and distinguish links pinned to an earlier Git revision from links to the current checkout.
- Give the released acceptance record its own explicit completion condition. Task 11 currently becomes complete when the procedure is written, while its title and the test matrix also assign the actual live run to it. Keep the documented publication boundary, then state exactly where the release owner records the pending run and what evidence changes it to complete. The issue already requires the feature to remain open until that evidence exists.
- The explicit task graph is acyclic and each named new artifact has an earlier producer. The remaining source coverage includes all five issue outcomes. The documentation index, architecture, technology, security and testing documents are populated. The supplied failure context says it retained four of eleven lines, so unprovided failure rows were outside this review's evidence.

## OUT OF SCOPE

None.

## SUGGESTED SCOPE EXPANSION

- Tracker search corroboration, from `related-deferrals.md` key `tracker-read-path-corroboration-outside-mcp-private-repo`, overlaps the guide's inventory and duplicate checks. Retain the separate investigation and use the existing empty-read corroboration rule in the walkthrough.
- Audit comment proof validation, from `related-deferrals.md` key `918-ad-hoc-agent-challenge-low-bkit-core-engine-commands-workflow-tracker-ts-2019`, overlaps the tracker adapter touched by Task 9. Keep this independent validation fix separate unless an owner explicitly adds it.
- Safe indexed-document references, from `related-deferrals.md` key `864-move-project-docs-challenge-low-bkit-instructions-md-3393`, overlap document discovery and the instruction store. Retain the separate general-equivalence fix while this plan uses its explicit canonical map path.
- Nested template path rewriting, from `related-deferrals.md` key `748-brand-every-consumer-challenge-low-bkit-core-engine-install-modules-core-ts-884`, overlaps the install module. Retain the separate script migration fix and keep area-map link rewriting bounded to paths this migration owns.
- Tracker comment timing, from `related-failures.md` key `tracker-new-comment-budget-shell-observation-flake`, overlaps the adapter tests in Task 9. Preserve the tests and report any reproduced timing failure separately.
- The supplied related issues, [#80 — Feature: Templates for recurring audits](https://github.com/cbartens/bkit/issues/80) and [#234 — Feature: Collect workflow telemetry in a shared ledger](https://github.com/cbartens/bkit/issues/234), are closed historical context. Their earlier scope proposals provide no new prerequisite for this plan.
