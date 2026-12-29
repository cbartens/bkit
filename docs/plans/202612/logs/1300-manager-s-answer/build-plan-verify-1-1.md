Verdict: FAIL
Failures: 3
Fixable: true
Tasks: 2, 4
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Judged against `build-diff-1-1.md` (commits a7ed30e55 and 553bdc172 over 85176213b). The diff file leaves out the 36 rewritten `docs/plans/**/status.jsonl` files; they were read with `git diff 85176213b HEAD`. Brief has no `Deviations`.
- Ran under the private TMPDIR, all green: `migrate.test.ts`, `version-file.test.ts`, `open-decision.test.ts`, `counters.test.ts`, `summary.test.ts`, `lib.test.ts`, `plans.test.ts`, `tasks.test.ts`, `challenge.test.ts`, `checks/tips/index.test.ts`, `owner-wait-rows.test.ts`, `counter-prose-audit.test.ts`, `render/trackers.test.ts` (908 tests); `decisions.test.ts`, `workflows.test.ts` (521); `core.integration.test.ts`, `ship-verdict.integration.test.ts` (192); the three named `workflows.integration.test.ts` cases (3 passed, 12 skipped by `-t`).
- `node scripts/gate/bkit-check-dist.mjs --ref=HEAD` exit 0 (`dist/` matches source); `node dist/cli.js check` exit 0; `pnpm bkit:text:ceiling check` ok, `scripts/gate/bkit-text-ceiling.json` unchanged; `instructions.ts` and `cli-doc.ts` check modes report no drift; `.bkit/version` holds no `status.jsonl` hash; this checkout's `git grep -l -E '"by":"(headless|rerun)"' -- 'docs/plans/**/status.jsonl'` prints nothing (the known hit in `migrate.test.ts` was found with the same pattern family).
- Task 1: code, tests and the `docs/migrations.md` row are in place; the only failing item is the second-run check (gap 1). Fixable: false because the fix rewrites `dev` and 12 in-flight builds whose engines still read the old values; the owner chooses whether to run it now or to read the check as this checkout only.
- Task 3: two literal DONE WHEN greps print one line each (gaps 2 and 3); all ten tests and every updated test pass.
- Test-first audit (`build-tests-green-1-1.md`): `Enforced: true`, `Gaps: 0`, no Taken over, Unproven, Updated tests or Already landed sections. The rewritten gate-only `Try again` cases in `summary.test.ts` keep the old `it.each` expectations, one `it` per `by`.
- Decision record `build-decision-1-1.md`: the owner accepted the plan (`Q125 A`); it accepts no gap.
- Outside the plan in 553bdc172: `docs/plans/202612/logs/1073-prepare-install-across/plan-related-issues.md` (`docs/components.md` → `docs/areas.md` links, the same fix as dev 843bd4b3f) and a `.bkit/friction.jsonl` row recording that `bkit:generate` failed at the step finish. Neither touches a task.

## Identified Gaps Log

TASK 1: DONE WHEN "a second upgrade run logs no status-log rewrite" fails: `node dist/cli.js check` (the same `runBkitDocs` path as a dry run) logs 455 `decision-answer row(s) renamed` lines, 36 files in the main checkout `/Users/christian/Documents/GitHub/bkit` (on `dev`) and 33-37 files in each of 12 other live worktrees (e.g. `.worktrees/1197-task-groups-fail` still holds 35 logs with `"by":"headless"` / `"by":"rerun"`); this checkout logs none, so the first upgrade never reached the other worktrees. Closing it means running the upgrade now, which rewrites the logs of `dev` and of 12 in-flight builds whose own engines still match `by === "headless"` / `"rerun"` (`isAutomaticStop`, `gateRerunPause`, `continuedByOwner` without the `why` check); decision `1300-old-by-values-migrated-on-upgrade` settles the shipped migration's reach, not whether this build rewrites other running builds' logs before their engines read the new values — Fixable: false
TASK 3: DONE WHEN grep `git grep -n -E 'by=headless|by=rerun|by: "headless"|by: "rerun"' -- .bkit/core/workflows ':(glob).bkit/core/engine/**/*.ts' ':!*.test.ts' ':!.bkit/core/engine/ledgers/migrate.ts'` prints `.bkit/core/engine/commands/workflow/open-decision.ts:587` (`pauseProblem` doc comment: "`decisions apply --by=owner` and `--by=rerun` refuse a file on it"), a retired flag the code step left — Fixable: true
TASK 3: DONE WHEN grep `git grep -n -E 'by: "(headless|rerun)"|"by":"(headless|rerun)"' -- ':(glob).bkit/core/engine/**/*.test.ts' ...` prints `.bkit/core/engine/commands/workflow/decisions.test.ts:5036` `expect(lines[0]).not.toContain('"by":"rerun"');` in the planned test `route --rerun records Try again by owner with why rerun` (written by the tests step in a7ed30e55); the tests step rewrites that assertion so it no longer holds the old literal (the `toContain('"by":"owner"')` line beside it already proves the row's `by`, or a parsed `by` check does) — Fixable: true
