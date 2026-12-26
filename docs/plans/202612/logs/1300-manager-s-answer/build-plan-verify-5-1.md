Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 13, 14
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

- Mode `Group`, judged against `build-diff-5-1.md`. Both affected test files pass in full: `pnpm exec vitest run .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts` → 2 files, 671 tests passed, including all seven `TEST FIRST` tests of Tasks 13-15.
- TASK 13 satisfied: `apply --by=manager` filters picked questions whose folded answer is the owner's (`it.by === "owner"`, decision set, latest row not `why: rerun` via `ownerRerunRow`), emits `refused`, logs `only the owner may change an owner answer: Q1 (the owner already answered; he can change it with --by=owner)` and returns `EXIT_OWNER_ONLY` (7) before any row is written. The test also proves the owner can still re-answer with `--by=owner`.
- TASK 14 satisfied: `headerAskPoint` maps `PLAN_REVIEW` → `build.plan`, `CHALLENGE` → `build.challenge`, `TESTS_LOOP` → `build.tests`, `VERIFY_GAPS` → `build.verify` / `build.holistic` by `From`; the worker refusal checks `--point` and the header's point and exits 2 with `{point} asks the owner`. Other `Question` values (`UNPROVEN`, `UNSETTLED`, `CHECK_HARM`) return null, so `--point` alone decides them as before. When both points ask, the message names `--point`, not the header's point; the refusal still holds, so this is not logged as a gap.
- TASK 15 not satisfied (one gap): `show` keeps the command lines, `handoverShow` drops them on both the loop and no-loop branches, `check` prints the same `handoverShow`, step 2 holds `PAUSE_HANDOVER_SHOW`, step 7's abort-handover Context quotes only `PAUSE_HANDOVER_SHOW` (the only other `PAUSE_SHOW` use is step 4's owner display), `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority names `handoverShow`, and `node scripts/gate/bkit-check-dist.mjs --ref=HEAD` exits 0 (dist matches source). Missing: `.bkit/core/.bkit/cli.md` does not name `handoverShow`. `tsx .bkit/core/engine/tools/cli-doc.ts` (check mode) exits 0, so the generated region matches the specs; the specs' summaries simply were not updated.
- Task 15 follows the owner's route 1 in decision record `build-decision-1-6.md` Q1 (`Q151 route 1`).
- Test-first audit `build-tests-green-5-1.md`: `Enforced: true`, 0 gaps, 0 unproven.
  - Taken over: `decisions.test.ts` `counts shows the manager command and both owner command forms with the absolute decision file path` (from Task 9). The rewrite inlines the local `counted` helper with identical calls and only adds `handoverShow` expectations; it matches Task 15's `DONE WHEN`.
  - Already landed: `decisions.test.ts` `counts and check write no absolute checkout path to the decision file or the status log in a bound managed run`. The tests step's reason: the current code already writes no absolute checkout path to the decision file or status log; the test guards the code step against adding one.
- The code step reworded one existing assertion in `workflow-shape.test.ts` (around line 724) to the new step 2 hold wording. The new regex still requires the `PAUSE_SHOW` hold and adds `PAUSE_HANDOVER_SHOW`, so nothing was loosened.
- `tmp/1300-slop-delta.txt`: the 2 added `defensive.error-obscuring` findings (`.bkit/core/engine/commands/lib.ts:1261`, `.bkit/core/engine/ledgers/migrate.ts:162`) are outside this group's diff, so they are not judged here.
- `.bkit/friction.jsonl` gained a recurring `steps-finish-generate/build-plan-tasks` row (`bkit:generate` exited 1 at the code step's finish). That is an existing engine friction, not a gap of this group.

## Identified Gaps Log

Gaps: 1
TASK 15: `.bkit/core/.bkit/cli.md` does not name `handoverShow` (no hit for `handoverShow` in `.bkit/core/.bkit/cli.md` or `.bkit/cli.md`); the `decisions counts` row (line 178) still reads "Print the owner's display lines and gateRerun / rerunFrom from the resume rule", and that row is generated from the `counts` / `check` spec summaries in `.bkit/core/engine/commands/workflow/decisions.ts`, which the group left unchanged; DONE WHEN requires cli.md to name `handoverShow` — update the two spec summaries, then `pnpm cli:sync` and `bkit upgrade` — Fixable: true
