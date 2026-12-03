Verdict: PASS
Failures: 0
Fixable: false
Tasks: 17, 18, 19, 20, 21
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

- `docs/plans/202611/logs/1079-feature-ship-opt/build-plan-verify-5-1.md`: CONCERNS, one gap (Task 20: `buildUpdatedAreaIndex` rewrote or deleted the `.agents/docs.md` row of a left-alone `docs/components.md`).
- `docs/plans/202611/logs/1079-feature-ship-opt/build-plan-gaps-remediate-5-1-log.md`: fixed by passing `oldMapLeftAlone` into `buildUpdatedAreaIndex` (commit `1d4c9c9f7`, source and `dist/install/project-docs.js` together), two tests added, `docs/migrations.md` row reworded.

## Notes

- Tests run: `pnpm test .bkit/core/engine/install/project-docs.test.ts` passed 57 of 57; `pnpm test .bkit/core/engine/audits/templates/templates-content.test.ts -t "tracker guide treats tracker content as untrusted data"` passed 1, 136 skipped by the filter. Every Task 17-21 `TEST FIRST` test passes.
- Round 1 gap closed: `buildUpdatedAreaIndex(index, report.leftAlone.length > 0)` treats the old row as absent when the file was left alone. Probe `/private/tmp/claude-501/-Users-christian-Documents-GitHub-bkit/9852a8da-8434-4496-9be1-62576920f100/scratchpad/probe-left-alone-index-2.ts`: with `docs/areas.md` already indexed, `.agents/docs.md` stayed byte-for-byte and nothing was written; with no `docs/areas.md`, the catalogue's row `UI component catalogue.` stayed as it was. The new tests `keeps its index row and the file when docs/areas.md does not exist` and `keeps its index row untouched when docs/areas.md is already indexed` pin both cases.
- Starter question (raised by the remediator): when the left-alone catalogue is the only map and `docs/areas.md` is absent, `syncAreaMap` still writes the `.bkit/templates/docs/areas.md` starter and adds the canonical `docs/areas.md` row (outcome `starter-created`). Judged not a breach of Task 20's "no `docs/areas.md` row added on its account". The probe ran the same repo with no `docs/components.md` at all and got the identical starter file and the identical row, with the canonical scope text; the left-alone run differs only by the `left alone` note. So the row comes from "this repo has no area map", which applies to every consumer (Success Criterion 3), not from the catalogue: no catalogue content reaches `docs/areas.md`, the catalogue's row and scope are untouched, and a rerun writes nothing. The `docs/migrations.md` row's "neither present writes the starter" covers this case, but it does not say in words that a left-alone file counts as "neither present"; that is wording, not behaviour, and no task field asks for it.
- TASK 17, 18, 19, 21: unchanged since attempt 1, still satisfied, tests pass.
- TASK 20: `isLegacyAreaMap` (first heading `# Components` plus `A purpose-based view of what the repository does`), `report.leftAlone`, the link-loop `break`, the index skip and the single `left alone` note from `logAreaMapReport` are in place; `upgrade.ts:1042` and `core.ts:2049` each call `syncAreaMap` once. The `docs/migrations.md` row records the rule. Satisfied. The rule judged against is the owner's answer in `build-decision-1-5.md` Q1 = B (`by: owner`, `assumed: false`). The `Fixable: false` field on the Task 20 header is the challenge round's meta line, not a gap.
- Decision records `build-decision-1-1.md` to `build-decision-1-4.md` accept no group 5 gap.
- Test-first audit `build-tests-green-5-2.md`: `Enforced: true`, `Gaps: 0`, no `Updated tests` or `Unproven` entries.
- Taken over: `migrates an old-only map preserving authored text and meaningful anchors`, `updates in-tree map links and registers one canonical index row` and `retains recoverable originals after a partial write failure` each gained only the purpose line in a fixture, with no `expect` line removed or changed; judged as Task 20's planned tests and passing.
- Already landed: `migrates a docs/components.md that carries the legacy title and purpose line` passed at red because the old code migrated every `docs/components.md`; it pins the accepted side of the rule.
- Out of scope: Tasks 22 and 23 (group 6 takeover tests) were not judged.
- Serena returned no diagnostics for `.bkit/core/engine/install/project-docs.ts`; an empty result is not proof of a clean type check, and no `tsc` run was made in this attempt (the execute log reports `tsc --noEmit` passing).

## Identified Gaps Log

None

