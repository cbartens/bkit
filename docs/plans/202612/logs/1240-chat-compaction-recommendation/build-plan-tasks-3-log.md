Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 8: Running `steps finish` in the same UTC second as `workflow-started` drops `compaction-advice` rows because `buildAdviceRow` writes millisecond ISO timestamps instead of `statusTimestamp()` — `buildAdviceRow` now defaults `at` to `statusTimestamp()` and `compaction-advice.test.ts` passes (8/8) (.bkit/core/engine/commands/workflow/compaction-advice.ts)
DONE — TASK 9: Running a workflow in a forked OpenCode session or spawned Antigravity conversation causes `hostContextBlock` to read the parent chat instead of the linked member, miscounting the real chat as unreadable and injecting the parent into close counts — `hostContextBlock` now evaluates only linked `entry.members` (falling back to root only when matched by root), records `peakBySession` and `byAgent.orchestrator` from matched members, and never injects unlinked parents into `knownSessions` (.bkit/core/engine/commands/workflow/run-facts.ts)
DONE — TASK 10: Tokenless `gen_metadata` rows in Antigravity primary `.db` store coerce `input: null` to `peak: 0` in `callsInRun`, hiding `.db` token-schema breakage as below-window instead of `sizeUnreadable` — `agyRecords` now emits `tokens: null` when protobuf `input` tokens (`1.4.2`) are absent/invalid and `callsInRun` skips `antigravity`/`opencode` records with `tokens.input === null`; `run-facts.test.ts` passes (93/93) (.bkit/core/engine/shared/chats.ts, .bkit/core/engine/commands/workflow/run-facts.ts)
DONE — TASK 11: OpenCode SQLite schema drift or mid-DB corruption throws an unhandled `SqliteError` out of `readOpencodeContextSize`, breaking its `ContextSizeResult` contract and dropping the once-per-chat `unreadable` status row — wrapped SQLite inspection and query calls in `readOpencodeContextSize` with `try/catch` returning `{ ok: false, reason: "unparseable" }`; `chats.test.ts` passes (38/38) (.bkit/core/engine/shared/chats.ts)
DONE — TASK 12: Running `bkit steps finish` from a repository subdirectory reads `package.json` from `ctx.cwd` instead of the git checkout root, silently drifting to the default 300,000-token compaction window — resolved `top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd` and passed `cwd: top` to `prepareCompactionAdvice`; `steps.test.ts` passes (303/303) (.bkit/core/engine/commands/workflow/steps.ts)
