Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 17, 18, 19, 21
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 5

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Tests run: `pnpm test .bkit/core/engine/install/project-docs.test.ts` passed 55 of 55; `pnpm test .bkit/core/engine/audits/templates/templates-content.test.ts -t tracker` passed 17, 120 skipped by the filter. Every Task 17-21 `TEST FIRST` test is among them and passes.
- TASK 17: `reconcileBothMaps` carries the old intro prose (`carryOldProse`, `oldIntroProse`) when the canonical map has none; both sides non-empty and different still return a conflict, so the old file is never deleted while its intro is missing. Satisfied.
- TASK 18: `parseAreaMap` drops the `<a id="components"></a>` line from the prose comparison; the rerun test converges and the third run writes nothing. Satisfied.
- TASK 19: `readRepoTags` reads loose `.git/refs/tags` (nested) and `packed-refs`; `isRevisionPinnedRef` checks them before the hex and semver fallback. Satisfied. A probe with `.git` as a worktree gitfile rewrote no remote links at all, because `readOriginSlug` already returns null there; that is the existing behaviour, not a new gap.
- TASK 20: `isLegacyAreaMap`, `report.leftAlone`, the link-loop `break` and the single `left alone` note in `logAreaMapReport` are in place; `upgrade.ts:1042` and `core.ts:2049` each call `syncAreaMap` once per run, so one note prints. The `docs/migrations.md` row records the rule. Not satisfied: the index row of a left-alone file is still rewritten (gap below). Owner decision `build-decision-1-5.md` Q1 = B (owner, not assumed) is the rule judged against.
- TASK 21: the untrusted-data line sits in the guide's `Rules` block in both `.bkit/core/.bkit/trackers.md` and `.bkit/trackers.md`, and `.bkit/version` carries the new hash. Satisfied.
- Taken over (green report): `updates in-tree map links and registers one canonical index row` shows `additive: false` only because one fixture string was replaced to add the purpose line; no `expect` line was removed or changed, so no assertion was weakened. `migrates an old-only map preserving authored text and meaningful anchors` adds two fixture lines only. `retains recoverable originals after a partial write failure` is unchanged in its body; its fixture lives in the `runPartialFailureRecovery` helper, which gained the purpose line. All three are judged as Task 20's planned tests and pass.
- Already landed: `migrates a docs/components.md that carries the legacy title and purpose line` passed at red because the old code migrated every `docs/components.md`; it pins the accepted side of the rule.
- The execute step also added the purpose line to fixtures of `deduplicates identical maps ...` and `rejects symlink escape unreadable and concurrently changed migration inputs` (commit `1dc137bb9`), fixture only with no assertion changed; that is Task 20 fixing tests its rule broke. Fixture edits to the Task 22/23 takeover tests come from commit `2724b5340` (group 6 tests step) and are outside this scope.
- Observation, not a gap: the `docs/migrations.md` row still says "commit-SHA and version-tag URLs stay untouched"; after Task 19 any repository tag stays pinned. No Task 19 field asks for the row change.
- Probe script: `/private/tmp/claude-501/-Users-christian-Documents-GitHub-bkit/9852a8da-8434-4496-9be1-62576920f100/scratchpad/probe-left-alone-index.ts`.

## Identified Gaps Log

TASK 20: `.bkit/core/engine/install/project-docs.ts` `buildUpdatedAreaIndex` still rewrites the `.agents/docs.md` row of a left-alone `docs/components.md`: with a UI catalogue indexed as `| docs/components.md | ... | UI component catalogue. |` and no `docs/areas.md`, `syncAreaMap` returned `starter-created`, `leftAlone: ["docs/components.md"]`, and turned that row into `| docs/areas.md | ... | UI component catalogue. |` (the catalogue loses its row and the area map is registered on its account with the catalogue's scope); with `docs/areas.md` already indexed, the catalogue's row is deleted. DONE WHEN requires the file to stay "untouched and unregistered ... no `docs/areas.md` row added on its account"; skip the `docs/components.md` row rewrite when `report.leftAlone` is non-empty and add a test for an indexed non-legacy `docs/components.md` — Fixable: true
