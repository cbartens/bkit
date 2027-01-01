Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 1, 3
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

- **Summary:** The production code, workflow text, docs and mirrors of all five tasks are in place. Two planned tests fail because their expectations are wrong, and those failures block Tasks 2, 4 and 5.
- **Task 1:** `routeShipMergeAttempt` uses the same row counts and `limitOf` as `counters route`. `counters.test.ts` passes (128).
- **Task 2:** `prs.test.ts` (124) and `tools/cli-doc.test.ts` (7) pass. The other three planned `runs.test.ts` tests pass by name. Run by hand with no `gh` on `PATH`, `runs gate --head` and `runs gate --pr` both print `next: null`, exit 80 and write no row. The exit 80 emit after the `runs revalidate` probe is in the code but has no passing test.
- **Task 2, no gap:** `CLI: gh not on PATH exits 80; budget exhausted exits 1` failed in the audit's full-file run and passes when run without the timed-out test. It is already in `docs/failures.jsonl`.
- **Task 2, no gap:** When the subject lookup in `prs merge` fails (exit 5), nothing is printed, so there is no `next`. This early return is unchanged, and ship's `Missing output fields → Failure Path` keeps today's route.
- **Task 3:** No `counters route --name=MERGE_ATTEMPT` call is left. `tools/instructions.test.ts` passes (154), and `bkit:text:ceiling check` passes at `workflows` 58900, lowered from 59147.
- **Task 3, for the reviewer:** In Step 10 the arm `**If** exit 11 …, 14 … **or** 10 (no run), printed as `next` = step-9 → Step 9` opens with the exit codes. A used-up limit has the same exit codes with `next` = ask, so an agent matching on the exit code first could skip the Merge Question. The planned F5 test needs the codes on that line, but not first.
- **Task 4:** `ship-invariants.test.ts` (82), `counter-prose-audit.test.ts` (84), `owner-wait-rows.test.ts` (28) and `render/trackers.test.ts` (110) pass. I compared each replaced check with the old one: each is equal, either on the printed route or through the engine tests that now cover the count, limit and `nextStep`.
- **Task 5:** `bkit check` reports `0 write(s) would occur`, and `bkit:lint:prose` reports 0 errors and 3 warnings. `dist/` and all five host copies carry the new routing. I did not rebuild `dist/`; the successful `bkit:generate` run is as reported by the orchestrator.
- **Sensitive files:** The changes in `06b8a2c63` and `e6261353f` match the owner's `Accept` in `build-decision-1-2.md` and the owner decision `1003-tests-pinned-to-removed-merge-text-approved`. The only edit to `owner-wait-rows.test.ts` is the one approved check.
- **Test-first audit:** `Enforced: true`, `Unproven: 0`, and no taken-over, updated or already-landed tests. Both of its gaps are logged below.
- **Refused commands:** One shell call was held once by the `bkit guardrails` advisory `this command may edit files through the shell. The command is allowed.` It wrote only a scratch file in the approved temp folder, and I repeated it unchanged as the message directs.

## Identified Gaps Log

TASK 2: `.bkit/core/engine/commands/workflow/runs.test.ts` `exit 80 prints next null from runs gate and runs revalidate, and an unreadable PR head prints failure with no refusal row` — not-green: it times out at 30000ms. Its second `revalidate` case stubs `run-list` as `EXIT:4` and expects exit 80, but `pollOnce` returns `missing` (exit 80) only when `gh` is absent, so the poll runs on. The test is wrong, not the code: changing `pollOnce` would change an exit code, which the plan forbids. A takeover task must rewrite that case so the probe finds no `gh`, still asserting exit 80 and `next: null` from the probe path, and keep every other assertion — Fixable: true
TASK 4: `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts` `one count covers refusals and failed merges: the workflow holds no routing block of its own` — not-green: it expects 2 `runs gate` fences in the whole of `bkit-ship.md` and finds 3 (`:723`, `:727` in Step 10, and the unchanged post-merge `--squash-of … --capstone-only` call at `:904`). A takeover task must count the Step 10 fences only, or expect 3, and keep the `--record="{STATUS}"` check on each — Fixable: true
TASK 5: `pnpm bkit:gate:static-unit-integration` in `DONE WHEN` has not run and cannot pass while the TASK 2 and TASK 4 tests above fail. No separate code change is needed: repair those two tests, then the orchestrator runs the gate at Step 12 — Fixable: true
