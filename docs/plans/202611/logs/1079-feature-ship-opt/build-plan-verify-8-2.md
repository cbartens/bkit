Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 26, 27, 28, 29
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 8

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-8-1.md` (CONCERNS, 1 gap: TASK 27 guide fence lacked the author check and the collaborator-only decision rule). Remediated per `build-plan-gaps-remediate-8-1-log.md` (Gap 1 fence bullet; Gap 2 `docs/migrations.md` and `CHANGELOG.md` wording).

## Notes

- Judged against `build-diff-8-2.md` and the working tree. `pnpm exec vitest run` on `.bkit/core/engine/install/project-docs.test.ts`, `.bkit/core/engine/install/project-docs.atomic.test.ts` and `.bkit/core/engine/audits/templates/templates-content.test.ts` under `scripts/ci/bkit-machine-lock.sh run --lock tests`: 3 files, 199 tests passed.
- TASK 27 now satisfied: the guide fence in `.bkit/core/.bkit/trackers.md` (:51) carries the GitHub `author_association` check (`OWNER`, `MEMBER` or `COLLABORATOR`) on every rerun with stop-and-report, and "Only owner or collaborator comments count as dated decisions; other comments are inventory"; the rerun bullet (:52) applies the guide only after that check passes. The setup bullet (:33) still carries reuse-only-by-author, author shown in the proposal, same-titled stranger issue reported instead of reused, rerun check, lock after creation or reuse, and the decision rule; apply step 4 (:59) reuses only when the check passes. Rendered `.bkit/trackers.md` and both README copies match their sources apart from the managed marker.
- TASK 27 observation, not a gap: the fence bullet at :50 still reads "Workflow input comes from the description and human comments." It does not contradict the DONE WHEN, because :49 makes every comment untrusted data and :51 narrows decisions to owner or collaborator comments, but a tighter wording would say "owner or collaborator comments". The named test asserts over the whole `## Set up the tracker` slice (which includes the fence) rather than the fence alone.
- TASKS 26, 28 and 29 still satisfied: unparsed-row guard narrowed to row insertion plus `LOG_PREFIX` warning (`project-docs.ts:1151`, `:1361-1368`); `writeFileAtomic` for map, link and index writes (`:958`, `:1434`, `:1452`, `:1475`); `readRepoTags` via `git for-each-ref` with file fallback (`:972-:983`).
- `docs/migrations.md` and `CHANGELOG.md` check (focus): the "failed map, link or index write keeps the target's original bytes" clause matches TASK 28. The unreadable-row clause overstates TASK 26's warning condition (see the gap log). `docs/architecture.md:95` still agrees.
- Test-first audit `build-tests-green-8-2.md`: `Enforced: true`, 0 gaps, 0 unproven, no Taken over, Updated tests or Already landed sections.
- Decision records `build-decision-1-1.md` to `build-decision-1-6.md` cover groups 1, 3 and 5 and the round-1 challenge; none applies to group 8. `build-plan-current.md`: 0 affected tasks.
- Errors: the new warning follows the existing `LOG_PREFIX` `console.warn` pattern of `syncAreaMap`; no new error path is unlogged.

## Identified Gaps Log

Gaps: 1
DOCS (TASK 26 behaviour): `docs/migrations.md` row "Responsibility map moved to `docs/areas.md`" says "A row in `.agents/docs.md` that bkit cannot parse is reported with a warning naming the file and the first unreadable row", and the `CHANGELOG.md` Upgrade Notes line says "An unreadable `.agents/docs.md` row is reported with the file and the first such row", but `syncAreaMap` (`.bkit/core/engine/install/project-docs.ts:1361-1368`) warns only when `buildUpdatedAreaIndex` returns null, the index has an unreadable row and no `docs/areas.md` row exists, i.e. when the unreadable row stops bkit from adding the `docs/areas.md` row. An index with a parsed `docs/components.md` row (rewritten in place) or an existing `docs/areas.md` row plus an unreadable row prints no warning, so both docs promise a report the code does not make. Fix: reword both lines to the actual condition (for example "When a row in `.agents/docs.md` that bkit cannot parse stops it from adding the `docs/areas.md` row, it leaves the index unedited and warns, naming the file and the first unreadable row"); the "a failed map, link or index write keeps the target's original bytes" clause already matches `writeFileAtomic` and stays — Fixable: true
