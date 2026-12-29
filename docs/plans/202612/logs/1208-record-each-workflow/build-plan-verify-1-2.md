Verdict: CONCERNS
Failures: 3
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

- `build-plan-verify-1-1.md`: CONCERNS, 6 gaps (Task 4: two not-green tests, the unproven `harvest/stats.md` comparison; Task 5: `claudeContextBlock` and `antigravityContextBlock` still present, `claudeTranscripts` not reduced to the chat id).
- `build-plan-gaps-remediate-1-1-log.md`: all 6 reported DONE. Gaps 1, 2, 4, 5 and 6 hold in the code. Gap 3 was answered with a real-home count comparison, not the fixture comparison the DONE WHEN names, and is logged again.

## Notes

- Mode: Group. Judged tasks 1-5 against `build-diff-1-2.md` and the working tree. No `Deviations` section and no decision records (`build-decision-*.md` matches nothing).
- Tests run by the verifier:
  - `pnpm exec vitest run .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/audits/repo/test-file-script.integration.test.ts`: 3 files, 96 tests passed.
  - `pnpm -s bkit:test:file scripts/harvest/bkit-harvest.test.mjs` with `BKIT_TEST_REPORT` set, four runs: exit 0 each, 79 tests, both Task 4 `TEST FIRST` tests passed and present in the JUnit report.
- Task 4 not-green: the audit set both gaps `Fixable: true`, and that stands. The cause is not the code: the green run printed `tests 67`, `pass 67`, `fail 0` and stopped before `agent instance records context at turn 10`, the 68th test. The file keeps one root test open, and the runner passes `--test-force-exit`. This is recorded as an intermittent failure in `docs/failures.jsonl` (`harvest-test-file-run-ends-early-after-67-tests`). Re-running the green check should close both gaps.
- Task 4 DONE WHEN: the harvest no longer holds list or read code for any host (no `node:sqlite`, zstd or `walkFiles` use; it imports `listChatsSync`, `readChatSync` and the rest from `shared/chats.ts`), and `shared/chats.ts` has no `Tally`. The before-and-after `harvest/stats.md` comparison on a five-host fixture home is still not done. The real-home counts in the remediation log show the Codex chat count rising several times over, which no § Success Criteria fix explains: `listCodex` and `groupByRoot` are unchanged in substance, and the old zstd first-line reader reads these files on Node v24.22.0.
- Task 5: `claudeContextBlock`, `antigravityContextBlock`, `subagentCalls` and `plannerCalls` are gone from `.bkit/core/engine`, `scripts` and `dist` (search corroborated by the known hits `hostContextBlock` in `run-facts.ts` and `listClaude` in `chats.ts`). `claudeTranscripts` returns only `sessionId`; its test in `run-facts.test.ts` was rewritten to match the plan's UPDATE. That test is not an `agentContextBlock` test, so the DONE WHEN's "unchanged" clause still holds. `antigravityTranscripts` still returns `appDataDir` with the `~/.gemini/antigravity` fallback. As in attempt 1, this is accepted, because the unchanged `agentContextBlock` test at `run-facts.test.ts:1135` passes that value through. `#952` has not landed (no `claudeChatTimestamps`).
- `delete-still-referenced` gaps with `Fixable: null`, each judged no gap:
  - Task 4 `listClaude`, `listCodex`, `listOpencode`, `listCursor`, `listAntigravity`, `chatRuns`: the hits are the moved copies in `shared/chats.ts` and `dist/shared/chats.js` (the DELETE's named destination), plus one archived `docs/plans/**` diff.
  - Task 4 `openDb`: the hits are `chats.test.ts` tests of the moved `openDb`.
  - Task 4 `scanCodex`: the hit is archived text in `docs/plans/202611/logs/836-record-host-model/design-review-1.md`.
  - Task 5 `subagentCalls`, `plannerCalls`, `claudeContextBlock`, `antigravityContextBlock`: every hit is archived `docs/plans/**` text or the append-only `docs/deferrals.jsonl:461`.
- Test-first audit: `Enforced: true`, `Unproven: 0`, with no `Taken over`, `Updated tests` or `Already landed` sections.
- Derived Test Matrix rows for tasks 1-5 each map to a `TEST FIRST` test that exists. The Documentation Updates rows belong to Task 10 (group 2).
- Not part of any task: `scripts/ci/bkit-test-file.mjs` now always passes `--import=tsx` to `node --test`, and `test:harvest` runs under `tsx`. The changed runner is covered by `test-file-script.integration.test.ts`, which passed.

## Identified Gaps Log

Gaps: 3
TASK 4: `scripts/harvest/bkit-harvest.test.mjs` `tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave` — not-green: the attempt-2 green run ended after 67 of the file's 79 tests (last one run: `run usage splits one chat by turn time`) and never reached this test; four verifier reruns of `pnpm -s bkit:test:file scripts/harvest/bkit-harvest.test.mjs` with a JUnit report ran all 79 and passed it; recorded as flaky in docs/failures.jsonl key `harvest-test-file-run-ends-early-after-67-tests` — Fixable: true
TASK 4: `scripts/harvest/bkit-harvest.test.mjs` `the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them` — not-green: same cut-short green run; it passes in the four verifier reruns — Fixable: true
TASK 4: DONE WHEN clause still unproven — no `harvest/stats.md` was built from a five-host fixture home before and after the move and compared; the remediation compared `scan --dry-run` counts on the real home instead and found differences outside the § Success Criteria fixes (the Codex chat count rising several times over, an OpenCode subagent newly folded), while the old and new `listCodex` and `groupByRoot` match line for line and the old `.zst` reader reads these files, so the Codex change is unexplained — Fixable: true
