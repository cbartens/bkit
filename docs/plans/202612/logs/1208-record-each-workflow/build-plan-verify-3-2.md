Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 6, 7, 8, 9
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-3-1.md` (CONCERNS, 3 gaps: Task 6 `readAncestry` 1 s cap, Task 7 Codex / OpenCode host outside the managed markers, Task 10 planned `stats.test.ts` test not green).
- `build-plan-gaps-remediate-3-1-log.md`: Gap 1 and Gap 2 DONE; Gap 3 BLOCKED (the fix needs a planned-test rewrite, which only the tests step may make).

## Notes

- Judged against `build-diff-3-2.md`, plus `git diff 3192f65db HEAD` for the remediation round. Brief `build-brief-3-1.md` has no `Deviations` section.
- Gap 1 closed: `readAncestry` in `.bkit/core/engine/commands/lib.ts` caps `ps` at `timeout: 250` (`dist/commands/lib.js:997` carries it). The `lib.test.ts` helper `withPs` and the `workflows.test.ts` helper `launchedBy` only add an untimed warm-up run of the fake `ps`; no expectation was removed or loosened.
- Gap 2 closed: `RULES_HOST` sits inside `bkit:start` / `bkit:end` in `.bkit/core/.codex/hooks/bkit-rules.cjs` (`codex`), `.bkit/core/.opencode/plugin/bkit-rules.js` (`opencode`) and `.bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs` (`antigravity`), and the shared part falls back to it when the driver passes no host. The installed `.codex/hooks/bkit-rules.cjs` and `.opencode/plugin/bkit-rules.js` carry it while their drivers still call without a host, which is the consumer-upgrade case. `bkit check` reports no mirror drift. `.bkit/core/.bkit/providers.md` documents the fallback.
- Test runs (this session): `run-facts.test.ts`, `lib.test.ts`, `telemetry.test.ts`, `models.test.ts`, `analysis.test.ts`, `stats.test.ts` → 553 passed, 1 failed (the Task 10 planned test); `workflows.test.ts`, `session-rules-advisory.integration.test.ts`, `progress.integration.test.ts` → 303 passed, 0 failed.
- Test-first audit `build-tests-green-3-2.md`: `Enforced: true`, 1 gap (Task 10 `not-green`, `Fixable: true` stands). No `Taken over`, `Unproven`, `Updated tests` or `Already landed` section.
- Task 10: the code is in place (the `### Hosts and models per run` table renders `| build | ... | codex | gpt-6.1 | high | read |`; `jsonl.md` and `workflows.md` updated). The planned test at `.bkit/core/engine/commands/stats.test.ts:198` picks the first `| build |` line, which is the Rows table's `| build | 1 |`. The fix step may not rewrite a planned test, and `bkit-build.md` Step 9 sends only the `Loosened` tests back to the tests step, so another fix round will likely log it BLOCKED again and the verify rounds will run out to the owner pause. Recorded in `docs/failures.jsonl` as `build-verify-no-route-for-wrong-planned-test`.
- `build-decision-1-1.md` covers group 1 Task 4 only; no decision record applies to group 3.
- Derived Test Matrix rows for Tasks 6-10 each appear in their task's `TEST FIRST`; both Documentation Updates rows (`.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/workflows.md`) are done.
- Out-of-scope proposal, carried from attempt 1: the close's new `[bkit-telemetry] chats not listed: …` and `[bkit-telemetry] {host} chat not read: …` lines are not in `docs/observability.md` § `[bkit-telemetry]` prefix list.

## Identified Gaps Log

Gaps: 1
TASK 10: `.bkit/core/engine/commands/stats.test.ts` `renderStatsMarkdown shows host, model and effort per run` — not-green — Fixable: true
