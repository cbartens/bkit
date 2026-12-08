Verdict: PASS
Failures: 0
Fixable: false
Tasks: 26, 27, 28, 29, 30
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

- `build-plan-verify-8-1.md` (CONCERNS, 1 gap: TASK 27 guide fence lacked the author check and the collaborator-only decision rule), remediated per `build-plan-gaps-remediate-8-1-log.md`.
- `build-plan-verify-8-2.md` (CONCERNS, 1 gap: the `docs/migrations.md` row and `CHANGELOG.md` line overstated the TASK 26 warning condition). `build-decision-1-7.md` Q2 answered "Fix now" (headless, `assumed: false`), which the plan carries as TASK 30.

## Notes

- Judged against `build-diff-8-3.md` and the working tree. `git diff --stat c9c5af43f` outside `docs/plans` lists only `.bkit/core/engine/install/project-docs.test.ts` (+36, the TASK 30 test), `.bkit/friction.jsonl` (+1), `CHANGELOG.md` and `docs/migrations.md`. No source file, `dist/`, `.bkit/core/.bkit/trackers.md`, rendered `.bkit/trackers.md` or README copy changed this round, so the code and docs that TASKS 26-29 were judged on in round 2 are unchanged.
- `pnpm exec vitest run` on `.bkit/core/engine/install/project-docs.test.ts`, `.bkit/core/engine/install/project-docs.atomic.test.ts` and `.bkit/core/engine/audits/templates/templates-content.test.ts` under `scripts/ci/bkit-machine-lock.sh run --lock tests`: 3 files, 200 tests passed.
- TASK 30 satisfied. Checked against `syncAreaMap` (`.bkit/core/engine/install/project-docs.ts:1358-1368`) and `buildUpdatedAreaIndex` (`:1144-1151`): the warning fires only when `index.status === "ok"`, `indexWrite === null` ("leaves the index unedited"), `index.unparsed` is non-empty ("the index has an unreadable row") and no parsed row has path `docs/areas.md` ("no `docs/areas.md` row exists yet"). The message names `PROJECT_INDEX_PATH` (`.agents/docs.md`, `:105`) and `index.unparsed[0]` ("the first unreadable row"). The `docs/migrations.md` row and the `CHANGELOG.md` Upgrade Notes line both state exactly these three conditions after "only when". The original-bytes clause stays in both ("keeps the target's original bytes" and "keeps the original bytes"). This round changed no source file, which meets "Documentation only".
- TASK 30 observations, not gaps: the code prints the first unreadable row cut to 80 characters (`.slice(0, 80)`), which the docs call "the first unreadable row". The `CHANGELOG.md` line says "upgrade", although `syncAreaMap` also runs during install, which fits an Upgrade Notes line. No other doc (`docs/architecture.md`, `.bkit/core/.bkit/*`, `README.md`, `DETAILS.md`) describes the unreadable-row warning.
- TASKS 26-29 still satisfied, on unchanged code and docs: unparsed-row guard limited to row insertion plus the `LOG_PREFIX` warning (`project-docs.ts:1151`, `:1361-1368`); `writeFileAtomic` for the map, link and index writes; `readRepoTags` via `git for-each-ref` with a file fallback; the guide fence and setup bullet in `.bkit/core/.bkit/trackers.md` carry the `author_association` check, the lock and the collaborator-only decision rule.
- Test-first audit `build-tests-green-8-3.md`: `Enforced: true`, 0 gaps, 0 unproven, no Taken over, Updated tests or Already landed sections. All six group 8 tests went red then green.
- Decision records: `build-decision-1-7.md` (Q2 "Fix now") accepts no gap; `build-decision-1-1.md` to `build-decision-1-6.md` cover groups 1, 3 and 5 and the round-1 challenge, and none applies to group 8. `build-plan-current.md`: 0 affected tasks.
- Errors: no new error path this round; the TASK 26 warning follows the existing `LOG_PREFIX` `console.warn` pattern.

## Identified Gaps Log

None
