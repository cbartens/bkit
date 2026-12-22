Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 2, 3, 5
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

- Tasks 1, 2, 3 and 5 meet their `DONE WHEN`. All four test files were run here: `guardrails-parity.integration.test.ts`, `gateguard-opencode.test.ts`, `session-rules-advisory.integration.test.ts` and `write.test.ts`. Result: 4 files and 330 tests passed, with no skips. Every `TEST FIRST` name exists, and so does `no retired hash matches the driver of the template bkit ships today`.
- Task 1: `bkitGuardrails` reads `input.path ?? input.filePath ?? input.file_path`. `guardFetch` and the shell hold key use `root`. `process.cwd()` is left only as the last fallback when `root` is resolved (`bkit-guardrails.js:136`).
- Task 3: `setup` calls `void readCompactionStream(stream)`, so it does not wait for the stream. The driver reads only `ev.data.sessionID`. The Architecture section also mentions `ev.properties.sessionID` / `ev.sessionID` readers, but the task's UPDATE line and `DONE WHEN` do not require them.
- Task 5: `dist/install/write.js` has the same six hashes. This step does not build, so `pnpm build` was not run here. `pnpm exec tsc --noEmit -p .` exited 0. The execution log reports that `pnpm build` ran.
- Task 4: `node dist/cli.js check` reported `0 write(s) would occur` (no drift). The guardrails and rules mirror drivers match their sources. The gateguard mirror differs only in the repo's DOGFOOD-ONLY authoring block outside the markers. All three mirrors parse. The ReadGuard table row (`providers.md:567`) was left unchanged. It describes `bkit-readguard.js`, which is out of scope and has no compaction subscription, and it never held the "no advisory follows `/compact`" sentence. That sentence lived only at line 430 and is gone, so this is not a gap.
- Decision record `build-decision-1-1.md`: Q1 = Accept (assumed, not the owner's acceptance; `bkit decisions answers` shows `assumed: true`, by headless, relayed by the manager). It accepts the stream-shape assumption only on condition that Task 4's live `/compact` check proves it, so it does not waive that check.
- Test-first audit `build-tests-green-1-1.md`: Enforced true, Gaps 0, Unproven 0. Already landed: Task 1 `opencode shell workdir takes precedence over the derived project root` passed at red. The tests step accepted it because the shell branch already used `workdir`, and the test now guards that precedence.
- Derived Test Matrix: every row's test is named in its task's `DONE WHEN` and passes. Documentation Updates: `docs/testing.md` and `docs/migrations.md` rows are done. `providers.md` is done apart from the Task 4 gap logged below.
- Discovered bug already in the ledger, not added again: `docs/failures.jsonl` key `opencode-managed-block-import-collides-with-edited-driver`. Upgrade can add a second `fileURLToPath` import to a consumer's edited driver. It does not affect this repo's mirrors, which each carry one import and parse.

## Identified Gaps Log

TASK 4: `DONE WHEN` not met: the live `/compact` on OpenCode v2.6.5 followed by one tool call showing `RULES_COMPACT_ADVISORY` once was not run and is not recorded in the build log (execution log: BLOCKED, "needs a running OpenCode"); the decision record build-decision-1-1.md accepted the plan on the condition that this live check proves the `subscribe({ types })` stream shape, so it does not waive it — Fixable: true
TASK 4: `.bkit/core/.bkit/providers.md` (and its `.bkit/providers.md` mirror) still lists as current OpenCode 2.6.5 gaps the defects Tasks 1 and 2 fix — Network row line 324 "OpenCode 2.6.5 also holds a `webfetch` to an allowlisted host once" and GateGuard row line 326 "OpenCode 2.6.5 shows the new-file checklist under `tmp/` and does not hold a write outside the repo" — while the same change already dropped the matching Secret files `.env` exception; update both rows to the fixed behaviour — Fixable: true
