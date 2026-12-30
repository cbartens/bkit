Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 9: commit made with literal pathspecs runs the staged check — the script's git calls drop GIT_LITERAL_PATHSPECS and GIT_ICASE_PATHSPECS and keep GIT_INDEX_FILE; icase added because a scratch repo showed it widens the diff to Core/, .TS and .JS paths, while GIT_GLOB_PATHSPECS and GIT_NOGLOB_PATHSPECS changed nothing and stay; 8/8 tests pass (scripts/gate/bkit-check-staged.mjs)
BLOCKED — TASK 10: Drop the needless `--no-ignore` flag and test that a check which cannot run refuses the commit — only the removal of the `docs/knowledge.jsonl` row is open; the edit tool call was refused with "PreToolUse:Edit hook error: [bkit GateGuard] `docs/knowledge.jsonl` is a live hook, permission or ledger file, so an edit tool call never changes it. - Change a hook or permission file through its source in bkit and `bkit upgrade`. - Add ledger rows with `bkit ledgers append`. Repeating the call does not run it." and no other way was tried, so the row is still line 186. Built: the flag and its comment are gone (scripts/gate/bkit-check-staged.mjs); the false reason in the `beforeEach` comment is corrected, the new test `refuses the commit when the staged files cannot be exported` is added and docs/testing.md names both new cases; 9/9 tests pass with the refusal tests; in a scratch copy without the catch `process.exitCode = 1` the new test fails with `expected +0 to be 1`; ledger-integrity 31/31, `bkit tests changed` PASS, `pnpm bkit:generate` exit 0 with no file change
DONE — TASK 9: commit made with literal pathspecs runs the staged check — only GIT_LITERAL_PATHSPECS is left out now; GIT_ICASE_PATHSPECS is inherited again on the caller's instruction, because the finding covers literal pathspecs only, although icase widens the staged diff to other letter cases (scripts/gate/bkit-check-staged.mjs)
DONE — TASK 10: needless `--no-ignore` removed and a check that cannot run is tested — a SUPERSEDED row of the same key is appended with `bkit ledgers append`, and the old line stays in docs/knowledge.jsonl; lint-staged.integration.test.ts 9/9, ledger-integrity.test.ts 31/31, prettier and lint clean, `bkit tests changed` PASS, `pnpm bkit:generate` exit 0 (docs/knowledge.jsonl)
