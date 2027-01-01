Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `runs gate --file` without `--record` leaves its own refusal out of the count, so a used-up merge limit still prints `step-9` instead of `ask`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/runs.ts:2426` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/runs.ts:2852` writes the refusal row only when `--record` is given, while `runs.ts:2878` also routes on `--file` alone and `runs.ts:2426` passes no `extraAttempts`. Both routed gate calls in `.bkit/core/workflows/bkit-ship.md` (lines 724 and 728) pass both flags, so no shipped workflow reaches it. `docs/deferrals.jsonl` already holds it as an open `low-severity` row · **Prior:** C1-2
  - **DONE WHEN:** a bounded refusal judged with `--file` and no `--record` counts itself, so both forms print the same `next` and `mergeRounds` for the same log, and the `--record` count is unchanged.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/runs.test.ts` `runs gate --file without --record counts its own refusal against ship.merge` fails on exit 10 with a limit of 1 and one earlier refusal printing `next: "step-9"` and `mergeRounds: 1` instead of `next: "ask"` and `mergeRounds: 2`

<!-- bkit:task 1 end -->
