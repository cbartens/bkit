Verdict: PASS
Failures: 0
Fixable: false
Tasks: 34, 35
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 11

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- TASK 34 and TASK 35 share one fix in `.bkit/core/hooks/gateguard-engine.js`: the new `readPackageJson` opens `package.json` with `O_RDONLY | O_NONBLOCK`, checks `fstat(fd).isFile()`, reads at most 64 KiB + 1 bytes and returns null for anything else. `isBkitRepo` returns false on null. This follows `.bkit/core/hooks/session-rules-advisory.js:79-89` and matches `docs/security.md` § Shell-Edit Inspection (bounded reads, never wait on a FIFO or device). The same hunk appears in all ten installed hook mirrors: `.claude/hooks`, `.cursor/hooks`, `.codex/hooks`, `.agents/plugins/bkit/hooks` (`bkit-gateguard.cjs`, `bkit-guardrails.cjs`) and `.opencode/plugin/bkit-gateguard.js` and `bkit-guardrails.js`. Their `.bkit/version` hashes were updated with them.
- Tests: `pnpm exec vitest run .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` passed 130 of 130 in 95.27 s (1-minute load 9.38 at start). This includes `keeps the fetch hold when package.json is a FIFO` (TASK 34) and `keeps the fetch hold when package.json is a named pipe` (TASK 35). The second test also checks the shell-edit notice and a run time under 10 s.
- Independent repro: I extracted `readPackageJson` and `isBkitRepo` from the source engine and from `.opencode/plugin/bkit-guardrails.js` and ran them under a 10 s `timeout`. Both returned false within 46 ms for a FIFO, symbolic links to `/dev/zero`, `/dev/stdin` and `/dev/tty`, a directory, a 70 KB file and an unparseable file. Both returned true for a valid `@cbartens/bkit` `package.json`. The fixtures were in the scratchpad, and no stray files were left in the worktree.
- Static checks: `pnpm exec oxlint` on `.bkit/core/hooks/gateguard-engine.js` and the test file exited 0. `node --check` passed on the source engine and all ten mirrors. No typecheck covers this change, because only `.js` hook files and the test changed. Per the coordinator's correction, `build-plan-tasks-11-log.md`'s claim of a second `bkit tests changed` run with a full typecheck was not counted as evidence.
- Small difference from the plan: the TASK 35 `TEST FIRST` says the named-pipe test is "skipped on Windows", but the test has no Windows skip. This is not a gap, because `DONE WHEN` does not require it and every CI lane in `.github/workflows/` runs on `ubuntu-latest`.
- Test-first audit `build-tests-green-11-1.md`: `Enforced: true`, `Gaps: 0`, `Unproven: 0`, with no Taken over, Updated tests or Already landed sections.
- The sensitive-file change to `.bkit/core/hooks/gateguard-engine.js` and its mirrors falls within the owner's 2026-12-19 TASK 34/35 approval recorded in the plan's Sensitive-file changes section. `build-decision-2-2.md` (CHALLENGE, B "Fix now" recommended) has no owner answer line in the file. The build followed B, which is the file's stated default.
- The group commit appended two load-related flaky-test rows to `docs/failures.jsonl`: `gateguard-parity-cold-start-1s-bound-flakes-under-load` and `tests-test-slop-base-ref-gate-run-exits-5-under-load`. Neither is named by a task's `DONE WHEN` or `TEST FIRST`.

## Identified Gaps Log

None

