Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 8, 9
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

None (first verify attempt for group 3; no `build-plan-verify-3-*` or `build-plan-gaps-remediate-3-*-log.md` existed).

## Notes

- Judged against `build-diff-3-1.md`. Brief `build-brief-3-1.md` has no `Deviations` section.
- Test runs (this session): `run-facts.test.ts`, `lib.test.ts`, `telemetry.test.ts`, `models.test.ts`, `analysis.test.ts`, `stats.test.ts` → 553 passed, 1 failed (the Task 10 planned `stats.test.ts` test); `workflows.test.ts` + `session-rules-advisory.integration.test.ts` → 290 passed, 0 failed.
- Test-first audit `build-tests-green-3-1.md`: `Enforced: true`, 1 gap (Task 10 `not-green`, `Fixable: true` stands). No `Taken over`, `Unproven`, `Updated tests` or `Already landed` section.
- Task 10 code is in place (`computeRunHosts`, `### Hosts and models per run` in `stats.ts`, `jsonl.md` and `workflows.md` updated, `dist/` carries it); the failing planned test locates the first `| build |` line, which is the Rows table's `| build | 1 |`, so the test's row locator needs fixing in the tests step (the tasks log BLOCKED line says the same).
- Task 7: the Claude Code, Cursor and Antigravity host passes sit inside the managed markers and reached this repo's installed copies; only Codex and OpenCode did not (see the gap log).
- Task 9: `configured` entries arise only on Claude Code, because only `claudeRecords` sets `agent` on a tool call; on other hosts an unread subagent chat gives no entry, which the plan allows ("no entry when the agent is unknown"). The `matched` link uses `issueIdOf(o.fid, "github")`, so a Linear or Jira run never links by issue. Not logged as gaps.
- Out-of-scope proposal: the new close log lines `[bkit-telemetry] chats not listed: …` and `[bkit-telemetry] {host} chat not read: …` use the right prefix but are not in `docs/observability.md` § `[bkit-telemetry]` prefix grep list; the plan's Documentation Updates table does not name that doc.
- `build-decision-1-1.md` covers group 1 Task 4 only; no decision record applies to group 3.
- Derived Test Matrix rows for Tasks 6-10 each appear in their task's `TEST FIRST`; both Documentation Updates rows (`.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/workflows.md`) are done.

## Identified Gaps Log

Gaps: 3
TASK 6: `readAncestry` in `.bkit/core/engine/commands/lib.ts` caps `ps` at 1 s (`timeout: 1000`), not the 250 ms the task's UPDATE line and the plan's Edge Cases row ("`ps` is missing, fails or takes over 250 ms") set; the slowdown comes from the planned test's freshly written fake `ps`, not from a real `ps`, so keep 250 ms in production and give the test a longer limit (an optional timeout parameter, or a warmed script) — Fixable: true
TASK 7: the `codex` and `opencode` host arguments sit outside the `bkit:start` / `bkit:end` markers of `.bkit/core/.codex/hooks/bkit-rules.cjs` and `.bkit/core/.opencode/plugin/bkit-rules.js`, so `bkit upgrade` never delivered them: this repo's installed `.codex/hooks/bkit-rules.cjs` (lines 278-282) and `.opencode/plugin/bkit-rules.js` (lines 274, 301) still call `rulesReadAdviceOnce` / `rulesCompactAdvice` without a host, write no host record, and existing consumers would get none on upgrade either; DONE WHEN ("after a session start on each host, `bkit workflows start` in that chat sees its chat confirmed") fails on Codex and OpenCode — move the host into the managed block and sync the mirrors — Fixable: true
TASK 10: `.bkit/core/engine/commands/stats.test.ts` `renderStatsMarkdown shows host, model and effort per run` — not-green — Fixable: true
