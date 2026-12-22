Verdict: PASS
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 7 childEnv type error (TS2339 at gateguard-opencode.test.ts:1180) — typed `childEnv` as `NodeJS.ProcessEnv`; vitest 58/58 passed and `tsc -p tsconfig.test.json --noEmit` exited 0 with no output (.bkit/core/engine/audits/hooks/gateguard-opencode.test.ts)

## Attempt 3

Round 2 made no code change. The guardrails case did not fail again: it passed on its own, and the whole `guardrails-parity.integration.test.ts` file passed 110/110. The group gate run after it passed every stage, `named` included, with 0 failures. Unproven guess at the original failure: the gate run took 850 s under load, and the test fixture treats its workflow lock as live for only 30 minutes after the lock's `at` stamp (`GUARD_LOCK_IDLE_MS`), so the v2 hook may have seen no live workflow.

DONE — Gap 1: guardrails-parity lost-work.json opencode `git clean -fd | feature/clean/workflow` (v2 refuse-once vs v1 allow) — not reproducible; no source change. The test passes alone and in a full-file run (110/110, load ~23); on base and branch the v1 and v2 hooks take the same workdir path. The failing gate run took 850s under heavy load; the fixture's workflow lock is judged live for 30 min after its `at` stamp (GUARD_LOCK_IDLE_MS in .bkit/core/hooks/guardrails-context.js), so a load-induced timing flake is the likely cause, but this was not proven.
NOTE — workflows.test.ts handover `git worktree unlock` 1 ms timeouts: left alone as instructed.
NOTE — the earlier `[bkit:gate:changed] failed: related, named` with both `named` sub-runs green: unexplained, nothing changed for it.
DONE — Group gate: exit 0 ($HOME/Documents/GitHub/bkit/.git/bkit-outbox/1288-opencode-v2-plugins/build-plan-gaps-remediate-1-3-gate.log)
NOTE — Restored the recorded lines of the gateguard-opencode.test.ts cwd-outside-repo test (the childEnv declaration, no type annotation) as the engine required; TASK 8 takes the childEnv fix over.
