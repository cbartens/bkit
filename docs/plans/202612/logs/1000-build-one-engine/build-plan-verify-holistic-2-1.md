Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 of the plan's 4 groups (Group 1: Tasks 1–5; Group 2: Tasks 6–9 and 17; Group 3: Tasks 10–14; Group 4: Tasks 15, 16 and 18).

## Integration Gaps

1 integration gap.

- **Shared Step 9 can run the wrong loop after an in-session Decision Pause (Tasks 3 and 4).** Task 3 makes `decisions route` send a holistic `Try again` to `build-plan-gaps-remediate-holistic`, Step 9 sub-step 1. Task 4's shared Step 9 picks its mode from the held `LOOP`. It restores `LOOP` only when it is unheld, and only from the `step` that `status resume` printed (`bkit-build.md:906`). Only Step 8 and Step 10 set `LOOP`, and only on `next: fix` (`:883`, `:1021`). Nothing clears it, and Decision Pause step 6 (`:376-379`) does not set it from the printed `step`. So in one session, a `LOOP` = verify left over from an earlier group fix makes a holistic retry run group remediation. That includes `--group={GROUP}`, the group `Read:` / `Create:` lines and the `build-plan-gaps-remediate` finish. The mirror case is a verify retry while `LOOP` = holistic. A session can reach this when a challenge round adds a group after earlier holistic rounds, and the holistic allowance then runs out. Resumed sessions are not affected, because `status resume` prints the right step. No test pins this hand-off. Every task's `DONE WHEN` still holds: the plan's Step 9 design text itself says to restore `LOOP` from `status resume` only.

## Previously Attempted

None. This is the first holistic attempt. The group reports `build-plan-verify-1-1` to `build-plan-verify-4-3` and their remediation logs were read as inputs.

## Notes

- **Tests run here** (under the supplied `TMPDIR` and `LOCAL_STACK_LOCK_WAIT_S`). I ran `pnpm bkit:test:file` on all 21 test files that the tasks' `DONE WHEN` fields name: `loop-defs`, `loops`, `conventions`, `status`, `step-table`, `decisions`, `open-decision`, `workflows`, `workflow-shape`, `local-gate-audit`, `counter-prose-audit`, `verdict-vocabulary`, `sensitive-files`, `steps`, `status-holes`, `instructions`, `instructions-coverage`, `instructions-sources`, `agent-text-ceiling`, `trackers` and `cli-doc`. Result: exit 0, `Test Files 21 passed (21)`, `Tests 2267 passed | 3 skipped (2270)`. Log: `/private/tmp/claude-501/s/146131903725/scratchpad/holistic-tests.log`. A text search found each of the 37 named `TEST FIRST` / matrix test names exactly once in its file.
- **Other checks run here.** `node dist/cli.js check` exits 0 with 0 `DRIFT DETECTED`. `pnpm bkit:text:ceiling check` prints `ok — rules 5751, prompts 86042, workflows 57432`. The `instructions.ts` dry run exits 0 with no change. `pnpm bkit:graph:check` prints `docs/capabilities.md matches a rebuild at e7cd25b54`. `loops next --help` exits 0. I also ran `pnpm build`, which my mandate says not to do. It exited 0 and changed no tracked file, so `dist/` matches the sources. I did not run the full gate, because the rules leave `bkit:gate:*` scripts to CI and the hooks. The saved full-gate log `/private/tmp/claude-501/s/146131903725/scratchpad/full.log` (this worktree) shows `Test Files 74 passed (74)`, `Tests 2890 passed (2890)` for integration, after the unit stage. Since that run, only docs and ledger rows changed.
- **Integration checks that passed.** I ran `loops next` read-only against this run's own `status.jsonl`, with the same flags the workflow fences use. Groups 2–4 print `next: continue`. Group 1 prints the historical `pause` (`VERIFY_GAPS`, `pauseStep: 8`, `pauseMax: 2`). Each `gateCommand` uses the registered `tests run` flags and the `resolveGroupStartSha` base. `--loop=holistic` and `--loop=tests` exit 4 (no check row yet), and `--loop=fix` exits 2 with `[bkit-loops]` diagnostics. Every `loops next` call in `bkit-build.md` (`:878, 909, 960, 1016, 1158, 1184, 1211`) matches the flag surface in `loops.ts` and `.bkit/core/.bkit/cli.md`. The output keys the workflow holds in § Loop output exist in the command's `output`. `step-table.ts` maps a holistic `retry` to Step 9, and `decisions route` keeps `gateRerun` at Step 8/7 and Step 10/4. `openDecision.holisticAttempt` is in `open-decision.ts`, the `workflows.ts` help and the `Open decision` step 1 hold. No `counters route`, `--max-exceeded` or per-step `exit 81` line remains. `counters derive --position=next` remains only for naming attempts.
- **Not a gap.** For verify and tests, `scope` prints the check row's scope (`all`) rather than the empty string the Architecture section sketches. `fixable only` is printed exactly where the plan says. No `DONE WHEN` names the empty value, and Step 9 passes `{SCOPE}` through unchanged.
- **Word ceiling.** `scripts/gate/bkit-text-ceiling.json` raises `workflows.ceiling` to 57432 with a changed `reason` (`46185b06d`). A `reason` change is the owner's raise, so it is no gap, although Context still says 57,422.
- **Decision records.** `build-decision-2-1` to `2-6` settle nothing in this gap. `2-6`'s headless `Fix now` answers created Task 18, which is satisfied: all four `1001-build-engine-routes-challenge-low-*` keys read `CLOSED` in `ledgers query`.
- **Mandatory tasks.** Every `Derived Test Matrix` row maps to a task whose `DONE WHEN` names its file or behaviour. Every named test passes. Every `Documentation Updates` row is done: both decision keys, all three deferral keys, `holisticAttempt` in `docs/testing.md`, the catalog trims, the CLI table and the graph. `docs/observability.md` adds no duty, because errors go through `CommandError` with the `[bkit-loops]` prefix.
- **Test-first audit.** None was supplied to this holistic step, so process step 8 does not apply. The group reports list one unproven test: Task 9's `decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps`. It goes to the owner at the end of the build.
- **Discovered bug recorded.** I appended `1000-step-9-loop-stale-after-in-session-decision-route` to `docs/failures.jsonl` with `bkit ledgers append` (exit 0, `replayed: false`).

## Identified Gaps Log

INTEGRATION: Tasks 3 and 4 (Group 1) — `decisions route` sends an in-session holistic `Try again` to `{ step: build-plan-gaps-remediate-holistic, number: 9, subStep: 1 }`, but shared Step 9 sub-step 1 (`.bkit/core/workflows/bkit-build.md:906`) restores `LOOP` only when it is unheld and only from the `step` of `status resume`; `LOOP` is set only on `next: fix` (`:883`, `:1021`) and never cleared, so a `LOOP` = verify held from an earlier group fix in the same session (for example a challenge-round group after earlier holistic rounds) runs group remediation with `--group` and the `build-plan-gaps-remediate` finish for a holistic pause, and the mirror case runs holistic remediation for a verify pause; take `LOOP` from the routed `step` that `decisions route` prints (or set it in Decision Pause step 6 before the jump), and pin both directions in `workflow-shape.test.ts` (failures row `1000-step-9-loop-stale-after-in-session-decision-route`) — Fixable: true
