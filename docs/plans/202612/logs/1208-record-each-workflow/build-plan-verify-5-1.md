Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 13, 14, 15, 16, 17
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

- Mode `Group`, judged against `build-diff-5-1.md` (group 5 diff: `run-facts.ts`, `workflows.ts`, `shared/chats.ts`, their `dist/` copies, two test files, the graph docs and one `docs/knowledge.jsonl` row).
- TASK 13: `hostContextBlock` wraps `listChatsSync` and each `readChatSync` in a logged catch and `agentContextBlock` takes the close's `log` (`workflows.ts:1622`); `listAntigravity`'s `headOf` returns null on a throwing `steps` query or `agyMeta` / `fileOf`, so the conversation is skipped. Both TEST FIRST tests pass. The close test checks exit 0, one `counter` row, a valid `outcome` row without `context` and one `workflow-done` row; it does not assert the close commit itself, which follows the close returning 0.
- TASK 14: `hostChat` step 1 yields when another host program sits nearer in the ancestry than the confirmed host's own program (`run-facts.ts:439`); `recordChat` (`workflows.ts:243`) and the close (`workflows.ts:1624`) both call `hostChat`. Both TEST FIRST tests pass, and the earlier case "one hook-confirmed variable decides the host, and two confirmed fall back to the parent-process walk" still passes.
- TASK 15: `modelsBlock` lists each platform of `PLATFORMS` in its own try/catch, and `listCursor` skips a `store.db` without `meta` or `blobs`. TEST FIRST test passes. Gap logged: `docs/observability.md:128` still names the old log text.
- TASK 16: `runCalls` counts a time-less chat's calls only when the span of its `time` records overlaps the run; a chat with no `time` record still counts every call. TEST FIRST test passes.
- TASK 17: new `chatStarts`; `linkOf` matches only a start of the run's workflow (`workflowName` gives the same bare `build` that `WF_NAME` captures) for the run's issue at a time inside the run, in the run's repo; `chatRuns` stays for the harvest. TEST FIRST test passes and the earlier "a chat found only by repo, issue and time is marked matched" still passes. `.bkit/core/.bkit/jsonl.md:152` still says `matched` = "a chat linked by repo, issue and time", which stays true but no longer names the workflow-start condition; not logged as a gap.
- Checks run: `vitest run .bkit/core/engine/commands/workflow/run-facts.test.ts` 73 passed; `vitest run .bkit/core/engine/commands/workflow/workflows.test.ts -t "close writes its outcome row when an Antigravity conversation database cannot be queried"` 1 passed, 263 skipped; `vitest run .bkit/core/engine/shared/chats.test.ts` 23 passed; `tsx scripts/harvest/bkit-harvest.test.mjs` 82 passed; `tsc --noEmit -p .` and `tsc -p tsconfig.test.json` exit 0.
- `pnpm bkit:slop:delta` exits 1 with 4 added `defensive.error-obscuring` findings at `.bkit/core/engine/shared/chats.ts:170`, `:179`, `:208` and `.bkit/core/engine/render/models.ts:426`. `git blame` puts all of those lines in group 1 and group 3 commits, not this group's diff; group 5's new catches raise none. Not a group 5 gap; the group gate routes it.
- Test-first audit (`build-tests-green-5-1.md`): `Enforced: true`, `Gaps: 0`, `Unproven: 0`; no `Taken over`, `Updated tests` or `Already landed` sections. The group diff only adds tests.
- Decision records `build-decision-1-1.md` and `build-decision-1-2.md` cover groups 1 and 3 only; neither accepts a group 5 item.
- The Derived Test Matrix rows for tasks 13 to 17 each sit in their task's TEST FIRST. The plan's `Documentation Updates` rows belong to task 10 (group 3).

## Identified Gaps Log

TASK 15: `docs/observability.md:128` documents the grep pattern `[bkit-telemetry] chats not listed: {message}`, but `modelsBlock` (`.bkit/core/engine/commands/workflow/run-facts.ts:725`) now logs `[bkit-telemetry] {host} chats not listed: {message}`, and TASK 13's new `hostContextBlock` logs (`run-facts.ts:533`, `run-facts.ts:541`) are not described there (lines 128-129 say only what `outcome.models` loses, not that the `context` block then skips that host or chat) — Fixable: true
