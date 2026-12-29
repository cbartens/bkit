Verdict: PASS
Failures: 0
Fixable: false
Tasks: 13, 14, 15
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

- `build-plan-verify-5-1.md`: `CONCERNS`, 1 gap (TASK 15: `.bkit/core/.bkit/cli.md` did not name `handoverShow`), `Fixable: true`. `build-plan-gaps-remediate-5-1-log.md` updated the `check` and `counts` spec summaries in `.bkit/core/engine/commands/workflow/decisions.ts`, then ran `pnpm cli:sync` and `pnpm bkit:generate`. This attempt finds that gap closed.

## Notes

- Mode `Group`, judged against `build-diff-5-2.md`. `pnpm exec vitest run .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts` → 2 files, 671 tests passed, including all seven `TEST FIRST` tests of Tasks 13-15. `node scripts/gate/bkit-check-dist.mjs --ref=HEAD` exits 0 (dist matches source). `pnpm exec tsx .bkit/core/engine/tools/cli-doc.ts` (check mode) exits 0. `.bkit/core/.bkit/cli.md` and `.bkit/cli.md` differ only in the managed-marker line. The worktree has no uncommitted engine or `dist/` change.
- TASK 13 satisfied: `apply --by=manager` collects the picked questions whose folded answer is the owner's (`by === "owner"`, decision set, latest row not `why: rerun` via `ownerRerunRow`). For any such question it emits `refused`, logs `only the owner may change an owner answer: Q1 (the owner already answered; he can change it with --by=owner)` and returns `EXIT_OWNER_ONLY` (7) before any row is written. The test proves the owner's row is unchanged and that `--by=owner` can still re-answer.
- TASK 14 satisfied: `headerAskPoint` maps `PLAN_REVIEW` → `build.plan`, `CHALLENGE` → `build.challenge`, `TESTS_LOOP` → `build.tests`, and `VERIFY_GAPS` → `build.verify` / `build.holistic` by `From`. The worker refusal checks `--point` and the header's point, and exits 2 with `{point} asks the owner` when either asks. `UNPROVEN`, `UNSETTLED` and `CHECK_HARM` return null, so `--point` alone decides them as before. When both points ask, the message names `--point` rather than the header's point. The refusal still holds, so this is not a gap.
- TASK 15 satisfied under the owner's route 1 (decision record `build-decision-1-6.md` Q1, `Q151 route 1`). `show` keeps the command lines. `handoverShow` drops them on both the loop and no-loop branches and keeps the `Who may answer:` question lines. `check` prints the same `handoverShow`. Decision Pause step 2 holds `PAUSE_HANDOVER_SHOW`, and the else branch empties it. Step 7's abort-handover Context quotes only `PAUSE_HANDOVER_SHOW`; the other `PAUSE_SHOW` use is step 4's owner display. `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority and `.bkit/core/.bkit/cli.md` (rows `check` and `counts`) both name `handoverShow`. The test that no absolute checkout path is written to the decision file or status log passes. dist matches source.
- Test-first audit `build-tests-green-5-2.md`: `Enforced: true`, 0 gaps, 0 unproven.
  - Taken over: `decisions.test.ts` `counts shows the manager command and both owner command forms with the absolute decision file path` (from Task 9). The rewrite inlines the local `counted` helper with identical calls and only adds `handoverShow` expectations, which matches Task 15's `DONE WHEN`.
  - Already landed: `decisions.test.ts` `counts and check write no absolute checkout path to the decision file or the status log in a bound managed run`. The tests step's reason: the current code already writes no absolute checkout path to the decision file or status log, and the test guards the code step against adding one.
- The code step reworded one existing assertion in `workflow-shape.test.ts` (around line 724) to match the new step 2 hold wording. The new regex still requires the `PAUSE_SHOW` hold and adds `PAUSE_HANDOVER_SHOW`, so no expectation was loosened.
- `tmp/1300-slop-delta.txt` reports 2 added `defensive.error-obscuring` findings, at `.bkit/core/engine/commands/lib.ts:1261` and `.bkit/core/engine/ledgers/migrate.ts:162`. Neither file is in this group's diff, so neither finding is judged here.
- `.bkit/friction.jsonl` gained recurring `steps-finish-generate/build-plan-tasks` and `steps-finish-generate/build-plan-gaps-remediate` rows (`bkit:generate` exited 1 at a code step's finish). These record an existing engine friction, not a gap in this group.

## Identified Gaps Log

None
