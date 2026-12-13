Verdict: PASS
Failures: 0
Fixable: false
Tasks: 20, 21
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 7

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Task 20: `listAntigravity` (`.bkit/core/engine/shared/chats.ts:1600-1609`) now filters with `canLink` before `headOf(openDbSync(...))`: with `run.start` set, a conversation whose `mtime` is before the start is skipped unless a run `session` fingerprint or `run.chat` (platform `antigravity`) names its id. `hostContextBlock` (`.bkit/core/engine/commands/workflow/run-facts.ts:554`) passes `start: startMs`; since it passes no `repo`/`issue`/`end`, `linkOf` still returns only `read` links there, so the added `start` changes nothing else. `modelsBlock` passes `start` only for a matchable run, which matches the DONE WHEN's "with `opts.run.start` set".
- Task 21: the brief marks it `Fixable: false`; `build-decision-1-3.md` holds the owner's answer (2026-12-13) "B, option 2", which the change follows: `COPYLESS_HOSTS = ["claude-code", "codex"]` replaces `PLATFORMS` when `namedHosts` is empty (`run-facts.ts:666`, `:778`). Neither `listClaude` nor `listCodex` calls `openDbSync` (its only call sites are the OpenCode, Cursor and Antigravity listers), so no `bkit-chats-db-*` copy is made for such a run. A run that names a host keeps the old path.
- Tests: `pnpm exec vitest run .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/commands/workflow/run-facts.test.ts` passed 2 files, 107 tests. All three planned tests ran and passed by name. `pnpm exec tsc --noEmit -p .` exited 0 with no output. `dist/` holds the matching `run-facts.js` and `chats.js` changes.
- Derived Test Matrix rows for Tasks 20 and 21 each name a test in their task's TEST FIRST / DONE WHEN, and each test exists and passes.
- Test-first audit (`build-tests-green-7-1.md`): `Enforced: true`, 0 gaps, 0 unproven. Already landed: Task 21 `.bkit/core/engine/commands/workflow/run-facts.test.ts` "a run naming no host still reports its Codex chat as matched at close" passed at the group's red; the tests step gave this reason: `modelsBlock` already listed every host, Codex included, when `namedHosts` was empty, so the test guards that narrowing to Claude Code and Codex keeps the Codex match.
- Docs: no `Documentation Updates` row belongs to this group. `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/jsonl.md` and `docs/observability.md` never described the "every host when none are named" fallback, so nothing has gone stale. No new error path was added; the existing `[bkit-telemetry] {host} chats not listed` log line still covers listing failures.
- The group diff also holds generated graph counts (`DETAILS.md`, `docs/capabilities.md`) and a friction row for a script-based source edit by `@bkit-build-plan-tasks`; neither is a gap.

## Identified Gaps Log

None
