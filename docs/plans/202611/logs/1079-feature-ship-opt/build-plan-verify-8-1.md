Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 26, 28, 29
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

None

## Notes

- Judged against `build-diff-8-1.md` and the working tree. `pnpm exec vitest run` on `.bkit/core/engine/install/project-docs.test.ts`, `.bkit/core/engine/install/project-docs.atomic.test.ts` and `.bkit/core/engine/audits/templates/templates-content.test.ts` under `scripts/ci/bkit-machine-lock.sh run --lock tests`: 3 files, 199 tests passed.
- TASK 26 satisfied: the unparsed-row guard in `buildUpdatedAreaIndex` now applies only when no `docs/components.md` row is parsed, so a parsed old row is still rewritten; when no row can be written and no `docs/areas.md` row exists, `syncAreaMap` warns with `LOG_PREFIX`, `.agents/docs.md` and the first unreadable row, matching `syncProjectDocs`.
- TASK 28 satisfied: `writeFileAtomic` (sibling temp file, `renameSync`, `rmSync` on failure) replaces all three overwrites (merged map, link files, `.agents/docs.md`); both atomic tests pass.
- TASK 29 satisfied: `readRepoTags` runs `git for-each-ref --format=%(refname:strip=2) refs/tags` via `spawnSync` from `root`, falling back to `.git/refs/tags` and `.git/packed-refs`; the linked-worktree test passes on a real `git worktree add`.
- TASK 27 not satisfied: the setup bullet carries every required rule and the test passes, but the guide fence that reruns actually follow lacks the author check and the collaborator-only decision rule (see the gap log). The rendered `.bkit/trackers.md` and both README copies match their sources apart from the managed marker.
- Test-first audit `build-tests-green-8-1.md`: `Enforced: true`, 0 gaps, 0 unproven, no Taken over, Updated tests or Already landed sections. The changes to the existing test files are new tests plus a `runGitIn` helper, with no expectation removed.
- Decision records `build-decision-1-1.md` to `build-decision-1-6.md` cover groups 1, 3 and 5 and the round-1 challenge; none applies to group 8.
- Out-of-scope observation, not a gap: the `docs/migrations.md` row "Responsibility map moved to `docs/areas.md`" still says the index "rewrites `docs/components.md` or registers one canonical `docs/areas.md` row", and does not mention the unreadable-row warning (TASK 26) or the new guarantee that a failed map, link or index write keeps the target's original bytes (TASK 28). No group 8 DONE WHEN requires that doc change.

## Identified Gaps Log

Gaps: 1
TASK 27: `.bkit/core/.bkit/trackers.md` guide fence (the self-contained issue body that reruns follow through the Project Rules pointer) is only half updated. The rerun bullet now says "after its author check passes" but the fence never says what that check is (author_association OWNER, MEMBER or COLLABORATOR, stop and report on failure), and the fence's decisions bullet (former :49, the line DONE WHEN cites) still reads "Keep current scope in the description and decisions in dated comments. Workflow input comes from the description and human comments.", so a stranger's comment on the guide issue still counts as workflow input there; the collaborator-only decision rule and "other comments are inventory" sit only in the setup bullet outside the fence. Fix: carry the author check and the owner-or-collaborator-only decision-comment rule into the fence's own bullets in `.bkit/core/.bkit/trackers.md`, re-render `.bkit/trackers.md`, and extend `tracker guide reuses only a collaborator-authored guide issue and locks its conversation` to assert them inside the fence — Fixable: true
